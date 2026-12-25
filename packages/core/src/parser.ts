/**
 * A recursive descent pass over PolishTS whose only job is to say which words
 * stand in a keyword position. It builds no tree and validates nothing: Babel
 * parses the translated text and reports every syntax error.
 *
 * `take()` consumes a word as a keyword (it gets translated); `skip()` consumes
 * it as anything else (a name, a literal, punctuation).
 */
import { DICTIONARY, TYPE_NAMES } from './dictionary.js';
import { scan, scanRegex, scanTemplateChunk, type Token } from './lexer.js';

// A Map, so that `toString` or `constructor` are not found on a prototype.
const words = new Map(Object.entries(DICTIONARY));
const typeNames = new Set(Object.keys(TYPE_NAMES));

const set = (list: string): Set<string> => new Set(list.split(' '));

const assignmentOperators = set('= += -= *= /= %= **= <<= >>= >>>= &= |= ^= &&= ||= ??=');
const binaryOperators = set('|| && ?? | ^ & == != === !== < > <= >= << >> >>> + - * / % ** instanceof in');
const typeKeywords = set('number string boolean any unknown void never object bigint true false null undefined intrinsic');
const declarable = set('const let var function class abstract type interface enum namespace module global async');
const memberModifiers = set('public private protected static readonly abstract override declare accessor async get set');
const parameterModifiers = set('public private protected readonly override');
/** After one of these a statement keyword is just a variable: `zwróć = 1`, `typ.name`. */
const continuesName = set('. ?. , ) ] : ?');
const notAfterModifier = set('( = ; : < ? ! } ,');

/** Thrown when the input does not fit; used both for backtracking and for error recovery. */
const FAIL = Symbol('fail');

export interface Binding {
  name: string;
  space: 'value' | 'type';
  depth: number;
  from: number;
  to: number;
}

interface Checkpoint {
  token: Token;
  marks: number;
  bindings: number;
  depth: number;
  inConsequent: boolean;
  noIn: boolean;
}

export class Classifier {
  /** Tokens that stand in a keyword position and are spelled in the dictionary. */
  readonly marks: Token[] = [];
  /** Declarations whose name is also a dictionary word. */
  readonly bindings: Binding[] = [];
  private t: Token;
  private readonly notArrows = new Set<number>();
  /** Bounds the backtracking on input nobody would write. */
  private budget: number;
  private depth = 0;
  private varDepth = 0;
  private inferDepth: number | undefined;
  private noIn = false;
  private inConsequent = false;

  constructor(
    private readonly source: string,
    private readonly jsx: boolean | undefined,
    private readonly known: readonly Binding[] = [],
  ) {
    const hashbang = source.startsWith('#!') ? /^.*/.exec(source)![0].length : 0;
    this.t = scan(source, hashbang);
    this.budget = 1000 + source.length;
  }

  run(): void {
    while (this.t.kind !== 'eof') {
      const before = this.t.start;
      try {
        this.statement();
      } catch (error) {
        if (error !== FAIL) {
          // Absurdly deep nesting overflows the stack; Babel reports it.
          if (error instanceof RangeError) return;
          throw error;
        }
        // The abandoned scopes never closed: let their names count everywhere
        // rather than be claimed by the next scope at the same depth.
        for (const binding of this.bindings) if (binding.to === Infinity) binding.depth = 0;
        this.depth = 0;
        this.noIn = false;
        this.inConsequent = false;
        // Carry on behind the offending token so the rest of the file still gets translated.
        if (this.t.start === before) this.skip();
      }
    }
    this.closeScope(0);
  }

  // ---------------------------------------------------------------- tokens

  private norm(token: Token): string {
    return token.kind === 'name' ? words.get(token.value) ?? token.value : token.kind === 'punct' ? token.value : '';
  }

  private is(value: string): boolean {
    return this.norm(this.t) === value;
  }

  private isPunct(value: string): boolean {
    return this.t.kind === 'punct' && this.t.value === value;
  }

  private peek(token: Token = this.t): Token {
    return scan(this.source, token.end);
  }

  private skip(): void {
    this.t = scan(this.source, this.t.end);
  }

  private mark(): void {
    if (this.t.kind === 'name' && words.has(this.t.value)) this.marks.push(this.t);
  }

  private take(): void {
    this.mark();
    this.skip();
  }

  /** Consume a built-in generic type name, translating it unless the file owns the name. */
  private typeName(): boolean {
    const next = this.peek();
    if (!typeNames.has(this.t.value) || next.nl || !/^<<?$/.test(next.value) || this.bound(this.t, 'type')) return false;
    this.marks.push(this.t);
    this.skip();
    return true;
  }

  private eat(value: string): boolean {
    if (!this.is(value)) return false;
    this.take();
    return true;
  }

  private expect(value: string): void {
    if (!this.eat(value)) throw FAIL;
  }

  private fail(): never {
    throw FAIL;
  }

  /** Continue scanning at a raw offset (after template, regex or JSX text). */
  private jump(offset: number): void {
    this.t = scan(this.source, offset);
  }

  private checkpoint(): Checkpoint {
    return { token: this.t, marks: this.marks.length, bindings: this.bindings.length, depth: this.depth, inConsequent: this.inConsequent, noIn: this.noIn };
  }

  private attempt(parse: () => void): boolean {
    const saved = this.checkpoint();
    try {
      parse();
      return true;
    } catch (error) {
      if (error !== FAIL) throw error;
      this.t = saved.token;
      this.marks.length = saved.marks;
      this.bindings.length = saved.bindings;
      this.depth = saved.depth;
      this.inConsequent = saved.inConsequent;
      this.noIn = saved.noIn;
      return false;
    }
  }

  // ---------------------------------------------------------------- scopes

  private bind(token: Token, space: 'value' | 'type' | 'both' = 'value', depth = this.depth): void {
    if (token.kind !== 'name' || (!words.has(token.value) && !typeNames.has(token.value))) return;
    for (const one of space === 'both' ? ['value', 'type'] as const : [space]) {
      this.bindings.push({ name: token.value, space: one, depth, from: 0, to: Infinity });
    }
  }

  private closeScope(from: number, depth = 0): void {
    for (const binding of this.bindings) {
      if (binding.depth === depth && binding.to === Infinity) {
        binding.from = from;
        binding.to = this.t.start;
      }
    }
  }

  private scoped(parse: () => void): void {
    const from = this.t.start;
    this.depth++;
    parse();
    this.closeScope(from, this.depth);
    this.depth--;
  }

  private bound(token: Token, space: 'value' | 'type' = 'value'): boolean {
    // During discovery a misread call such as `przerwij()` can abandon the
    // entire arrow and lose its parameters. Use bindings already in scope.
    const bindings = this.known.length ? this.known : this.bindings;
    return bindings.some((b) => b.name === token.value && b.space === space && b.from <= token.start && token.start < b.to);
  }

  // ---------------------------------------------------------------- statements

  private statement(): void {
    const t = this.t;
    if (t.kind === 'punct') {
      if (t.value === '{') return this.block();
      if (t.value === ';') return this.skip();
      if (t.value === '@') {
        this.decorators();
        return this.statement();
      }
    }
    if (t.kind === 'name' && this.keywordStatement()) return;
    this.expression();
    if (this.isPunct(';')) this.skip();
  }

  /** Is the current word, standing first in a statement, a keyword rather than a variable? */
  private leadsStatement(next: Token): boolean {
    if (!words.has(this.t.value) || next.kind === 'eof') return true;
    if (next.nl) return !((next.value === '.' || next.value === '?.') && this.bound(this.t));
    if (!this.operatorWord(next)) return true;
    const value = this.norm(next);
    // `zwróć [x]` returns an array even where `zwróć` is also a name; `zwróć[0]` does not.
    if (value === '[' && next.start > this.t.end) return true;
    if (this.bound(this.t)) {
      if (next.kind === 'name' && this.follows(next)) return false;
      // Only these can be followed by `<` (JSX, `<T>x`); `kontynuuj<A>()` calls a function.
      if (value === '<' && !/^(?:return|throw|await)$/.test(this.norm(this.t))) return false;
      // A namespace import, re-export or generator may also use a star.
      if (value === '*') {
        const after = this.peek(next);
        const word = this.norm(this.t);
        if (word === 'import') return this.norm(after) === 'as';
        if (word === 'export') return this.norm(after) === 'as' || this.norm(after) === 'from';
        if (word === 'function') return this.declares(word, after);
      }
      // A binary operator without a unary form cannot start a return/throw operand.
      if (next.kind === 'punct' && binaryOperators.has(value) && !/^[+\-/<]$/.test(value)) return false;
      if (value === '++' || value === '--') {
        const after = this.peek(next);
        if (after.nl || after.kind === 'eof' || /^[;,)\]}]$/.test(after.value)) return false;
      }
    }
    if (continuesName.has(value) || assignmentOperators.has(value) || value === '=>') return false;
    return !((value === '(' || value === '[') && this.bound(this.t));
  }

  /**
   * Is `token` really the operator word it looks like, or a declared name such
   * as `przypisz` in `stała przypisz przypisz 1`? An operator needs an operand.
   */
  private operatorWord(token: Token): boolean {
    if (token.kind !== 'name' || !words.has(token.value)) return true;
    const after = this.peek(token);
    if (after.kind === 'eof') return false;
    const value = this.norm(after);
    if (value === '!' && this.peek(after).value === ':') return false; // let przypisz!: T
    if (this.bound(token)) {
      // `nie równa i b`: a declared name followed by another operator word is that name.
      if (value === '(' || value === '[' || value === '<' || value === '`') return false;
      if (value === '!' && /^(?:\.|\?\.|\[|\()$/.test(this.peek(after).value)) return false;
      if (after.kind === 'name' && (binaryOperators.has(value) || assignmentOperators.has(value) || value === '?.' || value === 'as' || value === 'satisfies')) return false;
    }
    return after.kind === 'punct' ? /^(?:[([{!~+\-`#<\/]|\+\+|--|\/=)$/.test(value) : !assignmentOperators.has(value);
  }

  /** Is `next` a word such as `równa` or `jako`, applied to whatever stands before it? */
  private follows(next: Token): boolean {
    const value = this.norm(next);
    return (binaryOperators.has(value) || assignmentOperators.has(value) || value === '?.' || value === 'as' || value === 'satisfies')
      && this.operatorWord(next);
  }

  /** `interfejs plus_równa {` and `importuj przypisz z "x"` declare oddly named things. */
  private declares(word: string, next: Token): boolean {
    if (next.kind !== 'name') return false;
    const after = this.peek(next);
    const value = this.norm(after);
    // A variable called `moduł` can be assigned an object: `moduł przypisz {}`.
    if (word === 'namespace' || word === 'module') return (value === '{' || value === '.') && !(this.bound(this.t) && assignmentOperators.has(this.norm(next)));
    if (word === 'using') return value === '=' || value === ':';
    if (word === 'function') return value === '(' || value === '<';
    if (word === 'interface' || word === 'enum') return value === '{' || value === '<' || value === 'extends';
    if (word === 'class') return value === '{' || value === '<' || value === 'extends' || value === 'implements';
    return word === 'import' && (value === ',' || (value === 'from' && this.peek(after).kind === 'literal'));
  }

  private keywordStatement(): boolean {
    const word = this.norm(this.t);
    const next = this.peek();
    const nextWord = this.norm(next);
    const assigns = assignmentOperators.has(nextWord) && this.operatorWord(next);
    const named = next.kind === 'name' && !next.nl && !assigns;

    if (next.value === ':' && !this.inConsequent && word !== 'default') {
      this.skip(); // label
      this.skip();
      this.statement();
      return true;
    }
    // `eksportuj = x` cannot be an assignment to a variable nobody declared.
    const exportsAssignment = word === 'export' && nextWord === '=' && !this.bound(this.t);
    if (!exportsAssignment && !this.declares(word, next) && !this.leadsStatement(next)) return false;
    const declares = next.kind === 'name' || nextWord === '{' || nextWord === '[';

    switch (word) {
      case 'const': case 'let': case 'var':
        if (!declares || assigns) return false;
        this.take();
        if (word === 'const' && this.is('enum') && this.peek().kind === 'name' && this.norm(this.peek()) !== '=' && this.peek(this.peek()).value === '{') this.enumDeclaration();
        else this.declarators(word === 'var' ? this.varDepth : this.depth);
        break;
      case 'using':
        if (!named || (!this.declares(word, next) && this.follows(next))) return false;
        this.take();
        this.declarators();
        break;
      case 'function':
        this.functionExpression(true);
        break;
      case 'async':
        if (nextWord !== 'function' || next.nl) return false;
        this.take();
        this.functionExpression(true);
        break;
      case 'class':
        if ((next.kind !== 'name' && nextWord !== '{') || (!this.declares(word, next) && this.follows(next))) return false;
        this.classExpression();
        break;
      case 'abstract':
        if (nextWord !== 'class' || next.nl) return false;
        this.take();
        this.classExpression();
        break;
      case 'interface':
        if (!this.declares(word, next)) return false;
        this.interfaceDeclaration();
        break;
      case 'type':
        if (!named || this.follows(next)) return false;
        this.typeAlias();
        break;
      case 'enum':
        if (!this.declares(word, next)) return false;
        this.enumDeclaration();
        break;
      case 'await': {
        const name = this.peek(next);
        if (nextWord !== 'using' || next.nl || name.kind !== 'name' || name.nl) return false;
        this.take();
        this.take();
        this.declarators();
        break;
      }
      case 'namespace': case 'module':
        if (next.nl || (next.kind !== 'name' && !/^["']/.test(next.value))) return false;
        // `namespace A {` or `namespace A.B {`; otherwise `moduł` is a variable.
        if (next.kind === 'name' && !this.declares(word, next)) return false;
        this.namespace();
        break;
      case 'global':
        if (nextWord !== '{') return false;
        this.take();
        this.block();
        break;
      case 'declare':
        // Only a declaration can follow; anything else makes this a variable.
        if (!named || !declarable.has(nextWord)) return false;
        this.take();
        this.statement();
        break;
      case 'import':
        if (nextWord === '(' || nextWord === '.') return false;
        this.importDeclaration();
        break;
      case 'export':
        this.exportDeclaration();
        break;
      case 'export default':
        this.take();
        this.exportDefaultValue();
        break;
      case 'if':
        if (nextWord !== '(') return false;
        this.take();
        this.condition();
        this.statement();
        if (this.is('else') && this.leadsStatement(this.peek())) {
          this.take();
          this.statement();
        }
        break;
      case 'for':
        if (nextWord !== '(' && nextWord !== 'await') return false;
        this.forStatement();
        break;
      case 'while': case 'with':
        if (nextWord !== '(') return false;
        this.take();
        this.condition();
        this.statement();
        break;
      case 'switch':
        if (nextWord !== '(') return false;
        this.switchStatement();
        break;
      case 'do':
        if (next.kind !== 'name' && nextWord !== '{' && nextWord !== ';' && !next.nl) return false;
        this.take();
        this.statement();
        if (this.is('while')) {
          this.take();
          this.condition();
          this.eat(';');
        }
        break;
      case 'try':
        if (nextWord !== '{') return false;
        this.tryStatement();
        break;
      case 'return': case 'throw':
        this.take();
        if (!this.t.nl && !this.isPunct(';') && !this.isPunct('}') && this.t.kind !== 'eof') this.expression();
        this.eat(';');
        break;
      case 'break': case 'continue':
        this.take();
        if (this.t.kind === 'name' && !this.t.nl) this.skip();
        this.eat(';');
        break;
      case 'debugger':
        // A statement of its own: `debuguj()` calls a function of that name.
        if (this.bound(this.t) || !(next.kind === 'eof' || next.nl || next.value === ';' || next.value === '}')) return false;
        this.take();
        break;
      default:
        return false;
    }
    return true;
  }

  private block(varScope = false): void {
    const outer = this.varDepth;
    if (varScope) this.varDepth = this.depth + 1;
    try {
      this.blockStatements();
    } finally {
      this.varDepth = outer;
    }
  }

  private blockStatements(): void {
    this.scoped(() => {
      this.expect('{');
      while (!this.isPunct('}')) {
        if (this.t.kind === 'eof') this.fail();
        this.statement();
      }
    });
    this.skip();
  }

  private condition(): void {
    this.expect('(');
    this.expression();
    this.expect(')');
  }

  private declarators(depth = this.depth): void {
    do {
      this.pattern(depth);
      if (this.isPunct('!')) this.skip();
      if (this.isPunct(':')) {
        this.skip();
        this.type();
      }
      if (this.eat('=')) this.assignment();
    } while (this.isPunct(',') && (this.skip(), true));
    if (this.isPunct(';')) this.skip();
  }

  private forStatement(): void {
    this.take();
    if (this.is('await')) this.take();
    this.scoped(() => {
      this.expect('(');
      this.noIn = true;
      if (this.is('await') && this.norm(this.peek()) === 'using') this.take();
      const word = this.norm(this.t);
      const next = this.peek();
      if ((word === 'const' || word === 'let' || word === 'var' || word === 'using') && (next.kind === 'name' || next.value === '{' || next.value === '[')) {
        this.take();
        const depth = word === 'var' ? this.varDepth : this.depth;
        this.pattern(depth);
        if (this.isPunct('!')) this.skip();
        if (this.isPunct(':')) {
          this.skip();
          this.type();
        }
        if (this.eat('=')) this.assignment();
        while (this.isPunct(',')) {
          this.skip();
          this.pattern(depth);
          if (this.isPunct(':')) {
            this.skip();
            this.type();
          }
          if (this.eat('=')) this.assignment();
        }
      } else if (!this.isPunct(';')) this.expression();
      this.noIn = false;
      if (this.is('of') || this.is('in')) {
        this.take();
        this.expression();
      } else {
        this.expect(';');
        if (!this.isPunct(';')) this.expression();
        this.expect(';');
        if (!this.isPunct(')')) this.expression();
      }
      this.expect(')');
      this.statement();
    });
  }

  private switchStatement(): void {
    this.take();
    this.condition();
    this.scoped(() => {
      this.expect('{');
      while (!this.isPunct('}')) {
        if (this.t.kind === 'eof') this.fail();
        const word = this.norm(this.t);
        if (word === 'case' && this.leadsStatement(this.peek())) {
          this.take();
          this.inConsequent = true; // the `:` closes the case, it is not a return type
          this.expression();
          this.inConsequent = false;
          this.expect(':');
        } else if (word === 'default' && this.peek().value === ':') {
          this.take();
          this.skip();
        } else this.statement();
      }
    });
    this.skip();
  }

  private tryStatement(): void {
    this.take();
    this.block();
    if (this.is('catch')) {
      this.take();
      this.scoped(() => {
        if (this.isPunct('(')) {
          this.skip();
          this.pattern();
          if (this.isPunct(':')) {
            this.skip();
            this.type();
          }
          this.expect(')');
        }
        this.block();
      });
    }
    if (this.is('finally')) {
      this.take();
      this.block();
    }
  }

  // ---------------------------------------------------------------- modules

  private importDeclaration(): void {
    this.take();
    if (this.is('type')) {
      const next = this.peek();
      const modifier = next.value === '{' || next.value === '*'
        || (next.kind === 'name' && (this.norm(next) !== 'from' || !/^["']/.test(this.peek(next).value)));
      if (modifier) this.take();
    }
    if (this.is('defer') && this.peek().value === '*') this.take();
    if (this.t.kind === 'literal') this.skip();
    else {
      if (this.t.kind === 'name') {
        this.bind(this.t, 'both');
        this.skip();
        if (this.eat('=')) { // import x = require("y") / A.B
          this.expression();
          this.eat(';');
          return;
        }
        if (this.isPunct(',')) this.skip();
      }
      if (this.isPunct('*')) {
        this.skip();
        this.expect('as');
        this.bind(this.t, 'both');
        this.skip();
      } else if (this.isPunct('{')) this.specifiers(true);
      this.expect('from');
      if ((this.t as Token).kind !== 'literal') this.fail();
      this.skip();
    }
    this.importAttributes();
  }

  private importAttributes(): void {
    if (!this.t.nl && (this.is('with') || this.is('assert')) && this.peek().value === '{') {
      this.take();
      this.objectLiteral();
    }
    this.eat(';');
  }

  /** `{ a, typ B jako c }`: every name is preserved. */
  private specifiers(binds: boolean): void {
    this.expect('{');
    while (!this.isPunct('}')) {
      if (this.is('type')) {
        const next = this.peek();
        const second = this.peek(next);
        const renamesType = this.norm(next) === 'as' && second.kind === 'name' && /^[,}]$/.test(this.peek(second).value);
        if ((next.kind === 'name' || next.kind === 'literal') && !renamesType) this.take();
      }
      let local = this.t;
      if (local.kind !== 'name' && local.kind !== 'literal') this.fail();
      this.skip();
      if (this.is('as')) {
        this.take();
        local = this.t;
        this.skip();
      }
      if (binds) this.bind(local, 'both');
      if (!this.isPunct(',')) break;
      this.skip();
    }
    this.expect('}');
  }

  private exportDeclaration(): void {
    this.take();
    const word = this.norm(this.t);
    if (word === 'default') {
      this.take();
      this.exportDefaultValue();
    } else if (word === '=') {
      this.take();
      this.expression();
      this.eat(';');
    } else if (word === 'as') {
      this.take();
      this.take(); // namespace
      this.skip();
      this.eat(';');
    } else if (word === 'import') {
      this.importDeclaration();
    } else if (word === '*' || word === '{' || (word === 'type' && /^[{*]$/.test(this.peek().value))) {
      if (word === 'type') this.take();
      if (this.isPunct('*')) {
        this.skip();
        if (this.is('as')) {
          this.take();
          this.skip();
        }
      } else this.specifiers(false);
      if (this.is('from')) {
        this.take();
        this.skip();
        this.importAttributes();
      } else this.eat(';');
    } else this.statement();
  }

  private exportDefaultValue(): void {
    const word = this.norm(this.t);
    const next = this.peek();
    // `eksportuj domyślny funkcja;` exports something called `funkcja`.
    const name = this.bound(this.t) && (next.value === ';' || next.kind === 'eof');
    if (!name && (word === 'function' || word === 'class' || word === 'abstract' || word === 'interface' || word === 'enum' || word === 'async' || this.isPunct('@'))) {
      this.statement();
    } else {
      this.assignment();
      this.eat(';');
    }
  }

  // ---------------------------------------------------------------- declarations

  private interfaceDeclaration(): void {
    this.take();
    this.bind(this.t, 'type');
    this.skip();
    this.scoped(() => {
      this.typeParameters();
      if (this.is('extends')) {
        this.take();
        do this.heritageType(); while (this.isPunct(',') && (this.skip(), true));
      }
      this.objectType();
    });
  }

  private typeAlias(): void {
    this.take();
    this.bind(this.t, 'type');
    this.skip();
    this.scoped(() => {
      this.typeParameters();
      this.expect('=');
      this.type();
    });
    this.eat(';');
  }

  private enumDeclaration(): void {
    this.take();
    this.bind(this.t, 'both');
    this.skip();
    this.expect('{');
    while (!this.isPunct('}')) {
      if (this.isPunct('[')) {
        this.skip();
        this.assignment();
        this.expect(']');
      } else if (this.t.kind === 'name' || this.t.kind === 'literal') this.skip();
      else this.fail();
      if (this.eat('=')) this.assignment();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    this.expect('}');
  }

  private namespace(): void {
    this.take();
    this.bind(this.t, 'both');
    this.skip();
    while (this.isPunct('.')) {
      this.skip();
      this.skip();
    }
    if (this.isPunct('{')) this.block(true);
    else this.eat(';');
  }

  /** `function`, with the cursor on the keyword. */
  private functionExpression(declaration: boolean): void {
    this.take();
    if (this.isPunct('*')) this.skip();
    const name = this.t.kind === 'name' ? this.t : undefined;
    if (name && declaration) this.bind(name);
    if (name) this.skip();
    this.scoped(() => {
      if (name && !declaration) this.bind(name);
      this.functionRest();
    });
  }

  /** Type parameters, parameters, return type and body: functions and methods alike. */
  private functionRest(): void {
    this.typeParameters();
    this.parameters();
    if (this.isPunct(':')) {
      this.skip();
      this.type();
    }
    if (this.isPunct('{')) this.functionBody();
    else this.eat(';');
  }

  private functionBody(): void {
    const { noIn, inConsequent } = this;
    this.noIn = this.inConsequent = false;
    this.block(true);
    this.noIn = noIn;
    this.inConsequent = inConsequent;
  }

  private parameters(arrow = false): void {
    this.expect('(');
    for (let index = 0; !this.isPunct(')'); index++) {
      this.decorators();
      while (parameterModifiers.has(this.norm(this.t))) {
        const next = this.peek();
        if ((next.kind !== 'name' && next.value !== '{' && next.value !== '[') || this.follows(next)) break;
        this.take();
      }
      if (this.isPunct('...')) this.skip();
      // Only the first, typed `ten: T` is a receiver. Bare `ten` is a parameter.
      if (index === 0 && !arrow && this.is('this') && this.peek().value === ':' && !this.bound(this.t)) this.take();
      else this.pattern();
      if (this.isPunct('?')) this.skip();
      if (this.isPunct(':')) {
        this.skip();
        this.type();
      }
      if (this.eat('=')) this.assignment();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    this.expect(')');
  }

  /** A binding target. Its names are never translated. */
  private pattern(depth = this.depth): void {
    if (this.t.kind === 'name') {
      this.bind(this.t, 'value', depth);
      this.skip();
    } else if (this.isPunct('[')) {
      this.skip();
      while (!this.isPunct(']')) {
        if (this.isPunct(',')) {
          this.skip();
          continue;
        }
        if (this.isPunct('...')) this.skip();
        this.pattern(depth);
        if (this.eat('=')) this.assignment();
        if (!this.isPunct(',')) break;
        this.skip();
      }
      this.expect(']');
    } else if (this.isPunct('{')) {
      this.skip();
      while (!this.isPunct('}')) {
        if (this.isPunct('...')) {
          this.skip();
          this.pattern(depth);
        } else {
          const key = this.t;
          this.propertyKey();
          if (this.isPunct(':')) {
            this.skip();
            this.pattern(depth);
          } else this.bind(key, 'value', depth);
          if (this.eat('=')) this.assignment();
        }
        if (!this.isPunct(',')) break;
        this.skip();
      }
      this.expect('}');
    } else this.fail();
  }

  private decorators(): void {
    while (this.isPunct('@')) {
      this.skip();
      this.unary();
    }
  }

  private propertyKey(): void {
    if (this.isPunct('[')) {
      this.skip();
      this.assignment();
      this.expect(']');
    } else if (this.isPunct('#')) {
      this.skip();
      this.skip();
    } else if (this.t.kind === 'name' || this.t.kind === 'literal') this.skip();
    else this.fail();
  }

  private classExpression(declaration = true): void {
    this.take();
    const word = this.norm(this.t);
    // `klasa rozszerza Base` is anonymous; `klasa rozszerza {` is a class called `rozszerza`.
    const heritage = (word === 'extends' || word === 'implements') && !/^(?:\{|<|extends|implements)$/.test(this.norm(this.peek()));
    const name = this.t.kind === 'name' && !heritage ? this.t : undefined;
    if (name && declaration) this.bind(name, 'both');
    if (name) this.skip();
    this.scoped(() => {
      if (name && !declaration) this.bind(name, 'both');
      this.typeParameters();
      if (this.is('extends')) {
        this.take();
        // A base named e.g. `klasa` before an implements clause is a reference.
        if (this.bound(this.t) && this.norm(this.peek()) === 'implements') this.skip();
        else this.unary();
        if (this.startsTypeArguments()) this.typeArguments();
      }
      if (this.is('implements')) {
        this.take();
        do this.heritageType(); while (this.isPunct(',') && (this.skip(), true));
      }
      this.classBody();
    });
  }

  private classBody(): void {
    const { noIn, inConsequent } = this;
    this.noIn = this.inConsequent = false;
    this.expect('{');
    while (!this.isPunct('}')) {
      if (this.t.kind === 'eof') this.fail();
      this.classMember();
    }
    this.skip();
    this.noIn = noIn;
    this.inConsequent = inConsequent;
  }

  private classMember(): void {
    if (this.isPunct(';')) return this.skip();
    this.decorators();
    while (memberModifiers.has(this.norm(this.t))) {
      const word = this.norm(this.t);
      const next = this.peek();
      if (next.kind === 'eof' || notAfterModifier.has(next.value) || (this.norm(next) === '=' && this.operatorWord(next) && !/^[(<]$/.test(this.peek(next).value))) break;
      if (next.nl && (word === 'async' || word === 'get' || word === 'set' || word === 'accessor')) break;
      this.take();
      this.decorators();
    }
    if (this.is('static') && this.peek().value === '{') this.take();
    if (this.isPunct('{')) return this.functionBody(); // static block
    if (this.isPunct('*')) this.skip();
    if (this.isPunct('[')) {
      const next = this.peek();
      if (next.kind === 'name' && this.peek(next).value === ':') return this.indexSignature();
    }
    if (this.t.value === 'konstruktor' && /^[(<]$/.test(this.peek().value)) this.take();
    else this.propertyKey();
    if (this.isPunct('?') || this.isPunct('!')) this.skip();
    if (this.isPunct('(') || this.isPunct('<')) this.scoped(() => this.functionRest());
    else {
      if (this.isPunct(':')) {
        this.skip();
        this.type();
      }
      if (this.eat('=')) this.assignment();
      this.eat(';');
    }
  }

  private indexSignature(): void {
    this.skip(); // [
    this.skip(); // name
    this.skip(); // :
    this.type();
    this.expect(']');
    if (this.isPunct(':')) {
      this.skip();
      this.type();
    }
    if (this.isPunct(';') || this.isPunct(',')) this.skip();
  }

  // ---------------------------------------------------------------- expressions

  private expression(): void {
    this.assignment();
    while (this.isPunct(',')) {
      this.skip();
      this.assignment();
    }
  }

  private assignment(): void {
    if (this.arrow()) return;
    this.binary();
    if (this.isPunct('?')) {
      this.skip();
      const { inConsequent, noIn } = this;
      this.inConsequent = true;
      this.noIn = false;
      this.assignment();
      this.noIn = noIn;
      this.inConsequent = inConsequent;
      this.expect(':');
      this.assignment();
      return;
    }
    const operator = this.operator();
    // `przypisz.on()` on its own line is the next statement, not an assignment.
    if (assignmentOperators.has(operator.value) && (this.t.kind !== 'name' || !this.bound(this.t) || this.wordOperator())) {
      this.consumeOperator(operator.end);
      this.assignment();
    }
  }

  private arrow(): boolean {
    const t = this.t;
    if (t.kind === 'name') {
      const next = this.peek();
      if (next.nl) return false;
      if (next.value === '=>') {
        this.scoped(() => {
          this.bind(this.t);
          this.skip();
          this.arrowBody();
        });
        return true;
      }
      if (this.norm(t) === 'async' && (next.kind === 'name' || next.value === '(' || next.value === '<')) {
        return this.attemptArrow(() => {
          this.take();
          if (this.t.kind === 'name' && this.peek().value === '=>') {
            this.scoped(() => {
              this.bind(this.t);
              this.skip();
              this.arrowBody();
            });
          } else this.arrowFunction();
        });
      }
      return false;
    }
    if (this.isPunct('(')) return this.attemptArrow(() => this.arrowFunction());
    if (this.isPunct('<')) {
      // In JSX a generic arrow has to be written `<T,>` or `<T extends U>`.
      if (this.jsx !== false) {
        let name = this.peek();
        if (this.norm(name) === 'const') name = this.peek(name);
        const after = this.peek(name);
        if (name.kind !== 'name' || !(after.value === ',' || this.norm(after) === 'extends' || this.norm(after) === '=')) return false;
      }
      return this.attemptArrow(() => this.arrowFunction());
    }
    return false;
  }

  /** Backtracking, remembering failures so that `(a = (b = (c = d)))` cannot take forever. */
  private attemptArrow(parse: () => void): boolean {
    const key = this.t.start * 2 + Number(this.inConsequent);
    if (this.notArrows.has(key) || --this.budget < 0) return false;
    if (this.attempt(parse)) return true;
    this.notArrows.add(key);
    return false;
  }

  private arrowFunction(): void {
    this.scoped(() => {
      const { inConsequent } = this;
      this.inConsequent = false;
      this.typeParameters();
      this.parameters(true);
      const typed = this.isPunct(':');
      if (typed) {
        this.skip();
        this.type();
      }
      if (!this.isPunct('=>') || this.t.nl) this.fail();
      this.inConsequent = inConsequent;
      this.arrowBody();
      // `a ? (b) : c => d`: that `:` belonged to the conditional, not to a return type.
      if (typed && inConsequent && !this.isPunct(':')) this.fail();
    });
  }

  private arrowBody(): void {
    this.expect('=>');
    if (this.isPunct('{')) this.functionBody();
    else this.assignment();
  }

  /** The punctuation at the cursor, with `>` joined to what follows it. */
  private operator(): { value: string; end: number } {
    const t = this.t;
    if (t.kind === 'name') {
      const value = words.get(t.value) ?? t.value;
      return { value, end: t.end };
    }
    if (t.kind !== 'punct') return { value: '', end: t.end };
    if (t.value !== '>') return { value: t.value, end: t.end };
    const joined = />>>=|>>=|>=|>>>|>>|>/y;
    joined.lastIndex = t.start;
    const value = joined.exec(this.source)![0];
    return { value, end: t.start + value.length };
  }

  private consumeOperator(end: number): void {
    this.mark();
    this.jump(end);
  }

  /** Is the word at the cursor, sitting where an operator goes, one? */
  private wordOperator(): boolean {
    const t = this.t;
    if (t.kind !== 'name' || !words.has(t.value) || !t.nl) return true;
    // At the start of a line it may as well be the next statement: `i++`, `i = 0`.
    const next = this.peek();
    if (next.nl || next.kind === 'eof') return false;
    if (next.kind === 'literal') return true;
    if (next.kind === 'name') {
      const value = this.norm(next);
      return !this.operatorWord(next) || (!binaryOperators.has(value) && !assignmentOperators.has(value) && value !== 'as');
    }
    return /^[([{!~`]$/.test(next.value) && !(next.value === '(' && this.bound(t));
  }

  private binary(): void {
    this.unary();
    for (;;) {
      const operator = this.operator();
      const { value } = operator;
      if ((value === 'as' || value === 'satisfies') && !this.t.nl) {
        this.take();
        if (this.is('const')) this.take();
        else this.type();
        continue;
      }
      if (!binaryOperators.has(value) || (value === 'in' && this.noIn) || !this.wordOperator()) return;
      this.consumeOperator(operator.end);
      this.unary();
    }
  }

  /**
   * Is the word at the cursor a prefix operator (`nie`, `nowy`, `usuń`, ...)?
   * If the file declares it as a name, only an unmistakable operand makes it one.
   */
  private prefixes(): boolean {
    const t = this.t;
    const next = this.peek();
    const declared = words.has(t.value) && this.bound(t);
    const reserved = !words.has(t.value) && this.norm(t) !== 'await' && this.norm(t) !== 'yield';
    if (reserved) return true;
    if (next.kind === 'eof' || (declared && next.nl)) return false;
    const value = this.norm(next);
    if (next.kind === 'name') return !this.follows(next);
    if (next.kind === 'literal') return true;
    if (next.value === '`') return !declared;
    if (declared) return false;
    if (/^(?:\(|\[|\{|!|~|\/|#)$/.test(value)) return true;
    // `nie--i` can only be an operator: nothing may follow `nie--` on the same line.
    if (value === '++' || value === '--') {
      const operand = this.peek(next);
      if (operand.kind === 'name' && !operand.nl && !binaryOperators.has(this.norm(operand))) return true;
    }
    // `nic -1` is an operator, `nic - 1` and `nic-1` are not.
    return /^(?:-|\+|--|\+\+)$/.test(value) && next.start > t.end && !/\s/.test(this.source[next.end] ?? ' ');
  }

  /** `wydaj;` and `wydaj* inne()`, which have no operand for `prefixes` to see. */
  private bareYield(): boolean {
    const next = this.peek();
    if (this.bound(this.t)) return false;
    return next.kind === 'eof' || next.nl || /^(?:;|\)|\]|\}|,|:|\*)$/.test(next.value);
  }

  private unary(): void {
    for (;;) {
      const t = this.t;
      if (t.kind === 'punct') {
        if (t.value === '!' || t.value === '~' || t.value === '+' || t.value === '-' || t.value === '++' || t.value === '--') {
          this.skip();
          continue;
        }
      } else if (t.kind === 'name') {
        const word = this.norm(t);
        if ((word === 'typeof' || word === 'void' || word === 'delete' || word === 'await' || word === '!' || word === 'yield')
          && (this.prefixes() || (word === 'yield' && this.bareYield()))) {
          this.take();
          if (word === 'yield') {
            if (this.isPunct('*')) this.skip();
            if (!this.t.nl && !/^[)\]},;:]?$/.test(this.t.value)) this.assignment();
            return;
          }
          continue;
        }
      }
      break;
    }
    this.primary();
    this.suffixes(true);
  }

  private suffixes(calls: boolean): void {
    for (;;) {
      const t = this.t;
      const word = this.norm(t);
      if (word === '.' || word === '?.') {
        if (!calls && word === '?.') return;
        if (word === '?.' && !this.wordOperator()) return;
        this.take();
        if (this.isPunct('#')) this.skip();
        if (this.t.kind === 'name') this.skip(); // a member name
      } else if (word === '[') {
        this.skip();
        const { noIn } = this;
        this.noIn = false;
        this.expression();
        this.noIn = noIn;
        this.expect(']');
      } else if (word === '(' && calls) this.arguments();
      else if (word === '!' && t.kind === 'punct' && !t.nl) this.skip(); // non-null assertion
      else if ((word === '++' || word === '--') && !t.nl) this.skip();
      else if (word === '`') this.template(false);
      else if (this.startsTypeArguments()) {
        if (!this.attempt(() => this.instantiation())) return;
      } else return;
    }
  }

  /** `f<T>(x)` as opposed to `a < b`: TypeScript's own rule. */
  private instantiation(): void {
    this.typeArguments();
    const t = this.t;
    if (t.value === '(' || t.value === '`' || t.kind === 'eof') return;
    if (t.value === '<' || t.value === '>' || t.value === '+' || t.value === '-') this.fail();
    if (t.nl || binaryOperators.has(this.norm(t))) return;
    if (t.kind !== 'punct' || /^[([{!~/@#]$/.test(t.value)) this.fail();
  }

  private arguments(): void {
    this.expect('(');
    const { noIn, inConsequent } = this;
    this.noIn = this.inConsequent = false;
    while (!this.isPunct(')')) {
      if (this.isPunct('...')) this.skip();
      this.assignment();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    this.noIn = noIn;
    this.inConsequent = inConsequent;
    this.expect(')');
  }

  private primary(): void {
    const t = this.t;
    if (t.kind === 'literal') return this.skip();
    if (t.kind === 'name') return this.word();
    switch (t.value) {
      case '(': {
        this.skip();
        const { noIn, inConsequent } = this;
        this.noIn = this.inConsequent = false;
        this.expression();
        this.noIn = noIn;
        this.inConsequent = inConsequent;
        this.expect(')');
        return;
      }
      case '[':
        this.skip();
        while (!this.isPunct(']')) {
          if (this.isPunct(',')) {
            this.skip();
            continue;
          }
          if (this.isPunct('...')) this.skip();
          this.assignment();
          if (!this.isPunct(',')) break;
          this.skip();
        }
        return this.expect(']');
      case '{':
        return this.objectLiteral();
      case '`':
        return this.template(false);
      case '/': case '/=':
        return this.jump(scanRegex(this.source, t.start));
      case '<':
        return this.angle();
      case '@':
        this.decorators();
        return this.primary();
      case '#':
        this.skip();
        return this.skip();
      default:
        this.fail();
    }
  }

  private word(): void {
    const t = this.t;
    const next = this.peek();
    switch (this.norm(t)) {
      case 'this': case 'true': case 'false': case 'null': case 'undefined':
        if (!words.has(t.value) || (!this.bound(t) && !assignmentOperators.has(this.norm(next)))) return this.take();
        break;
      case 'function':
      case 'class': {
        const word = this.norm(t);
        const bound = this.bound(t);
        const anonymous = word === 'function' ? /^[(*<]$/.test(next.value) : next.value === '{';
        const named = next.kind === 'name' && !(next.nl && bound)
          && ((!bound && this.declares(word, next)) || !this.follows(next));
        if (named || (anonymous && !bound)) {
          return word === 'function' ? this.functionExpression(false) : this.classExpression(false);
        }
        break;
      }
      case 'async':
        if (this.norm(next) === 'function' && !next.nl) {
          this.take();
          return this.functionExpression(false);
        }
        break;
      case 'new':
        if (next.value === '.' && this.norm(this.peek(next)) === 'target' && !this.bound(t)) {
          this.take();
          this.skip(); // .
          return this.take();
        }
        if (this.prefixes()) {
          this.take();
          this.unaryCallee();
          return;
        }
        break;
      case 'import':
        if ((next.value === '(' || next.value === '.') && !this.bound(t)) return this.take();
        break;
      case 'require':
        if ((next.value === '(' || next.value === '.') && !this.bound(t)) return this.take();
        break;
      case 'super':
        if (/^(?:\(|\.|\[)$/.test(next.value) && !this.bound(t)) return this.take();
        break;
    }
    this.skip();
  }

  /** What follows `new`: a member chain, then at most one argument list. */
  private unaryCallee(): void {
    this.primary();
    this.suffixes(false);
    if (this.isPunct('(')) this.arguments();
  }

  private objectLiteral(): void {
    this.expect('{');
    const { noIn, inConsequent } = this;
    this.noIn = this.inConsequent = false;
    while (!this.isPunct('}')) {
      if (this.isPunct('...')) {
        this.skip();
        this.assignment();
      } else this.property();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    this.noIn = noIn;
    this.inConsequent = inConsequent;
    this.expect('}');
  }

  private property(): void {
    const word = this.norm(this.t);
    if (word === 'async' || word === 'get' || word === 'set') {
      const next = this.peek();
      if (!/^[(<:,}]?$/.test(next.value) && !next.nl) this.take();
    }
    if (this.isPunct('*')) this.skip();
    this.propertyKey();
    if (this.isPunct('?') || this.isPunct('!')) this.skip();
    if (this.isPunct('(') || this.isPunct('<')) this.scoped(() => this.functionRest());
    else if (this.isPunct(':')) {
      this.skip();
      this.assignment();
    } else if (this.eat('=')) this.assignment(); // a default in a destructuring assignment
  }

  private template(isType: boolean): void {
    let from = this.t.start + 1;
    for (;;) {
      const chunk = scanTemplateChunk(this.source, from);
      this.jump(chunk.end);
      if (!chunk.interpolation) return;
      // A substitution that cannot be parsed must not derail the scan: losing the
      // closing backtick would swallow later, hoisted declarations.
      const parsed = this.attempt(() => {
        if (isType) this.type();
        else this.expression();
        if (!this.isPunct('}')) this.fail();
      });
      if (!parsed) this.skipSubstitution();
      from = this.t.end;
    }
  }

  /** Move to the `}` that closes the current `${`. */
  private skipSubstitution(): void {
    for (let open = 0; !(open === 0 && this.isPunct('}'));) {
      if (this.t.kind === 'eof') this.fail();
      if (this.isPunct('`')) this.template(false);
      else {
        if (this.isPunct('{')) open++;
        else if (this.isPunct('}')) open--;
        this.skip();
      }
    }
  }

  /** `<` where an operand is expected: JSX, or a type assertion. */
  private angle(): void {
    const element = (): void => {
      this.jump(this.element(this.t.start));
    };
    if (this.jsx === true) return element();
    if (this.jsx === undefined && this.attempt(element)) return;
    this.typeArguments();
    this.unary();
  }

  /** Parses the element starting at `<` and returns the offset behind it. Names and text stay as they are. */
  private element(open: number): number {
    const name = /[$_\p{ID_Start}][$\-\p{ID_Continue}]*(?:[.:][$\-\p{ID_Continue}]+)*/uy;
    const readName = (): void => {
      name.lastIndex = this.t.start;
      const found = name.exec(this.source);
      if (!found) this.fail();
      this.jump(name.lastIndex);
    };
    this.jump(open + 1);
    if (!this.isPunct('>')) {
      readName();
      if (this.startsTypeArguments()) this.typeArguments();
      while (!this.isPunct('>') && !this.isPunct('/')) {
        if (this.isPunct('{')) {
          this.skip();
          if (this.isPunct('...')) this.skip();
          this.assignment();
          this.expect('}');
          continue;
        }
        readName();
        if (!this.isPunct('=')) continue;
        this.skip();
        const quote = this.t.value[0];
        if (quote === '"' || quote === "'") {
          // Attribute strings have no escapes and may span lines.
          const close = this.source.indexOf(quote, this.t.start + 1);
          if (close < 0) this.fail();
          this.jump(close + 1);
        } else if (this.isPunct('{')) {
          this.skip();
          this.assignment();
          this.expect('}');
        } else if (this.isPunct('<')) this.jump(this.element(this.t.start));
        else this.fail();
      }
      if (this.isPunct('/')) {
        this.skip();
        if (!this.isPunct('>')) this.fail();
        return this.t.end;
      }
    }
    // Children. `at` walks the raw text.
    let at = this.t.end;
    const text = /[^<{]*/y;
    for (;;) {
      text.lastIndex = at;
      text.exec(this.source);
      at = text.lastIndex;
      if (this.source[at] === '{') {
        this.jump(at + 1);
        if (!this.isPunct('}')) {
          if (this.isPunct('...')) this.skip();
          this.expression();
          if (!this.isPunct('}')) this.fail();
        }
        at = this.t.end;
      } else if (this.source[at] === '<') {
        const after = scan(this.source, at + 1);
        if (after.value !== '/') {
          at = this.element(at);
          continue;
        }
        this.jump(after.end);
        if (!this.isPunct('>')) readName();
        if (!this.isPunct('>')) this.fail();
        return this.t.end;
      } else this.fail();
    }
  }

  // ---------------------------------------------------------------- types

  private type(conditional = true): void {
    const word = this.norm(this.t);
    // Operator words such as `mniejsze` are never punctuation in a type.
    if (this.isPunct('<')) return this.signatureType();
    if (word === 'new' || (word === 'abstract' && this.norm(this.peek()) === 'new')) {
      if (word === 'abstract') this.take();
      const next = this.peek();
      // `): nowy<T> {` names a type that happens to be called `nowy`.
      if ((next.value === '(' || next.value === '<') && this.attempt(() => {
        this.take();
        this.signatureType();
      })) return;
    }
    if (word === '(' && this.attempt(() => this.signatureType())) return;
    if (word === '|' || word === '&') this.skip();
    this.typeOperand(conditional);
    while (this.isPunct('|') || this.isPunct('&')) {
      this.skip();
      if (this.isPunct('(') || this.isPunct('<')) this.type(false);
      else this.typeOperand(conditional);
    }
    if (conditional && !this.t.nl && this.is('extends')) {
      // A type introduced with infer is unavailable in the false branch.
      this.scoped(() => {
        this.take();
        const outer = this.inferDepth;
        this.inferDepth = this.depth;
        try {
          this.type(false);
        } finally {
          this.inferDepth = outer;
        }
        this.expect('?');
        this.type();
      });
      this.expect(':');
      this.type();
    }
  }

  /** `<T>(a: T) => T`, after an optional `new`. */
  private signatureType(): void {
    this.scoped(() => {
      this.typeParameters();
      this.parameters();
      this.expect('=>');
      this.type();
    });
  }

  /** `rozszerza` / `implementuj` take names only, so `klucze {` is a type called `klucze`. */
  private heritageType(): void {
    if (this.t.kind !== 'name') this.fail();
    if (!this.typeName()) this.skip();
    while (this.isPunct('.')) {
      this.skip();
      this.skip();
    }
    if (this.startsTypeArguments()) this.typeArguments();
  }

  private typeOperand(conditional: boolean): void {
    const t = this.t;
    const word = this.norm(t);
    const next = this.peek();
    // `klucze is T`: a parameter's name, whatever it spells.
    // A type has to follow, or this is `typeof jest>` with a value of that name.
    if (this.norm(next) === 'is' && !next.nl && this.bound(t) && !/^[>,)\]};|&=?:.<]?$/.test(this.peek(next).value)) {
      this.skip();
      this.take();
      this.type();
      return;
    }
    const assigned = next.kind === 'name' && assignmentOperators.has(this.norm(next)) && this.operatorWord(next);
    // `readonly` only takes arrays and tuples, so `): modyfikator {` names a type.
    // A declared name can start an array or indexed access: klucze[], klucze['id'].
    const array = next.value === '[' && this.bound(t, 'type') && (next.start === t.end || this.peek(next).value === ']');
    const opener = next.value === '{' ? !this.bound(t, 'type') : /^[([`]$/.test(next.value);
    // A declared type before `extends` opens a conditional type.
    const tested = this.bound(t, 'type') && this.norm(next) === 'extends';
    const operand = !next.nl && !assigned && !array && !tested && (next.kind === 'name' || next.kind === 'literal' || opener);
    if ((word === 'keyof' || word === 'unique' || word === 'readonly') && operand) {
      this.take();
      return this.typeOperand(conditional);
    }
    if (word === 'infer' && operand) {
      this.take();
      this.bind(this.t, 'type', this.inferDepth);
      this.skip();
      // `infer U extends C`, unless that `extends` opens a conditional type.
      if (this.is('extends')) {
        this.attempt(() => {
          this.take();
          this.type(false);
          if (conditional && this.isPunct('?')) this.fail();
        });
      }
    } else if (word === 'asserts' && next.kind === 'name' && !next.nl) {
      this.take();
      if (this.bound(this.t)) this.skip();
      else this.typePrimary();
      if (this.is('is') && !this.t.nl) {
        this.take();
        this.type();
      }
    } else {
      this.typePrimary();
      if (this.is('is') && !this.t.nl) {
        this.take();
        this.type();
        return;
      }
    }
    while (this.isPunct('[') && !this.t.nl) {
      this.skip();
      if (!this.isPunct(']')) this.type();
      this.expect(']');
    }
  }

  private typePrimary(): void {
    const t = this.t;
    if (t.kind === 'literal') return this.skip();
    if (t.kind === 'punct') {
      switch (t.value) {
        case '(':
          this.skip();
          this.type();
          return this.expect(')');
        case '[':
          return this.tupleType();
        case '{':
          return this.objectType();
        case '`':
          return this.template(true);
        case '-':
          this.skip();
          return this.skip();
        default:
          this.fail();
      }
    }
    if (t.kind !== 'name') this.fail();
    const word = this.norm(t);
    const next = this.peek();
    if (word === 'typeof' && next.kind === 'name' && !(assignmentOperators.has(this.norm(next)) && this.operatorWord(next))) {
      this.take();
      if (this.is('import')) return this.typePrimary();
      if (this.is('this') || (this.is('undefined') && !this.bound(this.t))) this.take();
      else this.skip();
    } else if (word === 'import' && next.value === '(') {
      this.take();
      this.skip();
      this.type();
      if (this.isPunct(',')) {
        this.skip();
        this.objectLiteral();
        if (this.isPunct(',')) this.skip();
      }
      this.expect(')');
    } else if ((typeKeywords.has(word) || word === 'this') && next.value !== '.' && !this.bound(t, 'type')) {
      this.take();
    } else if (!this.typeName()) this.skip();
    while (this.isPunct('.')) {
      this.skip();
      if (this.isPunct('#')) this.skip();
      this.skip();
    }
    if (this.startsTypeArguments() && !this.t.nl) this.typeArguments();
  }

  private tupleType(): void {
    this.skip();
    while (!this.isPunct(']')) {
      if (this.isPunct('...')) this.skip();
      const next = this.peek();
      if (this.t.kind === 'name' && (next.value === ':' || (next.value === '?' && this.peek(next).value === ':'))) {
        this.skip(); // label
        if (this.isPunct('?')) this.skip();
        this.skip();
      }
      this.type();
      if (this.isPunct('?')) this.skip();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    this.expect(']');
  }

  private startsTypeArguments(): boolean {
    return this.isPunct('<') || this.isPunct('<<');
  }

  private typeArguments(): void {
    // `<<T>(x: T) => T>` opens with what the scanner reads as a shift.
    if (this.isPunct('<<')) this.jump(this.t.start + 1);
    else this.expect('<');
    while (!this.isPunct('>')) {
      this.type();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    if (!this.isPunct('>')) this.fail();
    this.skip();
  }

  private typeParameters(): void {
    if (!this.isPunct('<')) return;
    this.skip();
    while (!this.isPunct('>')) {
      while ((this.is('const') || this.is('in') || this.is('out')) && this.peek().kind === 'name') this.take();
      if (this.t.kind !== 'name') this.fail();
      this.bind(this.t, 'type');
      this.skip();
      if (this.is('extends')) {
        this.take();
        this.type();
      }
      if (this.eat('=')) this.type();
      if (!this.isPunct(',')) break;
      this.skip();
    }
    if (!this.isPunct('>')) this.fail();
    this.skip();
  }

  private objectType(): void {
    this.expect('{');
    while (!this.isPunct('}')) {
      if (this.isPunct(';') || this.isPunct(',')) this.skip();
      else this.typeMember();
    }
    this.skip();
  }

  private typeMember(): void {
    if (this.isPunct('+') || this.isPunct('-')) this.skip();
    if (this.is('readonly') && !/^[(:?;,}<]?$/.test(this.peek().value)) this.take();
    const word = this.t.kind === 'punct' ? this.t.value : this.norm(this.t) === 'new' ? 'new' : this.t.value;
    const next = this.peek();
    if (word === '[') {
      const second = this.peek(next);
      if (next.kind === 'name' && this.norm(second) === 'in') return this.mappedType();
      if (next.kind === 'name' && second.value === ':') return this.indexSignature();
    } else if (word === '(' || word === '<') return this.signature();
    else if (word === 'new' && (next.value === '(' || next.value === '<')) {
      this.take();
      return this.signature();
    } else if ((this.is('get') || this.is('set')) && !next.nl && !/^[(:?;,}<]?$/.test(next.value)) this.take();
    this.propertyKey();
    if (this.isPunct('?')) this.skip();
    if (this.isPunct('(') || this.isPunct('<')) this.signature();
    else if (this.isPunct(':')) {
      this.skip();
      this.type();
    }
  }

  private signature(): void {
    this.scoped(() => {
      this.typeParameters();
      this.parameters();
      if (this.isPunct(':')) {
        this.skip();
        this.type();
      }
    });
  }

  private mappedType(): void {
    this.scoped(() => {
      this.skip(); // [
      this.bind(this.t, 'type');
      this.skip();
      this.take(); // in
      this.type();
      if (this.is('as')) {
        this.take();
        this.type();
      }
      this.expect(']');
      if (this.isPunct('+') || this.isPunct('-')) this.skip();
      if (this.isPunct('?')) this.skip();
      if (this.isPunct(':')) {
        this.skip();
        this.type();
      }
    });
  }
}

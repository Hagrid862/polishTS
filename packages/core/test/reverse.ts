/**
 * Test oracle: TypeScript → PolishTS. It knows nothing about the translator;
 * the keyword positions come from Babel's AST of the original file.
 */
import { parse, type ParserOptions } from '@babel/parser';
import { TYPE_NAMES } from '../src/dictionary.js';

export function parseTs(code: string, jsx: boolean): any {
  const plugins = ['typescript', 'decorators-legacy', 'decoratorAutoAccessors', 'deferredImportEvaluation', ...(jsx ? ['jsx'] : [])];
  return parse(code, { sourceType: 'module', plugins: plugins as NonNullable<ParserOptions['plugins']>, tokens: true });
}

/** A comparable form of an AST: positions, comments and formatting details removed. */
export function shape(ast: any): string {
  const drop = new Set(['start', 'end', 'loc', 'range', 'extra', 'comments', 'tokens', 'leadingComments', 'trailingComments', 'innerComments', 'errors']);
  return JSON.stringify(ast.program, (key, value) => (drop.has(key) ? undefined : typeof value === 'bigint' ? `${value}n` : value));
}

const typeKeywords: Record<string, string[]> = {
  TSNumberKeyword: ['liczba'], TSStringKeyword: ['ciąg', 'łańcuch'], TSBooleanKeyword: ['logiczna'], TSAnyKeyword: ['dowolny'],
  TSUnknownKeyword: ['nieznany'], TSVoidKeyword: ['nic'], TSNeverKeyword: ['nigdy'], TSObjectKeyword: ['obiekt'],
  TSBigIntKeyword: ['duża_liczba'], TSNullKeyword: ['pustka'], TSUndefinedKeyword: ['nieokreślony'], TSThisType: ['ten'],
  TSIntrinsicKeyword: ['wbudowany'],
};
const operators: Record<string, string> = {
  '&&': 'i', '||': 'lub', '??': 'podwójne_pytajnik', '!': 'nie', '===': 'równa', '!==': 'różne', '<': 'mniejsze', '>': 'większe',
  '<=': 'mniejsze_równe', '>=': 'większe_równe', '=': 'przypisz', '+=': 'plus_równa', '-=': 'minus_równa', '*=': 'razy_równa',
  '/=': 'podziel_równo', '%=': 'modulo_równa', typeof: 'rodzaj', delete: 'usuń', void: 'nic', instanceof: 'instancja', in: 'w',
};
const typeNames = new Map(Object.entries(TYPE_NAMES).map(([polish, english]) => [english, polish]));
const modifiers: Record<string, string[]> = {
  public: ['publiczny', 'publiczne'], private: ['prywatny', 'prywatne'], protected: ['chroniony', 'chronione'], static: ['statyczny'],
  abstract: ['abstrakcyjna'], readonly: ['modyfikator', 'tylko_czytelny'], async: ['asynchroniczna'],
  declare: ['zadeklaruj'], override: ['nadpisuje'], accessor: ['akcesor'], get: ['pobieracz'], set: ['ustawiacz'],
};

export function toPolish(code: string, jsx: boolean): { polish: string; replaced: number } {
  const ast = parseTs(code, jsx);
  const tokens: any[] = ast.tokens.filter((t: any) => typeof t.type === 'object' && !/Comment/.test(t.type.label));
  const replacements = new Map<number, { end: number; text: string }>();
  let counter = 0;
  // A file that declares one of these names keeps it, so it is left alone here too.
  const owns = (name: string): boolean => new RegExp(`\\b(?:type|interface|class|enum|namespace|function|const|let|var|infer)\\s+${name}\\b|\\bimport\\b[^;'"]*\\b${name}\\b|[<,]\\s*${name}\\s*(?:extends\\b|[,>=])`).test(code);
  const builtin = (name: any, typeArguments: unknown): void => {
    if (typeArguments && name?.type === 'Identifier' && typeNames.has(name.name) && !owns(typeNames.get(name.name)!) && !owns(name.name)) {
      put(tokens[firstAt(name.start)], typeNames.get(name.name)!);
    }
  };

  const text = (t: any): string => code.slice(t.start, t.end);
  const firstAt = (position: number): number => {
    let low = 0, high = tokens.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (tokens[middle].start < position) low = middle + 1;
      else high = middle;
    }
    return low;
  };
  const find = (word: string, from: number, to: number): any => {
    for (let i = firstAt(from); i < tokens.length && tokens[i].start < to; i++) if (text(tokens[i]) === word) return tokens[i];
    return undefined;
  };
  const put = (token: any, ...choices: string[]): void => {
    if (token && !replacements.has(token.start)) replacements.set(token.start, { end: token.end, text: choices[counter++ % choices.length]! });
  };
  const word = (w: string, from: number, to: number, ...choices: string[]): void => put(find(w, from, to), ...choices);
  const operator = (op: string, from: number, to: number): void => {
    if (!operators[op]) return;
    if (op[0] === '>' && op.length > 1) {
      // Babel splits `>=` into two tokens in some positions.
      const first = find('>', from, to);
      if (first && code.startsWith(op, first.start)) return put({ start: first.start, end: first.start + op.length }, operators[op]!);
    }
    word(op, from, to, operators[op]!);
  };
  const modifierWords = (from: number, to: number): void => {
    for (let i = firstAt(from); i < tokens.length && tokens[i].start < to; i++) {
      const value = text(tokens[i]);
      if (Object.hasOwn(modifiers, value)) put(tokens[i], ...modifiers[value]!);
    }
  };
  const specifierAs = (node: any, after: number = node.start): void => word('as', after, node.end, 'jako');
  const heritage = (node: any, list: any[] | undefined, w: string, polish: string): void => {
    if (!list?.length) return;
    const before = tokens[firstAt(list[0].start) - 1];
    if (before && text(before) === w) put(before, polish);
  };

  function visit(node: any, parent: any, key: string): void {
    const { start, end, type } = node;
    if (Object.hasOwn(typeKeywords, type)) put(tokens[firstAt(start)], ...typeKeywords[type]!);
    if (node.declare === true && /^(?:VariableDeclaration|TSDeclareFunction|ClassDeclaration|TSTypeAliasDeclaration|TSInterfaceDeclaration|TSEnumDeclaration|TSModuleDeclaration)$/.test(type)) {
      word('declare', start, end, 'zadeklaruj');
    }
    switch (type) {
      case 'VariableDeclaration':
        if (node.kind === 'const') word('const', start, end, 'stała');
        if (node.kind === 'let') word('let', start, end, 'zmienna');
        if (node.kind === 'var') word('var', start, end, 'zmienna_funkcyjna', 'var');
        if (node.kind === 'using' || node.kind === 'await using') {
          word('await', start, end, 'oczekuj');
          word('using', start, end, 'używając');
        }
        break;
      case 'TSModuleDeclaration': {
        const until = node.body?.start ?? end;
        word('namespace', start, node.id.start, 'przestrzeń_nazw');
        word('module', start, node.id.start, 'moduł');
        if (node.kind === 'global') word('global', start, until, 'globalny');
        break;
      }
      case 'Super': put(tokens[firstAt(start)], 'nadklasa'); break;
      case 'YieldExpression': word('yield', start, end, 'wydaj'); break;
      case 'DebuggerStatement': word('debugger', start, end, 'debuguj'); break;
      case 'MetaProperty':
        if (node.meta.name === 'new') {
          word('new', start, end, 'nowy');
          word('target', start, end, 'cel');
        } else word('import', start, end, 'importuj');
        break;
      case 'CallExpression': case 'OptionalCallExpression': case 'MemberExpression': {
        const target = node.callee ?? node.object;
        if (target?.type === 'Identifier' && target.name === 'require' && !owns('require')) put(tokens[firstAt(target.start)], 'wymagaj');
        break;
      }
      case 'TSTypeReference': builtin(node.typeName, node.typeParameters); break;
      case 'TSExpressionWithTypeArguments': builtin(node.expression, node.typeParameters); break;
      case 'TSTypePredicate':
        if (node.asserts) word('asserts', start, end, 'zapewnia');
        if (node.typeAnnotation) word('is', node.parameterName.end, node.typeAnnotation.typeAnnotation.start, 'jest');
        break;
      case 'TSInferType': put(tokens[firstAt(start)], 'wywnioskuj'); break;
      case 'VariableDeclarator':
        if (node.init) operator('=', node.id.end, node.init.start);
        break;
      case 'AssignmentPattern':
        operator('=', node.left.end, node.right.start);
        break;
      case 'FunctionDeclaration': case 'FunctionExpression': case 'TSDeclareFunction': {
        const until = node.id?.start ?? node.params[0]?.start ?? node.body?.start ?? end;
        // Object and class methods are not functions with a keyword.
        if (node.async) word('async', start, until, 'asynchroniczna');
        word('function', start, until, 'funkcja');
        break;
      }
      case 'ArrowFunctionExpression':
        if (node.async) word('async', start, node.body.start, 'asynchroniczna');
        break;
      case 'ClassDeclaration': case 'ClassExpression': {
        const from = node.decorators?.at(-1)?.end ?? start;
        word('abstract', from, node.id?.start ?? node.body.start, 'abstrakcyjna');
        word('class', from, node.id?.start ?? node.body.start, 'klasa');
        if (node.superClass) heritage(node, [node.superClass], 'extends', 'rozszerza');
        heritage(node, node.implements, 'implements', 'implementuj');
        break;
      }
      case 'ClassMethod': case 'ClassProperty': case 'ClassPrivateMethod': case 'ClassPrivateProperty':
      case 'TSDeclareMethod': case 'ClassAccessorProperty':
        modifierWords(node.decorators?.at(-1)?.end ?? start, node.key.start);
        if (node.kind === 'constructor') word('constructor', node.key.start, node.key.end, 'konstruktor');
        if (node.value) operator('=', node.key.end, node.value.start);
        break;
      case 'ObjectMethod':
        if (node.async) word('async', start, node.key.start, 'asynchroniczna');
        if (node.kind !== 'method') word(node.kind, start, node.key.start, node.kind === 'get' ? 'pobieracz' : 'ustawiacz');
        break;
      case 'TSMethodSignature':
        if (node.kind !== 'method') word(node.kind, start, node.key.start, node.kind === 'get' ? 'pobieracz' : 'ustawiacz');
        break;
      case 'TSParameterProperty':
        modifierWords(node.decorators?.at(-1)?.end ?? start, node.parameter.start);
        break;
      case 'IfStatement':
        word('if', start, end, 'jeżeli');
        if (node.alternate) word('else', node.consequent.end, node.alternate.start, 'inaczej');
        break;
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement':
        word('for', start, end, 'dla');
        if (node.await) word('await', start, node.left.start, 'oczekuj');
        if (type === 'ForInStatement') word('in', node.left.end, node.right.start, 'w');
        if (type === 'ForOfStatement') word('of', node.left.end, node.right.start, 'spośród');
        break;
      case 'WhileStatement': word('while', start, end, 'dopóki'); break;
      case 'DoWhileStatement':
        word('do', start, end, 'zrób');
        word('while', node.body.end, node.test.start, 'dopóki');
        break;
      case 'BreakStatement': word('break', start, end, 'przerwij'); break;
      case 'ContinueStatement': word('continue', start, end, 'kontynuuj'); break;
      case 'ReturnStatement': word('return', start, end, 'zwróć'); break;
      case 'ThrowStatement': word('throw', start, end, 'rzuć'); break;
      case 'SwitchStatement': word('switch', start, end, 'przełącz'); break;
      case 'SwitchCase':
        word(node.test ? 'case' : 'default', start, end, node.test ? 'przypadku' : 'domyślny');
        break;
      case 'TryStatement':
        word('try', start, end, 'spróbuj');
        if (node.finalizer) word('finally', node.handler?.end ?? node.block.end, node.finalizer.start, 'na_koniec');
        break;
      case 'CatchClause': word('catch', start, end, 'złap'); break;
      case 'NewExpression': word('new', start, end, 'nowy', 'nowa'); break;
      case 'TSConstructorType': case 'TSConstructSignatureDeclaration':
        word('abstract', start, end, 'abstrakcyjna');
        word('new', start, end, 'nowy');
        break;
      case 'UnaryExpression': operator(node.operator, start, node.argument.start); break;
      case 'BinaryExpression': case 'LogicalExpression':
        operator(node.operator, node.left.end, node.right.start);
        break;
      case 'AssignmentExpression': operator(node.operator, node.left.end, node.right.start); break;
      case 'OptionalMemberExpression': case 'OptionalCallExpression':
        if (node.optional) word('?.', (node.object ?? node.callee).end, end, 'pytajnik_kropka');
        break;
      case 'ThisExpression': put(tokens[firstAt(start)], 'ten'); break;
      case 'Identifier':
        // Only typed `this:` has a Polish spelling. Bare `ten` binds a normal parameter.
        if (node.name === 'this' && node.typeAnnotation && parent.params?.includes(node)) put(tokens[firstAt(start)], 'ten');
        // A reference to `undefined`, as opposed to a property or binding of that name.
        if (node.name === 'undefined' && !['key', 'property', 'id', 'params', 'local', 'imported', 'exported', 'left', 'right'].includes(key)
          && !(parent.type === 'ObjectProperty' && parent.shorthand)) put(tokens[firstAt(start)], 'nieokreślony');
        break;
      case 'BooleanLiteral': put(tokens[firstAt(start)], node.value ? 'prawda' : 'fałsz'); break;
      case 'NullLiteral': put(tokens[firstAt(start)], 'pustka'); break;
      case 'AwaitExpression': word('await', start, end, 'oczekuj'); break;
      case 'ImportDeclaration':
        word('import', start, end, 'importuj');
        if (node.importKind === 'type') word('type', start, node.specifiers[0]?.start ?? node.source.start, 'typ');
        if (node.specifiers.length) word('from', node.specifiers.at(-1).end, node.source.start, 'z');
        if (node.phase === 'defer') word('defer', start, node.specifiers[0].start, 'odroczony');
        if (node.attributes?.length) word('with', node.source.end, end, 'wraz_z');
        break;
      case 'TSImportEqualsDeclaration':
        word('export', start, node.id.start, 'eksportuj');
        word('import', start, node.id.start, 'importuj');
        if (node.importKind === 'type') word('type', start, node.id.start, 'typ');
        operator('=', node.id.end, node.moduleReference.start);
        if (node.moduleReference.type === 'TSExternalModuleReference') word('require', node.moduleReference.start, end, 'wymagaj');
        break;
      case 'ImportSpecifier':
        if (node.importKind === 'type') word('type', start, node.imported.start, 'typ');
        if (node.local.start !== node.imported.start) specifierAs(node, node.imported.end);
        break;
      case 'ExportSpecifier':
        if (node.exportKind === 'type') word('type', start, node.local.start, 'typ');
        if (node.local.start !== node.exported.start) specifierAs(node, node.local.end);
        break;
      case 'ImportNamespaceSpecifier': case 'ExportNamespaceSpecifier': specifierAs(node); break;
      case 'ExportNamedDeclaration': case 'ExportAllDeclaration':
        word('export', start, end, 'eksportuj');
        if (!node.declaration) {
          if (node.exportKind === 'type') word('type', start, node.specifiers?.[0]?.start ?? node.source.start, 'typ');
          if (node.type === 'ExportAllDeclaration') word('as', start, node.source.start, 'jako');
          if (node.source) word('from', node.specifiers?.at(-1)?.end ?? start, node.source.start, 'z');
        }
        break;
      case 'ExportDefaultDeclaration':
        word('export', start, end, 'eksportuj');
        word('default', start, node.declaration.start, 'domyślny');
        break;
      case 'TSExportAssignment':
        word('export', start, end, 'eksportuj');
        operator('=', start, node.expression.start);
        break;
      case 'TSNamespaceExportDeclaration':
        word('export', start, end, 'eksportuj');
        word('as', start, node.id.start, 'jako');
        word('namespace', start, node.id.start, 'przestrzeń_nazw');
        break;
      case 'TSTypeAliasDeclaration':
        word('type', start, node.id.start, 'typ');
        operator('=', node.typeParameters?.end ?? node.id.end, node.typeAnnotation.start);
        break;
      case 'TSInterfaceDeclaration':
        word('interface', start, node.id.start, 'interfejs');
        heritage(node, node.extends, 'extends', 'rozszerza');
        break;
      case 'TSEnumDeclaration':
        word('const', start, node.id.start, 'stała');
        word('enum', start, node.id.start, 'enumeracja', 'wyliczenie');
        break;
      case 'TSEnumMember':
        if (node.initializer) operator('=', node.id.end, node.initializer.start);
        break;
      case 'TSTypeParameter':
        if (node.in) word('in', start, end, 'w');
        if (node.out) word('out', start, end, 'wyjściowy');
        if (node.constraint) heritage(node, [node.constraint], 'extends', 'rozszerza');
        if (node.default) operator('=', node.constraint?.end ?? start, node.default.start);
        break;
      case 'TSConditionalType': word('extends', node.checkType.end, node.extendsType.start, 'rozszerza'); break;
      case 'TSAsExpression':
        word('as', node.expression.end, node.typeAnnotation.start, 'jako');
        if (node.typeAnnotation.typeName?.name === 'const') word('const', node.typeAnnotation.start, end, 'stała');
        break;
      case 'TSSatisfiesExpression': word('satisfies', node.expression.end, end, 'spełnia'); break;
      case 'TSTypeOperator':
        if (node.operator === 'keyof') put(tokens[firstAt(start)], 'klucze', 'narzędzie');
        if (node.operator === 'readonly') put(tokens[firstAt(start)], 'modyfikator', 'tylko_czytelny');
        if (node.operator === 'unique') put(tokens[firstAt(start)], 'unikalny');
        break;
      case 'TSTypeQuery': put(tokens[firstAt(start)], 'rodzaj'); break;
      case 'TSPropertySignature': case 'TSIndexSignature':
        if (node.readonly) word('readonly', start, node.key?.start ?? node.parameters[0].start, 'modyfikator', 'tylko_czytelny');
        if (node.static) word('static', start, end, 'statyczny');
        break;
      case 'TSMappedType':
        if (node.readonly) word('readonly', start, node.key?.start ?? node.typeParameter.start, 'modyfikator');
        if (node.nameType) word('as', (node.constraint ?? node.typeParameter).end, node.nameType.start, 'jako');
        break;
    }
    for (const childKey of Object.keys(node)) {
      if (childKey === 'extra' || childKey === 'loc' || childKey.endsWith('Comments')) continue;
      const child = node[childKey];
      for (const item of Array.isArray(child) ? child : [child]) if (item && typeof item.type === 'string') visit(item, node, childKey);
    }
  }
  visit(ast.program, ast, 'program');

  let polish = '';
  let copied = 0;
  for (const [start, { end, text: value }] of [...replacements].sort((a, b) => a[0] - b[0])) {
    const glued = /[\p{ID_Continue}$]/u;
    polish += code.slice(copied, start) + (glued.test(code[start - 1] ?? '') || code[start - 1] === '?' ? ' ' : '') + value
      + (glued.test(code[end] ?? '') || /[?!=]/.test(code[end] ?? '') ? ' ' : '');
    // An operator written without spaces still needs them around a word.
    copied = end;
  }
  return { polish: polish + code.slice(copied), replaced: replacements.size };
}

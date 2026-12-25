# PolishTS language contract 0.5

Polish translation: [`LANGUAGE_SPEC.pl.md`](LANGUAGE_SPEC.pl.md). This document describes the vocabulary currently present in `src/dictionary.ts` and the behavior implemented by the lexer, translator, and parser. “Dictionary entry” does not mean “unconditional replacement”: translation depends on the grammatical position of the word.

## 1. Processing model

The implementation runs these stages:

1. `translate(source)` runs a recursive descent pass over the source. It follows the grammar of TypeScript (and TSX) spelled with either English or Polish keywords, and records which words stand in a keyword position: statement, expression operator, type, or module clause. Member names, binding names, labels, comments, literals, JSX tag and attribute names and JSX text are never in a keyword position. The pass builds no tree and reports no errors; the scanner reads regular expressions, templates and JSX text only when the grammar calls for them.
2. The recorded words are replaced using `DICTIONARY`. Every other character is copied unchanged, and an output-offset-to-source-offset table is created.
3. Babel parses the translated text as a TypeScript module. `jsx: true` enables JSX; legacy decorators are enabled in both modes. All syntax errors come from this step.
4. Babel generator emits formatted source code with comments enabled.

Words decide positions, not their neighbours. TypeScript spellings keep working and can be mixed with Polish ones.

## 2. Supported input modes and parser

| Input/use | JSX parser | Intended output |
| --- | --- | --- |
| `transpile(source)` | Disabled | TypeScript text |
| `transpile(source, { jsx: true })` | Enabled | TypeScript text preserving JSX |
| CLI `.plts` | Disabled unless `--tsx` | `.ts` |
| CLI `.pltsx` | Enabled automatically | `.tsx` |
| CLI `--tsx` | Enabled | `.tsx` by default for file input |
| CLI `--project` | Enabled per `.pltsx` extension | Mirrors configured project inputs into `pltsxGenerated/` by default |

The bundled parser is `@babel/parser` resolved by the package lock. It uses Babel's `typescript`, `decorators-legacy`, `decoratorAutoAccessors` and `deferredImportEvaluation` plugins; TSX additionally uses `jsx`. The public `ParserAdapter` lets a caller replace the parser function. Its `version` property is informational; the implementation does not enforce a TypeScript grammar version or configure TypeScript compiler options.

The grammar therefore follows the selected Babel parser release. Type checking and target/compiler compatibility are separate checks performed by TypeScript (`tsc`).

## 3. Translation vocabulary

This table is generated from the current implementation dictionary. The context column summarizes the implemented behavior; it is not a promise that every syntactic position is recognized.

| Input token(s) | Output token(s) | Current context / notes |
| --- | --- | --- |
| `stała` | `const` | Variable declaration keyword |
| `zmienna` | `let` | Variable declaration keyword |
| `var` | `var` | No-op entry |
| `liczba` | `number` | Type position |
| `ciąg`, `łańcuch` | `string` | Type position |
| `logiczna` | `boolean` | Type position |
| `dowolny` | `any` | Type position |
| `nieznany` | `unknown` | Type position |
| `nic` | `void` | Type position; `void` operator in an expression |
| `nigdy` | `never` | Type position |
| `obiekt` | `object` | Type position |
| `symbol` | `symbol` | No spelling change |
| `duża_liczba` | `bigint` | Type position |
| `prawda`, `fałsz` | `true`, `false` | Literal or literal type, unless declared as a name |
| `nieokreślony` | `undefined` | Value or type, unless declared as a name |
| `i` | `&&` | Where a binary operator goes |
| `lub` | `||` | Where a binary operator goes |
| `nie` | `!` | Prefix operator, in front of an operand |
| `równa`, `różne` | `===`, `!==` | Where a binary operator goes |
| `mniejsze`, `większe` | `<`, `>` | Where a binary operator goes; never a generic delimiter |
| `mniejsze_równe`, `większe_równe` | `<=`, `>=` | Where a binary operator goes |
| `przypisz` | `=` | Assignment token |
| `plus_równa`, `minus_równa`, `razy_równa` | `+=`, `-=`, `*=` | Compound assignment tokens |
| `podziel_równo`, `modulo_równa` | `/=`, `%=` | Compound assignment tokens |
| `pytajnik_kropka`, `podwójne_pytajnik` | `?.`, `??` | Optional chaining/nullish coalescing tokens |
| `jeżeli`, `inaczej` | `if`, `else` | Start of a statement; `inaczej` after its `if` |
| `dla`, `dopóki`, `zrób` | `for`, `while`, `do` | Start of a statement |
| `przerwij`, `kontynuuj`, `zwróć` | `break`, `continue`, `return` | Start of a statement |
| `przypadku` | `case` | Switch label keyword |
| `domyślny` | `default` | Switch label, or after `eksportuj` |
| `funkcja` | `function` | Function declaration or expression |
| `asynchroniczna`, `oczekuj` | `async`, `await` | Dictionary entries; use/test in ordinary TS positions |
| `klasa` | `class` | Class declaration or expression |
| `rozszerza` | `extends` | Dictionary entry; class/type context is parsed by Babel |
| `implementuj` | `implements` | Class declaration modifier |
| `konstruktor` | `constructor` | Name of a class member followed by `(` |
| `modyfikator`, `tylko_czytelny` | `readonly` | Modifier tokens |
| `publiczny`, `publiczne` | `public` | Modifier tokens |
| `prywatny`, `prywatne` | `private` | Modifier tokens |
| `chroniony`, `chronione` | `protected` | Modifier tokens |
| `statyczny`, `abstrakcyjna` | `static`, `abstract` | Modifier tokens |
| `ten`, `rodzaj`, `instancja` | `this`, `typeof`, `instanceof` | `this` as a value, a type, or a first `this:` parameter |
| `interfejs`, `typ` | `interface`, `type` | Declaration |
| `enumeracja`, `wyliczenie` | `enum` | Declaration |
| `importuj`, `eksportuj` | `import`, `export` | Module statement |
| `domyślny_eksport` | `export default` | Multi-token replacement |
| `jako` | `as` | Alias/type assertion token |
| `z` | `from` | Module clause, between the names and the module string |
| `narzędzie`, `klucze` | `keyof` | Type operator |
| `spełnia` | `satisfies` | TypeScript `satisfies` token |
| `spróbuj`, `złap`, `na_koniec`, `rzuć` | `try`, `catch`, `finally`, `throw` | Start of a statement |
| `zmienna_funkcyjna` | `var` | Variable declaration keyword |
| `w` | `in` | Where a binary operator goes, in `for (… w …)`, mapped types and `<w T>` variance |
| `spośród` | `of` | In a `for` head |
| `nadklasa` | `super` | Before `(`, `.` or `[`, unless declared as a name |
| `nadpisuje`, `akcesor`, `pobieracz`, `ustawiacz` | `override`, `accessor`, `get`, `set` | Member modifiers and accessors |
| `nowy.cel` | `new.target` | `cel` only after `nowy.`; `importuj.meta` keeps `meta` |
| `wydaj` | `yield` | Including a bare `wydaj;` and `wydaj*` |
| `używając` | `using` | Also `oczekuj używając` |
| `debuguj` | `debugger` | A statement of its own; `debuguj()` stays a call |
| `wraz_z`, `z_asercją` | `with`, `assert` | Import attributes; `wraz_z (o)` is the `with` statement |
| `odroczony` | `defer` | `importuj odroczony * jako …` |
| `wymagaj` | `require` | `wymagaj(…)` / `wymagaj.x`, unless declared as a name |
| `zadeklaruj` | `declare` | In front of a declaration |
| `przestrzeń_nazw`, `moduł`, `globalny` | `namespace`, `module`, `global` | Declarations |
| `jest`, `zapewnia` | `is`, `asserts` | Type predicates |
| `wywnioskuj`, `unikalny` | `infer`, `unique` | Type operators |
| `wyjściowy` | `out` | Type parameter variance |
| `wbudowany` | `intrinsic` | Type position |

### Built-in generic types

Translated only where a type is expected, only in front of `<`, and only when the file does not declare or import the name itself. So a global `interface Parametry` or an imported `Rekord` keeps its name.

| PolishTS | TypeScript |
| --- | --- |
| `Częściowy<…>` | `Partial<…>` |
| `Wymagany<…>` | `Required<…>` |
| `TylkoDoOdczytu<…>` | `Readonly<…>` |
| `Wybrane<…>` | `Pick<…>` |
| `Pomiń<…>` | `Omit<…>` |
| `Rekord<…>` | `Record<…>` |
| `Wyklucz<…>` | `Exclude<…>` |
| `Wyodrębnij<…>` | `Extract<…>` |
| `NiePusty<…>` | `NonNullable<…>` |
| `TypZwracany<…>` | `ReturnType<…>` |
| `Parametry<…>` | `Parameters<…>` |
| `ParametryKonstruktora<…>` | `ConstructorParameters<…>` |
| `TypInstancji<…>` | `InstanceType<…>` |
| `TypParametruTen<…>` | `ThisParameterType<…>` |
| `BezParametruTen<…>` | `OmitThisParameter<…>` |
| `TypTen<…>` | `ThisType<…>` |
| `WielkimiLiterami<…>` | `Uppercase<…>` |
| `MałymiLiterami<…>` | `Lowercase<…>` |
| `ZWielkiejLitery<…>` | `Capitalize<…>` |
| `ZMałejLitery<…>` | `Uncapitalize<…>` |
| `Oczekiwany<…>` | `Awaited<…>` |
| `BezWnioskowania<…>` | `NoInfer<…>` |
| `Obietnica<…>` | `Promise<…>` |
| `Tablica<…>` | `Array<…>` |
| `TablicaTylkoDoOdczytu<…>` | `ReadonlyArray<…>` |


## 4. Names, literals, comments, and JSX

### Names

A dictionary word used as a name is preserved:

- Member names are always preserved: object, class, interface and type literal members, enum members, anything after `.` or `?.`, import and export specifier names, JSX tags and attributes.
- Binding names are always preserved: variables, functions, classes, types, type parameters, parameters, patterns, imports and labels.
- A reference is translated unless the grammar or a declaration says it is a name. Declarations are followed by scope, with values and types kept apart.

Some programs can be read both ways. These rules settle them:

- A declared name wins over the value, type or operator it spells: after `stała prawda = 1`, `prawda` in that scope is the variable, and after `typ liczba = string`, `: liczba` is that type.
- A declared `nie`, `rodzaj`, `usuń`, `nowy`, `oczekuj`, `funkcja` and the like is still an operator or keyword when a plain name or literal follows it (`nie x`), and a name otherwise (`nie(x)`, `nie - 1`). Without a declaration, `nie(x)` means `!(x)`.
- A statement keyword followed by `=`, `.`, `,`, `)` and similar is a variable (`zwróć = 1`). Followed by `(` it is a name only if declared.
- A binary word at the start of a line is an operator only if an operand follows on the same line (`i b`); `i++` and `i = 0` are statements about `i`.
- As in TypeScript, `new()` inside a type literal or interface is a construct signature, so `nowy()` there is too. In a class or object, `nowy()` is a method name.
- A first parameter `ten:` of a function (not an arrow function) is TypeScript's `this` parameter. Bare `ten` names a regular parameter. Use `this` for an untyped receiver. In a class, `konstruktor(` is the constructor.

### Comments and literals

Line comments, block comments, single-quoted strings, and double-quoted strings are lexed as opaque tokens and copied. Escapes in quoted strings are scanned so that escaped quotes do not end the token early. The grammar decides whether `/` begins a regular expression or a division; regular expressions are copied.

Template text is protected; code inside `${...}` interpolations is translated like any other code.

### JSX

JSX is available only when the parser is explicitly in JSX mode. The CLI selects this mode for `.pltsx` and `--tsx`; library callers use `{ jsx: true }`. Tag names, attribute names, attribute strings and child text are never translated; code inside `{ ... }` is. `translate(source)` called without a `jsx` option detects elements itself.

PolishTS preserves JSX for the downstream TypeScript/React toolchain. It does not lower JSX to `React.createElement`. TypeScript's `jsx` option (`react-jsx`, `react`, or `preserve`) is configured by the consuming project.

## 5. TypeScript syntax and pass-through

The translator changes only dictionary words in keyword positions. Babel then parses the result as TypeScript (and optionally JSX). The tests translate real TypeScript into Polish keywords and back and require an identical AST; this is broad coverage, not proof of support for every TypeScript form.

There is no configured “TypeScript language version” option: the selected Babel parser release controls parser grammar. The library's `ParserAdapter` can replace the parse function, but no parser/TypeScript version negotiation is performed.

## 6. Diagnostics and output

`TranspileError` exposes `kind: 'parse' | 'transform'`, a message, an optional one-based `location`, and the parser/generator failure in `cause`. Parse positions are converted from translated text offsets to the original source with a token-offset table. The translator does not currently emit source-map files.

Babel generator can normalize whitespace, semicolons, and line wrapping. The output is TypeScript/TSX source, not JavaScript. PolishTS does not type-check, resolve imports, execute code, or bundle a project.

## 7. Grammar versioning

`LANGUAGE_VERSION` is exported by the package and currently equals `0.5`. It versions the documented Polish vocabulary/behavior, not the npm package or the Babel/TypeScript parser. Version 0.5 adds Polish forms for the remaining TypeScript keywords and contextual words (table above) and for the built-in generic types. Version 0.4 adds `nowy`, `nowa` (`new`), `usuń` (`delete`), `przełącz` (`switch`), `pustka` (`null`) and translation inside template interpolations. Every stable vocabulary change should update this document, its Polish counterpart, tests, and `LANGUAGE_VERSION` when the contract version changes.

## What stays in English

- `package` — a reserved word with no syntax behind it; there is nothing to translate.
- `arguments`, `eval`, `meta` (in `importuj.meta`) — built-in names rather than keywords (`meta` is the same word in Polish).
- A bare `require` (`rodzaj require`): `wymagaj` is only read before `(` or `.`.
- Directive strings such as `"use strict"` and comment pragmas such as `// @ts-ignore` — the tools match them literally.
- Member names of built-in and library APIs; translating those is the job of the wrapper packages, not of the language.

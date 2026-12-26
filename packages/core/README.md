# PolishTS

> The original PolishTS was written by **Mateusz Cichosz** ([@ressca](https://github.com/ressca)): [ressca/polishTS](https://github.com/ressca/polishTS). This is a fork.

<p align="center"><img src="assets/plts-logo.svg" alt="PolishTS PLTS logo" width="112" /></p>


**PolishTS** is a source-to-source translator for a Polish-keyword subset of TypeScript. It reads `.plts` files and emits `.ts` files. In TSX mode it reads `.pltsx` and emits `.tsx`. It does not emit JavaScript, type-check programs, or replace `tsc`, React, or a bundler.

The current language contract is **0.5** (`LANGUAGE_SPEC.md`; Polish translation: [`LANGUAGE_SPEC.pl.md`](LANGUAGE_SPEC.pl.md)). This release uses a recursive descent pass that translates words by their grammatical position, Babel's TypeScript parser, and Babel's code generator. Parser errors are mapped back to positions in the original source. The translator is not a TypeScript AST-to-AST translator; see the documented limitations before adopting it for a large codebase.

- Polish documentation: [`README.pl.md`](README.pl.md)
- Language and dictionary contract: [`LANGUAGE_SPEC.md`](LANGUAGE_SPEC.md)

## New in 0.5

- Polish forms for the remaining keywords: `nadklasa`, `w`, `spośród`, `wydaj`, `pobieracz`, `ustawiacz`, `zadeklaruj`, `przestrzeń_nazw`, `moduł`, `jest`, `wywnioskuj` and more (table below).
- Polish built-in generic types: `Częściowy<T>`, `Rekord<K, V>`, `Obietnica<T>`, `Tablica<T>`, …

## New in 0.4

- Words inside `${...}` are translated.
- Source maps: `transpileWithMap`.
- `plts --project --watch`.
- New words: `nowy`, `nowa` (`new`), `usuń` (`delete`), `przełącz` (`switch`), `pustka` (`null`).

## Requirements

- Node.js `>=18` for the `@polishts/core` package and CLI.
- The React/Vite starter uses Vite 8 and therefore needs Node.js 20.19+ or 22.12+.
- The parser accepts the TypeScript syntax supported by the resolved `@babel/parser` version. Babel parser compatibility is not the same as TypeScript compiler compatibility; use `tsc` to type-check generated files.

## Install and use the CLI

> Not published to npm yet; use it from this repository.

```sh
npm install @polishts/core

plts src/program.plts                 # writes ./program.ts
plts src/program.plts --out out.ts    # writes the selected output path
plts src/program.plts --print         # writes TypeScript to stdout
cat src/program.plts | plts --stdin   # reads source from stdin
plts --project                        # translates every configured project source
plts --help
```

The default output is written to the current working directory, using the input basename. `.pltsx` automatically enables JSX parsing and selects a `.tsx` output. Use `--tsx` to enable the same mode for another input filename:

```sh
plts src/App.pltsx                     # writes ./App.tsx
plts src/App.plts --tsx --out App.tsx
```

`--stdin` and `--print` write generated code to stdout. File mode reports the output path. Errors are written to stderr and return a non-zero exit status.

### Translate a project

Run `plts --project` from the project root to discover every `.plts` and `.pltsx` file under the configured input paths. By default, PolishTS scans `src/` and writes a mirrored project tree to `pltsxGenerated/`. Polish sources become `.ts`/`.tsx`; other files in the input tree, such as ordinary TypeScript, CSS, and images, are copied so relative imports continue to resolve. If a `.plts`/`.pltsx` source and a same-output-path `.ts`/`.tsx` file coexist, the Polish source generates that output path.

Create `polishts.config.json` to change the input paths or output directory:

```json
{
  "include": ["src"],
  "exclude": ["src/fixtures"],
  "outDir": "pltsxGenerated"
}
```

`include` and `exclude` are paths relative to the project root; directories are scanned recursively. The output directory is replaced on each run only if it was created and marked by PolishTS. Add the configured output directory to `.gitignore`. The React/Vite starter demonstrates this flow: its `translate` script runs `plts --project`, and Vite/TypeScript consume `pltsxGenerated/`.

### React and Vite setup

Keep Polish sources and assets in `src/`. Vite should load the generated entry point, and project scripts should translate before starting Vite or TypeScript:

The relevant part of `package.json` is:

```json
{
  "scripts": {
    "translate": "plts --project",
    "dev": "npm run translate && vite",
    "typecheck": "npm run translate && tsc --noEmit",
    "build": "npm run translate && tsc --noEmit && vite build"
  }
}
```

The project configuration scans all of `src/`; adding another `.pltsx` file does not require editing the command:

`polishts.config.json`:

```json
{
  "include": ["src"],
  "outDir": "pltsxGenerated"
}
```

Point Vite's HTML entry at the mirrored output tree:

Add this entry to `index.html`:

```html
<script type="module" src="/pltsxGenerated/src/main.tsx"></script>
```

For a React Vite project using the `@/` import alias, point both Vite and TypeScript at the generated `src/` tree:

`vite.config.ts`:

```ts
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(projectRoot, './pltsxGenerated/src') },
  },
});
```

Add the alias and generated directory to `tsconfig.app.json` (or `tsconfig.json`):

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./pltsxGenerated/src/*"] }
  },
  "include": ["pltsxGenerated/src", "vite.config.ts"]
}
```

Finally, keep generated output out of version control:

```gitignore
/pltsxGenerated/
```

The starter in [`examples/react-vite/`](examples/react-vite/) contains a complete working version of this setup.

## Use the library

```ts
import { transpile, TranspileError, LANGUAGE_VERSION } from '@polishts/core';

console.log(LANGUAGE_VERSION); // "0.5"
const output = transpile('stała wynik: liczba przypisz 42');
// const wynik: number = 42;

const tsx = transpile(
  'eksportuj funkcja App() { zwróć <h1>Cześć</h1>; }',
  { jsx: true },
);

try {
  transpile('stała =');
} catch (error) {
  if (error instanceof TranspileError) {
    console.error(error.kind, error.location, error.message);
  }
}
```

`transpile(source, options?)` returns a string. Options currently are:

- `jsx?: boolean` — enable JSX parsing; it is `false` by default.
- `parser?: ParserAdapter` — provide a compatible parser with a `version` label and a `parse` function. The label is informational; PolishTS does not verify that the parser matches a particular TypeScript release.

`TranspileError.kind` is `parse` or `transform`. `location`, when available, uses one-based line and column coordinates in the original source. Babel's AST is an implementation detail and is not returned.

## Dictionary at a glance

The table lists every entry currently present in the implementation dictionary. An entry is a candidate translation, not an unconditional textual replacement: it is translated only in a keyword position. Names in declaration, property, parameter, import-alias, and JSX positions remain unchanged; for the few ambiguous cases check [`LANGUAGE_SPEC.md`](LANGUAGE_SPEC.md) for known boundaries.


| Polish spelling                              | TypeScript spelling                | Notes                                                    |
| -------------------------------------------- | ---------------------------------- | -------------------------------------------------------- |
| `stała`                                     | `const`                            | Variable declaration                                     |
| `zmienna`                                    | `let`                              | Variable declaration                                     |
| `var`                                        | `var`                              | Accepted unchanged                                       |
| `liczba`                                     | `number`                           | Primitive type position                                  |
| `ciąg`, `łańcuch`                         | `string`                           | Primitive type position                                  |
| `logiczna`                                   | `boolean`                          | Primitive type position                                  |
| `dowolny`                                    | `any`                              | Primitive type position                                  |
| `nieznany`                                   | `unknown`                          | Primitive type position                                  |
| `nic`                                        | `void`                             | Primitive type position                                  |
| `nigdy`                                      | `never`                            | Primitive type position                                  |
| `obiekt`                                     | `object`                           | Primitive type position                                  |
| `symbol`                                     | `symbol`                           | Accepted unchanged                                       |
| `duża_liczba`                               | `bigint`                           | Primitive type position                                  |
| `prawda`, `fałsz`                           | `true`, `false`                    | Boolean literal position                                 |
| `nieokreślony`                              | `undefined`                        | Value position                                           |
| `i`, `lub`, `nie` | `&&`, `\|\|`, `!` | Logical operators |
| `równa`, `różne`                          | `===`, `!==`                       | Comparison operator positions                            |
| `mniejsze`, `większe`                       | `<`, `>`                           | Comparison operator positions                            |
| `mniejsze_równe`, `większe_równe`         | `<=`, `>=`                         | Comparison operator positions                            |
| `przypisz`                                   | `=`                                | Assignment                                               |
| `plus_równa`, `minus_równa`, `razy_równa` | `+=`, `-=`, `*=`                   | Compound assignment                                      |
| `podziel_równo`, `modulo_równa`            | `/=`, `%=`                         | Compound assignment                                      |
| `pytajnik_kropka`, `podwójne_pytajnik`      | `?.`, `??`                         | Optional chaining and nullish coalescing                 |
| `jeżeli`, `inaczej`                         | `if`, `else`                       | Conditional statements                                   |
| `dla`, `dopóki`, `zrób`                    | `for`, `while`, `do`               | Loops                                                    |
| `przerwij`, `kontynuuj`, `zwróć`           | `break`, `continue`, `return`      | Control flow                                             |
| `przypadku`, `domyślny`                     | `case`, `default`                  | `domyślny` is recognized in a `default:`-like position  |
| `funkcja`, `asynchroniczna`, `oczekuj`       | `function`, `async`, `await`       | Function syntax                                          |
| `klasa`, `rozszerza`, `implementuj`          | `class`, `extends`, `implements`   | Class syntax                                             |
| `konstruktor`                                | `constructor`                      | Class member                                             |
| `modyfikator`, `tylko_czytelny`              | `readonly`                         | Modifier                                                 |
| `publiczny`, `publiczne`                     | `public`                           | Modifier                                                 |
| `prywatny`, `prywatne`                       | `private`                          | Modifier                                                 |
| `chroniony`, `chronione`                     | `protected`                        | Modifier                                                 |
| `statyczny`, `abstrakcyjna`                  | `static`, `abstract`               | Class modifiers                                          |
| `ten`, `rodzaj`, `instancja`                 | `this`, `typeof`, `instanceof`     | Candidate token translations                             |
| `interfejs`, `typ`                           | `interface`, `type`                | Declarations                                             |
| `enumeracja`, `wyliczenie`                   | `enum`                             | Two aliases                                              |
| `importuj`, `eksportuj`                      | `import`, `export`                 | Module declarations                                      |
| `domyślny_eksport`                          | `export default`                   | Default export declaration                               |
| `jako`                                       | `as`                               | Alias/type assertion positions                           |
| `z`                                          | `from`                             | Import/export module clauses                             |
| `narzędzie`, `klucze`                       | `keyof`                            | Type operator positions                                  |
| `spełnia`                                   | `satisfies`                        | TypeScript`satisfies` operator                           |
| `spróbuj`, `złap`, `na_koniec`, `rzuć`    | `try`, `catch`, `finally`, `throw` | Exception handling                                       |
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
| `nowy`, `nowa`, `usuń`, `przełącz`, `pustka` | `new`, `new`, `delete`, `switch`, `null` | Added in 0.4 |

`new`, `null`, `switch` and the other words above may still be written in English; both spellings mix freely.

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

## What stays in English

- `package` — a reserved word with no syntax behind it; there is nothing to translate.
- `arguments`, `eval`, `meta` (in `importuj.meta`) — built-in names rather than keywords (`meta` is the same word in Polish).
- A bare `require` (`rodzaj require`): `wymagaj` is only read before `(` or `.`.
- Directive strings such as `"use strict"` and comment pragmas such as `// @ts-ignore` — the tools match them literally.
- Member names of built-in and library APIs; translating those is the job of the wrapper packages, not of the language.

## Example: `.plts` to `.ts`

Input:

```ts
// greeting.plts
eksportuj funkcja powitaj(imie: ciąg): ciąg {
  zwróć "Cześć, " + imie;
}
```

Generated TypeScript (formatting may vary with Babel):

```ts
export function powitaj(imie: string): string {
  return "Cześć, " + imie;
}
```

## React and TSX

Use ordinary JSX tags, React props, and hook names. PolishTS does not translate HTML tag names, component names, prop names, hook APIs, JSX text, or quoted attribute values. Code inside JSX expression braces is PolishTS/TypeScript code and is passed through the same keyword translator.

```tsx
// App.pltsx
typ Props = { imię: ciąg };

eksportuj funkcja Powitanie({ imię }: Props) {
  zwróć <h1>Cześć, {imię}!</h1>;
}
```

The checked-in [React + Vite starter](examples/react-vite/) demonstrates a runnable project. From a repository checkout:

```sh
cd examples/react-vite
npm ci
npm run dev       # translate .pltsx, then start Vite
npm run typecheck # translate, then run tsc --noEmit
npm run build     # translate, type-check, then create a Vite production build
```

The starter uses TypeScript's `jsx: "react-jsx"`. PolishTS preserves JSX syntax; the project's TypeScript/Vite configuration controls the JSX runtime. The output is not converted to `React.createElement` by PolishTS.

## How translation works

1. A recursive descent pass follows the TypeScript grammar and records the words that stand in a keyword position. Member names, binding names, literals, comments and JSX text never do.
2. Those words are replaced using the dictionary; everything else is copied unchanged.
3. Babel parses the translated text as a TypeScript module. TSX mode adds Babel's JSX parser plugin. Legacy decorators are enabled in both modes.
4. Babel's generator prints the parsed program. It may normalize whitespace and punctuation; comments are retained by default.

Babel parser errors are translated to `TranspileError` and mapped through the token offset table to the original Polish source. `transpileWithMap` returns a full source map.

## Current limitations

- A dictionary word declared as a name can be ambiguous (`nie(x)` with a variable `nie`). The rules are in the language spec.
- On invalid input the translation around the error is best effort; Babel reports the error.
- Babel parser acceptance does not guarantee that `tsc` accepts the output or that it type-checks. PolishTS does not run TypeScript's checker.
- Output formatting is generated by Babel. The CLI writes no source map files, and project mode does not type-check the generated tree.
- The selected Babel parser release determines which TypeScript syntax can be parsed. The library parser adapter can replace the parser function, but `version` is informational.

## Development and verification

```sh
pnpm install
pnpm test
```

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 14 z 14 nazw publicznego API (mierzone: `@polishts/core`, `typy @polishts/core`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@polishts/core` | 10 | 0 | 10 |
| `typy @polishts/core` | 4 | 0 | 4 |

- Pola opcji i wyników (`jsx`, `parser`, `code`, `map`, `location`) zostają: czytają je wtyczki Vite, webpacka i edytor. Słowa języka opisuje `LANGUAGE.md`.
<!-- /po-angielsku -->

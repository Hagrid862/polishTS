#!/usr/bin/env node
// Sprawdza nazwy we wszystkich paczkach-nakładkach:
//  1. żaden eksport nie jest słowem ze słownika @polishts/core (translator by go podmienił),
//  2. znane znaczenia nazywają się tak, jak w tools/slownik.mjs.
// Uruchamiaj po `pnpm -r build` (czyta DICTIONARY z packages/core/dist).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import { PRZEDROSTKI, SLOWNIK, WYJATKI } from './slownik.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** To nie są nakładki na biblioteki. */
const POMIJANE = new Set(['core', 'check', 'vscode']);

const { DICTIONARY } = await import(pathToFileURL(path.join(ROOT, 'packages/core/dist/index.js')).href);
const małaPierwsza = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const znane = new Map(SLOWNIK.flatMap((w) => w.angielskie.map((a) => [a, w.slowo])));

/** Pliki źródłowe stojące za `exports` z package.json. */
function wejścia(katalog) {
  const manifest = JSON.parse(readFileSync(path.join(katalog, 'package.json'), 'utf8'));
  return Object.values(manifest.exports ?? {}).flatMap((cel) => {
    const plik = typeof cel === 'string' ? cel : (cel.types ?? cel.default);
    const źródło = plik?.match(/^\.\/dist\/(.+?)(?:\.d)?\.[cm]?[jt]s$/)?.[1];
    return źródło ? [path.join(katalog, 'src', `${źródło}.ts`)].filter(existsSync) : [];
  });
}

function eksporty(pliki) {
  const program = ts.createProgram(pliki, {
    module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext,
    target: ts.ScriptTarget.ES2022, skipLibCheck: true, noEmit: true,
  });
  const checker = program.getTypeChecker();
  return pliki.flatMap((plik) => {
    const symbol = checker.getSymbolAtLocation(program.getSourceFile(plik));
    return symbol ? checker.getExportsOfModule(symbol).map((e) => e.getName()).filter((n) => n !== 'default') : [];
  });
}

/** Nazwa metody wołanej przez `x.nazwa(...)`, `return x.nazwa(...)` albo `{ ...; return this }`. */
function wołana(ciało) {
  if (!ciało) return undefined;
  if (ts.isBlock(ciało)) {
    const [pierwsza] = ciało.statements;
    const tylkoReturnThis = ciało.statements.slice(1).every((s) => ts.isReturnStatement(s));
    if (!pierwsza || !tylkoReturnThis) return undefined;
    return ts.isReturnStatement(pierwsza) || ts.isExpressionStatement(pierwsza) ? wołana(pierwsza.expression) : undefined;
  }
  if (ts.isParenthesizedExpression(ciało) || ts.isVoidExpression(ciało) || ts.isAwaitExpression(ciało) || ts.isAsExpression(ciało)) return wołana(ciało.expression);
  if (ts.isNewExpression(ciało)) return wołana(ciało.arguments?.[0]);
  if (!ts.isCallExpression(ciało) || !ts.isPropertyAccessExpression(ciało.expression)) return undefined;
  const { expression: cel, name } = ciało.expression;
  // Tylko `x.m()`, `this.m()` i `this.x.m()`; głębsze łańcuchy to zwykła implementacja, nie przelotka.
  const prosty = ts.isIdentifier(cel) || cel.kind === ts.SyntaxKind.ThisKeyword
    || (ts.isPropertyAccessExpression(cel) && cel.expression.kind === ts.SyntaxKind.ThisKeyword);
  return prosty ? name.text : undefined;
}

/** Pary [angielskie, polskie]: aliasy eksportów, mapy `{ polska: 'angielska' }` i metody-przelotki. */
function pary(plik) {
  const wynik = [];
  const dodaj = (angielskie, polskie) => {
    if (angielskie && polskie && angielskie !== polskie) wynik.push([angielskie, polskie]);
  };
  const odwiedź = (węzeł) => {
    if (ts.isExportSpecifier(węzeł) && węzeł.propertyName) {
      dodaj(węzeł.propertyName.text, węzeł.name.text);
    } else if (ts.isPropertyAssignment(węzeł) && (ts.isIdentifier(węzeł.name) || ts.isStringLiteral(węzeł.name))) {
      const v = węzeł.initializer;
      // Napisy liczą się tylko w tabelach tłumaczeń (same napisy), nie w opcjach typu `{ order: 'post' }`.
      const tabela = węzeł.parent.properties.every((p) => ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer));
      const angielskie = ts.isStringLiteral(v) ? (tabela ? v.text : undefined)
        : ts.isPropertyAccessExpression(v) ? v.name.text
        : ts.isArrowFunction(v) || ts.isFunctionExpression(v) ? wołana(v.body)
        : undefined;
      dodaj(angielskie, węzeł.name.text);
    } else if (ts.isMethodDeclaration(węzeł) && ts.isIdentifier(węzeł.name)) {
      dodaj(wołana(węzeł.body), węzeł.name.text);
    }
    ts.forEachChild(węzeł, odwiedź);
  };
  odwiedź(ts.createSourceFile(plik, readFileSync(plik, 'utf8'), ts.ScriptTarget.ES2022, true));
  return wynik;
}

function oczekiwane(angielskie, polskie) {
  const nazwa = małaPierwsza(angielskie);
  const słowo = znane.get(nazwa);
  if (słowo) {
    // Złożenia też są w porządku: zapiszJson, sprawdźStatus, ustawNagłówek.
    const nasza = małaPierwsza(polskie);
    const wielka = słowo.charAt(0).toUpperCase() + słowo.slice(1);
    const złożenie = (nasza.startsWith(słowo) && /^\p{Lu}/u.test(nasza.slice(słowo.length))) || nasza.endsWith(wielka);
    return nasza === słowo || złożenie ? undefined : słowo;
  }
  const przedrostek = PRZEDROSTKI.find((p) => nazwa.startsWith(p) && /^\p{Lu}/u.test(nazwa.slice(p.length)));
  return przedrostek && !małaPierwsza(polskie).startsWith(znane.get(przedrostek)) ? `${znane.get(przedrostek)}…` : undefined;
}

const błędy = [];
const odstępstwa = new Set();
const użyteWyjątki = new Set();

const powtórzone = SLOWNIK.flatMap((w) => w.angielskie).filter((a, i, wszystkie) => wszystkie.indexOf(a) !== i);
if (powtórzone.length) błędy.push(`tools/slownik.mjs: angielskie nazwy z dwoma słowami: ${powtórzone.join(', ')}`);

const paczki = readdirSync(path.join(ROOT, 'packages'))
  .filter((n) => !POMIJANE.has(n) && existsSync(path.join(ROOT, 'packages', n, 'src')));
for (const paczka of paczki) {
  const katalog = path.join(ROOT, 'packages', paczka);
  for (const nazwa of new Set(eksporty(wejścia(katalog)))) {
    if (Object.hasOwn(DICTIONARY, nazwa)) błędy.push(`${paczka}: eksport "${nazwa}" koliduje ze słowem PolishTS (→ ${DICTIONARY[nazwa]})`);
  }
  for (const plik of readdirSync(path.join(katalog, 'src'), { recursive: true }).filter((p) => /\.tsx?$/.test(p))) {
    for (const [angielskie, polskie] of pary(path.join(katalog, 'src', plik))) {
      const słowo = oczekiwane(angielskie, polskie);
      if (!słowo) continue;
      const klucz = `${paczka} ${angielskie} ${polskie}`;
      if (Object.hasOwn(WYJATKI, klucz)) {
        użyteWyjątki.add(klucz);
        odstępstwa.add(`${paczka}: ${angielskie} → ${polskie} (słownik: ${słowo}) — ${WYJATKI[klucz]}`);
      } else {
        błędy.push(`${paczka}/src/${plik}: ${angielskie} → "${polskie}", a słownik mówi "${słowo}"`);
      }
    }
  }
}

if (process.argv.includes('--wyjatki')) console.log([...odstępstwa].join('\n'));
for (const klucz of Object.keys(WYJATKI)) {
  // Paczka mogła zostać usunięta; to tylko ostrzeżenie.
  if (!użyteWyjątki.has(klucz)) console.warn(`Nieużywany wyjątek w tools/slownik.mjs: "${klucz}"`);
}
if (błędy.length) {
  console.error(`Nazwy niezgodne (${błędy.length}):\n  ${[...new Set(błędy)].join('\n  ')}\nPopraw nazwę albo (dla istniejącego API) dopisz wyjątek w tools/slownik.mjs.`);
  process.exit(1);
}
console.log(`Nazwy w porządku: ${paczki.length} paczek, ${odstępstwa.size} znanych odstępstw (--wyjatki pokazuje listę).`);

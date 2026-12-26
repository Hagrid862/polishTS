#!/usr/bin/env node
// Sprawdza nazwy we wszystkich paczkach-nakładkach:
// Wygenerowane aliasy (typy-pl.ts, gen-*.ts) pochodzą ze słowników *.json, nie z tego słownika.
//  1. żaden eksport nie jest słowem ze słownika @polishts/core (translator by go podmienił),
//  2. znane znaczenia nazywają się tak, jak w tools/slownik.mjs.
// Uruchamiaj po `pnpm -r build` (czyta DICTIONARY z packages/core/dist).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PRZEDROSTKI, SLOWNIK, WYJATKI } from './slownik.mjs';
import { eksporty, pary, wejścia } from './nazwy.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** To nie są nakładki na biblioteki. */
const POMIJANE = new Set(['core', 'check', 'vscode']);

const { DICTIONARY } = await import(pathToFileURL(path.join(ROOT, 'packages/core/dist/index.js')).href);
const małaPierwsza = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const znane = new Map(SLOWNIK.flatMap((w) => w.angielskie.map((a) => [a, w.slowo])));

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
  for (const plik of readdirSync(path.join(katalog, 'src'), { recursive: true }).filter((p) => /\.tsx?$/.test(p) && p !== 'typy-pl.ts' && !p.startsWith('gen-'))) {
    for (const [angielskie, polskie] of pary(path.join(katalog, 'src', plik))) {
      const słowo = polskie && oczekiwane(angielskie, polskie);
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

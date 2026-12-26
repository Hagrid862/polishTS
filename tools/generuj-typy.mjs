#!/usr/bin/env node
// Polskie aliasy typów bibliotek: z tools/typy.json generuje packages/*/src/typy-pl.ts.
//   node tools/generuj-typy.mjs
// Uruchom po `pnpm build`; nazwy dodane ręcznie w paczce mają pierwszeństwo.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { eksporty, wejścia } from './nazwy.mjs';
import { POWIERZCHNIE } from './powierzchnie.mjs';
import { pokrycie } from './pokrycie.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NAZWY = Object.assign(Object.create(null), JSON.parse(readFileSync(path.join(ROOT, 'tools/typy.json'), 'utf8')));
const NAGŁÓWEK = '// Plik generowany przez tools/generuj-typy.mjs — nie edytuj ręcznie.\n';
const LINIA = "export type * from './typy-pl.js';";
const bezNazwy = [];
const paczki = process.argv.slice(2);

for (const paczka of paczki.length ? paczki : Object.keys(POWIERZCHNIE)) {
  const katalog = path.join(ROOT, 'packages', paczka);
  const plik = path.join(katalog, 'src', 'typy-pl.ts');
  // Pusty plik: braki liczymy tak, jakby nic jeszcze nie było wygenerowane.
  if (existsSync(plik)) writeFileSync(plik, `${NAGŁÓWEK}export {};\n`);
  const wynik = await pokrycie(paczka);
  const zajęte = new Set(eksporty(wejścia(katalog)));
  const bloki = [];
  for (const p of wynik.powierzchnie) {
    if (!p.id.startsWith('typy ')) continue;
    const wiersze = [];
    for (const angielska of p.braki) {
      const polska = NAZWY[angielska];
      if (!polska || zajęte.has(polska)) {
        bezNazwy.push(`${paczka} ${p.id.slice(5)} ${angielska} ${polska ?? '(brak w typy.json)'}`);
        continue;
      }
      zajęte.add(polska);
      wiersze.push(`  ${angielska} as ${polska},`);
    }
    // Własne typy paczki (`core`, `check`) re-eksportujemy z kodu, nie z jej nazwy.
    const moduł = p.id.slice(5) === `@polishts/${paczka}` ? './index.js' : p.id.slice(5);
    if (wiersze.length) bloki.push(`export type {\n${wiersze.join('\n')}\n} from '${moduł}';`);
  }
  if (!bloki.length && !existsSync(plik)) continue;
  writeFileSync(plik, `${NAGŁÓWEK}${bloki.join('\n') || 'export {};'}\n`);
  const wejście = path.join(katalog, 'src', 'index.ts');
  const źródło = readFileSync(wejście, 'utf8');
  if (!źródło.includes(LINIA)) writeFileSync(wejście, `${źródło.trimEnd()}\n${LINIA}\n`);
}
if (bezNazwy.length) console.log(`Nienazwane (${bezNazwy.length}):\n  ${bezNazwy.join('\n  ')}`);

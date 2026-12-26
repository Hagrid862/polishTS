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
const bezNazwy = [];
const paczki = process.argv.slice(2);

for (const paczka of paczki.length ? paczki : Object.keys(POWIERZCHNIE)) {
  const katalog = path.join(ROOT, 'packages', paczka);
  // Zwykle jeden plik `typy-pl.ts`; moduły z osobnym wejściem (dialekty drizzle) mają własne.
  const cele = [...new Set(POWIERZCHNIE[paczka].filter((p) => p.typy).map((p) => p.plik))];
  const ścieżka = (cel) => path.join(katalog, 'src', cel ? `typy-${cel}.ts` : 'typy-pl.ts');
  // Pusty plik: braki liczymy tak, jakby nic jeszcze nie było wygenerowane.
  for (const cel of cele) if (existsSync(ścieżka(cel))) writeFileSync(ścieżka(cel), `${NAGŁÓWEK}export {};\n`);
  const wynik = await pokrycie(paczka);
  for (const cel of cele) {
    const plik = ścieżka(cel);
    const wejście = path.join(katalog, 'src', cel ? `${cel}.ts` : 'index.ts');
    const zajęte = new Set(eksporty([wejście]));
    if (!cel) for (const nazwa of eksporty(wejścia(katalog))) zajęte.add(nazwa);
    const bloki = [];
    for (const p of wynik.powierzchnie) {
      if (!p.id.startsWith('typy ') || POWIERZCHNIE[paczka].find((x) => x.id === p.id).plik !== cel) continue;
      const wiersze = [];
      // Moduł z własnym wejściem dostaje wszystkie swoje typy, także te nazwane już gdzie indziej.
      for (const angielska of cel ? p.lista : p.braki) {
        const polska = NAZWY[angielska];
        if (!polska || zajęte.has(polska)) {
          if (p.braki.includes(angielska) && !polska) bezNazwy.push(`${paczka} ${p.id.slice(5)} ${angielska} (brak w typy.json)`);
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
    const linia = `export type * from './${path.basename(plik, '.ts')}.js';`;
    const źródło = readFileSync(wejście, 'utf8');
    if (!źródło.includes(linia)) writeFileSync(wejście, `${źródło.trimEnd()}\n${linia}\n`);
  }
}
if (bezNazwy.length) console.log(`Nienazwane (${bezNazwy.length}):\n  ${bezNazwy.join('\n  ')}`);

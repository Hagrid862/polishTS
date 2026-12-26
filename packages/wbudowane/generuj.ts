// `pnpm --filter @polishts/wbudowane generuj`: deklaracje dla tabel aliasów.
import { writeFileSync } from 'node:fs';
import { CELE as CELE_DOM } from './src/gen-tabele-dom.js';
import { CELE as CELE_ES } from './src/gen-tabele-es.js';
import { CELE as CELE_NODE } from './src/gen-tabele-node.js';
import { TABELE_DOM } from './src/tabele-dom.js';
import { TABELE_NODE, ZOSTAJE_NODE } from './src/tabele-node.js';
import { TABELE, ZOSTAJE, type Tabela } from './src/tabele.js';
import { ZDARZENIA_DOM, ZDARZENIA_NODE } from './src/zdarzenia.js';

function interfejs(typ: string, odwołanie: string, tabela: Tabela, pominięte: string[] = []): string {
  const pola = Object.entries(tabela.aliasy)
    .filter(([, angielska]) => !pominięte.includes(angielska))
    .map(([polska, angielska]) => `      ${tabela.stałe?.includes(polska) ? 'readonly ' : ''}${polska}: ${tabela.typy?.[polska] ?? `${odwołanie}['${angielska}']`};`);
  return `    interface ${typ} {\n${pola.join('\n')}\n    }\n`;
}

export function deklaracje(tabele: Record<string, Tabela>): string {
  const bloki = Object.values(tabele).flatMap((tabela) => [
    interfejs(tabela.typ, tabela.typ, tabela),
    ...(tabela.tylkoOdczyt ? [interfejs(tabela.tylkoOdczyt.typ, tabela.tylkoOdczyt.typ, tabela, tabela.tylkoOdczyt.bez)] : []),
  ]);
  return bloki.join('\n');
}

const kod = (tekst: string): string => `\`${tekst}\``;

const NAZWANE = new Set([...CELE_ES, ...CELE_DOM, ...CELE_NODE].flatMap(([, napis]) => napis.split(' ').map((para) => para.split(':')[1]!)));

/** Jedna sekcja na tabelę: jakie nazwy dodaje, co zostaje w niej po angielsku i dlaczego. */
function spis(tabele: Record<string, Tabela>, zostaje: Record<string, Record<string, string>>): string {
  return Object.entries(tabele).map(([nazwa, tabela]) => {
    const pary = Object.entries(tabela.aliasy).map(([polska, angielska]) => `${kod(polska)} → ${kod(angielska)}`).join(', ');
    const reszta = Object.entries(zostaje[nazwa] ?? {}).flatMap(([członki, powód]) => {
      // Części z nich nadaje nazwy generator; zostają tylko te, których nie nazwał nikt.
      const lista = członki.split(' ').filter((n) => !NAZWANE.has(n));
      if (!lista.length) return [];
      return `${lista.length > 12 ? `${lista.length} nazw, np. ${kod(lista[0]!)}` : lista.map(kod).join(', ')} (${powód})`;
    }).join('; ');
    return `### ${kod(tabela.typ)}\n\n${pary}.\n${reszta ? `\nPo angielsku: ${reszta}.\n` : ''}`;
  }).join('\n');
}

const README = `# @polishts/wbudowane

Polskie nazwy wbudowanych API JavaScriptu, DOM i Node.js. Plik jest generowany przez \`generuj.ts\`.

\`\`\`ts
importuj { Tablica, Matematyka, Obietnica } z "@polishts/wbudowane";

stała liczby = Tablica.z([3, 1, 2]);
konsola.wypisz(liczby.posortowana().mapuj((x) => x * 2).połącz(", "));
\`\`\`

(\`konsola\` też trzeba zaimportować: \`importuj { konsola } z "@polishts/wbudowane"\`.)

| Import | Co dodaje |
|---|---|
| \`@polishts/wbudowane\` | JavaScript: tablice, ciągi, liczby, obiekty, \`Math\`, \`JSON\`, \`Promise\`, \`Map\`/\`Set\`, \`Date\`, \`RegExp\`, błędy, konsola, timery, \`URL\` |
| \`@polishts/wbudowane/dom\` | to samo oraz DOM i polskie nazwy zdarzeń |
| \`@polishts/wbudowane/node\` | to samo oraz \`EventEmitter\` (z polskimi nazwami zdarzeń) i \`Buffer\`; pliki, ścieżki i proces są w \`@polishts/node\` |

## Jak to działa

Import dodaje do prototypów **niewyliczalne** akcesory: \`tablica.mapuj\` czyta \`tablica.map\` w chwili wywołania. \`for…in\`, \`Object.keys\` i \`JSON.stringify\` ich nie widzą, istniejąca właściwość o tej samej nazwie ma pierwszeństwo, a do \`Object.prototype\` nic nie trafia (metody obiektów są statyczne: \`Obiekt.klucze(x)\`).

Ograniczenia: aliasy nie istnieją w innym „realm” (\`vm\`, \`iframe\`); \`length\` funkcji i tablice typowane (\`Uint8Array\` itd.) nie dostają polskich nazw; metoda dostępna dopiero w nowszym silniku (np. \`Set.union\`) ma alias, który tam, gdzie jej brak, zwraca \`undefined\`.

## Eksporty

\`Tablica\`, \`Ciąg\`, \`Liczba\`, \`Logiczna\`, \`DużaLiczba\`, \`Symbole\`, \`Obiekt\`, \`Matematyka\`, \`Json\`, \`Obietnica\`, \`Mapa\`, \`Zbiór\`, \`SłabaMapa\`, \`SłabyZbiór\`, \`Data\`, \`Wyrażenie\`, \`Błąd\`, \`BłądTypu\`, \`BłądZakresu\`, \`BłądSkładni\`, \`BłądOdwołania\`, \`BłądURI\`, \`BłądZbiorczy\`, \`Funkcja\`, \`AdresURL\`, \`ParametryURL\`, \`Przerywacz\`, \`konsola\`, \`ustawLimitCzasu\`, \`wyczyśćLimitCzasu\`, \`ustawInterwał\`, \`wyczyśćInterwał\`, \`dodajMikrozadanie\`, \`sklonuj\`, \`pobierz\` (\`fetch\`), \`zakodujURI\`, \`odkodujURI\`, \`zakodujSkładnikURI\`, \`odkodujSkładnikURI\`, \`naBase64\`, \`zBase64\`; z \`/node\`: \`Emiter\`, \`Bufor\`; z \`/dom\`: \`dokument\`, \`okno\`.

## Cała reszta: nazwy generowane

Poza tabelami poniżej (ręcznie dobranymi, mają pierwszeństwo) każda globalna nazwa JavaScriptu, DOM i Node.js oraz składowe obiektów dostają polską nazwę z plików \`src/gen-*.ts\`, które tworzy \`tools/generuj-wbudowane.mjs\` ze słowników \`tools/globalne.json\` i \`tools/skladowe.json\`:

- typy (\`ElementBlokuHTML\`, \`DaneFormularza\`…) są globalne i nie trzeba ich importować,
- wartości (\`DaneFormularza\`, \`kryptografia\`, \`Refleksja\`…) to niewyliczalne nazwy w \`globalThis\`, czytane na żywo z angielskich,
- składowe (\`Refleksja.ma\`…) to aliasy na prototypach i obiektach, jak w tabelach.

## Co zostaje po angielsku

- Właściwości obiektów z opcjami i wynikami zwracanymi jako zwykłe literały (np. \`{ cause }\`, \`{ once: true }\`, wynik \`match\`): nie mają prototypu, na którym można dopiąć alias.
- \`require\`, \`module\`, \`exports\`, \`__dirname\`, \`__filename\`: istnieją tylko w modułach CommonJS, nie w \`globalThis\`.
- Nazwy standardów takie same po polsku (np. \`URL\`, \`JSON\`, \`CSS\`, \`status\`).

## JavaScript

${spis(TABELE, ZOSTAJE)}
## DOM (\`/dom\`)

${spis(TABELE_DOM, {})}
Nazwy zdarzeń: ${Object.entries(ZDARZENIA_DOM).map(([polska, angielska]) => `${kod(polska)} → ${kod(angielska)}`).join(', ')}.

## Node.js (\`/node\`)

${spis(TABELE_NODE, ZOSTAJE_NODE)}
Nazwy zdarzeń: ${Object.entries(ZDARZENIA_NODE).map(([polska, angielska]) => `${kod(polska)} → ${kod(angielska)}`).join(', ')}.
`;

export const PLIKI: Record<string, string> = {
  'README.md': README,
  'src/typy.ts': `// Plik generowany przez generuj.ts — nie edytuj ręcznie.
/// <reference lib="esnext" preserve="true" />

declare global {
${deklaracje(TABELE)}}

export {};
`,
  'src/typy-node.ts': `// Plik generowany przez generuj.ts — nie edytuj ręcznie.
import './typy.js';

declare global {
  namespace NodeJS {
    // Ograniczenie i wartość domyślna wypisane wprost, bo @types/node nie eksportuje ich nazw.
    interface EventEmitter<T extends Record<keyof T, any[]> | [never] = [never]> {
${Object.entries(TABELE_NODE['emiter']!.aliasy).map(([polska, angielska]) => `      ${polska}: EventEmitter<T>['${angielska}'];`).join('\n')}
    }
  }
}

declare global {
${deklaracje({ bufor: TABELE_NODE['bufor']!, buforStatyczny: TABELE_NODE['buforStatyczny']! })}}

export {};
`,
  'src/typy-dom.ts': `// Plik generowany przez generuj.ts — nie edytuj ręcznie.
/// <reference lib="dom" preserve="true" />
import './typy.js';
import type { ZdarzenieDla } from './zdarzenia-dom.js';

declare global {
${deklaracje(TABELE_DOM)}}

export {};
`,
};

if (import.meta.filename === process.argv[1]) {
  for (const [plik, treść] of Object.entries(PLIKI)) writeFileSync(new URL(plik, import.meta.url), treść);
}

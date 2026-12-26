// `pnpm --filter @polishts/wbudowane generuj`: deklaracje dla tabel aliasów.
import { writeFileSync } from 'node:fs';
import { CELE as CELE_DOM } from './src/gen-tabele-dom.js';
import { CELE as CELE_ES } from './src/gen-tabele-es.js';
import { CELE as CELE_NODE } from './src/gen-tabele-node.js';
import { SYGNATURY } from './src/gen-sygnatury.js';
import { TABELE_DOM } from './src/tabele-dom.js';
import { TABELE_NODE, TABELE_STRUMIENI, ZOSTAJE_NODE } from './src/tabele-node.js';
import { TABELE, ZOSTAJE, type Tabela } from './src/tabele.js';
import { ZDARZENIA_DOM, ZDARZENIA_NODE } from './src/zdarzenia.js';

function interfejs(typ: string, odwołanie: string, tabela: Tabela, pominięte: string[] = []): string {
  const pola = Object.entries(tabela.aliasy)
    .filter(([, angielska]) => !pominięte.includes(angielska))
    .flatMap(([polska, angielska]) => {
      // Członkowie z opcjami lub wynikami mają sygnatury z polskimi kluczami.
      const sygnatury = tabela.typy?.[polska] ? undefined : SYGNATURY[`${typ.replace(/<.*$/, '')}.${polska}`];
      // `tools/pokrycie.mjs` czyta pary z deklaracji, a sygnatura nie wymienia angielskiej nazwy.
      if (sygnatury) return [`      // @tłumaczy ${angielska}`, ...sygnatury.map((linia) => `      ${linia}`)];
      const znak = tabela.opcjonalne?.includes(polska) ? '?' : '';
      return [`      ${tabela.stałe?.includes(polska) ? 'readonly ' : ''}${polska}${znak}: ${tabela.typy?.[polska] ?? `${odwołanie}['${angielska}']`};`];
    });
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

const { emiter: _emiter, ...bezEmitera } = TABELE_NODE;
const tabeleNode = { ...bezEmitera, ...TABELE_STRUMIENI };

const klasaStrumienia = (klasa: string, tabele: string[]): string => `  interface ${klasa} {
${tabele.flatMap((nazwa) => Object.entries(TABELE_STRUMIENI[nazwa]!.aliasy).map(([polska, angielska]) => `    ${polska}: ${klasa}['${angielska}'];`)).join('\n')}
  }
`;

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

Ograniczenia: aliasy nie istnieją w innym „realm” (\`vm\`, \`iframe\`); \`length\` funkcji nie dostaje polskiej nazwy; metoda dostępna dopiero w nowszym silniku (np. \`Set.union\`) ma alias, który tam, gdzie jej brak, zwraca \`undefined\`.

## Eksporty

\`Tablica\`, \`Ciąg\`, \`Liczba\`, \`Logiczna\`, \`DużaLiczba\`, \`Symbole\`, \`Obiekt\`, \`Matematyka\`, \`Json\`, \`Obietnica\`, \`Mapa\`, \`Zbiór\`, \`SłabaMapa\`, \`SłabyZbiór\`, \`Data\`, \`Wyrażenie\`, \`Błąd\`, \`BłądTypu\`, \`BłądZakresu\`, \`BłądSkładni\`, \`BłądOdwołania\`, \`BłądURI\`, \`BłądZbiorczy\`, \`Funkcja\`, \`AdresURL\`, \`ParametryURL\`, \`Przerywacz\`, \`konsola\`, \`ustawLimitCzasu\`, \`wyczyśćLimitCzasu\`, \`ustawInterwał\`, \`wyczyśćInterwał\`, \`dodajMikrozadanie\`, \`sklonuj\`, \`pobierz\` (\`fetch\`), \`zakodujURI\`, \`odkodujURI\`, \`zakodujSkładnikURI\`, \`odkodujSkładnikURI\`, \`naBase64\`, \`zBase64\`; z \`/node\`: \`Emiter\`, \`Bufor\`; z \`/dom\`: \`dokument\`, \`okno\`.

## Cała reszta: nazwy generowane

Poza tabelami poniżej (ręcznie dobranymi, mają pierwszeństwo) każda globalna nazwa JavaScriptu, DOM i Node.js oraz składowe obiektów dostają polską nazwę z plików \`src/gen-*.ts\`, które tworzy \`tools/generuj-wbudowane.mjs\` ze słowników \`tools/globalne.json\` i \`tools/skladowe.json\`:

- typy (\`ElementBlokuHTML\`, \`DaneFormularza\`…) są globalne i nie trzeba ich importować,
- wartości (\`DaneFormularza\`, \`kryptografia\`, \`Refleksja\`…) to niewyliczalne nazwy w \`globalThis\`, czytane na żywo z angielskich,
- składowe (\`Refleksja.ma\`…) to aliasy na prototypach i obiektach, jak w tabelach.

## Opcje i wyniki

Metody i konstruktory przyjmują polskie klucze opcji, a zwracane zwykłe obiekty mają polskie pola:

\`\`\`ts
stała odpowiedź = oczekuj pobierz("/api", { metoda: "POST", treść: "a", nagłówki: { "x-a": "1" } });
stała cena = (1234.5).naCiągLokalny("pl-PL", { styl: "currency", waluta: "PLN" });
rzuć nowy Błąd("nie udało się", { przyczyna: błąd });
dla (stała trafienie spośród tekst.dopasujWszystkie(/\\d+/g)) konsola.wypisz(trafienie.pozycjaDopasowania);
przycisk.dodajNasłuch("kliknięcie", (zdarzenie) => zdarzenie.pozycjaX, { raz: prawda });
\`\`\`

Tak działają nazwy polskie: metoda pod polską nazwą (\`naCiągLokalny\`), konstruktor pod polską nazwą globalną (\`ŻądanieHttp\`, \`Intl.FormatLiczby\`) oraz eksporty \`pobierz\`, \`sklonuj\` i \`Błąd\`. Angielskie \`fetch\` czy \`new Request\` przyjmują tylko angielskie klucze. Kopia z przełożonymi kluczami powstaje wyłącznie ze zwykłego obiektu w miejscu opcji; dane (treść żądania, \`JSON\`, \`sklonuj\`) przechodzą bez zmian, a polskie pola wyników są niewyliczalne.

\`dodajNasłuch("zmiana", …)\` słucha \`change\` i \`zmiana\`, żeby własne zdarzenia o polskich nazwach nadal działały.

## Co zostaje po angielsku

- Nazwy przekazywane dosłownie: zapis JSON z WebAuthn, JWK i Web Push, konfiguracja GYP (\`process.config\`).
- To, co silnik lub język czyta po nazwie: \`then\`, \`handleEvent\`, \`length\` obiektu tablicopodobnego, operacje na zbiorach, kontekst dekoratorów, \`import.meta\`, \`arguments\` (zwykłe obiekty bez własnego prototypu).
- Pełna lista pól z powodami: \`tools/zostaje.mjs\` (klucz \`wbudowane\`); pilnuje jej \`node tools/pokrycie.mjs wbudowane\`.
- \`require\`, \`module\`, \`exports\`, \`__dirname\`, \`__filename\`: istnieją tylko w modułach CommonJS, nie w \`globalThis\`.
- Nazwy standardów takie same po polsku (np. \`URL\`, \`JSON\`, \`CSS\`, \`status\`).

## JavaScript

${spis(TABELE, ZOSTAJE)}
## DOM (\`/dom\`)

${spis(TABELE_DOM, {})}
Nazwy zdarzeń: ${Object.entries(ZDARZENIA_DOM).map(([polska, angielska]) => `${kod(polska)} → ${kod(angielska)}`).join(', ')}.

## Node.js (\`/node\`)

${spis({ ...TABELE_NODE, ...TABELE_STRUMIENI }, ZOSTAJE_NODE)}
Nazwy zdarzeń: ${Object.entries(ZDARZENIA_NODE).map(([polska, angielska]) => `${kod(polska)} → ${kod(angielska)}`).join(', ')}.
`;

/** Sygnatury wyników odwołują się do `ZPolami`, więc plik musi go zaimportować. */
const zImportami = (treść: string): string => (treść.includes('ZPolami<') ? treść.replace('declare global', "import type { ZPolami } from '@polishts/klucze';\n\ndeclare global") : treść);

const PLIKI_TYPÓW: Record<string, string> = {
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
${deklaracje(Object.fromEntries(Object.entries(tabeleNode).filter(([, t]) => !t.typ.includes('.'))))}}

declare global {
  namespace NodeJS {
${Object.values(tabeleNode).filter((t) => t.typ.startsWith('NodeJS.')).map((t) => interfejs(t.typ.slice('NodeJS.'.length), t.typ, t)).join('\n')}
    interface ErrnoException {
      numerBłędu?: number | undefined;
      kod?: string | undefined;
      ścieżkaPliku?: string | undefined;
      wywołanieSystemowe?: string | undefined;
    }
  }
}

${['tty', 'net'].map((moduł) => `declare module '${moduł}' {
${Object.values(tabeleNode).filter((t) => t.typ.startsWith(`${moduł}.`)).map((t) => interfejs(t.typ.slice(moduł.length + 1), t.typ.slice(moduł.length + 1), t)).join('')}}
`).join('\n')}
// Klasy z modułu \`stream\` implementują interfejsy wyżej, więc dostają te same nazwy.
declare module 'stream' {
${klasaStrumienia('Readable', ['strumieńOdczytu'])}
${klasaStrumienia('Writable', ['strumieńZapisu'])}
${klasaStrumienia('Duplex', ['strumieńZapisu'])}}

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

export const PLIKI: Record<string, string> = {
  'README.md': README,
  ...Object.fromEntries(Object.entries(PLIKI_TYPÓW).map(([plik, treść]) => [plik, zImportami(treść)])),
};

if (import.meta.filename === process.argv[1]) {
  for (const [plik, treść] of Object.entries(PLIKI)) writeFileSync(new URL(plik, import.meta.url), treść);
}

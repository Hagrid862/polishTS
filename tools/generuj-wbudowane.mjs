#!/usr/bin/env node
// Polskie nazwy globalnych typów, wartości i składowych JavaScriptu, DOM i Node.js.
// Z tools/globalne.json i tools/skladowe.json generuje packages/wbudowane/src/gen-*.ts.
// Ręczne tabele paczki (`tabele*.ts`) mają pierwszeństwo.
//   node --import tsx tools/generuj-wbudowane.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { pary } from './nazwy.mjs';
import { globalne, podział } from './lib-globalne.mjs';
import { opcje } from './generuj-opcje.mjs';
import { STATYSTYKI } from './lib-slowniki.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'packages/wbudowane/src');
// Bez prototypu, żeby `toString` czy `constructor` nie były „w słowniku”.
const json = (plik) => Object.assign(Object.create(null), JSON.parse(readFileSync(path.join(ROOT, plik), 'utf8')));
const GLOBALNE = json('tools/globalne.json');
const SKŁADOWE = json('tools/skladowe.json');
const POLA = json('tools/pola.json');
const { DICTIONARY, TYPE_NAMES } = await import(pathToFileURL(path.join(ROOT, 'packages/core/dist/index.js')).href);

const deklaracje = globalne();
const tabele = await Promise.all(['tabele', 'tabele-dom', 'tabele-node'].map((p) => import(pathToFileURL(path.join(SRC, `${p}.ts`)).href)));
const ręczne = [tabele[0].TABELE, tabele[1].TABELE_DOM, { ...tabele[2].TABELE_NODE, ...tabele[2].TABELE_STRUMIENI }].flatMap((t) => Object.values(t))
  .flatMap((t) => [t.typ, t.tylkoOdczyt?.typ].filter(Boolean).map((typ) => ({ typ: typ.replace(/<.*$/, ''), aliasy: t.aliasy })));
/** `Interfejs.angielska` → polska nazwa z ręcznej tabeli. */
const ręczneWInterfejsie = new Map(ręczne.flatMap(({ typ, aliasy }) => Object.entries(aliasy).map(([polska, angielska]) => [`${typ}.${angielska}`, polska])));
const ręczneAngielskie = new Map(ręczne.flatMap(({ aliasy }) => Object.entries(aliasy).map(([p, a]) => [a, p])));
const ręcznePolskie = new Map();
for (const { aliasy } of ręczne) for (const [p, a] of Object.entries(aliasy)) (ręcznePolskie.get(p) ?? ręcznePolskie.set(p, new Set()).get(p)).add(a);
const ręczneGlobalne = new Map(pary(path.join(SRC, 'index.ts')).concat(pary(path.join(SRC, 'node.ts')), pary(path.join(SRC, 'dom.ts'))).filter(([, p]) => p).map(([a, p]) => [a, p]));
const angielskieSkładowe = new Set([...deklaracje.values()].flatMap((d) => [...d.składowe.keys()]));
const angielskieGlobalne = new Set([...deklaracje.keys()]);
const O = opcje(ręczneAngielskie);
const słowaJęzyka = new Set([...Object.keys(DICTIONARY), ...Object.keys(TYPE_NAMES)]);
export const pominięte = [];
const pomiń = (co, powód) => pominięte.push(`${co}: ${powód}`);

/** Polska nazwa z ręcznej tabeli tego interfejsu albo przodka. */
function zRęcznej(d, angielska, widziane = new Set()) {
  if (!d || widziane.has(d)) return undefined;
  widziane.add(d);
  return ręczneWInterfejsie.get(`${d.nazwa}.${angielska}`)
    ?? d.dziedziczy.map((n) => zRęcznej(rozwiązana(d.nazwa, n.replace(/<.*$/, '')), angielska, widziane)).find(Boolean);
}

/** Polska nazwa składowej; `undefined`, gdy zostaje po angielsku albo ma ją ręczna tabela tego interfejsu. */
function nazwaSkładowej(angielska, d) {
  // Te metody mają ręczne opakowanie, które tłumaczy nazwy zdarzeń; zwykły alias by je przesłonił.
  if (angielska === 'addEventListener' || angielska === 'removeEventListener') return undefined;
  if (ręczneWInterfejsie.has(`${d.nazwa}.${angielska}`)) return undefined;
  const odziedziczona = zRęcznej(d, angielska);
  if (odziedziczona) return odziedziczona;
  // `tools/pola.json` rozstrzyga homonimy (`Interfejs.angielska`); klasy z przestrzeni nazw
  // (`Intl.NumberFormat`) nazywają się jak globalne.
  const polska = POLA[`${d.nazwa}.${angielska}`] ?? (d.przestrzeń ? GLOBALNE[angielska] : undefined) ?? SKŁADOWE[angielska] ?? ręczneAngielskie.get(angielska);
  if (!polska) return void pomiń(angielska, 'brak w tools/skladowe.json');
  if (polska === angielska) return undefined;
  if (angielskieSkładowe.has(polska)) return void pomiń(angielska, `${polska} to inna angielska nazwa`);
  if (ręcznePolskie.has(polska) && !ręcznePolskie.get(polska).has(angielska)) return void pomiń(angielska, `${polska} w ręcznych tabelach znaczy co innego`);
  return polska;
}

const { przedrostek, rozwiązana, singletony, maCel, domieszki, pomijanyInterfejs, instalowane, UKRYTE_PROTOTYPY } = podział();
/** Polskie nazwy już zajęte w interfejsie i jego przodkach, z angielską, którą znaczą. */
function zajęte(d, widziane = new Set()) {
  if (!d || widziane.has(d)) return [];
  widziane.add(d);
  const ręcznie = [...ręczneWInterfejsie].filter(([k]) => k.startsWith(`${d.nazwa}.`)).map(([k, polska]) => [polska, k.slice(d.nazwa.length + 1)]);
  return [...ręcznie, ...d.dziedziczy.flatMap((n) => zajęte(rozwiązana(d.nazwa, n.replace(/<.*$/, '')), widziane))];
}

const GRUPY = ['es', 'dom', 'node'];
/** `cel polska` → [cel, polska, angielska, rodzaj, argumenty, wynik]: członkowie z opakowaniem. */
const opakowania = Object.fromEntries(GRUPY.map((g) => [g, new Map()]));
const typy = Object.fromEntries(GRUPY.map((g) => [g, new Map()]));
const cele = Object.fromEntries(GRUPY.map((g) => [g, new Map()]));
const zmienne = Object.fromEntries(GRUPY.map((g) => [g, []]));
const aliasyTypów = Object.fromEntries(GRUPY.map((g) => [g, []]));
const użyteTypy = new Set();
const użyteZmienne = new Set();

// Składowe: deklaracje w interfejsach i akcesory na prototypach.
for (const d of deklaracje.values()) {
  if (!instalowane.has(d) || !d.składowe.size || d.przestrzeń) continue;
  const użyte = new Map(zajęte(d));
  for (const [angielska, s] of d.składowe) {
    const polska = nazwaSkładowej(angielska, d);
    if (!polska || d.składowe.has(polska)) continue;
    if ((użyte.get(polska) ?? angielska) !== angielska) {
      pomiń(`${d.nazwa}.${angielska}`, `${polska} znaczy w tym interfejsie ${użyte.get(polska)}`);
      continue;
    }
    użyte.set(polska, angielska);
    const blok = typy[s.źródło];
    if (!blok.has(d.nazwa)) blok.set(d.nazwa, []);
    blok.get(d.nazwa).push([polska, angielska, s.odczyt && !s.metoda]);
  }
}
for (const d of deklaracje.values()) {
  if (pomijanyInterfejs(d) || !maCel(d)) continue;
  for (const źródło of [d, ...domieszki(d)]) {
    for (const [angielska, s] of źródło.składowe) {
      const polska = nazwaSkładowej(angielska, źródło);
      const cel = d.nazwa in UKRYTE_PROTOTYPY ? `=${d.nazwa}` : d.przestrzeń ? d.nazwa : d.wartość ? `${d.nazwa}#` : singletony.get(d.nazwa);
      // Metoda nazywająca się po polsku tak samo (`segment`): opakowanie zastępuje ją samą.
      const taSama = !polska && (POLA[`${źródło.nazwa}.${angielska}`] ?? SKŁADOWE[angielska]) === angielska && O.opisCzłonka(źródło.nazwa, angielska);
      if (taSama) {
        opakowania[s.źródło].set(`${cel} ${angielska}`, [cel, angielska, angielska, ...O.działanie(taSama)]);
        const blok = typy[s.źródło];
        if (!blok.has(źródło.nazwa)) blok.set(źródło.nazwa, []);
        if (!blok.get(źródło.nazwa).some(([p]) => p === angielska)) blok.get(źródło.nazwa).push([angielska, angielska, false]);
      }
      if (!polska) continue;
      const mapa = cele[s.źródło];
      if (!mapa.has(cel)) mapa.set(cel, new Map());
      mapa.get(cel).set(polska, angielska);
      const opis = O.opisCzłonka(źródło.nazwa, angielska);
      if (opis) opakowania[s.źródło].set(`${cel} ${polska}`, [cel, polska, angielska, ...O.działanie(opis)]);
    }
  }
}
// Ręczne tabele: te same opisy, pod kluczem `Interfejs.angielska`.
const opakowaniaRęczne = Object.fromEntries(GRUPY.map((g) => [g, new Map()]));
/** `Interfejs.polska` → deklaracje, które generuj.ts wstawia zamiast `Interfejs['angielska']`. */
const sygnatury = new Map();
for (const [i, tabeleGrupy] of [tabele[0].TABELE, tabele[1].TABELE_DOM, { ...tabele[2].TABELE_NODE, ...tabele[2].TABELE_STRUMIENI }].entries()) {
  for (const t of Object.values(tabeleGrupy)) {
    for (const typ of [t.typ, t.tylkoOdczyt?.typ].filter(Boolean)) {
      const nazwa = typ.replace(/<.*$/, '');
      for (const [polska, angielska] of Object.entries(t.aliasy)) {
        const opis = O.opisCzłonka(nazwa, angielska);
        if (!opis || (typ !== t.typ && t.tylkoOdczyt.bez?.includes(polska))) continue;
        opakowaniaRęczne[GRUPY[i]].set(`${nazwa}.${angielska}`, O.działanie(opis));
        sygnatury.set(`${nazwa}.${polska}`, O.członek(opis, polska, angielska, typ));
      }
    }
  }
}
const bezCelu = new Set([...deklaracje.values()].filter((d) => d.składowe.size && !pomijanyInterfejs(d) && !instalowane.has(d) && !d.przestrzeń).map((d) => d.nazwa));

// Nazwy globalne: aliasy typów i żywe zmienne.
for (const d of deklaracje.values()) {
  const krótka = d.nazwa.split('.').pop();
  // Te typy tłumaczy sam kompilator albo eksportuje je już paczka.
  if (krótka.startsWith('_') || d.nazwa === 'NodeJS.EventEmitter' || Object.values(TYPE_NAMES).includes(d.nazwa) || ręczneGlobalne.has(d.nazwa)) continue;
  // Funkcje i zmienne okna bywają nazwane tylko jako składowe.
  const polska = GLOBALNE[krótka] ?? (d.typ ? undefined : SKŁADOWE[krótka] ?? ręczneAngielskie.get(krótka));
  if (!polska || polska === krótka) continue;
  if (angielskieGlobalne.has(polska) || słowaJęzyka.has(polska)) {
    pomiń(d.nazwa, `${polska} koliduje z nazwą globalną albo słowem języka`);
    continue;
  }
  if (d.typ && !użyteTypy.has(polska)) {
    użyteTypy.add(polska);
    const argumenty = d.ogólne.length ? `<${d.ogólne.join(', ')}>` : '';
    const ns = przedrostek(d.nazwa);
    // Ograniczenia parametrów mogą wskazywać nazwy z tej samej przestrzeni.
    const parametry = ns ? d.parametry.replace(/(?<![.\w])[A-Z]\w*/g, (n) => (deklaracje.has(ns + n) ? ns + n : n)) : d.parametry;
    aliasyTypów[d.źródło].push(`type ${polska}${parametry} = ${d.nazwa}${argumenty};`);
  }
  // Zmienne z przestrzeni nazw są składowymi jej obiektu.
  if (d.wartość && !d.nazwa.includes('.') && !['require', 'module', 'exports', '__dirname', '__filename', 'undefined'].includes(d.nazwa) && !użyteZmienne.has(polska)) {
    użyteZmienne.add(polska);
    zmienne[d.źródłoWartości].push([polska, d.nazwa]);
  }
}
const NAGŁÓWEK = '// Plik generowany przez tools/generuj-wbudowane.mjs — nie edytuj ręcznie.\n';
const ODWOŁANIA = { es: '/// <reference lib="esnext" preserve="true" />\n', dom: '/// <reference lib="dom" preserve="true" />\n/// <reference lib="dom.iterable" preserve="true" />\n/// <reference lib="dom.asynciterable" preserve="true" />\n', node: '/// <reference types="node" preserve="true" />\n' };

function plikTypów(g) {
  const przestrzenie = new Map();
  for (const [nazwa, pola] of typy[g]) {
    const d = deklaracje.get(nazwa);
    const ns = przedrostek(nazwa).slice(0, -1);
    const krótka = nazwa.slice(ns.length ? ns.length + 1 : 0);
    const argumenty = d.ogólne.length ? `<${d.ogólne.join(', ')}>` : '';
    const linie = pola.flatMap(([p, a, odczyt]) => {
      const opis = O.opisCzłonka(nazwa, a);
      // `pokrycie.mjs` czyta pary z deklaracji, a sygnatura metody nie wymienia angielskiej nazwy.
      return opis ? [`// @tłumaczy ${a}`, ...O.członek(opis, p, a, `${nazwa}${argumenty}`, odczyt)] : [`${odczyt ? 'readonly ' : ''}${p}: ${krótka}${argumenty}['${a}'];`];
    });
    const tekst = `interface ${krótka}${d.parametry} {\n${linie.map((l) => `  ${l}`).join('\n')}\n}`;
    if (!przestrzenie.has(ns)) przestrzenie.set(ns, []);
    przestrzenie.get(ns).push(tekst);
  }
  const bloki = [...przestrzenie].map(([ns, bloki]) => (ns ? `${ns.split('.').reduceRight((w, n) => `namespace ${n} {\n${w}\n}`, bloki.join('\n'))}` : bloki.join('\n')));
  // Typ inny niż samo `typeof X` też musi wymieniać X dla `pokrycie.mjs`.
  const zAdnotacją = (angielska, linia) => (linia.endsWith(`: typeof ${angielska};`) ? linia : `// @tłumaczy ${angielska.split('.').pop()}\n${linia}`);
  const wartości = zmienne[g].map(([p, a]) => zAdnotacją(a, `var ${p}: ${O.globalnyTyp(a)};`));
  for (const d of deklaracje.values()) {
    if (!d.przestrzeń) continue;
    const pola = [...d.składowe].flatMap(([angielska, s]) => {
      const polska = s.źródło === g ? nazwaSkładowej(angielska, d) : undefined;
      return polska && !d.składowe.has(polska) ? [zAdnotacją(`${d.nazwa}.${angielska}`, `const ${polska}: ${O.globalnyTyp(`${d.nazwa}.${angielska}`)};`)] : [];
    });
    if (pola.length) bloki.push(`namespace ${d.nazwa} {\n${[...new Set(pola)].join('\n')}\n}`);
  }
  const kształtowe = O.typyKształtów[g].length ? [`namespace polskie {\n${O.typyKształtów[g].join('\n')}\n}`] : [];
  const treść = [...aliasyTypów[g], ...wartości, ...bloki, ...kształtowe].join('\n');
  const import_ = /\bZPolami</.test(treść) ? "import type { ZPolami } from '@polishts/klucze';\n" : '';
  return `${NAGŁÓWEK}${ODWOŁANIA[g]}${import_}\ndeclare global {\n${treść}\n}\n\nexport {};\n`;
}

function plikTabel(g) {
  const napis = (p) => JSON.stringify([...p].map(([polska, angielska]) => `${polska}:${angielska}`).join(' '));
  return `${NAGŁÓWEK}/** [cel, polska:angielska …]; \`Nazwa#\` to prototyp, \`=Nazwa\` prototyp ukryty. */
export const CELE: [string, string][] = [
${[...cele[g]].map(([cel, p]) => `  [${JSON.stringify(cel)}, ${napis(p)}],`).join('\n')}
];

export const ZMIENNE = ${napis(new Map(zmienne[g]))};
`;
}

// Nazwy globalne z funkcją albo konstruktorem przyjmującym lub zwracającym kształty.
const globalneOpisy = Object.fromEntries(GRUPY.map((g) => [g, new Map()]));
for (const g of GRUPY) for (const [, a] of zmienne[g]) if (O.funkcje.has(a)) globalneOpisy[g].set(a, O.globalneDziałanie(a));
/** Nazwy eksportowane ręcznie z `index.ts` (`pobierz`, `Błąd`). */
const eksportowane = [...ręczneGlobalne.keys()].filter((a) => O.funkcje.has(a)).sort();
for (const a of eksportowane) globalneOpisy.es.set(a, O.globalneDziałanie(a));

function plikOpcji(g) {
  const składowe = [...opakowania[g].values()];
  const ręczne = Object.fromEntries(opakowaniaRęczne[g]);
  const globalne = Object.fromEntries(globalneOpisy[g]);
  const opisy = [
    ...składowe.flatMap((w) => w.slice(4)),
    ...Object.values(ręczne).flatMap((w) => w.slice(1)),
    ...Object.values(globalne).flatMap(([a, w, s = []]) => [a, w, ...s.flatMap((m) => m.slice(1))]),
  ];
  // Opcje nasłuchu przekłada ręcznie `dom.ts`.
  const kształty = O.kształtyDla([...opisy, ...(g === 'dom' ? ['AddEventListenerOptions EventListenerOptions ClientQueryOptions', STATYSTYKI.join(' ')] : g === 'node' ? ['NodeJS.GCOptions'] : [])]);
  const linie = (obiekt) => Object.entries(obiekt).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n');
  return `${NAGŁÓWEK}import type { Globalne, Kształty, Składowa } from './opcje.js';

/** Kształt → [polska:angielska …, pole:kształt …, metody]. */
export const KSZTAŁTY: Kształty = {
${linie(kształty)}
};

/** [cel, polska, angielska, rodzaj, argumenty, wynik] */
export const SKŁADOWE_OPCJI: [string, string, string, ...Składowa][] = [
${składowe.map((w) => `  ${JSON.stringify(w)},`).join('\n')}
];

/** Opakowania dla ręcznych tabel: \`Interfejs.angielska\`. */
export const RĘCZNE_OPCJE: Record<string, Składowa> = {
${linie(ręczne)}
};

export const GLOBALNE_OPCJE: Record<string, Globalne> = {
${linie(globalne)}
};
`;
}

/** Typy dla `generuj.ts` i eksportów `index.ts`. */
function plikSygnatur() {
  const globalne = eksportowane.map((a) => `  ${a}: ${O.globalnyTyp(a)};`);
  const treść = [...globalne, ...[...sygnatury.values()].flat()].join('\n');
  // Kształty wymienione w eksportach powtarzamy tu, bo `index.ts` nie ładuje typów DOM.
  const potrzebne = new Set();
  const szukaj = (tekst) => {
    for (const [, nazwa] of tekst.matchAll(/polskie\.(?:We|Wy)_(\w+)/g)) {
      const interfejs = wszystkieTypy.find((t) => new RegExp(`^interface (?:We|Wy)_${nazwa}\\b`).test(t));
      for (const t of wszystkieTypy.filter((x) => new RegExp(`^interface (?:We|Wy)_${nazwa}\\b`).test(x))) {
        if (interfejs && !potrzebne.has(t)) {
          potrzebne.add(t);
          szukaj(t);
        }
      }
    }
  };
  globalne.forEach(szukaj);
  return `${NAGŁÓWEK}declare global {
namespace polskie {
${[...potrzebne].join('\n')}
}
}

export interface TypyGlobalne {
${globalne.join('\n')}
}

/** \`Interfejs.polska\` → linie deklaracji w \`typy*.ts\`. */
export const SYGNATURY: Record<string, string[]> = {
${[...sygnatury].map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n')}
};
`;
}

const wszystkieTypy = Object.values(O.typyKształtów).flat();
writeFileSync(path.join(SRC, 'gen-sygnatury.ts'), plikSygnatur());
const NAZWA_GRUPY = { es: 'es', dom: 'dom', node: 'node' };
for (const g of GRUPY) {
  writeFileSync(path.join(SRC, `gen-typy-${NAZWA_GRUPY[g]}.ts`), plikTypów(g));
  writeFileSync(path.join(SRC, `gen-tabele-${NAZWA_GRUPY[g]}.ts`), plikTabel(g));
  writeFileSync(path.join(SRC, `gen-opcje-${NAZWA_GRUPY[g]}.ts`), plikOpcji(g));
  console.log(g, 'opakowania', opakowania[g].size, 'ręczne', opakowaniaRęczne[g].size, 'globalne', globalneOpisy[g].size, 'kształty', O.typyKształtów[g].length);
  console.log(g, 'typy', aliasyTypów[g].length, 'zmienne', zmienne[g].length, 'interfejsy', typy[g].size, 'cele', cele[g].size);
}
const POWODY = new Set(pominięte);
const literały = [...bezCelu].filter((n) => !O.kształty.has(n)).sort();
writeFileSync(path.join(ROOT, 'tools/wbudowane-pominiete.txt'), `${[...POWODY].sort().join('\n')}\n# interfejsy bez prototypu poza opakowaniami: bazy słowników obsługują kształty pochodne, strumienie i czasomierze ręczne tabele, resztę opisuje tools/zostaje.mjs:\n${literały.join(' ')}\n`);
console.log('pominięte', POWODY.size, 'bez prototypu i opakowań', literały.length);

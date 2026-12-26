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

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'packages/wbudowane/src');
// Bez prototypu, żeby `toString` czy `constructor` nie były „w słowniku”.
const json = (plik) => Object.assign(Object.create(null), JSON.parse(readFileSync(path.join(ROOT, plik), 'utf8')));
const GLOBALNE = json('tools/globalne.json');
const SKŁADOWE = json('tools/skladowe.json');
const { DICTIONARY, TYPE_NAMES } = await import(pathToFileURL(path.join(ROOT, 'packages/core/dist/index.js')).href);

const deklaracje = globalne();
const tabele = await Promise.all(['tabele', 'tabele-dom', 'tabele-node'].map((p) => import(pathToFileURL(path.join(SRC, `${p}.ts`)).href)));
const ręczne = [tabele[0].TABELE, tabele[1].TABELE_DOM, tabele[2].TABELE_NODE].flatMap((t) => Object.values(t))
  .flatMap((t) => [t.typ, t.tylkoOdczyt?.typ].filter(Boolean).map((typ) => ({ typ: typ.replace(/<.*$/, ''), aliasy: t.aliasy })));
/** `Interfejs.angielska` → polska nazwa z ręcznej tabeli. */
const ręczneWInterfejsie = new Map(ręczne.flatMap(({ typ, aliasy }) => Object.entries(aliasy).map(([polska, angielska]) => [`${typ}.${angielska}`, polska])));
const ręczneAngielskie = new Map(ręczne.flatMap(({ aliasy }) => Object.entries(aliasy).map(([p, a]) => [a, p])));
const ręcznePolskie = new Map();
for (const { aliasy } of ręczne) for (const [p, a] of Object.entries(aliasy)) (ręcznePolskie.get(p) ?? ręcznePolskie.set(p, new Set()).get(p)).add(a);
const ręczneGlobalne = new Map(pary(path.join(SRC, 'index.ts')).concat(pary(path.join(SRC, 'node.ts')), pary(path.join(SRC, 'dom.ts'))).filter(([, p]) => p).map(([a, p]) => [a, p]));
const angielskieSkładowe = new Set([...deklaracje.values()].flatMap((d) => [...d.składowe.keys()]));
const angielskieGlobalne = new Set([...deklaracje.keys()]);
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
  // Klasy z przestrzeni nazw (`Intl.NumberFormat`) nazywają się jak globalne.
  const polska = (d.przestrzeń ? GLOBALNE[angielska] : undefined) ?? SKŁADOWE[angielska] ?? ręczneAngielskie.get(angielska);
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
      if (!polska) continue;
      const cel = d.nazwa in UKRYTE_PROTOTYPY ? `=${d.nazwa}` : d.przestrzeń ? d.nazwa : d.wartość ? `${d.nazwa}#` : singletony.get(d.nazwa);
      const mapa = cele[s.źródło];
      if (!mapa.has(cel)) mapa.set(cel, new Map());
      mapa.get(cel).set(polska, angielska);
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
    const tekst = `interface ${krótka}${d.parametry} {\n${pola.map(([p, a, odczyt]) => `  ${odczyt ? 'readonly ' : ''}${p}: ${krótka}${argumenty}['${a}'];`).join('\n')}\n}`;
    if (!przestrzenie.has(ns)) przestrzenie.set(ns, []);
    przestrzenie.get(ns).push(tekst);
  }
  const bloki = [...przestrzenie].map(([ns, bloki]) => (ns ? `${ns.split('.').reduceRight((w, n) => `namespace ${n} {\n${w}\n}`, bloki.join('\n'))}` : bloki.join('\n')));
  const wartości = zmienne[g].map(([p, a]) => `var ${p}: typeof ${a};`);
  for (const d of deklaracje.values()) {
    if (!d.przestrzeń) continue;
    const pola = [...d.składowe].flatMap(([angielska, s]) => {
      const polska = s.źródło === g ? nazwaSkładowej(angielska, d) : undefined;
      return polska && !d.składowe.has(polska) ? [`const ${polska}: typeof ${d.nazwa}.${angielska};`] : [];
    });
    if (pola.length) bloki.push(`namespace ${d.nazwa} {\n${[...new Set(pola)].join('\n')}\n}`);
  }
  return `${NAGŁÓWEK}${ODWOŁANIA[g]}\ndeclare global {\n${[...aliasyTypów[g], ...wartości, ...bloki].join('\n')}\n}\n\nexport {};\n`;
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

const NAZWA_GRUPY = { es: 'es', dom: 'dom', node: 'node' };
for (const g of GRUPY) {
  writeFileSync(path.join(SRC, `gen-typy-${NAZWA_GRUPY[g]}.ts`), plikTypów(g));
  writeFileSync(path.join(SRC, `gen-tabele-${NAZWA_GRUPY[g]}.ts`), plikTabel(g));
  console.log(g, 'typy', aliasyTypów[g].length, 'zmienne', zmienne[g].length, 'interfejsy', typy[g].size, 'cele', cele[g].size);
}
const POWODY = new Set(pominięte);
writeFileSync(path.join(ROOT, 'tools/wbudowane-pominiete.txt'), `${[...POWODY].sort().join('\n')}\n# interfejsy bez prototypu (obiekty zwracane jako literały):\n${[...bezCelu].sort().join(' ')}\n`);
console.log('pominięte', POWODY.size, 'bez prototypu', bezCelu.size);

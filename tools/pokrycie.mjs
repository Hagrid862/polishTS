#!/usr/bin/env node
// Ile publicznego API bibliotek ma polskie nazwy i czego brakuje.
//   node tools/pokrycie.mjs                 test: błąd, gdy coś nie jest ani przetłumaczone, ani opisane,
//                                           paczka nie jest mierzona albo README jest nieaktualne
//   node tools/pokrycie.mjs --braki [pkg]   surowa lista brakujących nazw
//   node tools/pokrycie.mjs --readme        odświeża sekcję „Co zostaje po angielsku” w README paczek
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';
import { eksporty as eksportyWejść, pary, wejścia } from './nazwy.mjs';
import { BEZ_POWIERZCHNI, DODATKOWE_ŹRÓDŁA, POWIERZCHNIE } from './powierzchnie.mjs';
import { globalne, podział } from './lib-globalne.mjs';
import { biblioteki, czyKształt, nazywanie, polaKształtu, przodkowie } from './lib-slowniki.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { TYPE_NAMES } = await import(pathToFileURL(path.join(ROOT, 'packages/core/dist/index.js')).href);
const modułWbudowanych = (plik) => import(pathToFileURL(path.join(ROOT, 'packages/wbudowane/dist', plik)).href);
const TABELE_RĘCZNE = [...Object.values((await modułWbudowanych('tabele.js')).TABELE), ...Object.values((await modułWbudowanych('tabele-dom.js')).TABELE_DOM)];

/** Nazwy każdej powierzchni, odczytane kompilatorem z zainstalowanej wersji biblioteki. */
export function nazwyPowierzchni(paczka) {
  const katalog = path.join(ROOT, 'packages', paczka);
  const powierzchnie = POWIERZCHNIE[paczka];
  const plik = path.join(katalog, 'src', '__pokrycie__.ts');
  const źródło = powierzchnie.map((p, i) => `import * as m${i} from '${p.moduł ?? 'typescript'}';`).join('\n')
    + powierzchnie.map((p, i) => (p.wyrażenie ? `\nexport const w${i} = m${i}.${p.wyrażenie};` : '')).join('');
  const opcje = { module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2022, skipLibCheck: true, noEmit: true, strict: true };
  const host = ts.createCompilerHost(opcje);
  const { getSourceFile, fileExists, readFile } = host;
  host.getSourceFile = (nazwa, wersja) => (nazwa === plik ? ts.createSourceFile(nazwa, źródło, wersja) : getSourceFile.call(host, nazwa, wersja));
  host.fileExists = (nazwa) => nazwa === plik || fileExists.call(host, nazwa);
  host.readFile = (nazwa) => (nazwa === plik ? źródło : readFile.call(host, nazwa));
  const program = ts.createProgram([plik], opcje, host);
  const checker = program.getTypeChecker();
  const importy = program.getSourceFile(plik).statements;

  return new Map(powierzchnie.map((p, i) => {
    if (p.globalne) return [p.id, nazwyGlobalne(p.globalne)];
    if (p.zdarzenia) return [p.id, nazwyZdarzeń()];
    if (p.kształty) return [p.id, [...polaKształtów().keys()].sort()];
    if (p.lista) return [p.id, p.lista.split(' ').sort()];
    const moduł = checker.getSymbolAtLocation(importy[i].moduleSpecifier);
    if (!moduł) throw new Error(`${paczka}: nie znaleziono modułu ${p.moduł}`);
    const eksporty = checker.getExportsOfModule(moduł);
    const rozwiń = (s) => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s);
    const własne = (składowe) => składowe
      .filter((s) => (s.declarations ?? []).some((d) => !/\/node_modules\/(?:typescript\/lib|@types\/node)\//.test(d.getSourceFile().fileName)))
      .filter((s) => !(s.declarations ?? []).every((d) => ts.getCombinedModifierFlags(d) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)))
      .map((s) => s.name);
    let nazwy;
    if (p.szczegóły) {
      nazwy = [...szczegóły(checker, eksporty, powierzchnie.filter((inna) => inna.moduł === p.moduł && !inna.szczegóły))];
    } else if (p.typy) {
      // Tylko czyste typy; klasy i wartości z typem liczą się w powierzchni eksportów.
      nazwy = eksporty.filter((s) => !(rozwiń(s).flags & ts.SymbolFlags.Value) && rozwiń(s).flags & ts.SymbolFlags.Type).map((s) => s.name);
    } else if (p.literały) {
      const symbol = eksporty.find((s) => s.name === p.typ);
      if (!symbol) throw new Error(`${paczka}: ${p.moduł} nie ma typu ${p.typ}`);
      nazwy = checker.getDeclaredTypeOfSymbol(rozwiń(symbol)).types.map((t) => t.value);
    } else if (p.wyrażenie) {
      const deklaracja = program.getSourceFile(plik).statements
        .filter(ts.isVariableStatement).map((s) => s.declarationList.declarations[0]).find((d) => d.name.text === `w${i}`);
      nazwy = własne(checker.getPropertiesOfType(checker.getTypeAtLocation(deklaracja.name)));
    } else if (p.typ) {
      const symbol = eksporty.find((s) => s.name === p.typ) ?? moduł.exports?.get(p.typ);
      if (!symbol) throw new Error(`${paczka}: ${p.moduł} nie ma typu ${p.typ}`);
      const typ = checker.getDeclaredTypeOfSymbol(rozwiń(symbol));
      // Bez składowych odziedziczonych po Node.js i bibliotece standardowej.
      nazwy = własne(checker.getPropertiesOfType(typ));
    } else {
      nazwy = eksporty
        .filter((s) => {
          const cel = rozwiń(s);
          if (!(cel.flags & ts.SymbolFlags.Value)) return false;
          return !p.tylkoFunkcje || (cel.flags & ts.SymbolFlags.Class) === 0;
        })
        .map((s) => s.name);
    }
    // `$count` czy `$connect` to nazwy publiczne (drizzle, Prisma), więc pomijane są tylko wewnętrzne.
    const ukryte = /^(?:_|\$\$|__@|~|#)/;
    return [p.id, [...new Set(nazwy)].filter((n) => n !== 'default' && !ukryte.test(n) && !p.pomiń?.test(n)).sort()];
  }));
}

/**
 * Nazwy, których nie widać wśród eksportów: klucze obiektów przyjmowanych jako argumenty oraz pola
 * i metody zwykłych obiektów zwracanych przez funkcje biblioteki (i metody mierzonych klas).
 * Klasy i typy z lib.dom oraz Node.js mają nazwy z `@polishts/wbudowane`.
 */
function szczegóły(checker, eksporty, powierzchnie) {
  const wynik = new Set();
  const obca = /\/node_modules\/(?:\.pnpm\/[^/]+\/node_modules\/)?(?:typescript\/lib|@types\/node|undici-types|csstype)\/|\/typescript\/lib\//;
  // W paczkach PolishTS (`własna`) prywatne składowe nie są API, a klasy z powierzchnią `typ` są mierzone tam.
  const nasza = powierzchnie.some((p) => p.własna);
  const prywatna = (s) => (s.declarations ?? []).every((d) => ts.getCombinedModifierFlags(d) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected));
  const własna = (s) => (s.declarations ?? []).some((d) => !obca.test(d.getSourceFile().fileName)) && !(nasza && prywatna(s));
  const mierzonaOsobno = (o) => nasza && o.symbol?.flags & ts.SymbolFlags.Class && powierzchnie.some((p) => p.typ === o.symbol.name);
  const rozwiń = (s) => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s);
  const funkcjami = (t) => checker.getSignaturesOfType(t, ts.SignatureKind.Call).length > 0;
  const obiekty = (t, widziane = new Set()) => {
    if (!t || widziane.has(t)) return [];
    widziane.add(t);
    if (t.isUnion() || t.isIntersection()) return t.types.flatMap((x) => obiekty(x, widziane));
    if (t.flags & ts.TypeFlags.TypeParameter) return obiekty(checker.getBaseConstraintOfType(t), widziane);
    if (!(t.flags & ts.TypeFlags.Object) || funkcjami(t) || checker.isArrayType(t) || checker.isTupleType(t)
      || checker.getSignaturesOfType(t, ts.SignatureKind.Construct).length) return [];
    return [t];
  };
  const pola = (t) => obiekty(t).filter((o) => !(o.symbol?.flags & ts.SymbolFlags.Class))
    .flatMap((o) => checker.getPropertiesOfType(o)).filter((s) => własna(s));
  const funkcja = (t) => {
    for (const sygnatura of [...checker.getSignaturesOfType(t, ts.SignatureKind.Call), ...checker.getSignaturesOfType(t, ts.SignatureKind.Construct)]) {
      for (const parametr of sygnatura.getParameters()) {
        if (!parametr.valueDeclaration) continue;
        for (const s of pola(checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(parametr, parametr.valueDeclaration)))) wynik.add(s.name);
      }
      const zwracany = checker.getReturnTypeOfSignature(sygnatura);
      for (const o of obiekty(checker.getAwaitedType(zwracany) ?? zwracany)) {
        if (mierzonaOsobno(o)) continue;
        for (const s of checker.getPropertiesOfType(o)) if (własna(s)) wynik.add(s.name);
      }
    }
  };
  for (const eksport of eksporty) {
    const cel = rozwiń(eksport);
    if (cel.flags & ts.SymbolFlags.Value && cel.valueDeclaration && powierzchnie.some((p) => !p.typ && !p.typy)) {
      funkcja(checker.getTypeOfSymbolAtLocation(cel, cel.valueDeclaration));
    }
    if (powierzchnie.some((p) => p.typ === eksport.name && !p.literały)) {
      for (const składowa of checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(cel))) {
        if (własna(składowa)) funkcja(checker.getTypeOfSymbol(składowa));
      }
    }
  }
  return wynik;
}

/** Nazwy wbudowane JavaScriptu, DOM i Node.js danego rodzaju. */
function nazwyGlobalne(rodzaj) {
  const { instalowane } = podział();
  const tłumaczoneSłowami = new Set(Object.values(TYPE_NAMES));
  const nazwy = [...globalne().values()].flatMap((d) => {
    const krótka = d.nazwa.split('.').pop();
    if (krótka.startsWith('_') || d.nazwa === 'NodeJS.EventEmitter') return [];
    if (rodzaj === 'typy') return d.typ && !tłumaczoneSłowami.has(d.nazwa) ? [krótka] : [];
    if (rodzaj === 'wartości') return d.wartość && !d.nazwa.includes('.') && !NIE_W_GLOBALTHIS.has(d.nazwa) ? [krótka] : [];
    return instalowane.has(d) || d.przestrzeń ? [...d.składowe.keys()] : [];
  });
  return [...new Set(nazwy)].sort();
}

/** Nazwy zdarzeń ze wszystkich interfejsów `*EventMap` z `lib.dom`. */
function nazwyZdarzeń() {
  const { checker, deklaracje } = biblioteki();
  const nazwy = [...deklaracje].filter(([n]) => /^[A-Z]\w*EventMap$/.test(n)).flatMap(([, węzły]) => węzły
    .filter((w) => ts.isInterfaceDeclaration(w) && /lib\.dom/.test(w.getSourceFile().fileName))
    .flatMap((w) => w.members.map((m) => m.name?.text).filter(Boolean)));
  if (!checker) throw new Error('brak bibliotek');
  return [...new Set(nazwy)].sort();
}

/**
 * `Kształt.pole` każdego słownika opcji i literału wyniku → czy opakowania z `@polishts/wbudowane`
 * naprawdę je obsługują (`polska`), czy nazwa jest po polsku taka sama (`toSamo`).
 */
function polaKształtów() {
  // Tabele, których używa program, a nie to, co dałoby się wyprowadzić ze słowników.
  const obsługiwane = new Map();
  for (const tabela of TABELE_RĘCZNE) {
    const nazwa = tabela.typ.replace(/<.*$/, '');
    const zbiór = obsługiwane.get(nazwa) ?? obsługiwane.set(nazwa, new Set()).get(nazwa);
    Object.values(tabela.aliasy).forEach((a) => zbiór.add(a));
  }
  for (const g of ['es', 'dom', 'node']) {
    const tekst = readFileSync(path.join(ROOT, `packages/wbudowane/src/gen-opcje-${g}.ts`), 'utf8');
    for (const [, nazwa, wpis] of tekst.slice(0, tekst.indexOf('export const SKŁADOWE_OPCJI')).matchAll(/^  ("[^"]+"): (\[.*\]),$/gm)) {
      const [klucze] = JSON.parse(wpis);
      const angielskie = klucze.replace(/^!/, '').split(' ').filter(Boolean).map((para) => para.slice(para.indexOf(':') + 1));
      for (const k of [JSON.parse(nazwa), ...przodkowie(JSON.parse(nazwa))]) {
        const zbiór = obsługiwane.get(k) ?? obsługiwane.set(k, new Set()).get(k);
        angielskie.forEach((a) => zbiór.add(a));
      }
    }
  }
  const nazwij = nazywanie(new Map());
  const wynik = new Map();
  for (const nazwa of globalne().keys()) {
    if (!czyKształt(nazwa)) continue;
    for (const [angielska] of polaKształtu(nazwa)) {
      wynik.set(`${nazwa}.${angielska}`, {
        polska: obsługiwane.get(nazwa)?.has(angielska) ?? false,
        toSamo: nazwij(nazwa, angielska) === angielska,
      });
    }
  }
  return wynik;
}

/** Nazwy modułów CommonJS i słowo kluczowe: nie są właściwościami `globalThis`. */
const NIE_W_GLOBALTHIS = new Set(['require', 'module', 'exports', '__dirname', '__filename', 'undefined']);

/** Pary z kodu paczki: [angielskie, polskie, tabela]. */
export function paryPaczki(paczka) {
  const src = path.join(ROOT, 'packages', paczka, 'src');
  const własne = readdirSync(src, { recursive: true }).filter((p) => /\.[cm]?tsx?$/.test(p)).map((p) => path.join(src, p));
  const dodatkowe = (DODATKOWE_ŹRÓDŁA[paczka] ?? []).map((p) => path.join(ROOT, 'packages', p));
  return [...własne, ...dodatkowe].flatMap(pary);
}

/**
 * Angielskie nazwy z polskim odpowiednikiem w danej powierzchni. Eksport liczy się tylko jako
 * eksport (albo z tabeli wskazanej w `tabele`), a składowa typu tylko z tabel tej powierzchni.
 */
function pokryte(powierzchnia, wszystkie) {
  const tylkoEksporty = !powierzchnia.typ && !powierzchnia.wyrażenie && !powierzchnia.lista && !powierzchnia.globalne && !powierzchnia.szczegóły;
  const globalnaNazwa = powierzchnia.globalne === 'typy' || powierzchnia.globalne === 'wartości';
  const dozwolone = globalnaNazwa ? ['eksport', 'globalne'] : tylkoEksporty ? ['eksport', ...(powierzchnia.tabele ?? [])] : powierzchnia.tabele;
  // Nazwy zdarzeń to argumenty, nie składowe.
  const zdarzeniowa = (tabela) => /^ZDARZENIA_/.test(tabela);
  return new Set(wszystkie
    .filter(([, , tabela]) => !dozwolone || tabela === 'adnotacja' || dozwolone.includes(tabela))
    .filter(([, , tabela]) => !zdarzeniowa(tabela) || dozwolone?.includes(tabela))
    .map(([angielskie]) => angielskie));
}

export async function pokrycie(paczka) {
  const { ZOSTAJE } = await import('./zostaje.mjs');
  // Alias eksportu liczy się tylko wtedy, gdy paczka naprawdę go wystawia w którymś wejściu.
  const wystawione = new Set(eksportyWejść(wejścia(path.join(ROOT, 'packages', paczka))));
  const wszystkiePary = paryPaczki(paczka).filter(([, polskie, tabela]) => tabela !== 'eksport' || wystawione.has(polskie));
  const nazwy = nazwyPowierzchni(paczka);
  const zostaje = ZOSTAJE[paczka] ?? [];
  // Typ, który po polsku nazywa się tak samo, ma w tools/typy.json tę samą nazwę po obu stronach.
  const toSamoTypy = new Set(Object.entries(JSON.parse(readFileSync(path.join(ROOT, 'tools/typy.json'), 'utf8'))).filter(([a, b]) => a === b).map(([a]) => a));
  const identyczne = (plik) => new Set(Object.entries(JSON.parse(readFileSync(path.join(ROOT, 'tools', plik), 'utf8'))).filter(([a, b]) => a === b).map(([a]) => a));
  const toSamoZdarzenia = new Set(['start', 'stop']);
  const toSamoGlobalne = { typy: identyczne('globalne.json'), wartości: identyczne('globalne.json'), składowe: identyczne('skladowe.json') };
  const opisane = new Set(zostaje.flatMap((z) => z.nazwy));
  const zbędne = new Set(opisane);
  const powierzchnie = POWIERZCHNIE[paczka].map((p) => {
    let lista = nazwy.get(p.id);
    // We własnym API obok angielskich nazw stoją już ich polskie aliasy.
    if (p.własna) {
      const aliasy = new Set([...wszystkiePary.map(([, polskie]) => polskie), ...(p.polskie?.split(' ') ?? [])]);
      lista = lista.filter((n) => !aliasy.has(n));
    }
    const pola = p.kształty ? polaKształtów() : undefined;
    const polskie = pola ? new Set(lista.filter((n) => pola.get(n).polska)) : pokryte(p, wszystkiePary);
    const toSame = (n) => (Boolean(p.typy) && toSamoTypy.has(n)) || Boolean(p.globalne && toSamoGlobalne[p.globalne].has(n))
      || Boolean(pola?.get(n).toSamo) || Boolean(p.zdarzenia && toSamoZdarzenia.has(n));
    // `Kształt.*` opisuje wszystkie pola kształtu.
    const wpis = (n) => (opisane.has(n) ? n : pola && opisane.has(`${n.slice(0, n.lastIndexOf('.'))}.*`) ? `${n.slice(0, n.lastIndexOf('.'))}.*` : undefined);
    for (const n of lista) if (!polskie.has(n) && wpis(n)) zbędne.delete(wpis(n));
    return {
      id: p.id,
      lista,
      wszystkie: lista.length,
      przetłumaczone: lista.filter((n) => polskie.has(n)).length,
      opisane: lista.filter((n) => !polskie.has(n) && (wpis(n) || toSame(n))).length,
      braki: lista.filter((n) => !polskie.has(n) && !wpis(n) && !toSame(n)),
    };
  });
  return { paczka, powierzchnie, zbędne: [...zbędne], zostaje };
}

/** Paczka, która nie ma ani powierzchni, ani powodu, żeby jej nie mierzyć. */
export function niezmierzone() {
  return readdirSync(path.join(ROOT, 'packages'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !(d.name in POWIERZCHNIE) && !(d.name in BEZ_POWIERZCHNI))
    .map((d) => d.name);
}

const POCZĄTEK = '<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->';
const KONIEC = '<!-- /po-angielsku -->';

export function sekcja({ paczka, powierzchnie, zostaje }) {
  const suma = (klucz) => powierzchnie.reduce((s, p) => s + p[klucz], 0);
  const wiersze = powierzchnie.map((p) => `| \`${p.id}\` | ${p.przetłumaczone} | ${p.opisane} | ${p.wszystkie} |`);
  const listy = zostaje.map((z) => `- ${z.powód}: ${z.nazwy.map((n) => `\`${n}\``).join(', ')}`);
  return [
    POCZĄTEK,
    '## Co zostaje po angielsku',
    '',
    `Polską nazwę ma ${suma('przetłumaczone')} z ${suma('wszystkie')} nazw publicznego API (mierzone: ${powierzchnie.map((p) => `\`${p.id}\``).join(', ')}). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.`,
    '',
    '| Powierzchnia | Po polsku | Zostaje | Razem |',
    '|---|---|---|---|',
    ...wiersze,
    '',
    ...listy,
    ...(UWAGI[paczka] ?? []).map((u) => `- ${u}`),
    KONIEC,
  ].join('\n');
}

const UWAGI = (await import('./zostaje.mjs')).UWAGI;

function zReadme(paczka, tekst) {
  const plik = path.join(ROOT, 'packages', paczka, 'README.md');
  const obecny = readFileSync(plik, 'utf8');
  const od = obecny.indexOf(POCZĄTEK);
  const nowy = od < 0 ? `${obecny.trimEnd()}\n\n${tekst}\n` : obecny.slice(0, od) + tekst + obecny.slice(obecny.indexOf(KONIEC) + KONIEC.length);
  return { plik, obecny, nowy };
}

export const aktualneReadme = (wynik) => {
  const { obecny, nowy } = zReadme(wynik.paczka, sekcja(wynik));
  return obecny === nowy;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [tryb, tylko] = process.argv.slice(2);
  const paczki = tylko ? [tylko] : Object.keys(POWIERZCHNIE);
  let błędy = 0;
  for (const paczka of niezmierzone()) {
    console.log(`${paczka}: brak w tools/powierzchnie.mjs (POWIERZCHNIE albo BEZ_POWIERZCHNI)`);
    błędy++;
  }
  for (const paczka of paczki) {
    const wynik = await pokrycie(paczka);
    const suma = (klucz) => wynik.powierzchnie.reduce((s, p) => s + p[klucz], 0);
    const braki = wynik.powierzchnie.filter((p) => p.braki.length);
    console.log(`${paczka}: ${suma('przetłumaczone')}/${suma('wszystkie')} po polsku, ${suma('opisane')} zostaje, ${suma('wszystkie') - suma('przetłumaczone') - suma('opisane')} braków`);
    for (const p of braki) console.log(`  BRAK [${p.id}] ${p.braki.join(' ')}`);
    if (wynik.zbędne.length) console.log(`  ZBĘDNE w tools/zostaje.mjs: ${wynik.zbędne.join(' ')}`);
    błędy += braki.length + wynik.zbędne.length;
    // README paczki `wbudowane` w całości generuje jej `generuj.ts`.
    if (paczka === 'wbudowane') continue;
    if (tryb === '--readme') {
      const { plik, nowy } = zReadme(paczka, sekcja(wynik));
      writeFileSync(plik, nowy);
    } else if (!aktualneReadme(wynik)) {
      console.log('  README ma nieaktualną sekcję: uruchom `node tools/pokrycie.mjs --readme`');
      błędy++;
    }
  }
  if (błędy && tryb !== '--braki') process.exitCode = 1;
}

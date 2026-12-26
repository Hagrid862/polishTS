// Kształty zwykłych obiektów z `lib.*.d.ts` i `@types/node`: słowniki opcji oraz wyniki bez prototypu.
// Z tego korzystają `generuj-opcje.mjs` (opakowania w `@polishts/wbudowane`) i `pokrycie.mjs`.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { czySłownikOpcji, globalne, podział } from './lib-globalne.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let pamięć;

/** Program TypeScriptu z samymi bibliotekami i pomocnicze wyszukiwanie deklaracji po nazwie globalnej. */
export function biblioteki() {
  if (pamięć) return pamięć;
  const plik = path.join(ROOT, 'packages/wbudowane/__slowniki__.ts');
  const opcje = {
    target: ts.ScriptTarget.ESNext, lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts', 'lib.dom.asynciterable.d.ts'],
    types: ['node'], typeRoots: [path.join(ROOT, 'node_modules/@types')], noEmit: true, skipLibCheck: true,
  };
  const host = ts.createCompilerHost(opcje);
  const getSourceFile = host.getSourceFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  host.getSourceFile = (n, v) => (n === plik ? ts.createSourceFile(n, 'export {}', v) : getSourceFile(n, v));
  host.fileExists = (n) => n === plik || fileExists(n);
  const program = ts.createProgram([plik], opcje, host);
  const checker = program.getTypeChecker();

  /** Nazwa globalna → deklaracje interfejsów, klas, funkcji i zmiennych. */
  const deklaracje = new Map();
  const dodaj = (nazwa, węzeł) => (deklaracje.get(nazwa) ?? deklaracje.set(nazwa, []).get(nazwa)).push(węzeł);
  const odwiedź = (węzły, przedrostek) => {
    for (const w of węzły) {
      if (ts.isModuleDeclaration(w)) {
        if (!w.body) continue;
        if (w.flags & ts.NodeFlags.GlobalAugmentation) odwiedź(w.body.statements, '');
        else if (ts.isIdentifier(w.name) && ts.isModuleBlock(w.body)) odwiedź(w.body.statements, `${przedrostek}${w.name.text}.`);
        else if (ts.isStringLiteral(w.name)) odwiedź(w.body.statements.filter((s) => ts.isModuleDeclaration(s) && s.flags & ts.NodeFlags.GlobalAugmentation), '');
        continue;
      }
      if ((ts.isInterfaceDeclaration(w) || ts.isClassDeclaration(w) || ts.isFunctionDeclaration(w)) && w.name) dodaj(przedrostek + w.name.text, w);
      else if (ts.isVariableStatement(w)) for (const v of w.declarationList.declarations) if (ts.isIdentifier(v.name)) dodaj(przedrostek + v.name.text, v);
    }
  };
  for (const sf of program.getSourceFiles()) {
    if (!/\/typescript\/lib\/lib\.[^/]*$|\/@types\/node\//.test(sf.fileName)) continue;
    odwiedź(ts.isExternalModule(sf) ? sf.statements.filter((s) => ts.isModuleDeclaration(s)) : sf.statements, '');
  }
  pamięć = { program, checker, deklaracje };
  return pamięć;
}

/** Nazwa globalna symbolu typu (`Intl.NumberFormatOptions`). */
export function nazwaSymbolu(checker, symbol) {
  return checker.getFullyQualifiedName(symbol).replace(/^".*?"\./, '').replace(/^global\./, '');
}

/**
 * Interfejsy, które nie są słownikami ani literałami: strumienie, gniazda, czasomierze i błędy Node.js
 * mają ręczne tabele w `node.ts`, a reszta to protokoły iteracji, system modułów CommonJS i alias `DOMRect`.
 */
const POZA_KSZTAŁTAMI = /^(Readonly(Array|Set|Map)|NodeJS\.(ReadableStream|WritableStream|ReadWriteStream|ErrnoException|Socket|ReadStream|WriteStream|Timeout|Immediate|Timer|RefCounted|ProcessEnv)|NodeModule|NodeRequire|RequireResolve|ClientRect|(Async)?Iterable(Iterator)?|(NodeJS\.|Intl\.)?\w*Iterator)$/;

/** Czy interfejs opisuje zwykły obiekt: opcje, inicjalizator albo wynik bez prototypu. */
export function czyKształt(nazwa) {
  const d = globalne().get(nazwa);
  if (!d || !d.typ || d.przestrzeń || (!d.składowe.size && !d.dziedziczy.length) || /(EventMap|TagNameMap|NameMap|Constructor)$/.test(nazwa) || nazwa === 'Object' || POZA_KSZTAŁTAMI.test(nazwa)) return false;
  const { instalowane, maCel, rozwiązana } = podział();
  // Literał nie dziedziczy po klasie; wyjątkiem są tablice z dopiskami (`RegExpMatchArray`).
  const poKlasie = d.dziedziczy.some((n) => {
    const rodzic = rozwiązana(nazwa, n.replace(/<.*$/, ''));
    return rodzic && !/^(Readonly)?Array$/.test(rodzic.nazwa) && (instalowane.has(rodzic) || maCel(rodzic)) && !czySłownikOpcji(rodzic);
  });
  if (poKlasie) return false;
  return czySłownikOpcji(d) || (!instalowane.has(d) && !maCel(d) && nazwa !== 'NodeJS.EventEmitter');
}

/** Interfejs z tablicą jako przodkiem (`RegExpExecArray`): polskie nazwy trafiają na samą tablicę. */
export function czyTablica(nazwa) {
  const d = globalne().get(nazwa);
  return Boolean(d?.dziedziczy.some((n) => /^(Array|ReadonlyArray)\b/.test(n) || czyTablica(n)));
}

/** Kształt razem z przodkami, które same są kształtami. */
export function przodkowie(nazwa, widziane = new Set()) {
  const { rozwiązana } = podział();
  const d = globalne().get(nazwa);
  return (d?.dziedziczy ?? []).flatMap((n) => {
    const rodzic = rozwiązana(nazwa, n.replace(/<.*$/, ''));
    if (!rodzic || widziane.has(rodzic.nazwa)) return [];
    widziane.add(rodzic.nazwa);
    return [rodzic.nazwa, ...przodkowie(rodzic.nazwa, widziane)];
  });
}

/** Symbol interfejsu o podanej nazwie globalnej. */
export function symbolKształtu(nazwa) {
  const { checker, deklaracje } = biblioteki();
  const węzeł = deklaracje.get(nazwa)?.find((w) => ts.isInterfaceDeclaration(w) || ts.isClassDeclaration(w));
  return węzeł && checker.getSymbolAtLocation(węzeł.name);
}

/** Pola kształtu razem z odziedziczonymi: `[nazwa, symbol, węzeł]`. */
export function polaKształtu(nazwa) {
  const { checker } = biblioteki();
  const symbol = symbolKształtu(nazwa);
  if (!symbol) return [];
  const tablica = czyTablica(nazwa);
  return checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol)).flatMap((s) => {
    // Kształt będący tablicą: składowe samej tablicy ma już `Array.prototype`.
    if (tablica && s.declarations?.every((d) => /^(Readonly)?Array$/.test(d.parent?.name?.text ?? ''))) return [];
    const węzeł = s.valueDeclaration ?? s.declarations?.[0];
    const własne = /^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(s.name) && !s.name.startsWith('_');
    return węzeł && własne ? [[s.name, s, węzeł]] : [];
  });
}

const json = (plik) => Object.assign(Object.create(null), JSON.parse(readFileSync(path.join(ROOT, plik), 'utf8')));

/**
 * Polska nazwa pola: `tools/pola.json` (także `Kształt.pole`), potem słownik składowych
 * i ręczne tabele. `undefined`, gdy żadne źródło jej nie ma.
 */
export function nazywanie(ręczne) {
  const POLA = json('tools/pola.json');
  const SKŁADOWE = json('tools/skladowe.json');
  return (kształt, angielska) => POLA[`${kształt}.${angielska}`] ?? POLA[angielska] ?? SKŁADOWE[angielska] ?? ręczne.get(angielska);
}

/**
 * Kształty, których pól z zasady nie tłumaczymy, z powodem. Tę samą listę (imiennie) ma
 * `tools/zostaje.mjs`, a `pokrycie.mjs` sprawdza, że się zgadzają.
 */
export const BEZ_TŁUMACZENIA = /^(\w+JSON|JsonWebKey|RsaOtherPrimesInfo|CredentialPropertiesOutput|NodeJS\.ProcessConfig|PromiseLike|ArrayLike|ArrayBufferView|ConcatArray|ReadonlySetLike|EventListenerObject|IArguments|TemplateStringsArray|ImportMeta|ImportCallOptions|CallableFunction|NewableFunction|WeakKeyTypes|ArrayBufferTypes|WebAssembly\.ValueTypeMap|HTMLTableDataCellElement|HTMLTableHeaderCellElement|StyleMedia|GeneratorFunction|GeneratorFunctionConstructor|AsyncGeneratorFunction|AsyncGeneratorFunctionConstructor|NodeJS\.RequireResolveOptions|NodeJS\.RequireResolve|[\w.]*Registry|\w*Decorator(Context|Target|Result))$/;

/** Słowniki, które są wartościami `RTCStatsReport`. */
export const STATYSTYKI = ['RTCStats', 'RTCIceCandidatePairStats', 'RTCInboundRtpStreamStats', 'RTCOutboundRtpStreamStats', 'RTCReceivedRtpStreamStats', 'RTCRtpStreamStats', 'RTCSentRtpStreamStats', 'RTCTransportStats'];

const ITERATORY = /^(Iterable|IterableIterator|Iterator|IteratorObject|ArrayIterator|MapIterator|SetIterator|AsyncIterable|AsyncIterableIterator|AsyncIterator|AsyncIteratorObject|RegExpStringIterator|SegmentIterator|Intl\.SegmentIterator|NodeJS\.Iterator|NodeJS\.AsyncIterator)$/;
/** Typ deklaruje ogólny kształt, a silnik zwraca albo przyjmuje także jego odmiany. */
const ODMIANY = {
  Algorithm: ['RTCCertificateExpiration'],
  KeyAlgorithm: ['AesKeyAlgorithm', 'EcKeyAlgorithm', 'HmacKeyAlgorithm', 'RsaHashedKeyAlgorithm', 'RsaKeyAlgorithm'],
  // `getExtension('OES_draw_buffers_indexed')` nie ma w `lib.dom` własnego przeciążenia.
  OES_vertex_array_object: ['OES_draw_buffers_indexed'],
};
/** Globalne interfejsy, które składowe biorą z klasy modułu Node.js (`lib.dom` ich nie ma). */
const Z_KLAS_MODUŁÓW = ['URLPattern'];
/** Argumenty, które przyjmuje tylko Node.js: przy załadowanym `lib.dom` typy ich nie pokazują. */
const DODATKOWE_ARGUMENTY = { WebSocket: [[1, 'WebSocketInit']] };
const POJEMNIKI = /^(Array|ReadonlyArray|ConcatArray|ArrayLike|Promise|PromiseLike)$/;

/**
 * Jakie kształty niesie typ: `kształty` (wprost, w tablicy albo w obietnicy), `iterator`
 * (elementy czegoś do iterowania) i `wywołanie` (argumenty funkcji zwrotnej).
 */
export function opisTypu(typ, widziane = new Set(), wynik = { kształty: new Set(), iterator: false, wywołanie: undefined }, głębia = 0) {
  const { checker } = biblioteki();
  if (!typ || widziane.has(typ) || głębia > 5) return wynik;
  widziane.add(typ);
  const dalej = (t) => opisTypu(t, widziane, wynik, głębia + 1);
  for (const argument of typ.aliasTypeArguments ?? []) dalej(argument);
  if (typ.isUnion() || typ.isIntersection()) {
    typ.types.forEach(dalej);
    return wynik;
  }
  if (typ.flags & ts.TypeFlags.TypeParameter) {
    const granica = checker.getBaseConstraintOfType(typ);
    return granica ? dalej(granica) : wynik;
  }
  if (!(typ.flags & ts.TypeFlags.Object)) return wynik;
  const nazwa = typ.symbol ? nazwaSymbolu(checker, typ.symbol) : '';
  if (czyKształt(nazwa) && !BEZ_TŁUMACZENIA.test(nazwa)) [nazwa, ...(Object.hasOwn(ODMIANY, nazwa) ? ODMIANY[nazwa] : [])].forEach((n) => wynik.kształty.add(n));
  else if (POJEMNIKI.test(nazwa)) checker.getTypeArguments(typ).forEach(dalej);
  else if (ITERATORY.test(nazwa)) {
    const [element] = checker.getTypeArguments(typ);
    const przed = wynik.kształty.size;
    if (element) dalej(element);
    if (wynik.kształty.size > przed) wynik.iterator = true;
  } else {
    const [sygnatura] = typ.getCallSignatures();
    if (sygnatura && !wynik.wywołanie) {
      const argumenty = sygnatura.getParameters().map((p) => (p.valueDeclaration ? [...opisTypu(checker.getTypeOfSymbolAtLocation(p, p.valueDeclaration), new Set(widziane)).kształty] : []));
      if (argumenty.some((a) => a.length)) wynik.wywołanie = argumenty;
    }
  }
  return wynik;
}

const sygnaturaWęzła = (węzeł) => ts.isMethodSignature(węzeł) || ts.isMethodDeclaration(węzeł) || ts.isConstructSignatureDeclaration(węzeł)
  || ts.isConstructorDeclaration(węzeł) || ts.isCallSignatureDeclaration(węzeł) || ts.isFunctionDeclaration(węzeł);

/** Opis argumentów i wyniku zbioru sygnatur (przeciążenia scalone). */
function opisSygnatur(węzły) {
  const { checker } = biblioteki();
  const argumenty = [];
  const wynik = new Set();
  let iterator = false;
  for (const węzeł of węzły) {
    węzeł.parameters.filter((p) => p.name.getText() !== 'this').forEach((p, i) => {
      const opis = opisTypu(checker.getTypeAtLocation(p));
      const a = (argumenty[i] ??= { kształty: new Set(), wywołanie: undefined });
      opis.kształty.forEach((k) => a.kształty.add(k));
      a.wywołanie ??= opis.wywołanie;
      // `...args: X[]` obejmuje też dalsze argumenty.
      if (p.dotDotDotToken) a.reszta = true;
    });
    if (!węzeł.type || ts.isConstructorDeclaration(węzeł)) continue;
    const opis = opisTypu(checker.getTypeFromTypeNode(węzeł.type));
    opis.kształty.forEach((k) => wynik.add(k));
    iterator ||= opis.iterator;
  }
  const pusty = argumenty.every((a) => !a?.kształty.size && !a?.wywołanie) && !wynik.size;
  return pusty ? undefined : { argumenty, wynik, iterator, sygnatury: węzły };
}

let pamięćUżyć;

/**
 * - `składowe`: `Interfejs.angielska` → metoda (`m`) albo właściwość (`w`), która bierze lub zwraca kształt;
 * - `funkcje`: nazwa globalna → wywołania i konstruktory (`new`), które biorą lub zwracają kształt,
 *   razem z metodami statycznymi zadeklarowanymi w typie zmiennej;
 * - `kształty`: nazwa → czy trafia do API (`we`), czy z niego wychodzi (`zwraca`), pola kształtowe i metody.
 */
export function użycia() {
  if (pamięćUżyć) return pamięćUżyć;
  const { checker, deklaracje } = biblioteki();
  const składowe = new Map();
  const funkcje = new Map();
  for (const [nazwa, węzły] of deklaracje) {
    if (czyKształt(nazwa)) continue;
    const metody = new Map();
    const właściwości = new Map();
    const wywołania = [];
    const statyczne = new Map();
    for (const węzeł of węzły) {
      if (ts.isFunctionDeclaration(węzeł)) wywołania.push(węzeł);
      else if (ts.isInterfaceDeclaration(węzeł) || ts.isClassDeclaration(węzeł)) {
        for (const m of węzeł.members) {
          if (!m.name || !ts.isIdentifier(m.name)) continue;
          if (sygnaturaWęzła(m)) (metody.get(m.name.text) ?? metody.set(m.name.text, []).get(m.name.text)).push(m);
          else if ((ts.isPropertySignature(m) || ts.isPropertyDeclaration(m) || ts.isGetAccessorDeclaration(m)) && m.type) właściwości.set(m.name.text, m);
        }
      } else if (ts.isVariableDeclaration(węzeł) && węzeł.type) {
        // Typ zmiennej bywa literałem, nazwą (`XConstructor`) albo typem warunkowym.
        const typ = checker.getTypeFromTypeNode(węzeł.type);
        for (const sygnatura of [...typ.getConstructSignatures(), ...typ.getCallSignatures()]) {
          const d = sygnatura.declaration;
          if (d?.parameters && !wywołania.includes(d)) wywołania.push(d);
        }
        if (ts.isTypeLiteralNode(węzeł.type)) {
          for (const m of węzeł.type.members) if (sygnaturaWęzła(m) && m.name) (statyczne.get(m.name.getText()) ?? statyczne.set(m.name.getText(), []).get(m.name.getText())).push(m);
        }
      }
    }
    for (const [angielska, sygnatury] of metody) {
      // Nasłuch ma własne opakowanie w `dom.ts` (nazwy zdarzeń i opcje).
      if (angielska === 'addEventListener' || angielska === 'removeEventListener') continue;
      const opis = opisSygnatur(sygnatury);
      if (opis) składowe.set(`${nazwa}.${angielska}`, { rodzaj: 'm', ...opis });
    }
    for (const [angielska, węzeł] of właściwości) {
      if (metody.has(angielska)) continue;
      // Właściwość o typie funkcji (`process.memoryUsage`) wywołuje się jak metodę.
      const typWłaściwości = checker.getTypeFromTypeNode(węzeł.type);
      const sygnaturyTypu = [...typWłaściwości.getCallSignatures(), ...typWłaściwości.getConstructSignatures()].map((s) => s.declaration).filter((d) => d && d.parameters);
      const wywoływana = sygnaturyTypu.length ? opisSygnatur(sygnaturyTypu) : undefined;
      if (wywoływana) {
        składowe.set(`${nazwa}.${angielska}`, { rodzaj: 'k', ...wywoływana });
        continue;
      }
      const opis = opisTypu(checker.getTypeFromTypeNode(węzeł.type));
      if (opis.kształty.size) składowe.set(`${nazwa}.${angielska}`, { rodzaj: 'w', argumenty: [], wynik: opis.kształty, iterator: opis.iterator, sygnatury: [węzeł] });
    }
    let opis = wywołania.length ? opisSygnatur(wywołania) : undefined;
    for (const [i, kształtArgumentu] of Object.hasOwn(DODATKOWE_ARGUMENTY, nazwa) ? DODATKOWE_ARGUMENTY[nazwa] : []) {
      opis ??= { argumenty: [], wynik: new Set(), iterator: false, sygnatury: wywołania };
      (opis.argumenty[i] ??= { kształty: new Set() }).kształty.add(kształtArgumentu);
    }
    const opisyStatycznych = [...statyczne].flatMap(([angielska, sygnatury]) => {
      const o = opisSygnatur(sygnatury);
      return o ? [[angielska, o]] : [];
    });
    if (opis || opisyStatycznych.length) funkcje.set(nazwa, { ...opis, statyczne: new Map(opisyStatycznych) });
  }

  for (const nazwa of Z_KLAS_MODUŁÓW) {
    const symbol = symbolKształtu(nazwa);
    for (const s of symbol ? checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol)) : []) {
      const sygnatury = (s.declarations ?? []).filter(sygnaturaWęzła);
      const opis = sygnatury.length ? opisSygnatur(sygnatury) : undefined;
      if (opis) składowe.set(`${nazwa}.${s.name}`, { rodzaj: 'm', ...opis });
    }
  }

  const kształty = new Map();
  const kształt = (nazwa) => kształty.get(nazwa) ?? kształty.set(nazwa, { we: false, zwraca: false, wewnątrz: new Map(), metody: new Map() }).get(nazwa);
  const kolejka = [];
  const zaznacz = (nazwa, kierunek) => {
    if (BEZ_TŁUMACZENIA.test(nazwa)) return;
    if (Object.hasOwn(ODMIANY, nazwa)) ODMIANY[nazwa].forEach((n) => zaznacz(n, kierunek));
    const k = kształt(nazwa);
    if (k[kierunek]) return;
    k[kierunek] = true;
    kolejka.push([nazwa, kierunek]);
  };
  const zOpisu = (opis) => {
    for (const a of opis?.argumenty ?? []) {
      a?.kształty.forEach((n) => zaznacz(n, 'we'));
      a?.wywołanie?.flat().forEach((n) => zaznacz(n, 'zwraca'));
    }
    opis?.wynik?.forEach((n) => zaznacz(n, 'zwraca'));
  };
  składowe.forEach(zOpisu);
  for (const f of funkcje.values()) {
    zOpisu(f);
    f.statyczne.forEach(zOpisu);
  }
  // Wartości `RTCStatsReport` mają w typach `any`; nazywa je ręczne opakowanie `getStats` w `dom.ts`.
  for (const nazwa of STATYSTYKI) zaznacz(nazwa, 'zwraca');
  // `globalThis.gc` i `clients.matchAll` mają ręczne opakowania w `node.ts` i `dom.ts`.
  zaznacz('NodeJS.GCOptions', 'we');
  zaznacz('ClientQueryOptions', 'we');
  // Nasłuch ma ręczne opakowanie w `dom.ts`.
  zaznacz('AddEventListenerOptions', 'we');
  zaznacz('EventListenerOptions', 'we');
  for (let i = 0; i < kolejka.length; i++) {
    const [nazwa, kierunek] = kolejka[i];
    const k = kształt(nazwa);
    // Obiekt, po którym się iteruje (`Intl.Segments`), oddaje elementy w kształcie.
    if (kierunek === 'zwraca') {
      const symbolTypu = symbolKształtu(nazwa);
      const iterator = symbolTypu && checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbolTypu)).find((s) => s.name.startsWith('__@iterator'));
      const [sygnatura] = iterator ? checker.getTypeOfSymbol(iterator).getCallSignatures() : [];
      const elementy = sygnatura && !czyTablica(nazwa) ? opisTypu(sygnatura.getReturnType()).kształty : undefined;
      if (elementy?.size) {
        k.wewnątrz.set('@@iterator', { kształty: elementy });
        elementy.forEach((n) => zaznacz(n, 'zwraca'));
      }
    }
    for (const [angielska, symbol, węzeł] of polaKształtu(nazwa)) {
      if (ts.isMethodSignature(węzeł) || ts.isMethodDeclaration(węzeł)) {
        const sygnatury = symbol.declarations.filter(sygnaturaWęzła);
        const opis = opisSygnatur(sygnatury);
        // Metodę obiektu od użytkownika woła silnik (argumenty wychodzą), metodę wyniku — użytkownik.
        if (kierunek === 'we') {
          const argumenty = sygnatury.flatMap((s) => [...s.parameters].map((p, j) => [j, [...opisTypu(checker.getTypeAtLocation(p)).kształty]]));
          if (argumenty.some(([, a]) => a.length)) {
            const lista = [];
            for (const [j, a] of argumenty) lista[j] = [...new Set([...(lista[j] ?? []), ...a])];
            k.wewnątrz.set(angielska, { wywołanie: lista });
            lista.flat().forEach((n) => zaznacz(n, 'zwraca'));
          }
        } else if (opis) {
          k.metody.set(angielska, opis);
          zOpisu(opis);
        }
        continue;
      }
      const opis = opisTypu(checker.getTypeOfSymbolAtLocation(symbol, węzeł));
      if (opis.kształty.size) k.wewnątrz.set(angielska, { kształty: opis.kształty });
      if (opis.wywołanie) k.wewnątrz.set(angielska, { ...k.wewnątrz.get(angielska), wywołanie: opis.wywołanie });
      opis.kształty.forEach((n) => zaznacz(n, kierunek));
      // Funkcja w opcjach dostaje wyniki, a to, co zwraca, wraca do silnika.
      opis.wywołanie?.flat().forEach((n) => zaznacz(n, kierunek === 'we' ? 'zwraca' : 'we'));
    }
  }
  pamięćUżyć = { składowe, funkcje, kształty };
  return pamięćUżyć;
}

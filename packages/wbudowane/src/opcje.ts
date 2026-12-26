/**
 * Polskie klucze opcji i pola wyników wbudowanych API. Tabele tworzy `tools/generuj-wbudowane.mjs`
 * (`gen-opcje-*.ts`); tutaj są opakowania, które przekładają argumenty i dopisują nazwy wynikom.
 * Angielskie nazwy działają bez zmian, a do `Object.prototype` nic nie trafia.
 */
import { przełóż, spolszcz, type Schemat } from '@polishts/klucze';

/** Kształt: `polska:angielska …` (z `!` na początku, gdy to tablica), `pole:Kształt …` i metody. */
export type Kształty = Record<string, [klucze: string, wewnątrz?: string, metody?: [angielska: string, polska: string, argumenty: string, wynik: string][]]>;
/** Członek obiektu: metoda (`m`), właściwość (`w`) albo właściwość o typie funkcji (`k`). */
export type Składowa = [rodzaj: string, argumenty: string, wynik: string, statyczne?: [string, string, string][]];
/** Funkcja lub konstruktor pod nazwą globalną, ewentualnie z metodami statycznymi. */
export type Globalne = [argumenty: string, wynik: string, statyczne?: [string, string, string][]];

const KSZTAŁTY: Kształty = {};
const GLOBALNE: Record<string, Globalne> = {};

export const zarejestrujKształty = (kształty: Kształty): void => void Object.assign(KSZTAŁTY, kształty);
export const zarejestrujGlobalne = (globalne: Record<string, Globalne>): void => void Object.assign(GLOBALNE, globalne);

interface Opis extends Schemat {
  klucze: Record<string, string>;
  wewnątrz: Record<string, Opis>;
  /** Pole → opis wartości: kształty oraz argumenty funkcji zwrotnej. */
  pola: Record<string, string>;
  metody: [angielska: string, polska: string, argumenty: string, wynik: string][];
  tablica: boolean;
}

const opisy = new Map<string, Opis>();

const pary = (napis: string): [string, string][] => napis.split(' ').filter(Boolean).map((para) => {
  const dwukropek = para.indexOf(':');
  return [para.slice(0, dwukropek), para.slice(dwukropek + 1)];
});

/** `Kształty|oddzielone(Argumenty,funkcji)…` rozłożone na części. */
function rozbierz(napis: string): { kształty: string; wywołanie: string[] | undefined; reszta: boolean } {
  const reszta = napis.endsWith('…');
  const [, kształty, wywołanie] = /^([^(]*)(?:\((.*)\))?$/.exec(reszta ? napis.slice(0, -1) : napis)!;
  return { kształty: kształty!, wywołanie: wywołanie?.split(','), reszta };
}

/** Opis sumy kształtów (`A|B`). Opisy odwołują się do siebie nawzajem, więc powstają raz. */
function opisKształtów(nazwy: string): Opis {
  let opis = opisy.get(nazwy);
  if (opis) return opis;
  opis = { klucze: {}, wewnątrz: {}, pola: {}, metody: [], tablica: false };
  opisy.set(nazwy, opis);
  for (const nazwa of nazwy.split('|')) {
    const kształt = Object.hasOwn(KSZTAŁTY, nazwa) ? KSZTAŁTY[nazwa] : undefined;
    if (!kształt) continue;
    const [klucze, wewnątrz = '', metody = []] = kształt;
    opis.tablica ||= klucze.startsWith('!');
    Object.assign(opis.klucze, Object.fromEntries(pary(klucze.replace(/^!/, ''))));
    for (const [pole, wartość] of pary(wewnątrz)) {
      opis.pola[pole] = wartość;
      const { kształty } = rozbierz(wartość);
      if (kształty) opis.wewnątrz[pole] = opisKształtów(kształty);
    }
    opis.metody.push(...metody);
  }
  return opis;
}

const zwykły = (wartość: unknown): wartość is Record<string, unknown> => {
  if (!wartość || typeof wartość !== 'object') return false;
  const prototyp = Object.getPrototypeOf(wartość);
  return prototyp === Object.prototype || prototyp === null;
};

const zwrotne = new WeakMap<Function, Map<string, Function>>();

/** Funkcja użytkownika, której argumenty od silnika dostają polskie nazwy. Ta sama dla tej samej funkcji. */
function zwrotna(funkcja: Function, argumenty: string[]): Function {
  if (!argumenty.some(Boolean)) return funkcja;
  const klucz = argumenty.join(',');
  let warianty = zwrotne.get(funkcja);
  if (!warianty) zwrotne.set(funkcja, (warianty = new Map()));
  let wynik = warianty.get(klucz);
  if (!wynik) {
    wynik = function (this: unknown, ...dane: unknown[]) {
      return funkcja.apply(this, dane.map((d, i) => wyjście(d, argumenty[i] ?? '')));
    };
    warianty.set(klucz, wynik);
  }
  return wynik;
}

/** Funkcje zapisane w słowniku opcji (`{ output(porcja) {} }`) też dostają polskie nazwy w argumentach. */
function zFunkcjami(wartość: unknown, opis: Opis): unknown {
  if (!zwykły(wartość)) return wartość;
  let kopia: Record<string, unknown> | undefined;
  for (const pole in opis.pola) {
    const { wywołanie } = rozbierz(opis.pola[pole]!);
    if (!wywołanie || typeof wartość[pole] !== 'function') continue;
    const nowa = zwrotna(wartość[pole] as Function, wywołanie);
    if (nowa !== wartość[pole]) (kopia ??= { ...wartość })[pole] = nowa;
  }
  return kopia ?? wartość;
}

export function wejście(wartość: unknown, napis: string): unknown {
  const { kształty, wywołanie } = rozbierz(napis);
  if (typeof wartość === 'function') return wywołanie ? zwrotna(wartość, wywołanie) : wartość;
  if (!kształty || !wartość || typeof wartość !== 'object') return wartość;
  const opis = opisKształtów(kształty);
  const przełożone = przełóż(wartość, opis);
  return Array.isArray(przełożone) ? przełożone.map((e) => zFunkcjami(e, opis)) : zFunkcjami(przełożone, opis);
}

/** Argumenty według opisu `A;B(C);D…`. */
function wejścia(argumenty: unknown[], opis: string): unknown[] {
  if (!opis) return argumenty;
  const części = opis.split(';');
  const ostatnia = części[części.length - 1]!;
  return argumenty.map((a, i) => {
    const część = części[i] ?? (ostatnia.endsWith('…') ? ostatnia : '');
    return część ? wejście(a, część) : a;
  });
}

/** Wynik (albo tablica, obietnica, iterator wyników) z dopisanymi polskimi nazwami. */
function wyjście(wynik: any, napis: string): any {
  if (!napis || !wynik || (typeof wynik !== 'object' && typeof wynik !== 'function')) return wynik;
  if (typeof wynik.then === 'function') return wynik.then((w: unknown) => wyjście(w, napis));
  const iterator = napis.startsWith('*');
  const nazwy = iterator ? napis.slice(1) : napis;
  if (iterator && typeof wynik.next === 'function') return opakujIterator(wynik, nazwy);
  const opis = opisKształtów(nazwy);
  if (Array.isArray(wynik) && !opis.tablica) {
    // Ta sama tablica, chyba że któryś element dostał pośrednika.
    let kopia: unknown[] | undefined;
    wynik.forEach((element, i) => {
      const nowy = wyjście(element, nazwy);
      if (nowy !== element) (kopia ??= [...wynik])[i] = nowy;
    });
    return kopia ?? wynik;
  }
  return nazwij(wynik, opis);
}

const nazwane = new WeakMap<object, Set<Opis>>();

function nazwij(obiekt: any, opis: Opis): any {
  if (typeof obiekt !== 'object' && typeof obiekt !== 'function') return obiekt;
  let zrobione = nazwane.get(obiekt);
  if (!zrobione) nazwane.set(obiekt, (zrobione = new Set()));
  if (zrobione.has(opis)) return obiekt;
  zrobione.add(opis);
  const wynik = spolszcz(obiekt, opis.klucze);
  for (const pole in opis.pola) {
    const { kształty } = rozbierz(opis.pola[pole]!);
    const wartość = kształty ? obiekt[pole] : undefined;
    if (wartość && typeof wartość === 'object') wyjście(wartość, kształty);
  }
  for (const [angielska, polska, argumenty, zwraca] of opis.metody) {
    if (typeof obiekt[angielska] !== 'function' || !Object.isExtensible(obiekt)) continue;
    const metoda = obiekt[angielska];
    const opakowana = (...dane: unknown[]) => wyjście(Reflect.apply(metoda, obiekt, wejścia(dane, argumenty)), zwraca);
    for (const nazwa of new Set([angielska, polska])) Object.defineProperty(obiekt, nazwa, { configurable: true, enumerable: false, writable: true, value: opakowana });
  }
  // `Intl.Segments` iteruje po wynikach, które też mają mieć polskie nazwy.
  const element = opis.pola['@@iterator'];
  if (element && Object.isExtensible(obiekt) && typeof obiekt[Symbol.iterator] === 'function') {
    const iteruj = obiekt[Symbol.iterator];
    Object.defineProperty(obiekt, Symbol.iterator, { configurable: true, enumerable: false, value: () => opakujIterator(Reflect.apply(iteruj, obiekt, []), element) });
  }
  return wynik;
}

/** Polskie pola na obiekcie, którego typ go nie nazywa (wartość `RTCStatsReport`). */
export const nazwijKształtami = (obiekt: unknown, kształty: string): void => void wyjście(obiekt, kształty);

/** Iterator, którego kroki (`wartość`, `gotowe`) i elementy mają polskie nazwy. */
function opakujIterator(iterator: any, element: string): any {
  if (!Object.isExtensible(iterator) || Object.hasOwn(iterator, 'next')) return iterator;
  const następny = iterator.next;
  const krok = (...dane: unknown[]) => {
    const wynik = Reflect.apply(następny, iterator, dane) as any;
    const nazwijKrok = (k: any) => {
      if (k && !k.done) wyjście(k.value, element);
      return nazwij(k, opisKształtów('IteratorYieldResult|IteratorReturnResult'));
    };
    return typeof wynik?.then === 'function' ? wynik.then(nazwijKrok) : nazwijKrok(wynik);
  };
  Object.defineProperty(iterator, 'next', { configurable: true, enumerable: false, writable: true, value: krok });
  Object.defineProperty(iterator, 'następny', { configurable: true, enumerable: false, writable: true, value: krok });
  return iterator;
}

const pośrednicy = new WeakMap<Function, Map<string, Function>>();

/** Funkcja lub klasa z przekładanymi argumentami; `instanceof`, `prototype` i statyczne pola zostają. */
function pośrednik(funkcja: Function, argumenty: string, wynik: string, statyczne: [string, string, string][] = []): Function {
  const klucz = JSON.stringify([argumenty, wynik, statyczne]);
  let warianty = pośrednicy.get(funkcja);
  if (!warianty) pośrednicy.set(funkcja, (warianty = new Map()));
  let gotowy = warianty.get(klucz);
  if (gotowy) return gotowy;
  const metody = new Map<PropertyKey, Function>();
  const nowy: Function = new Proxy(funkcja, {
    apply: (cel, to, dane) => wyjście(Reflect.apply(cel, to, wejścia(dane, argumenty)), wynik),
    // `new` bez dziedziczenia dostaje oryginał jako `new.target`, jak przed opakowaniem.
    construct: (cel, dane, potomek) => wyjście(Reflect.construct(cel, wejścia(dane, argumenty), potomek === nowy ? cel : potomek), wynik),
    get(cel, pole, odbiorca) {
      const opis = statyczne.find(([nazwa]) => nazwa === pole);
      const wartość = Reflect.get(cel, pole, odbiorca);
      if (!opis || typeof wartość !== 'function') return wartość;
      let metoda = metody.get(pole);
      if (!metoda) {
        metoda = (...dane: unknown[]) => wyjście(Reflect.apply(wartość, cel, wejścia(dane, opis[1])), opis[2]);
        metody.set(pole, metoda);
      }
      return metoda;
    },
  });
  warianty.set(klucz, (gotowy = nowy));
  return gotowy;
}

/** Aktualna wartość nazwy globalnej, z pośrednikiem, gdy przyjmuje lub zwraca kształty. */
export function globalna(angielska: string): any {
  const wartość = (globalThis as any)[angielska];
  if (typeof wartość !== 'function' || !Object.hasOwn(GLOBALNE, angielska)) return wartość;
  return pośrednik(wartość, ...GLOBALNE[angielska]!);
}

const opakowane = new WeakSet<Function>();

/**
 * Metoda, która po polsku nazywa się tak samo, musi sama przyjmować polskie klucze i oddawać polskie
 * pola. Bez polskich kluczy argumenty przechodzą bez zmian.
 */
function opakujWMiejscu(cel: object, nazwa: string, argumenty: string, wynik: string): void {
  const opis = Object.getOwnPropertyDescriptor(cel, nazwa);
  const oryginał = opis?.value;
  if (!opis?.configurable || typeof oryginał !== 'function' || opakowane.has(oryginał)) return;
  const nowa = {
    [nazwa](this: unknown, ...dane: unknown[]) {
      return wyjście(Reflect.apply(oryginał, this, wejścia(dane, argumenty)), wynik);
    },
  }[nazwa]!;
  Object.defineProperty(nowa, 'length', { configurable: true, value: oryginał.length });
  opakowane.add(nowa);
  Object.defineProperty(cel, nazwa, { ...opis, value: nowa });
}

/** Dodaje polską nazwę członka obiektu `cel`, jeśli nikt jej tam jeszcze nie ma. */
export function zainstalujOpakowanie(cel: object | undefined, polska: string, angielska: string, [rodzaj, argumenty, wynik, statyczne]: Składowa): void {
  if (cel && polska === angielska) return opakujWMiejscu(cel, angielska, argumenty, wynik);
  if (!cel || Object.hasOwn(cel, polska)) return;
  // Przypisanie daje temu obiektowi własne pole i nie rusza angielskiego.
  const własne = (obiekt: object, value: unknown) => Object.defineProperty(obiekt, polska, { configurable: true, enumerable: true, writable: true, value });
  if (rodzaj === 'm') {
    Object.defineProperty(cel, polska, {
      configurable: true,
      enumerable: false,
      writable: true,
      value(this: any, ...dane: unknown[]) {
        return wyjście(this[angielska](...wejścia(dane, argumenty)), wynik);
      },
    });
    return;
  }
  Object.defineProperty(cel, polska, {
    configurable: true,
    enumerable: false,
    get(this: any) {
      const wartość = this[angielska];
      if (rodzaj === 'w') return wyjście(wartość, wynik);
      return typeof wartość === 'function' ? pośrednik(wartość, argumenty, wynik, statyczne) : wartość;
    },
    set(this: any, wartość: unknown) {
      if (rodzaj === 'k') własne(this, wartość);
      else this[angielska] = wartość;
    },
  });
}

/** Opakowania dla członków z ręcznej tabeli o typie `typ`; reszta dostaje zwykłe aliasy. */
export function zainstalujRęczne(cel: object | undefined, aliasy: Record<string, string>, typ: string, opisy: Record<string, Składowa>): void {
  const nazwa = typ.replace(/<.*$/, '');
  for (const [polska, angielska] of Object.entries(aliasy)) {
    const klucz = `${nazwa}.${angielska}`;
    if (Object.hasOwn(opisy, klucz)) zainstalujOpakowanie(cel, polska, angielska, opisy[klucz]!);
  }
}

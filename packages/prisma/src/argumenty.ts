/**
 * Argumenty zapytań po polsku: `znajdźWiele({ gdzie: { email: { kończySięNa: '.pl' } }, wybierz: { id: true } })`.
 *
 * Kluczy z Twojego schematu (nazw pól i relacji) paczka nie tłumaczy: rozpoznaje je po modelu danych
 * wygenerowanego klienta. Pole o nazwie takiej jak polskie słowo (np. `dane`, `tryb`) ma pierwszeństwo.
 * Wartości (napisy, liczby, JSON) zostają bez zmian.
 */
import type { Types } from '@prisma/client/runtime/library';

/** Klucze na najwyższym poziomie argumentów operacji. */
export const ARGUMENTY = {
  gdzie: 'where',
  dane: 'data',
  wybierz: 'select',
  dołącz: 'include',
  pomiń: 'omit',
  uporządkuj: 'orderBy',
  weź: 'take',
  przeskocz: 'skip',
  kursor: 'cursor',
  bezPowtórzeń: 'distinct',
  utwórz: 'create',
  popraw: 'update',
  według: 'by',
  mając: 'having',
  _zlicz: '_count',
  _suma: '_sum',
  _średnia: '_avg',
  _minimum: '_min',
  _maksimum: '_max',
  pomińPowtórzone: 'skipDuplicates',
  strategiaWczytywania: 'relationLoadStrategy',
  _wszystko: '_all',
  _trafność: '_relevance',
} as const;

/** `AND`, `OR`, `NOT` w warunkach. */
export const LOGICZNE = { oraz: 'AND', lub: 'OR', przeczenie: 'NOT' } as const;

/** Operatory filtrów pola i relacji. */
export const FILTRY = {
  równy: 'equals',
  wśród: 'in',
  nieWśród: 'notIn',
  mniejszeNiż: 'lt',
  mniejszeLubRówne: 'lte',
  większeNiż: 'gt',
  większeLubRówne: 'gte',
  zawiera: 'contains',
  zaczynaSięOd: 'startsWith',
  kończySięNa: 'endsWith',
  tryb: 'mode',
  nie: 'not',
  szukaj: 'search',
  ścieżka: 'path',
  ciągZawiera: 'string_contains',
  ciągZaczynaSięOd: 'string_starts_with',
  ciągKończySięNa: 'string_ends_with',
  tablicaZawiera: 'array_contains',
  tablicaZaczynaSięOd: 'array_starts_with',
  tablicaKończySięNa: 'array_ends_with',
  którykolwiek: 'some',
  każdy: 'every',
  żaden: 'none',
  jest: 'is',
  nieJest: 'isNot',
  ma: 'has',
  maWszystkie: 'hasEvery',
  maKtórykolwiek: 'hasSome',
  czyPusty: 'isEmpty',
} as const;

/** Zmiana pola w `dane`: `{ zwiększ: 1 }`. */
export const ZMIANY = {
  ustaw: 'set',
  zwiększ: 'increment',
  zmniejsz: 'decrement',
  pomnóż: 'multiply',
  podziel: 'divide',
  dodajNaKoniec: 'push',
} as const;

/** Zapisy zagnieżdżone w relacji: `dane: { posts: { utwórz: … } }`. */
export const ZAPISY = {
  utwórz: 'create',
  utwórzWiele: 'createMany',
  połącz: 'connect',
  połączLubUtwórz: 'connectOrCreate',
  rozłącz: 'disconnect',
  ustaw: 'set',
  skasuj: 'delete',
  skasujWiele: 'deleteMany',
  popraw: 'update',
  poprawWiele: 'updateMany',
  poprawLubUtwórz: 'upsert',
} as const;

/** `{ kierunek: 'desc', puste: 'last' }` w `uporządkuj`; `pola` i `szukaj` należą do `_trafność`. */
export const SORTOWANIE = { kierunek: 'sort', puste: 'nulls', pola: 'fields', szukaj: 'search' } as const;

/** Pola, które Prisma sama dodaje do wyników. */
export const POLA_WYNIKU = { _zlicz: '_count', _suma: '_sum', _średnia: '_avg', _minimum: '_min', _maksimum: '_max', _wszystko: '_all' } as const;
/** Wynik `utwórzWiele`, `poprawWiele`, `skasujWiele`. */
export const POLA_PACZKI = { liczba: 'count' } as const;

type Nazwy = typeof ARGUMENTY & typeof LOGICZNE & typeof FILTRY & typeof ZMIANY & typeof ZAPISY & typeof SORTOWANIE;

// ----- Typy -----

/** Klasy Prismy (`Decimal`, `DbNull`…) i wartości, których nie rozkładamy. */
type Nierozkładane = Date | Uint8Array | ((...args: any[]) => unknown) | { toFixed(): unknown } | { _getName(): string };
type Obiektowe<W> = Extract<Exclude<W, readonly unknown[] | Nierozkładane>, object>;
type Elementy<W> = W extends readonly (infer E)[] ? E : never;
type Klucze<W> = W extends unknown ? keyof W : never;
type Wartość<W, K> = W extends unknown ? (K extends keyof W ? W[K] : never) : never;
/** Nazwa angielska klucza w tym miejscu; klucz, który tu istnieje (np. pole schematu), zostaje. */
type Angielski<K, Dozwolone> = K extends Dozwolone ? K : K extends keyof Nazwy ? Nazwy[K] : K;

/** Argumenty `A` z angielskimi kluczami; `W` to typ, którego oczekuje Prisma. */
export type NaAngielskie<A, W> = A extends Nierozkładane
  ? A
  : A extends readonly unknown[]
    ? { -readonly [I in keyof A]: NaAngielskie<A[I], Elementy<W> | Obiektowe<W>> }
    : A extends object
      ? string extends Klucze<Obiektowe<W>>
        ? A
        : { -readonly [K in keyof A as Angielski<K, Klucze<Obiektowe<W>>>]: NaAngielskie<A[K], Wartość<Obiektowe<W>, Angielski<K, Klucze<Obiektowe<W>>>>> }
      : A;

/** Klucz, którego w tym miejscu nie ma, dostaje typ `never`, więc kompilator wskaże go jako błąd. */
type TylkoZnane<A, W> = A extends Nierozkładane
  ? A
  : A extends readonly unknown[]
    ? { [I in keyof A]: TylkoZnane<A[I], Elementy<W> | Obiektowe<W>> }
    : A extends object
      ? string extends Klucze<Obiektowe<W>>
        ? A
        : { [K in keyof A]: Angielski<K, Klucze<Obiektowe<W>>> extends Klucze<Obiektowe<W>> ? TylkoZnane<A[K], Wartość<Obiektowe<W>, Angielski<K, Klucze<Obiektowe<W>>>>> : never }
      : A extends W
        ? A
        : Exclude<W, object | undefined>;

/** Klucze i wartości sprawdzane są w miejscu błędu, a całość (np. brak wymaganego pola) na końcu. */
type Poprawne<A, W> = A & TylkoZnane<A, W> & (NaAngielskie<A, W> extends W ? unknown : { 'argumenty nie pasują do schematu: zły typ albo brak wymaganego pola': never });

type Operacja = Types.Public.Operation;
type Wzór<D, O extends Operacja> = Types.Public.Args<D, O>;

/** Dodaje do wyniku polskie nazwy pól `_count`, `_sum`… (także w relacjach). */
type ZPolami<R> = R extends Date | Uint8Array | { toFixed(): unknown }
  ? R
  : R extends readonly unknown[]
    ? { [I in keyof R]: ZPolami<R[I]> }
    : R extends object
      ? { [K in keyof R]: ZPolami<R[K]> } & { readonly [P in keyof typeof POLA_WYNIKU as (typeof POLA_WYNIKU)[P] extends keyof R ? P : never]: R[(typeof POLA_WYNIKU)[P] & keyof R] }
      : R;

type Paczkowe = 'createMany' | 'updateMany' | 'deleteMany';
type Wynik<D, A, O extends Operacja> = O extends Paczkowe
  ? { count: number; readonly liczba: number }
  : ZPolami<Types.Public.Result<D, NaAngielskie<A, Wzór<D, O>>, O>>;

/** Operacje, w których argumenty można pominąć. */
type BezArgumentów = 'findFirst' | 'findFirstOrThrow' | 'findMany' | 'count' | 'deleteMany';

/**
 * Sygnatura operacji `O` z polskimi argumentami. Łańcuch relacji (`.posts()`) zostaje przy argumentach
 * angielskich: jego typu nie da się tu odtworzyć.
 */
export type PolskieArgumenty<D, O extends Operacja> = O extends BezArgumentów
  ? <const A extends object>(argumenty?: Poprawne<A, Wzór<D, O>>) => Types.Public.PrismaPromise<Wynik<D, A, O>>
  : <const A extends object>(argumenty: Poprawne<A, Wzór<D, O>>) => Types.Public.PrismaPromise<Wynik<D, A, O>>;

// ----- Tłumaczenie w czasie działania -----

interface Pole {
  name: string;
  kind: string;
  type: string;
  isList?: boolean;
}
/** `klient._runtimeDataModel` wygenerowanego klienta. */
export interface ModelDanych {
  models: Record<string, { fields: Pole[] }>;
}

type Obiekt = Record<string, unknown>;
type Tabela = Readonly<Record<string, string>>;

const zwykły = (wartość: unknown): wartość is Obiekt => {
  if (!wartość || typeof wartość !== 'object') return false;
  const prototyp = Object.getPrototypeOf(wartość);
  return prototyp === Object.prototype || prototyp === null;
};

/**
 * Nowy obiekt z angielskimi kluczami. `klucz` dostaje angielską nazwę i wartość, a oddaje przełożoną
 * wartość. Klucze z `pola` to pola schematu: zostają.
 */
function przełóżKlucze(wartość: unknown, tabela: Tabela, klucz: (angielski: string, wartość: unknown) => unknown, pola?: Map<string, Pole>): unknown {
  if (Array.isArray(wartość)) return wartość.map((e) => przełóżKlucze(e, tabela, klucz, pola));
  if (!zwykły(wartość)) return wartość;
  const wynik: Obiekt = {};
  for (const [nazwa, w] of Object.entries(wartość)) {
    const angielski = !pola?.has(nazwa) && Object.hasOwn(tabela, nazwa) ? tabela[nazwa]! : nazwa;
    // Klucz angielski podany wprost ma pierwszeństwo przed polskim.
    if (angielski !== nazwa && Object.hasOwn(wartość, angielski)) continue;
    wynik[angielski] = klucz(angielski, w);
  }
  return wynik;
}

/** Przekłada argumenty operacji modelu `model` (nazwa jak w schemacie). */
export function przełóżArgumenty(argumenty: unknown, dane: ModelDanych | undefined, model: string): unknown {
  // Bez modelu danych nie wiadomo, które klucze są polami, więc tłumaczone są tylko klucze argumentów.
  if (!dane?.models[model]) return przełóżKlucze(argumenty, ARGUMENTY, (_, w) => w);
  const polaModelu = new Map<string, Map<string, Pole>>();
  const pola = (m: string): Map<string, Pole> => {
    let wynik = polaModelu.get(m);
    if (!wynik) polaModelu.set(m, (wynik = new Map((dane.models[m]?.fields ?? []).map((p) => [p.name, p]))));
    return wynik;
  };
  /** Nazwa modelu po drugiej stronie, jeśli pole jest relacją. */
  const relacja = (p: Pole | undefined): string | undefined => (p?.kind === 'object' && Object.hasOwn(dane.models, p.type) ? p.type : undefined);

  const args = (wartość: unknown, m: string): unknown =>
    przełóżKlucze(wartość, ARGUMENTY, (nazwa, w) => {
      switch (nazwa) {
        case 'where':
        case 'cursor':
          return gdzie(w, m);
        case 'having':
          return gdzie(w, m);
        case 'data':
        case 'create':
        case 'update':
          return zapisDanych(w, m);
        case 'select':
        case 'include':
        case 'omit':
          return wybór(w, m);
        case 'orderBy':
          return sortowanie(w, m);
        // `_count`, `_sum`… zawierają poza tym już tylko nazwy pól.
        case '_count':
          return przełóżKlucze(w, ARGUMENTY, (_, x) => x, pola(m));
        default:
          return w;
      }
    });

  const gdzie = (wartość: unknown, m: string): unknown => {
    const p = pola(m);
    return przełóżKlucze(wartość, LOGICZNE, (nazwa, w) => {
      const pole = p.get(nazwa);
      if (pole) return filtr(w, pole);
      // `AND`/`OR`/`NOT` albo klucz złożony (`autor_tytuł: { … }`).
      return gdzie(w, m);
    }, p);
  };

  const filtr = (wartość: unknown, pole: Pole): unknown => {
    const inny = relacja(pole);
    if (inny) {
      const powiązane = pola(inny);
      // Relacja „do jednego” przyjmuje też warunek wprost, z polami powiązanego modelu.
      const operatory = zwykły(wartość) && Object.keys(wartość).some((k) => !powiązane.has(k) && ['some', 'every', 'none', 'is', 'isNot'].includes((FILTRY as Tabela)[k] ?? k));
      return operatory ? przełóżKlucze(wartość, FILTRY, (_, w) => gdzie(w, inny)) : gdzie(wartość, inny);
    }
    return przełóżKlucze(wartość, { ...FILTRY, ...POLA_WYNIKU }, (nazwa, w) => {
      // `nie` i filtry po agregatach (`mając`) mają w środku kolejny filtr.
      if (nazwa === 'not' || nazwa.startsWith('_')) return filtr(w, pole);
      return w;
    });
  };

  const zapisDanych = (wartość: unknown, m: string): unknown => {
    if (Array.isArray(wartość)) return wartość.map((e) => zapisDanych(e, m));
    if (!zwykły(wartość)) return wartość;
    const p = pola(m);
    return Object.fromEntries(Object.entries(wartość).map(([nazwa, w]) => {
      const pole = p.get(nazwa);
      const inny = relacja(pole);
      if (inny) return [nazwa, zapisRelacji(w, inny)];
      // Wartość JSON to dane: nie zaglądamy do środka.
      if (!pole || pole.type === 'Json') return [nazwa, w];
      return [nazwa, przełóżKlucze(w, ZMIANY, (_, x) => x)];
    }));
  };

  const zapisRelacji = (wartość: unknown, m: string): unknown =>
    przełóżKlucze(wartość, ZAPISY, (operacja, w) => {
      switch (operacja) {
        case 'create':
          return zapisDanych(w, m);
        case 'createMany':
        case 'connectOrCreate':
        case 'updateMany':
        case 'upsert':
          return args(w, m);
        case 'update': {
          // `{ gdzie, dane }` albo (w relacji „do jednego”) same dane.
          const toArgumenty = (x: unknown) => zwykły(x) && Object.keys(x).some((k) => !pola(m).has(k) && ['where', 'data'].includes((ARGUMENTY as Tabela)[k] ?? k));
          return (Array.isArray(w) ? w.some(toArgumenty) : toArgumenty(w)) ? args(w, m) : zapisDanych(w, m);
        }
        default:
          return gdzie(w, m);
      }
    });

  const wybór = (wartość: unknown, m: string): unknown => {
    const p = pola(m);
    return przełóżKlucze(wartość, ARGUMENTY, (nazwa, w) => {
      const inny = relacja(p.get(nazwa));
      if (inny) return args(w, inny);
      // `_count: { select: { posts: true | { where } } }`
      if (nazwa === '_count') {
        return przełóżKlucze(w, ARGUMENTY, (_, liczone) => (zwykły(liczone)
          ? Object.fromEntries(Object.entries(liczone).map(([r, x]) => {
              const inny = relacja(p.get(r));
              return [r, inny ? args(x, inny) : x];
            }))
          : liczone));
      }
      return w;
    }, p);
  };

  const sortowanie = (wartość: unknown, m: string): unknown => {
    const p = pola(m);
    return przełóżKlucze(wartość, ARGUMENTY, (nazwa, w) => {
      const pole = p.get(nazwa);
      const inny = relacja(pole);
      if (inny) return pole!.isList ? przełóżKlucze(w, ARGUMENTY, (_, x) => x) : sortowanie(w, inny);
      // `{ kierunek, puste }` przy polu i `{ pola, szukaj, kierunek }` przy `_trafność`;
      // `_zlicz: { pole: 'asc' }` przy grupowaniu ma już tylko nazwy pól.
      return pole || nazwa === '_relevance' ? przełóżKlucze(w, SORTOWANIE, (_, x) => x) : w;
    }, p);
  };

  return args(argumenty, model);
}

/** Dodaje do obiektu nieprzeliczalne gettery pod polskimi nazwami pól, które w nim są. */
export function dodajPola(obiekt: object, tabela: Tabela): void {
  if (!Object.isExtensible(obiekt)) return;
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (!Object.hasOwn(obiekt, angielska) || Object.hasOwn(obiekt, polska)) continue;
    Object.defineProperty(obiekt, polska, { configurable: true, enumerable: false, get: () => (obiekt as Obiekt)[angielska] });
  }
}

const PACZKOWE = /^(createMany|updateMany|deleteMany)$/;

/** Czy wynik tej operacji może mieć pola dodane przez Prismę. */
export function maPolaPrismy(operacja: string, argumenty: unknown): boolean {
  if (operacja === 'aggregate' || operacja === 'groupBy' || PACZKOWE.test(operacja)) return true;
  const ma = (w: unknown): boolean => (Array.isArray(w)
    ? w.some(ma)
    : zwykły(w) && Object.entries(w).some(([k, x]) => k === '_count' || k === '_all' || ma(x)));
  return ma(argumenty);
}

/** Dodaje polskie nazwy pól do wyniku operacji. Do wartości pól (np. JSON) nie zagląda. */
export function uzupełnijWynik<W>(wynik: W, operacja: string, dane: ModelDanych | undefined, model: string): W {
  if (PACZKOWE.test(operacja)) {
    if (zwykły(wynik)) dodajPola(wynik, POLA_PACZKI);
    return wynik;
  }
  const rekord = (w: unknown, m: string): void => {
    if (Array.isArray(w)) return w.forEach((e) => rekord(e, m));
    if (!zwykły(w)) return;
    dodajPola(w, POLA_WYNIKU);
    if (zwykły(w['_count'])) dodajPola(w['_count'], POLA_WYNIKU);
    for (const pole of dane?.models[m]?.fields ?? []) {
      if (pole.kind === 'object' && Object.hasOwn(w, pole.name)) rekord(w[pole.name], pole.type);
    }
  };
  rekord(wynik, model);
  return wynik;
}

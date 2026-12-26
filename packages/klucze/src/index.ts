/**
 * Polskie klucze opcji i pola wyników. Tabela to `{ polska: 'angielska' }`.
 * Angielskie nazwy nadal działają i mają pierwszeństwo przed polskimi.
 */

export type Tabela = Readonly<Record<string, string>>;

/** Zagnieżdżony opis: klucze tego obiektu i obiektów pod wskazanymi angielskimi kluczami. */
export interface Schemat {
  klucze: Tabela;
  wewnątrz?: Readonly<Record<string, Schemat>>;
}

type Opis = Tabela | Schemat;

const schemat = (opis: Opis): Schemat => (typeof (opis as Schemat).klucze === 'object' ? (opis as Schemat) : { klucze: opis as Tabela });

const zwykły = (wartość: unknown): wartość is Record<string, unknown> => {
  if (!wartość || typeof wartość !== 'object') return false;
  const prototyp = Object.getPrototypeOf(wartość);
  return prototyp === Object.prototype || prototyp === null;
};

/**
 * Kopia zwykłego obiektu (albo tablicy obiektów) z angielskimi kluczami. Obiekt bez polskich
 * kluczy wraca ten sam, a instancje klas i funkcje nie są ruszane.
 */
export function przełóż<T>(wartość: T, opis: Opis): T {
  if (Array.isArray(wartość)) {
    const elementy = wartość.map((e) => przełóż(e, opis));
    return (elementy.some((e, i) => e !== wartość[i]) ? elementy : wartość) as T;
  }
  if (!zwykły(wartość)) return wartość;
  const { klucze, wewnątrz = {} } = schemat(opis);
  let kopia: Record<string, unknown> | undefined;
  for (const polska in klucze) {
    if (!Object.hasOwn(wartość, polska)) continue;
    const angielska = klucze[polska]!;
    if (angielska === polska) continue;
    kopia ??= { ...(wartość as Record<string, unknown>) };
    if (kopia[angielska] === undefined) kopia[angielska] = kopia[polska];
    delete kopia[polska];
  }
  for (const [angielska, zagnieżdżony] of Object.entries(wewnątrz)) {
    const przed = (kopia ?? (wartość as Record<string, unknown>))[angielska];
    const po = przełóż(przed, zagnieżdżony);
    if (po === przed) continue;
    kopia ??= { ...(wartość as Record<string, unknown>) };
    kopia[angielska] = po;
  }
  return (kopia ?? wartość) as T;
}

/**
 * Dodaje do wyniku niewyliczalne polskie nazwy czytające (i zapisujące) angielskie pola.
 * Zamrożony obiekt dostaje pośrednika. Zwraca to, czego trzeba dalej używać.
 */
export function spolszcz<T>(wynik: T, opis: Opis): T {
  if (!wynik || (typeof wynik !== 'object' && typeof wynik !== 'function')) return wynik;
  const { klucze, wewnątrz = {} } = schemat(opis);
  const cel = wynik as Record<string, unknown>;
  for (const [angielska, zagnieżdżony] of Object.entries(wewnątrz)) spolszcz(cel[angielska], zagnieżdżony);
  if (!Object.isExtensible(cel)) {
    return new Proxy(cel, {
      get: (obiekt, pole) => Reflect.get(obiekt, typeof pole === 'string' && Object.hasOwn(klucze, pole) && !(pole in obiekt) ? klucze[pole]! : pole),
    }) as T;
  }
  for (const [polska, angielska] of Object.entries(klucze)) {
    if (polska === angielska || polska in cel) continue;
    Object.defineProperty(cel, polska, {
      configurable: true,
      enumerable: false,
      get(this: Record<string, unknown>) {
        return this[angielska];
      },
      set(this: Record<string, unknown>, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
  return wynik;
}

/** Jak przełożyć argumenty i wynik funkcji. */
export interface OpisFunkcji {
  /** Opis dla kolejnych argumentów; `undefined` zostawia argument bez zmian. */
  argumenty?: readonly (Opis | undefined)[];
  /** Opis wyniku; dla obietnicy dotyczy wartości po rozwiązaniu. */
  wynik?: Opis;
}

/**
 * Ta sama funkcja (lub klasa) z polskimi kluczami argumentów i polami wyniku. `instanceof`,
 * właściwości statyczne i `this` zostają.
 */
export function zKluczami<F extends (...argumenty: any[]) => any>(funkcja: F, opis: OpisFunkcji): F;
export function zKluczami<F extends abstract new (...argumenty: any[]) => any>(funkcja: F, opis: OpisFunkcji): F;
export function zKluczami(funkcja: Function, opis: OpisFunkcji): Function {
  const wejście = (argumenty: unknown[]): unknown[] =>
    opis.argumenty ? argumenty.map((a, i) => (opis.argumenty![i] ? przełóż(a, opis.argumenty![i]!) : a)) : argumenty;
  const wyjście = (wynik: any): any => {
    if (!opis.wynik) return wynik;
    if (wynik && typeof wynik.then === 'function' && wynik instanceof Promise) return wynik.then((w) => spolszcz(w, opis.wynik!));
    return spolszcz(wynik, opis.wynik);
  };
  return new Proxy(funkcja, {
    apply: (cel, to, argumenty) => wyjście(Reflect.apply(cel, to, wejście(argumenty))),
    construct: (cel, argumenty, nowy) => wyjście(Reflect.construct(cel, wejście(argumenty), nowy)),
  });
}

/** Odwrócona tabela: angielska nazwa → polska. */
type PolskaNazwa<M extends Tabela, K> = { [P in keyof M]: M[P] extends K ? P : never }[keyof M];

/**
 * Typ opcji z polskimi kluczami: każdy angielski klucz z tabeli ma polską nazwę i zachowuje to,
 * czy był wymagany. Parametr zwykle deklaruje się jako `T | Przełożone<T, typeof TABELA>`.
 */
export type Przełożone<T, M extends Tabela> = T extends unknown
  ? { [K in keyof T as [PolskaNazwa<M, K>] extends [never] ? K : PolskaNazwa<M, K> & string]: T[K] }
  : never;

/** Dodatkowe, opcjonalne polskie klucze obok angielskich. */
export type ZPolskimi<T, M extends Tabela> = T & { [P in keyof M as M[P] extends keyof T ? P : never]?: T[M[P] & keyof T] };

/** Typ wyniku z polskimi polami tylko do odczytu. */
export type ZPolami<T, M extends Tabela> = T extends unknown
  ? T & { readonly [P in keyof M as M[P] extends keyof T ? P : never]: T[M[P] & keyof T] }
  : never;

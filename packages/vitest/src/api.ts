/**
 * The Polish test API, identical in @polishts/jest and @polishts/vitest.
 * Each package passes in its own runner; this file has no imports so the two copies stay equal.
 */

/** Polish matcher name to the name shared by Jest and Vitest. */
export const DOPASOWANIA = {
  będzie: 'toBe',
  równy: 'toEqual',
  ściśleRówny: 'toStrictEqual',
  prawdziwy: 'toBeTruthy',
  fałszywy: 'toBeFalsy',
  jestPustką: 'toBeNull',
  jestNieokreślony: 'toBeUndefined',
  jestOkreślony: 'toBeDefined',
  jestNaN: 'toBeNaN',
  zawiera: 'toContain',
  zawieraRówny: 'toContainEqual',
  maDługość: 'toHaveLength',
  maWłaściwość: 'toHaveProperty',
  pasuje: 'toMatch',
  pasujeDoObiektu: 'toMatchObject',
  pasujeDoMigawki: 'toMatchSnapshot',
  rzuca: 'toThrow',
  większyNiż: 'toBeGreaterThan',
  większyLubRówny: 'toBeGreaterThanOrEqual',
  mniejszyNiż: 'toBeLessThan',
  mniejszyLubRówny: 'toBeLessThanOrEqual',
  bliski: 'toBeCloseTo',
  instancją: 'toBeInstanceOf',
  wywołana: 'toHaveBeenCalled',
  wywołanaRazy: 'toHaveBeenCalledTimes',
  wywołanaZ: 'toHaveBeenCalledWith',
  ostatnioWywołanaZ: 'toHaveBeenLastCalledWith',
  zaKtórymśRazemZ: 'toHaveBeenNthCalledWith',
  zwróciła: 'toHaveReturned',
  zwróciłaRazy: 'toHaveReturnedTimes',
  zwróciłaWartość: 'toHaveReturnedWith',
} as const;

export interface Dopasowania<R = void> {
  /** .not */
  nie: Dopasowania<R>;
  /** .resolves */
  rozwiązana: Dopasowania<Promise<void>>;
  /** .rejects */
  odrzucona: Dopasowania<Promise<void>>;
  będzie(oczekiwany: unknown): R;
  równy(oczekiwany: unknown): R;
  ściśleRówny(oczekiwany: unknown): R;
  prawdziwy(): R;
  fałszywy(): R;
  jestPustką(): R;
  jestNieokreślony(): R;
  jestOkreślony(): R;
  jestNaN(): R;
  zawiera(element: unknown): R;
  zawieraRówny(element: unknown): R;
  maDługość(długość: number): R;
  maWłaściwość(ścieżka: string | (string | number)[], wartość?: unknown): R;
  pasuje(wzorzec: string | RegExp): R;
  pasujeDoObiektu(obiekt: object): R;
  pasujeDoMigawki(nazwa?: string): R;
  rzuca(błąd?: string | RegExp | Error | (abstract new (...args: any[]) => unknown)): R;
  większyNiż(liczba: number | bigint): R;
  większyLubRówny(liczba: number | bigint): R;
  mniejszyNiż(liczba: number | bigint): R;
  mniejszyLubRówny(liczba: number | bigint): R;
  bliski(liczba: number, miejsca?: number): R;
  instancją(klasa: abstract new (...args: any[]) => unknown): R;
  wywołana(): R;
  wywołanaRazy(razy: number): R;
  wywołanaZ(...argumenty: unknown[]): R;
  ostatnioWywołanaZ(...argumenty: unknown[]): R;
  zaKtórymśRazemZ(który: number, ...argumenty: unknown[]): R;
  zwróciła(): R;
  zwróciłaRazy(razy: number): R;
  zwróciłaWartość(wartość: unknown): R;
}

export interface Sprawdź {
  (wartość: unknown): Dopasowania;
  dowolnaInstancja(klasa: unknown): any;
  cokolwiek(): any;
  tablicaZawierająca(elementy: readonly unknown[]): any;
  obiektZawierający(obiekt: object): any;
  ciągZawierający(fragment: string): any;
  ciągPasujący(wzorzec: string | RegExp): any;
  liczbaAsercji(ile: number): void;
  sąAsercje(): void;
}

type Ciało = () => unknown;

interface Każdy {
  <T extends readonly unknown[] | []>(przypadki: readonly T[]): (nazwa: string, ciało: (...argumenty: T) => unknown, limit?: number) => void;
  <T>(przypadki: readonly T[]): (nazwa: string, ciało: (przypadek: T) => unknown, limit?: number) => void;
}

export interface Test {
  (nazwa: string, ciało: Ciało, limit?: number): void;
  pomiń(nazwa: string, ciało: Ciało): void;
  tylko(nazwa: string, ciało: Ciało, limit?: number): void;
  doZrobienia(nazwa: string): void;
  każdy: Każdy;
}

export interface Opisz {
  (nazwa: string, ciało: () => void): void;
  pomiń(nazwa: string, ciało: () => void): void;
  tylko(nazwa: string, ciało: () => void): void;
  każdy: Każdy;
}

export type Hak = (ciało: Ciało, limit?: number) => void;

type Funkcja = (...argumenty: any[]) => any;

/** A mock function: still an ordinary jest.fn()/vi.fn(), with Polish methods added. */
export type Atrapa<F extends Funkcja = Funkcja> = F & {
  zwraca(wartość: ReturnType<F>): Atrapa<F>;
  zwracaRaz(wartość: ReturnType<F>): Atrapa<F>;
  rozwiązuje(wartość: Awaited<ReturnType<F>>): Atrapa<F>;
  rozwiązujeRaz(wartość: Awaited<ReturnType<F>>): Atrapa<F>;
  odrzuca(błąd: unknown): Atrapa<F>;
  odrzucaRaz(błąd: unknown): Atrapa<F>;
  implementacja(funkcja: F): Atrapa<F>;
  implementacjaRaz(funkcja: F): Atrapa<F>;
  wyczyść(): Atrapa<F>;
  zresetuj(): Atrapa<F>;
  przywróć(): void;
  readonly wywołania: Parameters<F>[];
  readonly mock: { calls: Parameters<F>[]; results: { type: string; value: any }[] };
};

export interface Atrapy {
  funkcja<F extends Funkcja = Funkcja>(implementacja?: F): Atrapa<F>;
  szpieguj<T extends object, K extends keyof T>(obiekt: T, metoda: K): Atrapa<Extract<T[K], Funkcja>>;
  /** Mocks a module. The transformer hoists it above the imports, like jest.mock/vi.mock. */
  moduł(ścieżka: string, fabryka?: () => unknown): void;
  wyczyśćWszystkie(): void;
  zresetujWszystkie(): void;
  przywróćWszystkie(): void;
  fikcyjnyCzas(): void;
  prawdziwyCzas(): void;
  przesuńCzas(milisekundy: number): void;
  uruchomWszystkieTimery(): void;
}

const METODY_ATRAPY = {
  zwraca: 'mockReturnValue',
  zwracaRaz: 'mockReturnValueOnce',
  rozwiązuje: 'mockResolvedValue',
  rozwiązujeRaz: 'mockResolvedValueOnce',
  odrzuca: 'mockRejectedValue',
  odrzucaRaz: 'mockRejectedValueOnce',
  implementacja: 'mockImplementation',
  implementacjaRaz: 'mockImplementationOnce',
  wyczyść: 'mockClear',
  zresetuj: 'mockReset',
  przywróć: 'mockRestore',
} as const;

export interface Silnik {
  describe: any;
  it: any;
  expect: any;
  beforeAll: any;
  beforeEach: any;
  afterAll: any;
  afterEach: any;
  /** `jest` or `vi` */
  narzędzia: any;
  /** Path of the runtime file, removed from stack traces so failures point at the test. */
  własnyPlik: string;
}

export function zbuduj(silnik: Silnik) {
  const { describe, it, expect, narzędzia, własnyPlik } = silnik;

  const oczyść = (błąd: any): never => {
    if (typeof błąd?.stack === 'string') {
      błąd.stack = błąd.stack.split('\n').filter((linia: string) => !linia.includes(własnyPlik)).join('\n');
    }
    throw błąd;
  };

  const dopasowania = (wartość: unknown, modyfikatory: string[]): Dopasowania => {
    const wynik: any = {};
    for (const [polska, angielska] of [['nie', 'not'], ['rozwiązana', 'resolves'], ['odrzucona', 'rejects']] as const) {
      Object.defineProperty(wynik, polska, { get: () => dopasowania(wartość, [...modyfikatory, angielska]) });
    }
    for (const [polska, angielska] of Object.entries(DOPASOWANIA)) {
      wynik[polska] = (...argumenty: unknown[]) => {
        try {
          let cel = expect(wartość);
          for (const modyfikator of modyfikatory) cel = cel[modyfikator];
          const zwrócone = cel[angielska](...argumenty);
          return typeof zwrócone?.then === 'function' ? zwrócone.then(undefined, oczyść) : undefined;
        } catch (błąd) {
          return oczyść(błąd);
        }
      };
    }
    return wynik;
  };

  const sprawdź = ((wartość: unknown) => dopasowania(wartość, [])) as Sprawdź;
  Object.assign(sprawdź, {
    dowolnaInstancja: (klasa: unknown) => expect.any(klasa),
    cokolwiek: () => expect.anything(),
    tablicaZawierająca: (elementy: unknown[]) => expect.arrayContaining(elementy),
    obiektZawierający: (obiekt: object) => expect.objectContaining(obiekt),
    ciągZawierający: (fragment: string) => expect.stringContaining(fragment),
    ciągPasujący: (wzorzec: string | RegExp) => expect.stringMatching(wzorzec),
    liczbaAsercji: (ile: number) => expect.assertions(ile),
    sąAsercje: () => expect.hasAssertions(),
  });

  const to = ((...argumenty: unknown[]) => it(...argumenty)) as Test;
  Object.assign(to, {
    pomiń: (...argumenty: unknown[]) => it.skip(...argumenty),
    tylko: (...argumenty: unknown[]) => it.only(...argumenty),
    doZrobienia: (nazwa: string) => it.todo(nazwa),
    każdy: (przypadki: unknown) => it.each(przypadki),
  });

  const opisz = ((...argumenty: unknown[]) => describe(...argumenty)) as Opisz;
  Object.assign(opisz, {
    pomiń: (...argumenty: unknown[]) => describe.skip(...argumenty),
    tylko: (...argumenty: unknown[]) => describe.only(...argumenty),
    każdy: (przypadki: unknown) => describe.each(przypadki),
  });

  const spolszcz = (atrapa: any): any => {
    for (const [polska, angielska] of Object.entries(METODY_ATRAPY)) {
      atrapa[polska] = (...argumenty: unknown[]) => {
        atrapa[angielska](...argumenty);
        return atrapa;
      };
    }
    Object.defineProperty(atrapa, 'wywołania', { get: () => atrapa.mock.calls, configurable: true });
    return atrapa;
  };

  const atrapa: Atrapy = {
    funkcja: (implementacja) => spolszcz(narzędzia.fn(implementacja)),
    szpieguj: (obiekt, metoda) => spolszcz(narzędzia.spyOn(obiekt, metoda)),
    moduł: () => {
      throw new Error('atrapa.moduł działa tylko w plikach .plts przetworzonych przez transformer/wtyczkę PolishTS');
    },
    wyczyśćWszystkie: () => void narzędzia.clearAllMocks(),
    zresetujWszystkie: () => void narzędzia.resetAllMocks(),
    przywróćWszystkie: () => void narzędzia.restoreAllMocks(),
    fikcyjnyCzas: () => void narzędzia.useFakeTimers(),
    prawdziwyCzas: () => void narzędzia.useRealTimers(),
    przesuńCzas: (milisekundy) => void narzędzia.advanceTimersByTime(milisekundy),
    uruchomWszystkieTimery: () => void narzędzia.runAllTimers(),
  };

  return {
    opisz,
    to,
    test: to,
    sprawdź,
    atrapa,
    przedWszystkimi: ((...a) => silnik.beforeAll(...a)) as Hak,
    przedKażdym: ((...a) => silnik.beforeEach(...a)) as Hak,
    poWszystkich: ((...a) => silnik.afterAll(...a)) as Hak,
    poKażdym: ((...a) => silnik.afterEach(...a)) as Hak,
  };
}

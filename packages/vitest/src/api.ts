/**
 * Polskie API testów, identyczne w @polishts/jest i @polishts/vitest.
 * Każda paczka przekazuje własne narzędzie testowe; ten plik nie ma importów, żeby obie kopie były równe.
 */

/** Polska nazwa dopasowania → nazwa wspólna dla Jest i Vitest. */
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
  ostatnioZwróciła: 'toHaveLastReturnedWith',
  zaKtórymśRazemZwróciła: 'toHaveNthReturnedWith',
  pasujeDoMigawkiWKodzie: 'toMatchInlineSnapshot',
  rzucaZgodnieZMigawką: 'toThrowErrorMatchingSnapshot',
  rzucaZgodnieZMigawkąWKodzie: 'toThrowErrorMatchingInlineSnapshot',
  // Tylko Vitest:
  jednymZ: 'toBeOneOf',
  typu: 'toBeTypeOf',
  wywołanaRaz: 'toHaveBeenCalledOnce',
  wywołanaDokładnieRazZ: 'toHaveBeenCalledExactlyOnceWith',
  wywołanaPrzed: 'toHaveBeenCalledBefore',
  wywołanaPo: 'toHaveBeenCalledAfter',
  zakończonaWartością: 'toHaveResolved',
  zakończonaWartościąRazy: 'toHaveResolvedTimes',
  rozwiązałaDo: 'toHaveResolvedWith',
  ostatnioRozwiązałaDo: 'toHaveLastResolvedWith',
  zaKtórymśRazemRozwiązałaDo: 'toHaveNthResolvedWith',
  spełnia: 'toSatisfy',
  pasujeDoMigawkiZPliku: 'toMatchFileSnapshot',
} as const;

/** @tłumaczy Matchers */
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
  ostatnioZwróciła(wartość: unknown): R;
  zaKtórymśRazemZwróciła(który: number, wartość: unknown): R;
  pasujeDoMigawkiWKodzie(migawka?: string): R;
  rzucaZgodnieZMigawką(nazwa?: string): R;
  rzucaZgodnieZMigawkąWKodzie(migawka?: string): R;
  /** Tylko Vitest. */
  jednymZ(wartości: readonly unknown[]): R;
  /** Tylko Vitest. */
  typu(typ: string): R;
  /** Tylko Vitest. */
  wywołanaRaz(): R;
  /** Tylko Vitest. */
  wywołanaDokładnieRazZ(...argumenty: unknown[]): R;
  /** Tylko Vitest. */
  wywołanaPrzed(atrapa: unknown): R;
  /** Tylko Vitest. */
  wywołanaPo(atrapa: unknown): R;
  /** Tylko Vitest. */
  zakończonaWartością(): R;
  /** Tylko Vitest. */
  zakończonaWartościąRazy(razy: number): R;
  /** Tylko Vitest. */
  rozwiązałaDo(wartość: unknown): R;
  /** Tylko Vitest. */
  ostatnioRozwiązałaDo(wartość: unknown): R;
  /** Tylko Vitest. */
  zaKtórymśRazemRozwiązałaDo(który: number, wartość: unknown): R;
  /** Tylko Vitest. */
  spełnia(warunek: (wartość: any) => boolean): R;
  /** Tylko Vitest. */
  pasujeDoMigawkiZPliku(ścieżka: string): R;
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

/** Funkcja-atrapa: nadal zwykłe jest.fn()/vi.fn(), z dodanymi polskimi metodami. */
/** @tłumaczy Mock */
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
  pobierzImplementację(): F | undefined;
  pobierzNazwę(): string;
  nazwij(nazwa: string): Atrapa<F>;
  zwracaSiebie(): Atrapa<F>;
  zImplementacją<W>(funkcja: F, wywołanie: () => W): W;
  gdyWywołanaZ(...argumenty: unknown[]): any;
  readonly mock: { calls: Parameters<F>[]; results: { type: string; value: any }[] };
};

export interface Atrapy extends Narzędzia {
  funkcja<F extends Funkcja = Funkcja>(implementacja?: F): Atrapa<F>;
  szpieguj<T extends object, K extends keyof T>(obiekt: T, metoda: K): Atrapa<Extract<T[K], Funkcja>>;
  /** Podmienia moduł. Transformer przenosi to wywołanie nad importy, jak jest.mock/vi.mock. */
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

/** Metody atrapy, które zwracają wartość zamiast samej atrapy. */
const ODCZYTY_ATRAPY = {
  pobierzImplementację: 'getMockImplementation',
  pobierzNazwę: 'getMockName',
  nazwij: 'mockName',
  zwracaSiebie: 'mockReturnThis',
  zImplementacją: 'withImplementation',
  gdyWywołanaZ: 'whenCalledWith',
} as const;

/** Pozostałe funkcje `jest` i `vi`. Część istnieje tylko w jednym z narzędzi. */
const NARZĘDZIA = {
  przesuńCzasAsynchronicznie: 'advanceTimersByTimeAsync',
  przesuńDoNastępnejKlatki: 'advanceTimersToNextFrame',
  przesuńDoNastępnegoTimera: 'advanceTimersToNextTimer',
  przesuńDoNastępnegoTimeraAsynchronicznie: 'advanceTimersToNextTimerAsync',
  wyczyśćTimery: 'clearAllTimers',
  podmieńModuł: 'doMock',
  cofnijPodmianęModułu: 'doUnmock',
  importyZakończone: 'dynamicImportSettled',
  pobierzFikcyjnyCzas: 'getMockedSystemTime',
  pobierzPrawdziwyCzas: 'getRealSystemTime',
  liczbaTimerów: 'getTimerCount',
  wyniesione: 'hoisted',
  importujPrawdziwy: 'importActual',
  importujAtrapę: 'importMock',
  czyFikcyjnyCzas: 'isFakeTimers',
  czyAtrapa: 'isMockFunction',
  atrapaObiektu: 'mockObject',
  jakoAtrapę: 'mocked',
  zresetujKonfigurację: 'resetConfig',
  zresetujModuły: 'resetModules',
  uruchomWszystkieTakty: 'runAllTicks',
  uruchomWszystkieTimeryAsynchronicznie: 'runAllTimersAsync',
  uruchomOczekująceTimery: 'runOnlyPendingTimers',
  uruchomOczekująceTimeryAsynchronicznie: 'runOnlyPendingTimersAsync',
  ustawKonfigurację: 'setConfig',
  ustawCzasSystemowy: 'setSystemTime',
  podmieńZmiennąŚrodowiskową: 'stubEnv',
  podmieńGlobalną: 'stubGlobal',
  cofnijAtrapęModułu: 'unmock',
  przywróćZmienneŚrodowiskowe: 'unstubAllEnvs',
  przywróćGlobalne: 'unstubAllGlobals',
  poczekajNa: 'waitFor',
  poczekajAż: 'waitUntil',
  wyłączAutoAtrapy: 'autoMockOff',
  włączAutoAtrapy: 'autoMockOn',
  utwórzAtrapęZModułu: 'createMockFromModule',
  cofnijAtrapyGłęboko: 'deepUnmock',
  wyłączAutomatyczneAtrapy: 'disableAutomock',
  włączAutomatyczneAtrapy: 'enableAutomock',
  nieAtrapuj: 'dontMock',
  pobierzZiarno: 'getSeed',
  czyŚrodowiskoZamknięte: 'isEnvironmentTornDown',
  izolujModuły: 'isolateModules',
  izolujModułyAsynchronicznie: 'isolateModulesAsync',
  teraz: 'now',
  przyGenerowaniuAtrapy: 'onGenerateMock',
  podmieńWłaściwość: 'replaceProperty',
  wymagajPrawdziwy: 'requireActual',
  wymagajAtrapę: 'requireMock',
  ponawiajRazy: 'retryTimes',
  uruchomNatychmiastowe: 'runAllImmediates',
  ustawAtrapę: 'setMock',
  ustawLimitCzasu: 'setTimeout',
  ustawTrybTaktów: 'setTimerTickMode',
  niestabilnaAtrapaModułu: 'unstable_mockModule',
  niestabilneCofnięcieAtrapy: 'unstable_unmockModule',
} as const;

export type Narzędzia = Record<keyof typeof NARZĘDZIA, (...argumenty: any[]) => any>;

export interface Silnik {
  describe: any;
  it: any;
  expect: any;
  beforeAll: any;
  beforeEach: any;
  afterAll: any;
  afterEach: any;
  /** `jest` albo `vi` */
  narzędzia: any;
  /** Ścieżka pliku uruchomieniowego, usuwana ze stosów błędów, żeby porażki wskazywały test. */
  własnyPlik: string;
}

/** Polskie nazwy funkcji i pól, które opakowania poniżej wołają wprost.
 * @tłumaczy not rejects resolves describe it test expect beforeAll beforeEach afterAll afterEach jest vi vitest fn spyOn mock */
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
    for (const [polska, angielska] of Object.entries(ODCZYTY_ATRAPY)) {
      // `zImplementacją` i `zwracaSiebie` oddają to, co biblioteka.
      atrapa[polska] = (...argumenty: unknown[]) => atrapa[angielska](...argumenty);
    }
    return atrapa;
  };

  const pozostałe = Object.fromEntries(Object.entries(NARZĘDZIA).map(([polska, angielska]) => [polska, (...argumenty: unknown[]) => {
    const wynik = narzędzia[angielska](...argumenty);
    // `jest.*` i `vi.*` oddają siebie, żeby łączyć wywołania.
    return wynik === narzędzia ? atrapa : wynik;
  }])) as Narzędzia;

  const atrapa: Atrapy = {
    ...pozostałe,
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

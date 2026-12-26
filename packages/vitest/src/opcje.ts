/**
 * Polskie klucze opcji i pola obiektów Vitest (tylko Vitest; `api.ts` jest wspólny z Jest).
 * Angielskie nazwy nadal działają.
 */
import { przełóż, spolszcz } from '@polishts/klucze';

/** Opcje testu i zestawu: `to('nazwa', { limitCzasu: 100 }, ciało)`. */
export const OPCJE_TESTU = {
  limitCzasu: 'timeout',
  ponawiaj: 'retry',
  powtarzaj: 'repeats',
  równolegle: 'concurrent',
  poKolei: 'sequential',
  potasuj: 'shuffle',
  maSięNiePowieść: 'fails',
  pomiń: 'skip',
  tylko: 'only',
  doZrobienia: 'todo',
} as const;

/** Opcje `zmierz` (tinybench). */
export const OPCJE_POMIARU = {
  czas: 'time',
  liczbaPowtórzeń: 'iterations',
  sygnał: 'signal',
  czasRozgrzewki: 'warmupTime',
  powtórzeniaRozgrzewki: 'warmupIterations',
  przygotuj: 'setup',
  posprzątaj: 'teardown',
  zgłaszajBłędy: 'throws',
} as const;

/** Pola i metody obiektu `Bench` z tinybench. */
export const POMIAR = {
  równoległość: 'concurrency',
  próg: 'threshold',
  sygnał: 'signal',
  czas: 'time',
  liczbaPowtórzeń: 'iterations',
  czasRozgrzewki: 'warmupTime',
  powtórzeniaRozgrzewki: 'warmupIterations',
  przygotuj: 'setup',
  posprzątaj: 'teardown',
  uruchom: 'run',
  uruchomRównolegle: 'runConcurrently',
  rozgrzej: 'warmup',
  rozgrzejRównolegle: 'warmupConcurrently',
  zresetuj: 'reset',
  dodaj: 'add',
  usuń: 'remove',
  dodajNasłuch: 'addEventListener',
  usuńNasłuch: 'removeEventListener',
  tabela: 'table',
  wyniki: 'results',
  zadania: 'tasks',
  doZrobienia: 'todos',
  pobierzZadanie: 'getTask',
} as const;

/** Pola i metody zadania pomiaru (`Task` z tinybench). */
export const ZADANIE_POMIARU = {
  nazwa: 'name',
  liczbaPrzebiegów: 'runs',
  wynik: 'result',
  opcje: 'opts',
  uruchom: 'run',
  rozgrzej: 'warmup',
  dodajNasłuch: 'addEventListener',
  usuńNasłuch: 'removeEventListener',
  ustawWynik: 'setResult',
  zresetuj: 'reset',
} as const;

/** Pola kolektora zwracanego przez `zestaw`. */
export const POLA_KOLEKTORA = {
  nazwa: 'name',
  tryb: 'mode',
  opcje: 'options',
  rodzaj: 'type',
  zadania: 'tasks',
  zZakresem: 'scoped',
  fikstury: 'fixtures',
  zadanie: 'task',
  zbierz: 'collect',
  wyczyść: 'clear',
  na: 'on',
} as const;

/** Pola zadania (`context.task`) w `poZakończeniuTestu` i `przyPorażceTestu`. */
export const POLA_ZADANIA = {
  nazwa: 'name',
  tryb: 'mode',
  metadane: 'meta',
  plik: 'file',
  równolegle: 'concurrent',
  potasuj: 'shuffle',
  wynik: 'result',
  ponawiaj: 'retry',
  powtarzaj: 'repeats',
  położenie: 'location',
  dzienniki: 'logs',
  maSięNiePowieść: 'fails',
  obietnice: 'promises',
} as const;

export const OPCJE_CZEKANIA = { odstępCzasu: 'interval', limitCzasu: 'timeout' } as const;
export const OPCJE_ZAATRAPOWANIA = { częściowo: 'partial', głęboko: 'deep' } as const;
/** `{ szpieguj: true }` w `atrapa.podmieńModuł`. */
export const OPCJE_PODMIANY = { szpieguj: 'spy' } as const;

export const OPCJE_FIKCYJNEGO_CZASU = {
  udawane: 'toFake',
  limitPętli: 'loopLimit',
  przesuwajCzas: 'shouldAdvanceTime',
  krokPrzesuwaniaCzasu: 'advanceTimeDelta',
  czyśćNatywneTimery: 'shouldClearNativeTimers',
  pomijajBrakująceTimery: 'ignoreMissingTimers',
  teraz: 'now',
} as const;

export const OPCJE_KOLEJNOŚCI = { równolegle: 'concurrent', potasuj: 'shuffle', haki: 'hooks', ziarno: 'seed' } as const;

export const OPCJE_KONFIGURACJI = {
  zezwólNaTylko: 'allowOnly',
  limitCzasuTestu: 'testTimeout',
  limitCzasuHaka: 'hookTimeout',
  czyśćAtrapy: 'clearMocks',
  przywracajAtrapy: 'restoreMocks',
  fikcyjneTimery: 'fakeTimers',
  maksymalnaRównoległość: 'maxConcurrency',
  wypisujŚladKonsoli: 'printConsoleTrace',
  kolejność: 'sequence',
} as const;

const KONFIGURACJA = { klucze: OPCJE_KONFIGURACJI, wewnątrz: { fakeTimers: { klucze: OPCJE_FIKCYJNEGO_CZASU }, sequence: { klucze: OPCJE_KOLEJNOŚCI } } };
export const przełóżKonfigurację = <T>(konfiguracja: T): T => przełóż(konfiguracja, KONFIGURACJA);

/**
 * Funkcja biblioteki (`it`, `describe`, `suite`, `bench`) z przełożonymi argumentami, razem z `.skip`,
 * `.only`, `.each` i resztą. `popraw` dostaje to, co oddaje biblioteka.
 */
export function opakuj<F extends Function>(funkcja: F, przełóżArgumenty: (argumenty: unknown[]) => unknown[], popraw: (wynik: unknown) => unknown = (w) => w): F {
  return new Proxy(funkcja, {
    apply(cel, to, argumenty) {
      const wynik = Reflect.apply(cel, to, przełóżArgumenty(argumenty));
      // `it.each(przypadki)` oddaje kolejną funkcję testu.
      return typeof wynik === 'function' ? opakuj(wynik, przełóżArgumenty, popraw) : popraw(wynik);
    },
    get(cel, pole) {
      const wartość = Reflect.get(cel, pole);
      return typeof wartość === 'function' && pole !== 'prototype' ? opakuj(wartość, przełóżArgumenty, popraw) : wartość;
    },
  });
}

/** Opcje stoją za nazwą: pierwszego argumentu (nazwa albo przypadki `each`) nie ruszamy. */
export const argumentyTestu = (argumenty: unknown[]): unknown[] =>
  argumenty.map((a, i) => (i && !Array.isArray(a) ? przełóż(a, OPCJE_TESTU) : a));

/** `zestaw(...)` oddaje kolektor; dostaje on polskie nazwy pól. */
export const spolszczKolektor = (wynik: unknown): unknown =>
  wynik && typeof wynik === 'object' && 'collect' in wynik ? spolszcz(wynik, POLA_KOLEKTORA) : wynik;

/** Kontekst testu z polskimi nazwami pól `task`. */
export function spolszczKontekst<K>(kontekst: K): K {
  const zadanie = (kontekst as { task?: object } | undefined)?.task;
  if (zadanie) spolszcz(zadanie, POLA_ZADANIA);
  return kontekst;
}

/**
 * Argumenty `bench(nazwa, funkcja, opcje)`: polskie opcje i polskie nazwy na obiektach tinybench.
 * Nazwy stawia `setup`, który tinybench woła przed pierwszym przebiegiem, poza pomiarem.
 */
export function argumentyPomiaru(argumenty: unknown[]): unknown[] {
  if (typeof argumenty[1] !== 'function') return argumenty;
  const opcje = przełóż((argumenty[2] ?? {}) as Record<string, unknown>, OPCJE_POMIARU);
  const własne = opcje.setup as ((zadanie: unknown, tryb: unknown) => unknown) | undefined;
  return [argumenty[0], argumenty[1], {
    ...opcje,
    setup(zadanie: { bench: object }, tryb: unknown) {
      spolszcz(Object.getPrototypeOf(zadanie), ZADANIE_POMIARU);
      spolszcz(Object.getPrototypeOf(zadanie.bench), POMIAR);
      return własne?.(zadanie, tryb);
    },
  }];
}

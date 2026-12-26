/** Polskie nazwy API testów Vitest. */
import { fileURLToPath } from 'node:url';
import {
  afterAll, afterEach, beforeAll, beforeEach, bench, describe, expect, it, onTestFailed, onTestFinished, should, suite, vi,
  type Assertion, type BenchOptions, type TestOptions,
} from 'vitest';
import { przełóż, spolszcz, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import { zbuduj, type Atrapy, type Dopasowania, type Opisz, type Sprawdź, type Test } from './api.js';
import { zainstalujŁańcuchy } from './lancuchy.js';
import {
  OPCJE_CZEKANIA, OPCJE_FIKCYJNEGO_CZASU, OPCJE_PODMIANY, OPCJE_POMIARU, OPCJE_TESTU, OPCJE_ZAATRAPOWANIA, POLA_KOLEKTORA, POLA_ZADANIA,
  argumentyPomiaru, argumentyTestu, opakuj, przełóżKonfigurację, spolszczKolektor, spolszczKontekst, OPCJE_KOLEJNOŚCI, OPCJE_KONFIGURACJI, POMIAR, ZADANIE_POMIARU,
} from './opcje.js';

zainstalujŁańcuchy();

export { DOPASOWANIA } from './api.js';
export { ŁAŃCUCHY } from './lancuchy.js';
export type { Atrapa, Atrapy, Dopasowania, Hak, Opisz, Sprawdź, Test } from './api.js';

const api = zbuduj({
  describe: opakuj(describe, argumentyTestu), it: opakuj(it, argumentyTestu), expect, beforeAll, beforeEach, afterAll, afterEach,
  narzędzia: vi, własnyPlik: fileURLToPath(new URL('.', import.meta.url)),
});

export {
  assert as asercja,
  assertType as sprawdźTyp,
  createExpect as utwórzSprawdź,
  inject as wstrzyknij,
  chai as bibliotekaChai,
} from 'vitest';
export type { BenchFactory as FabrykaPomiaru, BenchTask as ZadaniePomiaru } from 'vitest';

export { sprawdźTypy, SPRAWDZENIA_TYPÓW } from './typy-sprawdzen.js';

export type OpcjeTestuPoPolsku = ZPolskimi<TestOptions, typeof OPCJE_TESTU>;
/** `to('nazwa', { limitCzasu: 100 }, ciało)` */
interface ZOpcjamiTestu {
  (nazwa: string, opcje: OpcjeTestuPoPolsku, ciało: () => unknown): void;
}
type ToVitest = Test & ZOpcjamiTestu & { pomiń: Test['pomiń'] & ZOpcjamiTestu; tylko: Test['tylko'] & ZOpcjamiTestu };

export const opisz = api.opisz as Opisz & ZOpcjamiTestu & { pomiń: Opisz['pomiń'] & ZOpcjamiTestu; tylko: Opisz['tylko'] & ZOpcjamiTestu };
export const to = api.to as ToVitest;
export const test = api.test as ToVitest;

type Kolektor = ReturnType<typeof suite> & ZPolami<ReturnType<typeof suite>, typeof POLA_KOLEKTORA>;
/** `suite`: z polskimi opcjami, a oddany kolektor ma polskie nazwy pól. @tłumaczy suite */
export const zestaw = opakuj(suite, argumentyTestu, spolszczKolektor) as unknown as
  ((nazwa: string, ciało?: () => unknown, limit?: number) => Kolektor) &
  ((nazwa: string, opcje: OpcjeTestuPoPolsku, ciało?: () => unknown) => Kolektor) & typeof suite;

export type OpcjePomiaruPoPolsku = ZPolskimi<BenchOptions, typeof OPCJE_POMIARU>;
/** `bench` z polskimi opcjami. @tłumaczy bench */
export const zmierz = opakuj(bench, argumentyPomiaru) as typeof bench &
  ((nazwa: string, funkcja?: Parameters<typeof bench>[1], opcje?: OpcjePomiaruPoPolsku) => void);

declare module 'tinybench' {
  interface Bench {
    równoległość: this['concurrency'];
    próg: this['threshold'];
    sygnał: this['signal'];
    czas: this['time'];
    liczbaPowtórzeń: this['iterations'];
    czasRozgrzewki: this['warmupTime'];
    powtórzeniaRozgrzewki: this['warmupIterations'];
    przygotuj: this['setup'];
    posprzątaj: this['teardown'];
    uruchom: this['run'];
    uruchomRównolegle: this['runConcurrently'];
    rozgrzej: this['warmup'];
    rozgrzejRównolegle: this['warmupConcurrently'];
    zresetuj: this['reset'];
    dodaj: this['add'];
    usuń: this['remove'];
    dodajNasłuch: this['addEventListener'];
    usuńNasłuch: this['removeEventListener'];
    tabela: this['table'];
    wyniki: this['results'];
    zadania: this['tasks'];
    doZrobienia: this['todos'];
    pobierzZadanie: this['getTask'];
  }
  interface Task {
    nazwa: this['name'];
    liczbaPrzebiegów: this['runs'];
    wynik: this['result'];
    opcje: this['opts'];
    uruchom: this['run'];
    rozgrzej: this['warmup'];
    dodajNasłuch: this['addEventListener'];
    usuńNasłuch: this['removeEventListener'];
    ustawWynik: this['setResult'];
    zresetuj: this['reset'];
  }
}

type Kontekst = Parameters<Parameters<typeof onTestFinished>[0]>[0];
/** Kontekst z polskimi nazwami pól `task`. */
export type KontekstPoPolsku = Kontekst & { task: ZPolami<Kontekst['task'], typeof POLA_ZADANIA> };
type PoTeście = (funkcja: (kontekst: KontekstPoPolsku) => unknown, limit?: number) => void;

/** `onTestFinished` @tłumaczy onTestFinished */
export const poZakończeniuTestu: PoTeście = (funkcja, limit) =>
  onTestFinished((kontekst) => funkcja(spolszczKontekst(kontekst) as KontekstPoPolsku) as void, limit);
/** `onTestFailed` @tłumaczy onTestFailed */
export const przyPorażceTestu: PoTeście = (funkcja, limit) =>
  onTestFailed((kontekst) => funkcja(spolszczKontekst(kontekst) as KontekstPoPolsku) as void, limit);

/** `should()` z Chai; `powinien().zawiedź()` to `should().fail()`. @tłumaczy should fail */
export const powinien = () => {
  const powinno = should();
  return spolszcz(powinno, { zawiedź: 'fail' }) as typeof powinno & { zawiedź: (typeof powinno)['fail'] };
};
/** Dopasowania PolishTS, a przez `aby` także łańcuchy Chai: `sprawdź(x).aby.być.równy(y)`. */
export const sprawdź = Object.assign(
  (wartość: unknown) => Object.defineProperty(api.sprawdź(wartość), 'aby', { get: () => expect(wartość).to }),
  api.sprawdź,
) as ((wartość: unknown) => Dopasowania & { readonly aby: Assertion<any> }) & Sprawdź;
type Czekanie = number | ZPolskimi<Exclude<Parameters<typeof vi.waitFor>[1], number | undefined>, typeof OPCJE_CZEKANIA>;

type FikcyjnyCzas = ZPolskimi<NonNullable<Parameters<typeof vi.useFakeTimers>[0]>, typeof OPCJE_FIKCYJNEGO_CZASU>;
type Konfiguracja = Parameters<typeof vi.setConfig>[0];
/** `vi.setConfig` po polsku, razem z zagnieżdżonymi `fikcyjneTimery` i `kolejność`. */
export type KonfiguracjaPoPolsku = ZPolskimi<Konfiguracja, typeof OPCJE_KONFIGURACJI> & {
  fikcyjneTimery?: FikcyjnyCzas;
  kolejność?: ZPolskimi<NonNullable<Konfiguracja['sequence']>, typeof OPCJE_KOLEJNOŚCI>;
};

/**
 * Vitest znajduje plik testu w stosie wywołań: szuka ramki `Object.doMock` i bierze następną. Funkcja
 * `vi` wołana bez obiektu daje ramkę `doMock`, więc pasuje dopiero ta metoda i ścieżka liczy się od testu.
 */
const ŚCIEŻKI = {
  doMock(ścieżka: string, fabryka?: (() => unknown) | { szpieguj?: boolean; spy?: boolean }): Atrapy {
    const { doMock } = vi;
    doMock(ścieżka, przełóż(fabryka, OPCJE_PODMIANY) as never);
    return api.atrapa;
  },
};

/** Funkcje `vi`, których opcje można pisać po polsku, i te, które zależą od miejsca wywołania. */
const Z_OPCJAMI = {
  /** `vi.useFakeTimers` */
  fikcyjnyCzas(opcje?: FikcyjnyCzas): void {
    vi.useFakeTimers(przełóż(opcje, OPCJE_FIKCYJNEGO_CZASU));
  },
  ustawKonfigurację(konfiguracja: KonfiguracjaPoPolsku): Atrapy {
    vi.setConfig(przełóżKonfigurację(konfiguracja));
    return api.atrapa;
  },
  poczekajNa<T>(funkcja: () => T | Promise<T>, opcje?: Czekanie): Promise<T> {
    return vi.waitFor(funkcja, przełóż(opcje, OPCJE_CZEKANIA));
  },
  poczekajAż<T>(funkcja: () => T | Promise<T>, opcje?: Czekanie): Promise<T> {
    return vi.waitUntil(funkcja, przełóż(opcje, OPCJE_CZEKANIA)) as Promise<T>;
  },
  jakoAtrapę(wartość: unknown, opcje?: boolean | { częściowo?: boolean; głęboko?: boolean; partial?: boolean; deep?: boolean }): any {
    return vi.mocked(wartość, przełóż(opcje, OPCJE_ZAATRAPOWANIA) as { partial: true; deep: true });
  },
  /** `vi.doMock`; zamiast fabryki można podać `{ szpieguj: true }`. */
  podmieńModuł: ŚCIEŻKI.doMock,
  // Ścieżki względne vitest liczy od pliku, który woła funkcję `vi`, więc to muszą być same funkcje `vi`.
  cofnijPodmianęModułu: vi.doUnmock,
  cofnijAtrapęModułu: vi.unmock,
  importujPrawdziwy: vi.importActual,
  importujAtrapę: vi.importMock as (ścieżka: string) => Promise<any>,
};

export const atrapa = Object.assign(api.atrapa, Z_OPCJAMI) as Omit<Atrapy, keyof typeof Z_OPCJAMI> & typeof Z_OPCJAMI;
export { OPCJE_TESTU, OPCJE_POMIARU, POMIAR, ZADANIE_POMIARU, POLA_KOLEKTORA, POLA_ZADANIA };
export { OPCJE_CZEKANIA, OPCJE_FIKCYJNEGO_CZASU, OPCJE_KONFIGURACJI, OPCJE_ZAATRAPOWANIA, OPCJE_PODMIANY };
export const przedWszystkimi = api.przedWszystkimi;
export const przedKażdym = api.przedKażdym;
export const poWszystkich = api.poWszystkich;
export const poKażdym = api.poKażdym;
export type * from './typy-pl.js';

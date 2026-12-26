/**
 * Middleware z zustand/middleware, które przyjmują także opcje zapisane po polsku. Angielskie
 * nazwy nadal działają i mają pierwszeństwo.
 */
import { przełóż } from '@polishts/klucze';
import {
  createJSONStorage,
  devtools,
  persist,
  type DevtoolsOptions,
  type PersistOptions,
  type PersistStorage,
  type StateStorage,
  type StorageValue,
} from 'zustand/middleware';
import type { StateCreator, StoreMutatorIdentifier } from 'zustand';

/** Metody schowka (`StateStorage`, `PersistStorage`) pisanego po polsku. */
const METODY_SCHOWKA = { pobierz: 'getItem', ustaw: 'setItem', skasuj: 'removeItem' } as const;

const OPCJE_UTRWALANIA = {
  nazwa: 'name',
  schowek: 'storage',
  wybierzZapisywane: 'partialize',
  przyNawadnianiu: 'onRehydrateStorage',
  wersja: 'version',
  migruj: 'migrate',
  scal: 'merge',
  pomińNawodnienie: 'skipHydration',
} as const;

const OPCJE_JSON = { funkcjaOdtwarzająca: 'reviver', funkcjaZamieniająca: 'replacer' } as const;

const OPCJE_NARZĘDZI = {
  nazwa: 'name',
  włączone: 'enabled',
  typAkcjiAnonimowej: 'anonymousActionType',
  nazwaMagazynu: 'store',
  kreatoryAkcji: 'actionCreators',
} as const;

type Mutatory = [StoreMutatorIdentifier, unknown][];

/** `StateStorage` z polskimi nazwami metod. */
export interface SchowekStanuPoPolsku<R = unknown> {
  pobierz: StateStorage<R>['getItem'];
  ustaw: StateStorage<R>['setItem'];
  skasuj: StateStorage<R>['removeItem'];
}

/** Gotowy schowek dla opcji `schowek`: `PersistStorage` z polskimi nazwami metod. */
export interface SchowekUtrwalaniaPoPolsku<S, R = unknown> {
  pobierz: PersistStorage<S, R>['getItem'];
  ustaw: (nazwa: string, wartość: StorageValue<S>) => R;
  skasuj: PersistStorage<S, R>['removeItem'];
}

/** Opcje `utrwalaj` po polsku. */
export interface OpcjeUtrwalaniaPoPolsku<S, Zapisywane = S, Wynik = unknown> {
  nazwa: string;
  schowek?: PersistStorage<Zapisywane, Wynik> | SchowekUtrwalaniaPoPolsku<Zapisywane, Wynik> | undefined;
  wybierzZapisywane?: (stan: S) => Zapisywane;
  przyNawadnianiu?: (stan: S) => ((stan?: S, błąd?: unknown) => void) | void;
  wersja?: number;
  migruj?: (zapisanyStan: unknown, wersja: number) => Zapisywane | PromiseLike<Zapisywane>;
  scal?: (zapisanyStan: unknown, obecnyStan: S) => S;
  pomińNawodnienie?: boolean;
}

/** Opcje `utwórzMagazynJson`. */
export interface OpcjeMagazynuJson {
  reviver?: (klucz: string, wartość: unknown) => unknown;
  replacer?: (klucz: string, wartość: unknown) => unknown;
  funkcjaOdtwarzająca?: (klucz: string, wartość: unknown) => unknown;
  funkcjaZamieniająca?: (klucz: string, wartość: unknown) => unknown;
}

/** Opcje `narzędziaDeweloperskie` po polsku (pozostałe, np. `serialize`, pod nazwami z Redux DevTools). */
export type OpcjeNarzędziPoPolsku<T extends Record<string, unknown> = Record<string, unknown>> =
  Omit<DevtoolsOptions<T>, (typeof OPCJE_NARZĘDZI)[keyof typeof OPCJE_NARZĘDZI]> & {
    nazwa?: string;
    włączone?: boolean;
    typAkcjiAnonimowej?: string;
    nazwaMagazynu?: string;
    kreatoryAkcji?: DevtoolsOptions<T>['actionCreators'];
  };

export type Utrwalaj = <T, Mps extends Mutatory = [], Mcs extends Mutatory = [], U = T>(
  inicjalizator: StateCreator<T, [...Mps, ['zustand/persist', unknown]], Mcs>,
  opcje: PersistOptions<T, U> | OpcjeUtrwalaniaPoPolsku<T, U>,
) => StateCreator<T, Mps, [['zustand/persist', U], ...Mcs]>;

export type NarzędziaDeweloperskie = <T, Mps extends Mutatory = [], Mcs extends Mutatory = [], U = T>(
  inicjalizator: StateCreator<T, [...Mps, ['zustand/devtools', never]], Mcs, U>,
  opcje?: DevtoolsOptions<T & Record<string, unknown>> | OpcjeNarzędziPoPolsku<T & Record<string, unknown>>,
) => StateCreator<T, Mps, [['zustand/devtools', never], ...Mcs], U>;

/** @tłumaczy persist */
/** `persist` z zustand/middleware. */
export const utrwalaj: Utrwalaj = ((inicjalizator: any, opcje: any) =>
  persist(inicjalizator, przełóż(opcje, { klucze: OPCJE_UTRWALANIA, wewnątrz: { storage: { klucze: METODY_SCHOWKA } } }))) as any;

/** @tłumaczy createJSONStorage */
/** `createJSONStorage` z zustand/middleware. Schowek może mieć metody `pobierz`, `ustaw`, `skasuj`. */
export function utwórzMagazynJson<S, R = unknown>(
  pobierzSchowek: () => StateStorage<R> | SchowekStanuPoPolsku<R>,
  opcje?: OpcjeMagazynuJson,
): PersistStorage<S, unknown> | undefined {
  return createJSONStorage<S, R>(() => przełóż(pobierzSchowek(), METODY_SCHOWKA) as StateStorage<R>, przełóż(opcje, OPCJE_JSON));
}

/** @tłumaczy devtools */
/** `devtools` z zustand/middleware. */
export const narzędziaDeweloperskie: NarzędziaDeweloperskie = ((inicjalizator: any, opcje?: any) =>
  devtools(inicjalizator, przełóż(opcje, OPCJE_NARZĘDZI))) as any;

/** zustand z polskimi nazwami. Magazyn to zwykły magazyn zustand, tylko z dodatkowymi polskimi metodami. */
import { create, createStore, type Mutate, type StateCreator, type StoreApi, type StoreMutatorIdentifier, type UseBoundStore } from 'zustand';
import { spolszczMiddleware, type NarzędziaPoPolsku, type UtrwalaniePoPolsku } from './api.js';

/** Polskie nazwy metod magazynu. Typy bierzemy z samego magazynu, więc zmiany middleware'u zostają. */
export type MetodyMagazynu<S extends StoreApi<unknown>> = {
  pobierzStan: S['getState'];
  pobierzStanPoczątkowy: S['getInitialState'];
  ustawStan: S['setState'];
  subskrybuj: S['subscribe'];
} & (S extends { persist: infer P } ? { persist: UtrwalaniePoPolsku<P> } : unknown) &
  (S extends { devtools: infer D } ? { devtools: NarzędziaPoPolsku<D> } : unknown);

/** Hook magazynu: `useLicznik((s) => s.licznik)` oraz `useLicznik.pobierzStan()`. */
export type HookMagazynu<S extends StoreApi<unknown>> = UseBoundStore<S> & MetodyMagazynu<S>;
/** Magazyn bez Reacta. */
export type Magazyn<S extends StoreApi<unknown>> = S & MetodyMagazynu<S>;

type Mutatory = [StoreMutatorIdentifier, unknown][];

export interface UtwórzMagazyn {
  <T, M extends Mutatory = []>(inicjalizator: StateCreator<T, [], M>): HookMagazynu<Mutate<StoreApi<T>, M>>;
  /** Postać z jawnym typem stanu: `utwórzMagazyn<Stan>()(inicjalizator)`. */
  <T>(): <M extends Mutatory = []>(inicjalizator: StateCreator<T, [], M>) => HookMagazynu<Mutate<StoreApi<T>, M>>;
}

export interface UtwórzMagazynBezReacta {
  <T, M extends Mutatory = []>(inicjalizator: StateCreator<T, [], M>): Magazyn<Mutate<StoreApi<T>, M>>;
  <T>(): <M extends Mutatory = []>(inicjalizator: StateCreator<T, [], M>) => Magazyn<Mutate<StoreApi<T>, M>>;
}

function spolszcz(fabryka: (inicjalizator: any) => any): any {
  const utwórz = (inicjalizator: any) => {
    const magazyn = fabryka(inicjalizator);
    spolszczMiddleware(magazyn);
    return Object.assign(magazyn, {
      pobierzStan: magazyn.getState,
      pobierzStanPoczątkowy: magazyn.getInitialState,
      ustawStan: magazyn.setState,
      subskrybuj: magazyn.subscribe,
    });
  };
  return (inicjalizator?: unknown) => (inicjalizator ? utwórz(inicjalizator) : utwórz);
}

/** @tłumaczy create createStore */
/** `create` z zustand. */
export const utwórzMagazyn: UtwórzMagazyn = spolszcz(create as any);
/** `createStore` z zustand: magazyn niezależny od Reacta, czytany przez `useMagazyn`. */
export const utwórzMagazynBezReacta: UtwórzMagazynBezReacta = spolszcz(createStore as any);

export { useStore as useMagazyn } from 'zustand';
export { useShallow as usePłytkiePorównanie } from 'zustand/react/shallow';
export { shallow as porównajPłytko } from 'zustand/shallow';
export {
  combine as połączStan,
  redux as reduktor,
  subscribeWithSelector as subskrypcjaZWyborem,
} from 'zustand/middleware';
export type { StateCreator as TwórcaStanu, StoreApi as ApiMagazynu } from 'zustand';
export type { StateStorage as SchowekStanu, PersistOptions as OpcjeUtrwalania } from 'zustand/middleware';
export * from './opcje.js';
export * from './reszta.js';
export type * from './typy-pl.js';

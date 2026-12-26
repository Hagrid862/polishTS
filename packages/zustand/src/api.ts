/** Polskie nazwy metod `magazyn.persist` i `magazyn.devtools`, które dodają middleware. */
import { przełóż, spolszcz, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import type { SchowekUtrwalaniaPoPolsku } from './opcje.js';

/** Metody schowka (`StateStorage`, `PersistStorage`) pisanego po polsku. */
export const METODY_SCHOWKA = { pobierz: 'getItem', ustaw: 'setItem', skasuj: 'removeItem' } as const;

export const OPCJE_UTRWALANIA = {
  nazwa: 'name',
  schowek: 'storage',
  wybierzZapisywane: 'partialize',
  przyNawadnianiu: 'onRehydrateStorage',
  wersja: 'version',
  migruj: 'migrate',
  scal: 'merge',
  pomińNawodnienie: 'skipHydration',
} as const;

export const SCHEMAT_UTRWALANIA = { klucze: OPCJE_UTRWALANIA, wewnątrz: { storage: { klucze: METODY_SCHOWKA } } };

type OpcjeUstawiane<O> = Omit<ZPolskimi<O, typeof OPCJE_UTRWALANIA>, 'schowek'> & {
  schowek?: (O extends { storage?: infer S } ? S : never) | SchowekUtrwalaniaPoPolsku<any> | undefined;
};

/** `magazyn.persist` z polskimi nazwami obok angielskich. */
export type UtrwalaniePoPolsku<P> = P extends {
  setOptions: (opcje: infer O) => unknown;
  getOptions: () => infer G;
  rehydrate: infer N;
  clearStorage: infer C;
  hasHydrated: infer H;
  onHydrate: infer R;
  onFinishHydration: infer K;
}
  ? P & {
      ustawOpcje: (opcje: OpcjeUstawiane<O>) => void;
      pobierzOpcje: () => ZPolami<G, typeof OPCJE_UTRWALANIA>;
      nawodnijPonownie: N;
      wyczyśćSchowek: C;
      czyNawodniono: H;
      przyNawadnianiu: R;
      poNawodnieniu: K;
    }
  : P;

/** `magazyn.devtools` z polską nazwą obok angielskiej. */
export type NarzędziaPoPolsku<D> = D extends { cleanup: infer C } ? D & { posprzątaj: C } : D;

/** Dopisuje polskie nazwy do obiektów, które middleware zawiesiło na magazynie. */
export function spolszczMiddleware(magazyn: { persist?: any; devtools?: any }): void {
  const { persist, devtools } = magazyn;
  if (persist) {
    Object.assign(persist, {
      ustawOpcje: (opcje: object) => persist.setOptions(przełóż(opcje, SCHEMAT_UTRWALANIA)),
      pobierzOpcje: () => spolszcz(persist.getOptions(), OPCJE_UTRWALANIA),
      nawodnijPonownie: persist.rehydrate,
      wyczyśćSchowek: persist.clearStorage,
      czyNawodniono: persist.hasHydrated,
      przyNawadnianiu: persist.onHydrate,
      poNawodnieniu: persist.onFinishHydration,
    });
  }
  if (devtools) Object.assign(devtools, { posprzątaj: devtools.cleanup });
}

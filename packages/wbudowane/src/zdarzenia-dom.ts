import type { ZDARZENIA_DOM } from './zdarzenia.js';

type Mapa = HTMLElementEventMap & DocumentEventMap & WindowEventMap;

type Angielska<K extends string> = K extends keyof typeof ZDARZENIA_DOM ? (typeof ZDARZENIA_DOM)[K] : K;

/** Typ zdarzenia z właściwości `on…` celu, więc `żądanie.onsuccess` i `worker.onmessage` też działają. */
type ZCelu<C, N extends string> = `on${N}` extends keyof C
  ? NonNullable<C[`on${N}` & keyof C]> extends (this: any, zdarzenie: infer E, ...reszta: any[]) => unknown ? Extract<E, Event> : never
  : never;

/** Obiekt zdarzenia dla polskiej lub angielskiej nazwy zdarzenia na celu `C`. */
export type ZdarzenieDla<K extends string, C = unknown> = [ZCelu<C, Angielska<K>>] extends [never]
  ? Angielska<K> extends keyof Mapa ? Mapa[Angielska<K>] : Event
  : ZCelu<C, Angielska<K>>;

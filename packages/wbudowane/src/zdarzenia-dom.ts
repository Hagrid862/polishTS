import type { ZDARZENIA_DOM } from './zdarzenia.js';

type Mapa = HTMLElementEventMap & DocumentEventMap & WindowEventMap;

/** The event object for a Polish or English event name. */
export type ZdarzenieDla<K extends string> = K extends keyof typeof ZDARZENIA_DOM
  ? Mapa[(typeof ZDARZENIA_DOM)[K]]
  : K extends keyof Mapa ? Mapa[K] : Event;

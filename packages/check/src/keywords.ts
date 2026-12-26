import { TRANSLATIONS } from '@polishts/core';
import { spolszcz, type ZPolami } from '@polishts/klucze';
import { POLA_SŁOWA } from './polskie.js';

type Keyword = ZPolami<{ polish: string; typescript: string }, typeof POLA_SŁOWA>;

/** Polskie słowa kluczowe i nazwy typów wraz z ich zapisem w TypeScripcie. */
export const POLISH_KEYWORDS: ReadonlyArray<Keyword> = Object.entries(TRANSLATIONS)
  .filter(([polish, typescript]) => polish !== typescript)
  .map(([polish, typescript]) => spolszcz({ polish, typescript }, POLA_SŁOWA) as Keyword);

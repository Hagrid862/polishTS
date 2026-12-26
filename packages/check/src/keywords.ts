import { TRANSLATIONS } from '@polishts/core';

/** Polskie słowa kluczowe i nazwy typów wraz z ich zapisem w TypeScripcie. */
export const POLISH_KEYWORDS: ReadonlyArray<{ polish: string; typescript: string }> = Object.entries(TRANSLATIONS)
  .filter(([polish, typescript]) => polish !== typescript)
  .map(([polish, typescript]) => ({ polish, typescript }));

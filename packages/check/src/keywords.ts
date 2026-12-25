import { TRANSLATIONS } from '@polishts/core';

/** Polish keywords and type names with the TypeScript spelling each one stands for. */
export const POLISH_KEYWORDS: ReadonlyArray<{ polish: string; typescript: string }> = Object.entries(TRANSLATIONS)
  .filter(([polish, typescript]) => polish !== typescript)
  .map(([polish, typescript]) => ({ polish, typescript }));

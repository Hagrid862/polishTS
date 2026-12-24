import { DICTIONARY } from '@polishts/core';

/** Polish keywords with the TypeScript spelling each one stands for. */
export const POLISH_KEYWORDS: ReadonlyArray<{ polish: string; typescript: string }> = Object.entries(DICTIONARY)
  .filter(([polish, typescript]) => polish !== typescript)
  .map(([polish, typescript]) => ({ polish, typescript }));

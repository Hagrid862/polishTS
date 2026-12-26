/** Polish names for the Vitest test API. */
import { fileURLToPath } from 'node:url';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { zbuduj } from './api.js';

export { DOPASOWANIA } from './api.js';
export type { Atrapa, Atrapy, Dopasowania, Hak, Opisz, Sprawdź, Test } from './api.js';

const api = zbuduj({ describe, it, expect, beforeAll, beforeEach, afterAll, afterEach, narzędzia: vi, własnyPlik: fileURLToPath(new URL('.', import.meta.url)) });

export {
  assert as asercja,
  assertType as sprawdźTyp,
  bench as zmierz,
  createExpect as utwórzSprawdź,
  expectTypeOf as sprawdźTypy,
  inject as wstrzyknij,
  onTestFailed as przyPorażceTestu,
  onTestFinished as poZakończeniuTestu,
  should as powinien,
  suite as zestaw,
} from 'vitest';

export const opisz = api.opisz;
export const to = api.to;
export const test = api.test;
export const sprawdź = api.sprawdź;
export const atrapa = api.atrapa;
export const przedWszystkimi = api.przedWszystkimi;
export const przedKażdym = api.przedKażdym;
export const poWszystkich = api.poWszystkich;
export const poKażdym = api.poKażdym;
export type * from './typy-pl.js';

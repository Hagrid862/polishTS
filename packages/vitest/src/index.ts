/** Polskie nazwy API testów Vitest. */
import { fileURLToPath } from 'node:url';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi, type Assertion } from 'vitest';
import { zbuduj, type Dopasowania, type Sprawdź } from './api.js';
import { zainstalujŁańcuchy } from './lancuchy.js';

zainstalujŁańcuchy();

export { DOPASOWANIA } from './api.js';
export { ŁAŃCUCHY } from './lancuchy.js';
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
  chai as bibliotekaChai,
} from 'vitest';
export type { BenchFactory as FabrykaPomiaru, BenchTask as ZadaniePomiaru } from 'vitest';

export const opisz = api.opisz;
export const to = api.to;
export const test = api.test;
/** Dopasowania PolishTS, a przez `aby` także łańcuchy Chai: `sprawdź(x).aby.być.równy(y)`. */
export const sprawdź = Object.assign(
  (wartość: unknown) => Object.defineProperty(api.sprawdź(wartość), 'aby', { get: () => expect(wartość).to }),
  api.sprawdź,
) as ((wartość: unknown) => Dopasowania & { readonly aby: Assertion<any> }) & Sprawdź;
export const atrapa = api.atrapa;
export const przedWszystkimi = api.przedWszystkimi;
export const przedKażdym = api.przedKażdym;
export const poWszystkich = api.poWszystkich;
export const poKażdym = api.poKażdym;
export type * from './typy-pl.js';

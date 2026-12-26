/** Polskie nazwy API testów Jest. CommonJS, więc ładuje się w domyślnym trybie Jest. */
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { zbuduj } from './api.cjs';

export { DOPASOWANIA } from './api.cjs';
export type { Atrapa, Atrapy, Dopasowania, Hak, Opisz, Sprawdź, Test } from './api.cjs';

const api = zbuduj({ describe, it, expect, beforeAll, beforeEach, afterAll, afterEach, narzędzia: jest, własnyPlik: __dirname });

export const opisz = api.opisz;
export const to = api.to;
export const test = api.test;
export const sprawdź = api.sprawdź;
export const atrapa = api.atrapa;
export const przedWszystkimi = api.przedWszystkimi;
export const przedKażdym = api.przedKażdym;
export const poWszystkich = api.poWszystkich;
export const poKażdym = api.poKażdym;

/** Skróty Jest dla `it.only`, `it.skip`, `describe.only` i `describe.skip`. @tłumaczy fit xit xtest fdescribe xdescribe */
export const toTylko = api.to.tylko;
export const toPomiń = api.to.pomiń;
export const testPomiń = api.test.pomiń;
export const opiszTylko = api.opisz.tylko;
export const opiszPomiń = api.opisz.pomiń;

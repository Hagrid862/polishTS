/** Polish names for the Jest test API. CommonJS, so it loads in Jest's default mode. */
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

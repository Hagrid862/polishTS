/** Polskie nazwy API testów Jest. CommonJS, więc ładuje się w domyślnym trybie Jest. */
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { zbuduj } from './api.cjs';

export { DOPASOWANIA } from './api.cjs';
export type { Atrapa, Atrapy, Dopasowania, Hak, Opisz, Sprawdź, Test } from './api.cjs';

const api = zbuduj({ describe, it, expect, beforeAll, beforeEach, afterAll, afterEach, narzędzia: jest, własnyPlik: __dirname });

export const opisz = api.opisz;
export const to = api.to;
export const test = api.test;
export const sprawdź = api.sprawdź;
export const atrapa = api.atrapa;

/**
 * Jest liczy ścieżkę modułu od pliku, do którego należy obiekt `jest`, czyli od tej paczki. Dlatego
 * ścieżki względne (i paczki niewidoczne stąd) przeliczamy od pliku, który woła funkcję.
 */
function odWołającego(ścieżka: string): string {
  const plik = new Error().stack?.split('\n').slice(1)
    .map((linia) => /(?:\(|at )((?:[A-Za-z]:)?[\\/][^()]*?):\d+:\d+\)?$/.exec(linia)?.[1])
    .find((p) => p && !p.startsWith(__dirname));
  if (!plik) return ścieżka;
  if (ścieżka.startsWith('.')) return resolve(dirname(plik), ścieżka);
  try {
    require.resolve(ścieżka);
    return ścieżka;
  } catch {
    try {
      return createRequire(plik).resolve(ścieżka);
    } catch {
      return ścieżka;
    }
  }
}

for (const nazwa of [
  'podmieńModuł', 'cofnijAtrapęModułu', 'nieAtrapuj', 'cofnijAtrapyGłęboko', 'wymagajPrawdziwy', 'wymagajAtrapę',
  'utwórzAtrapęZModułu', 'ustawAtrapę', 'niestabilnaAtrapaModułu', 'niestabilneCofnięcieAtrapy',
] as const) {
  const funkcja = atrapa[nazwa];
  atrapa[nazwa] = (ścieżka: string, ...reszta: unknown[]) => funkcja(odWołającego(ścieżka), ...reszta);
}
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

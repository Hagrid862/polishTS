/** Polskie komunikaty błędów: lokalizacja `pl` z samego zoda, uzupełniona o to, co zostawia po angielsku. */
import * as z from 'zod';
import { util, type $ZodErrorMap } from 'zod/v4/core';

const TYPY: Record<string, string> = {
  string: 'ciąg znaków',
  number: 'liczba',
  int: 'liczba całkowita',
  bigint: 'duża liczba',
  boolean: 'wartość logiczna',
  object: 'obiekt',
  array: 'tablica',
  tuple: 'krotka',
  record: 'słownik',
  map: 'mapa',
  set: 'zbiór',
  date: 'data',
  null: 'pustka',
  undefined: 'brak wartości',
  function: 'funkcja',
  file: 'plik',
};

const lokalizacja = z.locales.pl().localeError;

const błądPoPolsku: $ZodErrorMap = (problem) => {
  if (problem.code === 'invalid_type') {
    const otrzymano = util.parsedType(problem.input);
    return `Nieprawidłowe dane: oczekiwano ${TYPY[problem.expected] ?? problem.expected}, otrzymano ${TYPY[otrzymano] ?? otrzymano}`;
  }
  if (problem.code === 'too_small' || problem.code === 'too_big') {
    const mały = problem.code === 'too_small';
    const granica = String(mały ? problem.minimum : problem.maximum);
    const rodzaj = mały ? 'co najmniej' : 'co najwyżej';
    if (problem.origin === 'string') return `${mały ? 'Za krótki' : 'Za długi'} ciąg znaków: długość musi wynosić ${rodzaj} ${granica}`;
    if (problem.origin === 'array' || problem.origin === 'set') return `${mały ? 'Za mało' : 'Za dużo'} elementów: musi ich być ${rodzaj} ${granica}`;
    if (problem.origin === 'number' || problem.origin === 'int' || problem.origin === 'bigint') {
      const znak = (mały ? '>' : '<') + (problem.inclusive ? '=' : '');
      return `${mały ? 'Za mała' : 'Za duża'} liczba: musi być ${znak} ${granica}`;
    }
  }
  if (problem.code === 'unrecognized_keys') return `Nierozpoznane klucze: ${problem.keys.join(', ')}`;
  return lokalizacja(problem);
};

let poprzednie: $ZodErrorMap | undefined;

/**
 * Polski jako domyślny język wszystkich błędów zoda (także `parse` i `safeParse`).
 * Robi to sam import paczki. Komunikat ze schematu, wywołania i `customError` nadal wygrywają.
 */
export function ustawPolskieBłędy(): void {
  const obecne = z.config().localeError;
  if (obecne === błądPoPolsku) return;
  poprzednie = obecne;
  z.config({ localeError: błądPoPolsku });
}

/** Przywraca język błędów sprzed włączenia polskiego. */
export function wyłączPolskieBłędy(): void {
  if (z.config().localeError !== błądPoPolsku) return;
  z.config({ localeError: poprzednie ?? z.locales.en().localeError });
}

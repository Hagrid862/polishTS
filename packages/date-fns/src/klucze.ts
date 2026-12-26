/** Polskie nazwy kluczy w opcjach i w obiekcie czasu trwania. Angielskie też działają. */
import type { Duration } from 'date-fns';

export const KLUCZE_CZASU = {
  lata: 'years',
  miesiące: 'months',
  tygodnie: 'weeks',
  dni: 'days',
  godziny: 'hours',
  minuty: 'minutes',
  sekundy: 'seconds',
} as const;

export const KLUCZE_OPCJI = {
  zPrzyrostkiem: 'addSuffix',
  pierwszyDzieńTygodnia: 'weekStartsOn',
  dataWPierwszymTygodniu: 'firstWeekContainsDate',
  lokalizacja: 'locale',
  jednostka: 'unit',
  sposóbZaokrąglania: 'roundingMethod',
  zSekundami: 'includeSeconds',
  zZerami: 'zero',
  separator: 'delimiter',
  postać: 'representation',
  dodatkoweCyfry: 'additionalDigits',
  doNajbliższych: 'nearestTo',
  strefa: 'in',
  włącznie: 'inclusive',
  krok: 'step',
  cyfryUłamkowe: 'fractionDigits',
  wymagajDodatniego: 'assertPositive',
  dodatkoweZnacznikiRokuTygodniowego: 'useAdditionalWeekYearTokens',
  dodatkoweZnacznikiDniaRoku: 'useAdditionalDayOfYearTokens',
} as const;

/** `{ początek, koniec }` albo `{ start, end }`. */
export const KLUCZE_PRZEDZIAŁU = { początek: 'start', koniec: 'end' } as const;

/** Wartości dla `ustaw` (`set`). */
export const KLUCZE_DATY = {
  rok: 'year',
  miesiąc: 'month',
  dzień: 'date',
  godziny: 'hours',
  minuty: 'minutes',
  sekundy: 'seconds',
  milisekundy: 'milliseconds',
} as const;

type PoPolsku<T, Tabela extends Record<string, string>> = {
  [N in keyof Tabela as Tabela[N] extends keyof T ? N : never]?: T[Tabela[N] & keyof T];
};

/** Opcje funkcji date-fns z kluczami po angielsku lub po polsku. */
export type Opcje<O> = O & PoPolsku<O, typeof KLUCZE_OPCJI>;
/** `{ dni: 2, godziny: 5 }` albo `{ days: 2, hours: 5 }`. */
/** `Duration` po polsku. @tłumaczy Duration */
export type CzasTrwania = Duration & PoPolsku<Duration, typeof KLUCZE_CZASU>;

/** Kopia z angielskimi kluczami; obiekt bez polskich kluczy wraca ten sam. */
export function przełóż<T>(obiekt: T, tabela: Record<string, string> = KLUCZE_OPCJI): T {
  if (!obiekt || typeof obiekt !== 'object') return obiekt;
  let kopia: Record<string, unknown> | undefined;
  for (const [polski, angielski] of Object.entries(tabela)) {
    if (!Object.hasOwn(obiekt, polski)) continue;
    kopia ??= { ...(obiekt as Record<string, unknown>) };
    if (kopia[angielski] === undefined) kopia[angielski] = kopia[polski];
    delete kopia[polski];
  }
  return (kopia ?? obiekt) as T;
}

/** Numer ostatniego parametru; opcje w date-fns stoją zawsze na końcu. */
type NumerOstatniego<A extends unknown[]> =
  Required<A> extends [unknown, unknown, unknown] ? '2' : Required<A> extends [unknown, unknown] ? '1' : '0';
/**
 * Argumenty funkcji date-fns, w których ostatni (opcje) przyjmuje też polskie klucze. Odwzorowanie
 * krotki zachowuje nazwy parametrów i nie przeszkadza we wnioskowaniu typów dat.
 */
export type ZPolskimiOpcjami<A extends unknown[]> = {
  [K in keyof A]: K extends NumerOstatniego<A> ? Opcje<NonNullable<A[K]>> : A[K];
};

/**
 * Ta sama funkcja date-fns, której opcje (ostatni argument) mogą mieć polskie klucze. Typy zostają
 * generyczne, więc np. `UTCDate` na wejściu daje `UTCDate` na wyjściu.
 */
export function zOpcjami<A extends unknown[], R>(funkcja: (...argumenty: A) => R): (...argumenty: ZPolskimiOpcjami<A>) => R {
  return ((...argumenty: unknown[]) => {
    const ostatni = argumenty.length - 1;
    if (ostatni >= 0) argumenty[ostatni] = przełóż(argumenty[ostatni]);
    return funkcja(...(argumenty as A));
  }) as never;
}

/** Dodaje do wyniku odczyt polskimi nazwami; nie pojawiają się przy wypisywaniu i porównywaniu. */
export function zPolskimiPolami<T extends Duration>(czas: T): T & CzasTrwania {
  for (const [polski, angielski] of Object.entries(KLUCZE_CZASU)) {
    Object.defineProperty(czas, polski, { configurable: true, get: () => czas[angielski] });
  }
  return czas as T & CzasTrwania;
}

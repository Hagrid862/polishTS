/** Polskie klucze obiektów konfiguracji metod i ich typy. */
import { przełóż, type Przełożone, type Tabela } from '@polishts/klucze';

/** `przyKonflikciePopraw`, `przyKonflikcieNic`, `przyPowtórzonymKluczuPopraw`. */
export const KONFLIKT = { cel: 'target', ustaw: 'set', gdzie: 'where', gdzieCel: 'targetWhere', gdzieUstaw: 'setWhere' } as const;
/** Drugi argument `zBlokadą`. */
export const BLOKADA = { tylkoDla: 'of', bezCzekania: 'noWait', pomińZablokowane: 'skipLocked' } as const;
/** Drugi argument `transakcja`. */
export const TRANSAKCJI = {
  zachowanie: 'behavior',
  poziomIzolacji: 'isolationLevel',
  trybDostępu: 'accessMode',
  odraczalna: 'deferrable',
  zeSpójnąMigawką: 'withConsistentSnapshot',
} as const;
/** Drugi argument `odwołujeSięDo`. */
export const AKCJE = { przyKasowaniu: 'onDelete', przyAktualizacji: 'onUpdate' } as const;
/** Drugi argument `generowanaZawszeJako`. */
export const GENEROWANA = { tryb: 'mode' } as const;
/** `kluczGłówny` kolumny liczbowej SQLite. */
export const KLUCZA = { autoNumeracja: 'autoIncrement', przyKonflikcie: 'onConflict' } as const;
/** `znajdźWiele` i `znajdźPierwszy`, także w zagnieżdżonych `dołącz`. */
export const ZAPYTANIA = {
  kolumny: 'columns',
  dołącz: 'with',
  gdzie: 'where',
  sortuj: 'orderBy',
  ogranicz: 'limit',
  przesuń: 'offset',
  dodatki: 'extras',
} as const;
/** Opcje połączenia, np. w `utwórzBazęNodeSqlite`. */
export const POŁĄCZENIA = { schemat: 'schema', dziennik: 'logger', nazewnictwo: 'casing' } as const;

type Zapytania = typeof ZAPYTANIA;

export function przełóżZapytanie(konfiguracja: unknown): unknown {
  const wynik = przełóż(konfiguracja, ZAPYTANIA) as { with?: Record<string, unknown> } | undefined;
  if (!wynik || typeof wynik !== 'object' || !wynik.with) return wynik;
  // Klucze w `with` to nazwy Twoich relacji: zostają, tłumaczona jest tylko ich konfiguracja.
  return { ...wynik, with: Object.fromEntries(Object.entries(wynik.with).map(([relacja, k]) => [relacja, przełóżZapytanie(k)])) };
}

/** Metoda z jednym obiektem konfiguracji przyjmuje też polskie klucze. */
export type ZKonfiguracją<F, M extends Tabela> = F extends (...argumenty: any[]) => unknown
  ? Parameters<F> extends []
    ? F
    : F extends (konfiguracja: infer K) => infer R
      ? F & ((konfiguracja: Przełożone<NonNullable<K>, M>) => R)
      : F
  : F;

/** Jak `ZKonfiguracją`, gdy konfiguracja jest drugim argumentem. */
export type ZDrugim<F, M extends Tabela> = F extends (pierwszy: infer A, drugi?: infer K) => infer R
  ? F & ((pierwszy: A, konfiguracja: Przełożone<NonNullable<K>, M>) => R)
  : F;

type PolskaNazwa<K> = { [P in keyof Zapytania]: Zapytania[P] extends K ? P : never }[keyof Zapytania];

/** Konfiguracja zapytania relacyjnego `W` z polskimi kluczami. */
export type PolskieZapytanie<W> = {
  [K in keyof W as [PolskaNazwa<K>] extends [never] ? K : PolskaNazwa<K>]?: K extends 'with'
    ? { [R in keyof NonNullable<W[K]>]?: true | PolskieZapytanie<Extract<NonNullable<W[K]>[R], object>> }
    : W[K];
};

/** Konfiguracja `A` z angielskimi kluczami, żeby drizzle wyliczył z niej typ wyniku. */
export type ZapytaniePoAngielsku<A> = {
  [K in keyof A as K extends keyof Zapytania ? Zapytania[K] : K]: K extends 'dołącz' | 'with'
    ? { [R in keyof A[K]]: A[K][R] extends object ? ZapytaniePoAngielsku<A[K][R]> : A[K][R] }
    : A[K];
};

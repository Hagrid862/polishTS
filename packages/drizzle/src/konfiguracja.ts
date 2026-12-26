/** Polskie klucze obiektów konfiguracji metod i ich typy. */
import { przełóż, spolszcz, type Przełożone, type Tabela } from '@polishts/klucze';
import type { ColumnsSelection, SQL } from 'drizzle-orm';
import type { TypedQueryBuilder } from 'drizzle-orm/query-builders/query-builder';
import type { WithSubqueryWithoutSelection } from 'drizzle-orm';
import type { QueryBuilder as QueryBuilderSqlite, WithSubqueryWithSelection as WithSqlite } from 'drizzle-orm/sqlite-core';
import type { QueryBuilder as QueryBuilderPg, WithSubqueryWithSelection as WithPg } from 'drizzle-orm/pg-core';
import type { QueryBuilder as QueryBuilderMySql, WithSubqueryWithSelection as WithMySql } from 'drizzle-orm/mysql-core';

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

/** Operatory, które drizzle podaje funkcjom w `gdzie`, `sortuj` i `dodatki` zapytań relacyjnych. */
export const OPERATORY = {
  równe: 'eq',
  nierówne: 'ne',
  większeNiż: 'gt',
  większeLubRówne: 'gte',
  mniejszeNiż: 'lt',
  mniejszeLubRówne: 'lte',
  oraz: 'and',
  albo: 'or',
  przeczenie: 'not',
  jestPuste: 'isNull',
  niePuste: 'isNotNull',
  wśród: 'inArray',
  spoza: 'notInArray',
  pasuje: 'like',
  pasujeBezWielkości: 'ilike',
  niePasuje: 'notLike',
  niePasujeBezWielkości: 'notIlike',
  pomiędzy: 'between',
  pozaPrzedziałem: 'notBetween',
  istnieje: 'exists',
  nieIstnieje: 'notExists',
  rosnąco: 'asc',
  malejąco: 'desc',
} as const;

/** Polskie nazwy tych operatorów, które obiekt `O` naprawdę ma. */
export type PolskieOperatory<O> = {
  [P in keyof typeof OPERATORY as (typeof OPERATORY)[P] extends keyof O ? P : never]: O[(typeof OPERATORY)[P] & keyof O];
};

/** Funkcja w konfiguracji zapytania dostaje operatory także pod polskimi nazwami. */
type ZOperatorami<W> = W extends (pola: infer P, operatory: infer O) => infer R ? (pola: P, operatory: O & PolskieOperatory<O>) => R : W;

function zOperatorami(wartość: unknown): unknown {
  if (typeof wartość !== 'function') return wartość;
  // drizzle tworzy obiekt operatorów od nowa przy każdym wywołaniu, więc wolno dopisać mu nazwy.
  return (pola: unknown, operatory: unknown) => (wartość as (p: unknown, o: unknown) => unknown)(pola, spolszcz(operatory, OPERATORY));
}

export function przełóżZapytanie(konfiguracja: unknown): unknown {
  const przełożona = przełóż(konfiguracja, ZAPYTANIA) as Record<string, unknown> | undefined;
  if (!przełożona || typeof przełożona !== 'object') return przełożona;
  const wynik = { ...przełożona };
  for (const klucz of ['where', 'orderBy', 'extras']) if (klucz in wynik) wynik[klucz] = zOperatorami(wynik[klucz]);
  // Klucze w `with` to nazwy Twoich relacji: zostają, tłumaczona jest tylko ich konfiguracja.
  if (wynik.with) wynik.with = Object.fromEntries(Object.entries(wynik.with as object).map(([relacja, k]) => [relacja, przełóżZapytanie(k)]));
  return wynik;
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
    : K extends 'where' | 'orderBy' | 'extras'
      ? ZOperatorami<W[K]>
      : W[K];
};

/** Konfiguracja `A` z angielskimi kluczami, żeby drizzle wyliczył z niej typ wyniku. */
export type ZapytaniePoAngielsku<A> = {
  [K in keyof A as K extends keyof Zapytania ? Zapytania[K] : K]: K extends 'dołącz' | 'with'
    ? { [R in keyof A[K]]: A[K][R] extends object ? ZapytaniePoAngielsku<A[K][R]> : A[K][R] }
    : A[K];
};

/** Argument `$zPamięcią`. Klucze samego Redisa (`ex`, `px`…) zostają. */
export const PAMIĘĆ_ZAPYTANIA = {
  klucze: { konfiguracja: 'config', znacznik: 'tag', unieważniajAutomatycznie: 'autoInvalidate', włącz: 'enable' },
  wewnątrz: { config: { klucze: { zachowajCzasŻycia: 'keepTtl', opcjeHaszu: 'hexOptions' } } },
} as const;
/** Argument `$pamięć.unieważnij`. */
export const UNIEWAŻNIANIE = { znaczniki: 'tags', tabele: 'tables' } as const;

type KonfiguracjaPamięci = {
  konfiguracja?: { ex?: number; px?: number; exat?: number; pxat?: number; zachowajCzasŻycia?: boolean; opcjeHaszu?: 'NX' | 'nx' | 'XX' | 'xx' | 'GT' | 'gt' | 'LT' | 'lt' };
  znacznik?: string;
  unieważniajAutomatycznie?: boolean;
};
export type ZKonfiguracjąPamięci<F> = F extends (konfiguracja?: infer K) => infer R ? F & ((konfiguracja: KonfiguracjaPamięci | false) => R) : F;

type Unieważnienie<F> = F extends (parametry: infer K) => infer R ? F & ((parametry: Przełożone<K, typeof UNIEWAŻNIANIE>) => R) : F;
export type PamięćZapytań<C> = C extends { invalidate: infer F } ? C & { readonly unieważnij: Unieważnienie<F> } : C;

/** Drugi człon `$wyrażenie(nazwa)`: `jako` obok `as`. */
type ZJako<W> = W extends { as: infer A } ? W & { jako: A } : W;
export interface BudowniczyWyrażeniaSqlite {
  <TAlias extends string>(nazwa: TAlias): ZJako<ReturnType<typeof bezKolumnSqlite<TAlias>>>;
  <TAlias extends string, TSelection extends ColumnsSelection>(nazwa: TAlias, wybór: TSelection): ZJako<ReturnType<typeof zKolumnamiSqlite<TAlias, TSelection>>>;
}
export interface BudowniczyWyrażeniaPg {
  <TAlias extends string>(nazwa: TAlias): ZJako<ReturnType<typeof bezKolumnPg<TAlias>>>;
  <TAlias extends string, TSelection extends ColumnsSelection>(nazwa: TAlias, wybór: TSelection): ZJako<ReturnType<typeof zKolumnamiPg<TAlias, TSelection>>>;
}
export interface BudowniczyWyrażeniaMySql {
  <TAlias extends string>(nazwa: TAlias): ZJako<ReturnType<typeof bezKolumnMySql<TAlias>>>;
  <TAlias extends string, TSelection extends ColumnsSelection>(nazwa: TAlias, wybór: TSelection): ZJako<ReturnType<typeof zKolumnamiMySql<TAlias, TSelection>>>;
}
declare function bezKolumnMySql<TAlias extends string>(): {
  as: {
    <TSelection extends ColumnsSelection>(zapytanie: TypedQueryBuilder<TSelection> | ((zapytanie: QueryBuilderMySql) => TypedQueryBuilder<TSelection>)): WithMySql<TSelection, TAlias>;
    (zapytanie: TypedQueryBuilder<undefined> | ((zapytanie: QueryBuilderMySql) => TypedQueryBuilder<undefined>)): WithSubqueryWithoutSelection<TAlias>;
  };
};
declare function zKolumnamiMySql<TAlias extends string, TSelection extends ColumnsSelection>(): {
  as: (zapytanie: SQL | ((zapytanie: QueryBuilderMySql) => SQL)) => WithMySql<TSelection, TAlias>;
};
declare function bezKolumnSqlite<TAlias extends string>(): {
  as: {
    <TSelection extends ColumnsSelection>(zapytanie: TypedQueryBuilder<TSelection> | ((zapytanie: QueryBuilderSqlite) => TypedQueryBuilder<TSelection>)): WithSqlite<TSelection, TAlias>;
    (zapytanie: TypedQueryBuilder<undefined> | ((zapytanie: QueryBuilderSqlite) => TypedQueryBuilder<undefined>)): WithSubqueryWithoutSelection<TAlias>;
  };
};
declare function zKolumnamiSqlite<TAlias extends string, TSelection extends ColumnsSelection>(): {
  as: (zapytanie: SQL | ((zapytanie: QueryBuilderSqlite) => SQL)) => WithSqlite<TSelection, TAlias>;
};
declare function bezKolumnPg<TAlias extends string>(): {
  as: {
    <TSelection extends ColumnsSelection>(zapytanie: TypedQueryBuilder<TSelection> | ((zapytanie: QueryBuilderPg) => TypedQueryBuilder<TSelection>)): WithPg<TSelection, TAlias>;
    (zapytanie: TypedQueryBuilder<undefined> | ((zapytanie: QueryBuilderPg) => TypedQueryBuilder<undefined>)): WithSubqueryWithoutSelection<TAlias>;
  };
};
declare function zKolumnamiPg<TAlias extends string, TSelection extends ColumnsSelection>(): {
  as: (zapytanie: SQL | ((zapytanie: QueryBuilderPg) => SQL)) => WithPg<TSelection, TAlias>;
};

/** `$wyrażenie` i `$pamięć` na bazie albo budowniczym zapytań. @tłumaczy $with $cache */
export function dodajNazwyWyrażeń(prototyp: object): void {
  Object.defineProperty(prototyp, '$wyrażenie', {
    configurable: true,
    writable: true,
    value(this: { $with(...argumenty: unknown[]): unknown }, ...argumenty: unknown[]) {
      return spolszcz(this.$with(...argumenty), { jako: 'as' });
    },
  });
  Object.defineProperty(prototyp, '$pamięć', {
    configurable: true,
    get(this: { $cache?: { invalidate(parametry: unknown): Promise<void> } & { unieważnij?: unknown } }) {
      const pamięć = this.$cache;
      if (pamięć && !pamięć.unieważnij) pamięć.unieważnij = (parametry: unknown) => pamięć.invalidate(przełóż(parametry, UNIEWAŻNIANIE));
      return pamięć;
    },
  });
}

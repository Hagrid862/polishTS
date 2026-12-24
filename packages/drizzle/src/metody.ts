/**
 * Polskie metody na klasach drizzle-orm: baza, zapytania i kolumny. Każda woła angielską metodę
 * tego samego obiektu, a jej typ to typ tamtej metody (`this['where']`), więc inferencja zostaje.
 */
import { ColumnBuilder } from 'drizzle-orm/column-builder';
import { QueryPromise } from 'drizzle-orm/query-promise';
import * as pg from 'drizzle-orm/pg-core';
import * as sqlite from 'drizzle-orm/sqlite-core';
import { RelationalQueryBuilder as RelacyjnePg } from 'drizzle-orm/pg-core/query-builders/query';
import { RelationalQueryBuilder as RelacyjneSqlite } from 'drizzle-orm/sqlite-core/query-builders/query';
import type { TablesRelationalConfig, TableRelationalConfig, ExtractTablesWithRelations } from 'drizzle-orm/relations';
import type { SelectedFields as PolaSqlite, SQLiteTable } from 'drizzle-orm/sqlite-core';
import type { SelectedFields as PolaPg, PgTable, PgQueryResultHKT } from 'drizzle-orm/pg-core';

/** Typ pola `K`, jeśli obiekt je ma. */
export type Pole<T, K> = K extends keyof T ? T[K] : never;

declare module 'drizzle-orm/query-promise' {
  interface QueryPromise<T> {
    z: Pole<this, 'from'>;
    gdzie: Pole<this, 'where'>;
    sortuj: Pole<this, 'orderBy'>;
    grupuj: Pole<this, 'groupBy'>;
    mając: Pole<this, 'having'>;
    ogranicz: Pole<this, 'limit'>;
    przesuń: Pole<this, 'offset'>;
    dołączLewo: Pole<this, 'leftJoin'>;
    dołączPrawo: Pole<this, 'rightJoin'>;
    dołączWewnętrznie: Pole<this, 'innerJoin'>;
    dołączPełne: Pole<this, 'fullJoin'>;
    unia: Pole<this, 'union'>;
    uniaWszystkich: Pole<this, 'unionAll'>;
    jakoPodzapytanie: Pole<this, 'as'>;
    zwracając: Pole<this, 'returning'>;
    przyKonflikcieNic: Pole<this, 'onConflictDoNothing'>;
    przyKonflikciePopraw: Pole<this, 'onConflictDoUpdate'>;
    doSql: Pole<this, 'toSQL'>;
    przygotuj: Pole<this, 'prepare'>;
    wykonaj: Pole<this, 'execute'>;
    uruchom: Pole<this, 'run'>;
    wszystkie: Pole<this, 'all'>;
    pobierz: Pole<this, 'get'>;
  }
}

declare module 'drizzle-orm/column-builder' {
  interface ColumnBuilder<T, TRuntimeConfig, TTypeConfig, TExtraConfig> {
    wymagana: Pole<this, 'notNull'>;
    domyślnie: Pole<this, 'default'>;
    kluczGłówny: Pole<this, 'primaryKey'>;
    unikalna: Pole<this, 'unique'>;
    odwołujeSięDo: Pole<this, 'references'>;
  }
}

declare module 'drizzle-orm/sqlite-core/db' {
  interface BaseSQLiteDatabase<
    TResultKind extends 'sync' | 'async',
    TRunResult,
    TFullSchema extends Record<string, unknown> = Record<string, never>,
    TSchema extends TablesRelationalConfig = ExtractTablesWithRelations<TFullSchema>,
  > {
    wybierz: this['select'];
    wybierzUnikalne: this['selectDistinct'];
    dodaj: this['insert'];
    popraw: this['update'];
    skasuj: this['delete'];
    transakcja: this['transaction'];
    /** Zapytania relacyjne: `baza.zapytanie.autorzy.znajdźWiele(...)`. */
    zapytanie: this['query'];
    uruchom: this['run'];
    wszystkie: this['all'];
    pobierz: this['get'];
  }
}

declare module 'drizzle-orm/pg-core/db' {
  interface PgDatabase<
    TQueryResult extends PgQueryResultHKT,
    TFullSchema extends Record<string, unknown> = Record<string, never>,
    TSchema extends TablesRelationalConfig = ExtractTablesWithRelations<TFullSchema>,
  > {
    wybierz: this['select'];
    wybierzUnikalne: this['selectDistinct'];
    dodaj: this['insert'];
    popraw: this['update'];
    skasuj: this['delete'];
    transakcja: this['transaction'];
    /** Zapytania relacyjne: `baza.zapytanie.autorzy.znajdźWiele(...)`. */
    zapytanie: this['query'];
    wykonaj: this['execute'];
  }
}

declare module 'drizzle-orm/sqlite-core/query-builders/select' {
  interface SQLiteSelectBuilder<
    TSelection extends PolaSqlite | undefined,
    TResultType extends 'sync' | 'async',
    TRunResult,
    TBuilderMode extends 'db' | 'qb' = 'db',
  > {
    z: this['from'];
  }
}

declare module 'drizzle-orm/sqlite-core/query-builders/insert' {
  interface SQLiteInsertBuilder<TTable extends SQLiteTable, TResultType extends 'sync' | 'async', TRunResult> {
    wartości: this['values'];
  }
}

declare module 'drizzle-orm/sqlite-core/query-builders/update' {
  interface SQLiteUpdateBuilder<TTable extends SQLiteTable, TResultType extends 'sync' | 'async', TRunResult> {
    ustaw: this['set'];
  }
}

declare module 'drizzle-orm/sqlite-core/query-builders/query' {
  interface RelationalQueryBuilder<
    TMode extends 'sync' | 'async',
    TFullSchema extends Record<string, unknown>,
    TSchema extends TablesRelationalConfig,
    TFields extends TableRelationalConfig,
  > {
    znajdźWiele: this['findMany'];
    znajdźPierwszy: this['findFirst'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/select' {
  interface PgSelectBuilder<TSelection extends PolaPg | undefined, TBuilderMode extends 'db' | 'qb' = 'db'> {
    z: this['from'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/insert' {
  interface PgInsertBuilder<TTable extends PgTable, TQueryResult extends PgQueryResultHKT, OverrideT extends boolean = false> {
    wartości: this['values'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/update' {
  interface PgUpdateBuilder<TTable extends PgTable, TQueryResult extends PgQueryResultHKT> {
    ustaw: this['set'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/query' {
  interface RelationalQueryBuilder<TSchema extends TablesRelationalConfig, TFields extends TableRelationalConfig> {
    znajdźWiele: this['findMany'];
    znajdźPierwszy: this['findFirst'];
  }
}

const ZAPYTANIE = {
  z: 'from',
  gdzie: 'where',
  sortuj: 'orderBy',
  grupuj: 'groupBy',
  mając: 'having',
  ogranicz: 'limit',
  przesuń: 'offset',
  dołączLewo: 'leftJoin',
  dołączPrawo: 'rightJoin',
  dołączWewnętrznie: 'innerJoin',
  dołączPełne: 'fullJoin',
  unia: 'union',
  uniaWszystkich: 'unionAll',
  jakoPodzapytanie: 'as',
  zwracając: 'returning',
  przyKonflikcieNic: 'onConflictDoNothing',
  przyKonflikciePopraw: 'onConflictDoUpdate',
  doSql: 'toSQL',
  przygotuj: 'prepare',
  wykonaj: 'execute',
  uruchom: 'run',
  wszystkie: 'all',
  pobierz: 'get',
};

const BAZA = {
  wybierz: 'select',
  wybierzUnikalne: 'selectDistinct',
  dodaj: 'insert',
  popraw: 'update',
  skasuj: 'delete',
  transakcja: 'transaction',
  uruchom: 'run',
  wszystkie: 'all',
  pobierz: 'get',
  wykonaj: 'execute',
};

const KOLUMNA = {
  wymagana: 'notNull',
  domyślnie: 'default',
  kluczGłówny: 'primaryKey',
  unikalna: 'unique',
  odwołujeSięDo: 'references',
};

const RELACYJNE = { znajdźWiele: 'findMany', znajdźPierwszy: 'findFirst' };

function przelotki(klasa: unknown, tabela: Record<string, string>): void {
  const prototyp = (klasa as { prototype: object }).prototype;
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      writable: true,
      value(this: Record<string, (...argumenty: unknown[]) => unknown>, ...argumenty: unknown[]) {
        return this[angielska]!(...argumenty);
      },
    });
  }
}

// `applyMixins` kopiuje metody QueryPromise przy ładowaniu drizzle, więc każdą klasę łatamy osobno.
for (const klasa of [
  QueryPromise,
  sqlite.SQLiteSelectBase, sqlite.SQLiteInsertBase, sqlite.SQLiteUpdateBase, sqlite.SQLiteDeleteBase,
  pg.PgSelectBase, pg.PgInsertBase, pg.PgUpdateBase, pg.PgDeleteBase,
]) przelotki(klasa, ZAPYTANIE);

przelotki(sqlite.SQLiteSelectBuilder, { z: 'from' });
przelotki(pg.PgSelectBuilder, { z: 'from' });
przelotki(sqlite.SQLiteInsertBuilder, { wartości: 'values' });
przelotki(pg.PgInsertBuilder, { wartości: 'values' });
przelotki(sqlite.SQLiteUpdateBuilder, { ustaw: 'set' });
przelotki(pg.PgUpdateBuilder, { ustaw: 'set' });
przelotki(ColumnBuilder, KOLUMNA);

for (const klasa of [sqlite.BaseSQLiteDatabase, pg.PgDatabase]) {
  przelotki(klasa, BAZA);
  Object.defineProperty(klasa.prototype, 'zapytanie', {
    configurable: true,
    get(this: { query: unknown }) {
      return this.query;
    },
  });
}

przelotki(RelacyjneSqlite, RELACYJNE);
przelotki(RelacyjnePg, RELACYJNE);

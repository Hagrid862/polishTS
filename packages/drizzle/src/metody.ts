/**
 * Polskie metody na klasach drizzle-orm: baza, zapytania i kolumny. Każda woła angielską metodę
 * tego samego obiektu, a jej typ to typ tamtej metody (`this['where']`), więc inferencja zostaje.
 */
import { ColumnBuilder } from 'drizzle-orm/column-builder';
import { QueryPromise } from 'drizzle-orm/query-promise';
import * as mysql from 'drizzle-orm/mysql-core';
import * as pg from 'drizzle-orm/pg-core';
import { RelationalQueryBuilder as RelacyjneMysql } from 'drizzle-orm/mysql-core/query-builders/query';
import { przełóż } from '@polishts/klucze';
import type { DBQueryConfig, BuildQueryResult } from 'drizzle-orm';
import type { KnownKeysOnly } from 'drizzle-orm/utils';
import type { SQLiteTransaction, SQLiteTransactionConfig } from 'drizzle-orm/sqlite-core/session';
import type { PgTransaction, PgTransactionConfig } from 'drizzle-orm/pg-core/session';
import type { SQLiteRelationalQueryKind } from 'drizzle-orm/sqlite-core/query-builders/query';
import type { PgRelationalQuery } from 'drizzle-orm/pg-core/query-builders/query';
import type { Przełożone } from '@polishts/klucze';
import {
  AKCJE, BLOKADA, GENEROWANA, KLUCZA, KONFLIKT, PAMIĘĆ_ZAPYTANIA, TRANSAKCJI, przełóżZapytanie,
  dodajNazwyWyrażeń, type BudowniczyWyrażeniaPg, type BudowniczyWyrażeniaSqlite, type PamięćZapytań, type ZKonfiguracjąPamięci,
  type PolskieZapytanie, type ZapytaniePoAngielsku, type ZDrugim, type ZKonfiguracją,
} from './konfiguracja.js';
import './metody-mysql.js';
import './obiekty-dialektow.js';
import * as pgWidoki from 'drizzle-orm/pg-core/view';
import * as sqlite from 'drizzle-orm/sqlite-core';
import { RelationalQueryBuilder as RelacyjnePg } from 'drizzle-orm/pg-core/query-builders/query';
import { RelationalQueryBuilder as RelacyjneSqlite } from 'drizzle-orm/sqlite-core/query-builders/query';
import type { TablesRelationalConfig, TableRelationalConfig, ExtractTablesWithRelations } from 'drizzle-orm/relations';
import type { SelectedFields as PolaSqlite, SQLiteTable, SQLiteColumnBuilderBase as KolumnySqlite } from 'drizzle-orm/sqlite-core';
import type { PreparedQueryConfig as PreparedSqlite } from 'drizzle-orm/sqlite-core/session';
import type { PreparedQueryConfig as PreparedPg } from 'drizzle-orm/pg-core/session';
import type { SelectedFields as PolaPg, PgTable, PgQueryResultHKT, PgColumnBuilderBase as KolumnyPg } from 'drizzle-orm/pg-core';

/** Typ pola `K`, jeśli obiekt je ma. */
export type Pole<T, K> = K extends keyof T ? T[K] : never;

/** Metody zapytań po `with(...)`. */
const PO_WYRAŻENIACH = {
  wybierz: 'select',
  wybierzUnikalne: 'selectDistinct',
  wybierzUnikalneWg: 'selectDistinctOn',
  dodaj: 'insert',
  popraw: 'update',
  skasuj: 'delete',
} as const;

/** `with(...)` zwraca zwykły obiekt, więc polskie nazwy dostaje przy każdym wywołaniu. */
export type ZPolskimiZapytaniami<F> = F extends (...argumenty: infer A) => infer R
  ? (...argumenty: A) => R & {
      [N in keyof typeof PO_WYRAŻENIACH as (typeof PO_WYRAŻENIACH)[N] extends keyof R ? N : never]: R[(typeof PO_WYRAŻENIACH)[N] & keyof R];
    }
  : never;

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
    przyKonflikcieNic: ZKonfiguracją<Pole<this, 'onConflictDoNothing'>, typeof KONFLIKT>;
    przyKonflikciePopraw: ZKonfiguracją<Pole<this, 'onConflictDoUpdate'>, typeof KONFLIKT>;
    przyPowtórzonymKluczuPopraw: ZKonfiguracją<Pole<this, 'onDuplicateKeyUpdate'>, typeof KONFLIKT>;
    doSql: Pole<this, 'toSQL'>;
    przygotuj: Pole<this, 'prepare'>;
    wykonaj: Pole<this, 'execute'>;
    uruchom: Pole<this, 'run'>;
    wszystkie: Pole<this, 'all'>;
    pobierz: Pole<this, 'get'>;
    wartości: Pole<this, 'values'>;
    dołączKartezjańsko: Pole<this, 'crossJoin'>;
    dołączLewoLateral: Pole<this, 'leftJoinLateral'>;
    dołączWewnętrznieLateral: Pole<this, 'innerJoinLateral'>;
    dołączKartezjańskoLateral: Pole<this, 'crossJoinLateral'>;
    przecięcie: Pole<this, 'intersect'>;
    przecięcieWszystkich: Pole<this, 'intersectAll'>;
    różnicaZbiorów: Pole<this, 'except'>;
    różnicaZbiorówWszystkich: Pole<this, 'exceptAll'>;
    zBlokadą: ZDrugim<Pole<this, 'for'>, typeof BLOKADA>;
    pobierzSql: Pole<this, 'getSQL'>;
    ustawToken: Pole<this, 'setToken'>;
    $dynamicznie: Pole<this, '$dynamic'>;
    $zPamięcią: ZKonfiguracjąPamięci<Pole<this, '$withCache'>>;
    $zwracającIdentyfikatory: Pole<this, '$returningId'>;
  }
}

declare module 'drizzle-orm/table' {
  interface Table<T> {
    /** Typ wiersza odczytanego z tabeli: `typeof autorzy.$typWiersza`. Istnieje tylko w typach. */
    readonly $typWiersza: this['$inferSelect'];
    /** Typ wiersza do wstawienia. Istnieje tylko w typach. */
    readonly $typNowegoWiersza: this['$inferInsert'];
  }
}

declare module 'drizzle-orm/column-builder' {
  interface ColumnBuilder<T, TRuntimeConfig, TTypeConfig, TExtraConfig> {
    wymagana: Pole<this, 'notNull'>;
    domyślnie: Pole<this, 'default'>;
    kluczGłówny: ZKonfiguracją<Pole<this, 'primaryKey'>, typeof KLUCZA>;
    zAutonumerem: Pole<this, 'autoincrement'>;
    przyAktualizacjiTeraz: Pole<this, 'onUpdateNow'>;
    unikalna: Pole<this, 'unique'>;
    odwołujeSięDo: ZDrugim<Pole<this, 'references'>, typeof AKCJE>;
    generowanaZawszeJako: ZDrugim<Pole<this, 'generatedAlwaysAs'>, typeof GENEROWANA>;
    generowanaZawszeJakoTożsamość: Pole<this, 'generatedAlwaysAsIdentity'>;
    generowanaDomyślnieJakoTożsamość: Pole<this, 'generatedByDefaultAsIdentity'>;
    tablica: Pole<this, 'array'>;
    domyślnieTeraz: Pole<this, 'defaultNow'>;
    domyślnieLosowo: Pole<this, 'defaultRandom'>;
    ustawNazwę: Pole<this, 'setName'>;
    $typ: Pole<this, '$type'>;
    $domyślnie: Pole<this, '$default'>;
    $domyślnaZFunkcji: Pole<this, '$defaultFn'>;
    $przyAktualizacji: Pole<this, '$onUpdate'>;
    $przyAktualizacjiFunkcją: Pole<this, '$onUpdateFn'>;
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
    transakcja: this['transaction'] &
      (<T>(
        transakcja: (tx: SQLiteTransaction<TResultKind, TRunResult, TFullSchema, TSchema>) => T,
        konfiguracja: Przełożone<SQLiteTransactionConfig, typeof TRANSAKCJI>,
      ) => T);
    /** Zapytania relacyjne: `baza.zapytanie.autorzy.znajdźWiele(...)`. */
    zapytanie: this['query'];
    uruchom: this['run'];
    wszystkie: this['all'];
    pobierz: this['get'];
    wartości: this['values'];
    zWyrażeniami: ZPolskimiZapytaniami<this['with']>;
    $wyrażenie: BudowniczyWyrażeniaSqlite;
    $zlicz: this['$count'];
    $pamięć: PamięćZapytań<Pole<this, '$cache'>>;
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
    transakcja: this['transaction'] &
      (<T>(
        transakcja: (tx: PgTransaction<TQueryResult, TFullSchema, TSchema>) => Promise<T>,
        konfiguracja: Przełożone<PgTransactionConfig, typeof TRANSAKCJI>,
      ) => Promise<T>);
    /** Zapytania relacyjne: `baza.zapytanie.autorzy.znajdźWiele(...)`. */
    zapytanie: this['query'];
    wykonaj: this['execute'];
    wybierzUnikalneWg: this['selectDistinctOn'];
    zWyrażeniami: ZPolskimiZapytaniami<this['with']>;
    odświeżWidokZmaterializowany: this['refreshMaterializedView'];
    $wyrażenie: BudowniczyWyrażeniaPg;
    $zlicz: this['$count'];
    $pamięć: PamięćZapytań<Pole<this, '$cache'>>;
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
    wybierz: this['select'];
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
    znajdźWiele: this['findMany'] &
      (<A extends PolskieZapytanie<DBQueryConfig<'many', true, TSchema, TFields>>>(
        konfiguracja: KnownKeysOnly<A, PolskieZapytanie<DBQueryConfig<'many', true, TSchema, TFields>>>,
      ) => SQLiteRelationalQueryKind<TMode, BuildQueryResult<TSchema, TFields, ZapytaniePoAngielsku<A>>[]>);
    znajdźPierwszy: this['findFirst'] &
      (<A extends PolskieZapytanie<Omit<DBQueryConfig<'many', true, TSchema, TFields>, 'limit'>>>(
        konfiguracja: KnownKeysOnly<A, PolskieZapytanie<Omit<DBQueryConfig<'many', true, TSchema, TFields>, 'limit'>>>,
      ) => SQLiteRelationalQueryKind<TMode, BuildQueryResult<TSchema, TFields, ZapytaniePoAngielsku<A>> | undefined>);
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
    wybierz: this['select'];
    nadpisującWartościSystemowe: this['overridingSystemValue'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/update' {
  interface PgUpdateBuilder<TTable extends PgTable, TQueryResult extends PgQueryResultHKT> {
    ustaw: this['set'];
    ustawToken: this['setToken'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/query' {
  interface RelationalQueryBuilder<TSchema extends TablesRelationalConfig, TFields extends TableRelationalConfig> {
    znajdźWiele: this['findMany'] &
      (<A extends PolskieZapytanie<DBQueryConfig<'many', true, TSchema, TFields>>>(
        konfiguracja: KnownKeysOnly<A, PolskieZapytanie<DBQueryConfig<'many', true, TSchema, TFields>>>,
      ) => PgRelationalQuery<BuildQueryResult<TSchema, TFields, ZapytaniePoAngielsku<A>>[]>);
    znajdźPierwszy: this['findFirst'] &
      (<A extends PolskieZapytanie<Omit<DBQueryConfig<'many', true, TSchema, TFields>, 'limit'>>>(
        konfiguracja: KnownKeysOnly<A, PolskieZapytanie<Omit<DBQueryConfig<'many', true, TSchema, TFields>, 'limit'>>>,
      ) => PgRelationalQuery<BuildQueryResult<TSchema, TFields, ZapytaniePoAngielsku<A>> | undefined>);
  }
}

declare module 'drizzle-orm/sqlite-core/query-builders/query-builder' {
  interface QueryBuilder {
    $wyrażenie: BudowniczyWyrażeniaSqlite;
    wybierz: this['select'];
    wybierzUnikalne: this['selectDistinct'];
    zWyrażeniami: ZPolskimiZapytaniami<this['with']>;
  }
}

declare module 'drizzle-orm/pg-core/query-builders/query-builder' {
  interface QueryBuilder {
    $wyrażenie: BudowniczyWyrażeniaPg;
    wybierz: this['select'];
    wybierzUnikalne: this['selectDistinct'];
    wybierzUnikalneWg: this['selectDistinctOn'];
    zWyrażeniami: ZPolskimiZapytaniami<this['with']>;
  }
}

declare module 'drizzle-orm/sqlite-core/session' {
  interface SQLiteTransaction<
    TResultType extends 'sync' | 'async',
    TRunResult,
    TFullSchema extends Record<string, unknown>,
    TSchema extends TablesRelationalConfig,
  > {
    wycofaj: this['rollback'];
  }
  interface SQLitePreparedQuery<T extends PreparedSqlite> {
    wykonaj: this['execute'];
    uruchom: this['run'];
    wszystkie: this['all'];
    pobierz: this['get'];
    wartości: this['values'];
    pobierzZapytanie: this['getQuery'];
    odwzorujWynik: this['mapResult'];
    odwzorujWynikUruchomienia: this['mapRunResult'];
    odwzorujWszystkieWyniki: this['mapAllResult'];
    odwzorujPojedynczyWynik: this['mapGetResult'];
  }
}

declare module 'drizzle-orm/pg-core/session' {
  interface PgTransaction<
    TQueryResult extends PgQueryResultHKT,
    TFullSchema extends Record<string, unknown> = Record<string, never>,
    TSchema extends TablesRelationalConfig = Record<string, never>,
  > {
    wycofaj: this['rollback'];
    ustawTransakcję: this['setTransaction'];
  }
  interface PgPreparedQuery<T extends PreparedPg> {
    wykonaj: this['execute'];
    pobierzZapytanie: this['getQuery'];
    odwzorujWynik: this['mapResult'];
  }
}

declare module 'drizzle-orm/sqlite-core/indexes' {
  interface IndexBuilderOn {
    na: this['on'];
  }
  interface IndexBuilder {
    gdzie: this['where'];
  }
}

declare module 'drizzle-orm/pg-core/indexes' {
  interface IndexBuilderOn {
    na: this['on'];
    naTylko: this['onOnly'];
    używając: this['using'];
  }
  interface IndexBuilder {
    gdzie: this['where'];
    współbieżnie: this['concurrently'];
    zParametrami: this['with'];
  }
}

declare module 'drizzle-orm/sqlite-core/foreign-keys' {
  interface ForeignKeyBuilder {
    przyAktualizacji: this['onUpdate'];
    przyKasowaniu: this['onDelete'];
  }
}

declare module 'drizzle-orm/pg-core/foreign-keys' {
  interface ForeignKeyBuilder {
    przyAktualizacji: this['onUpdate'];
    przyKasowaniu: this['onDelete'];
  }
}

declare module 'drizzle-orm/sqlite-core/unique-constraint' {
  interface UniqueOnConstraintBuilder {
    na: this['on'];
  }
}

declare module 'drizzle-orm/pg-core/unique-constraint' {
  interface UniqueOnConstraintBuilder {
    na: this['on'];
  }
  interface UniqueConstraintBuilder {
    pusteNieSąRóżne: this['nullsNotDistinct'];
  }
}

declare module 'drizzle-orm/sqlite-core/view' {
  interface ViewBuilder<TName extends string = string> {
    jako: this['as'];
  }
  interface ManualViewBuilder<TName extends string = string, TColumns extends Record<string, KolumnySqlite> = Record<string, KolumnySqlite>> {
    jako: this['as'];
    istniejący: this['existing'];
  }
}

/** Parametry `zParametrami` widoków PostgreSQL pod polskimi nazwami. */
export interface ParametryWidokuPg {
  opcjaSprawdzania?: 'local' | 'cascaded';
  barieraBezpieczeństwa?: boolean;
  uprawnieniaWywołującego?: boolean;
  współczynnikWypełnienia?: number;
  docelowyRozmiarToast?: number;
  procesyRównoległe?: number;
  autoodkurzanie?: boolean;
  odkurzanieIndeksów?: 'auto' | 'off' | 'on';
  przycinanieOdkurzaniem?: boolean;
  progAutoodkurzania?: number;
  skalaAutoodkurzania?: number;
  opóźnienieKosztuAutoodkurzania?: number;
  limitKosztuAutoodkurzania?: number;
  minimalnyWiekZamrożenia?: number;
  maksymalnyWiekZamrożenia?: number;
  wiekZamrożeniaTabeli?: number;
  minimalnyWiekZamrożeniaMultixact?: number;
  maksymalnyWiekZamrożeniaMultixact?: number;
  wiekZamrożeniaMultixactTabeli?: number;
  dziennikAutoodkurzaniaOd?: number;
  tabelaKataloguUżytkownika?: boolean;
}

declare module 'drizzle-orm/pg-core/view' {
  interface ViewBuilder<TName extends string = string> {
    jako: this['as'];
    zParametrami: this['with'] & ((parametry: ParametryWidokuPg) => ReturnType<this['with']>);
  }
  interface ManualViewBuilder<TName extends string = string, TColumns extends Record<string, KolumnyPg> = Record<string, KolumnyPg>> {
    jako: this['as'];
    zParametrami: this['with'] & ((parametry: ParametryWidokuPg) => ReturnType<this['with']>);
    istniejący: this['existing'];
  }
  interface MaterializedViewBuilder<TName extends string = string> {
    jako: this['as'];
    zParametrami: this['with'] & ((parametry: ParametryWidokuPg) => ReturnType<this['with']>);
    używając: this['using'];
    przestrzeńTabel: this['tablespace'];
    bezDanych: this['withNoData'];
  }
  interface ManualMaterializedViewBuilder<TName extends string = string, TColumns extends Record<string, KolumnyPg> = Record<string, KolumnyPg>> {
    jako: this['as'];
    zParametrami: this['with'] & ((parametry: ParametryWidokuPg) => ReturnType<this['with']>);
    używając: this['using'];
    przestrzeńTabel: this['tablespace'];
    bezDanych: this['withNoData'];
    istniejący: this['existing'];
  }
}

declare module 'drizzle-orm/pg-core/query-builders/refresh-materialized-view' {
  interface PgRefreshMaterializedView<TQueryResult extends PgQueryResultHKT> {
    współbieżnie: this['concurrently'];
    bezDanych: this['withNoData'];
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
  wartości: 'values',
  dołączKartezjańsko: 'crossJoin',
  dołączLewoLateral: 'leftJoinLateral',
  dołączWewnętrznieLateral: 'innerJoinLateral',
  dołączKartezjańskoLateral: 'crossJoinLateral',
  przecięcie: 'intersect',
  przecięcieWszystkich: 'intersectAll',
  różnicaZbiorów: 'except',
  różnicaZbiorówWszystkich: 'exceptAll',
  zBlokadą: 'for',
  pobierzSql: 'getSQL',
  ustawToken: 'setToken',
  przyPowtórzonymKluczuPopraw: 'onDuplicateKeyUpdate',
  $dynamicznie: '$dynamic',
  $zPamięcią: '$withCache',
  $zwracającIdentyfikatory: '$returningId',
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
  wartości: 'values',
  wybierzUnikalneWg: 'selectDistinctOn',
  odświeżWidokZmaterializowany: 'refreshMaterializedView',
  $zlicz: '$count',
};

const KOLUMNA = {
  wymagana: 'notNull',
  domyślnie: 'default',
  kluczGłówny: 'primaryKey',
  unikalna: 'unique',
  odwołujeSięDo: 'references',
  generowanaZawszeJako: 'generatedAlwaysAs',
  generowanaZawszeJakoTożsamość: 'generatedAlwaysAsIdentity',
  generowanaDomyślnieJakoTożsamość: 'generatedByDefaultAsIdentity',
  tablica: 'array',
  domyślnieTeraz: 'defaultNow',
  domyślnieLosowo: 'defaultRandom',
  ustawNazwę: 'setName',
  zAutonumerem: 'autoincrement',
  przyAktualizacjiTeraz: 'onUpdateNow',
  $typ: '$type',
  $domyślnie: '$default',
  $domyślnaZFunkcji: '$defaultFn',
  $przyAktualizacji: '$onUpdate',
  $przyAktualizacjiFunkcją: '$onUpdateFn',
};

const RELACYJNE = { znajdźWiele: 'findMany', znajdźPierwszy: 'findFirst' };

const TRANSAKCJA = { wycofaj: 'rollback', ustawTransakcję: 'setTransaction' };

const PRZYGOTOWANE = {
  wykonaj: 'execute',
  uruchom: 'run',
  wszystkie: 'all',
  pobierz: 'get',
  wartości: 'values',
  pobierzZapytanie: 'getQuery',
  odwzorujWynik: 'mapResult',
  odwzorujWynikUruchomienia: 'mapRunResult',
  odwzorujWszystkieWyniki: 'mapAllResult',
  odwzorujPojedynczyWynik: 'mapGetResult',
};

const INDEKS = {
  na: 'on',
  naTylko: 'onOnly',
  używając: 'using',
  gdzie: 'where',
  współbieżnie: 'concurrently',
  zParametrami: 'with',
};

const KLUCZ_OBCY = { przyAktualizacji: 'onUpdate', przyKasowaniu: 'onDelete' };

const UNIKALNOŚĆ = { na: 'on', pusteNieSąRóżne: 'nullsNotDistinct' };

const WIDOK = {
  jako: 'as',
  istniejący: 'existing',
  zParametrami: 'with',
  używając: 'using',
  przestrzeńTabel: 'tablespace',
  bezDanych: 'withNoData',
  współbieżnie: 'concurrently',
};

/** Parametry `WITH` widoków PostgreSQL; drizzle zapisuje je w SQL pod nazwami `snake_case`. */
const PARAMETRY_WIDOKU = {
  opcjaSprawdzania: 'checkOption',
  barieraBezpieczeństwa: 'securityBarrier',
  uprawnieniaWywołującego: 'securityInvoker',
  współczynnikWypełnienia: 'fillfactor',
  docelowyRozmiarToast: 'toastTupleTarget',
  procesyRównoległe: 'parallelWorkers',
  autoodkurzanie: 'autovacuumEnabled',
  odkurzanieIndeksów: 'vacuumIndexCleanup',
  przycinanieOdkurzaniem: 'vacuumTruncate',
  progAutoodkurzania: 'autovacuumVacuumThreshold',
  skalaAutoodkurzania: 'autovacuumVacuumScaleFactor',
  opóźnienieKosztuAutoodkurzania: 'autovacuumVacuumCostDelay',
  limitKosztuAutoodkurzania: 'autovacuumVacuumCostLimit',
  minimalnyWiekZamrożenia: 'autovacuumFreezeMinAge',
  maksymalnyWiekZamrożenia: 'autovacuumFreezeMaxAge',
  wiekZamrożeniaTabeli: 'autovacuumFreezeTableAge',
  minimalnyWiekZamrożeniaMultixact: 'autovacuumMultixactFreezeMinAge',
  maksymalnyWiekZamrożeniaMultixact: 'autovacuumMultixactFreezeMaxAge',
  wiekZamrożeniaMultixactTabeli: 'autovacuumMultixactFreezeTableAge',
  dziennikAutoodkurzaniaOd: 'logAutovacuumMinDuration',
  tabelaKataloguUżytkownika: 'userCatalogTable',
} as const;

type Przekład = ((argument: unknown) => unknown) | undefined;
const zTabelą = (tabela: Parameters<typeof przełóż>[1]): Przekład => (argument) => przełóż(argument, tabela);

/** Metody z obiektem konfiguracji: jak przełożyć kolejne argumenty. */
const PRZEKŁADY: Record<string, readonly Przekład[]> = {
  przyKonflikcieNic: [zTabelą(KONFLIKT)],
  przyKonflikciePopraw: [zTabelą(KONFLIKT)],
  przyPowtórzonymKluczuPopraw: [zTabelą(KONFLIKT)],
  zBlokadą: [undefined, zTabelą(BLOKADA)],
  znajdźWiele: [przełóżZapytanie],
  znajdźPierwszy: [przełóżZapytanie],
  transakcja: [undefined, zTabelą(TRANSAKCJI)],
  odwołujeSięDo: [undefined, zTabelą(AKCJE)],
  generowanaZawszeJako: [undefined, zTabelą(GENEROWANA)],
  kluczGłówny: [zTabelą(KLUCZA)],
  $zPamięcią: [zTabelą(PAMIĘĆ_ZAPYTANIA)],
};

function przelotki(klasa: unknown, tabela: Record<string, string>): void {
  const prototyp = (klasa as { prototype: object }).prototype;
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      writable: true,
      value(this: Record<string, (...argumenty: unknown[]) => unknown>, ...argumenty: unknown[]) {
        const przekłady = PRZEKŁADY[polska];
        return this[angielska]!(...(przekłady ? argumenty.map((a, i) => (przekłady[i] ? przekłady[i]!(a) : a)) : argumenty));
      },
    });
  }
}

// `applyMixins` kopiuje metody QueryPromise przy ładowaniu drizzle, więc każdą klasę łatamy osobno.
for (const klasa of [
  QueryPromise,
  sqlite.SQLiteSelectBase, sqlite.SQLiteInsertBase, sqlite.SQLiteUpdateBase, sqlite.SQLiteDeleteBase,
  pg.PgSelectBase, pg.PgInsertBase, pg.PgUpdateBase, pg.PgDeleteBase, pg.PgRefreshMaterializedView,
  mysql.MySqlSelectBase, mysql.MySqlInsertBase, mysql.MySqlUpdateBase, mysql.MySqlDeleteBase,
]) przelotki(klasa, ZAPYTANIE);
przelotki(mysql.MySqlSelectBuilder, { z: 'from' });
przelotki(mysql.MySqlInsertBuilder, { wartości: 'values', wybierz: 'select', ignorując: 'ignore' });
przelotki(mysql.MySqlUpdateBuilder, { ustaw: 'set' });
przelotki(mysql.QueryBuilder, { wybierz: 'select', wybierzUnikalne: 'selectDistinct' });
zWyrażeniami(mysql.QueryBuilder);
przelotki(mysql.MySqlTransaction, TRANSAKCJA);
przelotki(mysql.MySqlPreparedQuery, PRZYGOTOWANE);
for (const klasa of [mysql.IndexBuilderOn, mysql.IndexBuilder]) przelotki(klasa, { ...INDEKS, algorytm: 'algorithm', blokada: 'lock' });
przelotki(mysql.ForeignKeyBuilder, KLUCZ_OBCY);
for (const klasa of [mysql.UniqueOnConstraintBuilder, mysql.UniqueConstraintBuilder]) przelotki(klasa, UNIKALNOŚĆ);
for (const klasa of [mysql.ViewBuilderCore, mysql.ViewBuilder, mysql.ManualViewBuilder]) {
  przelotki(klasa, { ...WIDOK, algorytm: 'algorithm', bezpieczeństwoSql: 'sqlSecurity', zOpcjąSprawdzania: 'withCheckOption' });
}
for (const klasa of [mysql.MySqlDatabase]) {
  przelotki(klasa, BAZA);
  zWyrażeniami(klasa);
  Object.defineProperty(klasa.prototype, 'zapytanie', {
    configurable: true,
    get(this: { query: unknown }) {
      return this.query;
    },
  });
}
przelotki(RelacyjneMysql, RELACYJNE);

przelotki(sqlite.SQLiteSelectBuilder, { z: 'from' });
przelotki(pg.PgSelectBuilder, { z: 'from' });
przelotki(sqlite.SQLiteInsertBuilder, { wartości: 'values' });
przelotki(pg.PgInsertBuilder, { wartości: 'values' });
przelotki(sqlite.SQLiteUpdateBuilder, { ustaw: 'set' });
przelotki(pg.PgUpdateBuilder, { ustaw: 'set', ustawToken: 'setToken' });
przelotki(sqlite.SQLiteInsertBuilder, { wybierz: 'select' });
przelotki(pg.PgInsertBuilder, { wybierz: 'select', nadpisującWartościSystemowe: 'overridingSystemValue' });
przelotki(ColumnBuilder, KOLUMNA);

/** `$with` i `$cache` to pola egzemplarza, więc polskie nazwy sięgają po nie przez `this`. */
const bazy = [sqlite.BaseSQLiteDatabase, pg.PgDatabase, mysql.MySqlDatabase];
for (const klasa of bazy) dodajNazwyWyrażeń(klasa.prototype);
for (const klasa of [sqlite.QueryBuilder, pg.QueryBuilder, mysql.QueryBuilder]) dodajNazwyWyrażeń(klasa.prototype);

/** `with(...)` zwracający obiekt z polskimi nazwami zapytań. */
function zWyrażeniami(klasa: { prototype: object }): void {
  Object.defineProperty(klasa.prototype, 'zWyrażeniami', {
    configurable: true,
    writable: true,
    value(this: { with(...argumenty: unknown[]): Record<string, unknown> }, ...argumenty: unknown[]) {
      const wynik = this.with(...argumenty);
      for (const [polska, angielska] of Object.entries(PO_WYRAŻENIACH)) {
        if (typeof wynik[angielska] === 'function') wynik[polska] = wynik[angielska];
      }
      return wynik;
    },
  });
}

przelotki(sqlite.QueryBuilder, { wybierz: 'select', wybierzUnikalne: 'selectDistinct' });
przelotki(pg.QueryBuilder, { wybierz: 'select', wybierzUnikalne: 'selectDistinct', wybierzUnikalneWg: 'selectDistinctOn' });
for (const klasa of [sqlite.QueryBuilder, pg.QueryBuilder]) zWyrażeniami(klasa);
for (const klasa of [sqlite.SQLiteTransaction, pg.PgTransaction]) przelotki(klasa, TRANSAKCJA);
for (const klasa of [sqlite.SQLitePreparedQuery, pg.PgPreparedQuery]) przelotki(klasa, PRZYGOTOWANE);
for (const klasa of [sqlite.IndexBuilderOn, sqlite.IndexBuilder, pg.IndexBuilderOn, pg.IndexBuilder]) przelotki(klasa, INDEKS);
for (const klasa of [sqlite.ForeignKeyBuilder, pg.ForeignKeyBuilder]) przelotki(klasa, KLUCZ_OBCY);
for (const klasa of [sqlite.UniqueOnConstraintBuilder, sqlite.UniqueConstraintBuilder, pg.UniqueOnConstraintBuilder, pg.UniqueConstraintBuilder]) przelotki(klasa, UNIKALNOŚĆ);
for (const klasa of [
  sqlite.ViewBuilder, sqlite.ManualViewBuilder,
  pgWidoki.ViewBuilder, pgWidoki.ManualViewBuilder, pgWidoki.MaterializedViewBuilder, pgWidoki.ManualMaterializedViewBuilder,
  pg.PgRefreshMaterializedView,
]) przelotki(klasa, WIDOK);
for (const klasa of [pgWidoki.ViewBuilder, pgWidoki.ManualViewBuilder, pgWidoki.MaterializedViewBuilder, pgWidoki.ManualMaterializedViewBuilder]) {
  Object.defineProperty(klasa.prototype, 'zParametrami', {
    configurable: true,
    writable: true,
    value(this: { with(parametry: unknown): unknown }, parametry: unknown) {
      return this.with(przełóż(parametry, PARAMETRY_WIDOKU));
    },
  });
}

for (const klasa of [sqlite.BaseSQLiteDatabase, pg.PgDatabase]) {
  przelotki(klasa, BAZA);
  zWyrażeniami(klasa);
  Object.defineProperty(klasa.prototype, 'zapytanie', {
    configurable: true,
    get(this: { query: unknown }) {
      return this.query;
    },
  });
}

przelotki(RelacyjneSqlite, RELACYJNE);
przelotki(RelacyjnePg, RELACYJNE);

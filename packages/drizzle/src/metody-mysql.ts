/** Polskie metody klas MySQL. Wspólne metody zapytań są w `metody.ts`. */
import type { DBQueryConfig, BuildQueryResult } from 'drizzle-orm';
import type { TablesRelationalConfig, TableRelationalConfig, ExtractTablesWithRelations } from 'drizzle-orm/relations';
import type { KnownKeysOnly } from 'drizzle-orm/utils';
import type { Przełożone } from '@polishts/klucze';
import type { MySqlTable, SelectedFields } from 'drizzle-orm/mysql-core';
import type { MySqlPreparedQueryConfig, MySqlQueryResultHKT, MySqlTransaction, MySqlTransactionConfig, PreparedQueryHKTBase } from 'drizzle-orm/mysql-core/session';
import type { MySqlRelationalQuery } from 'drizzle-orm/mysql-core/query-builders/query';
import type { BudowniczyWyrażeniaMySql, PamięćZapytań, PolskieZapytanie, TRANSAKCJI, ZapytaniePoAngielsku } from './konfiguracja.js';
import type { ZPolskimiZapytaniami } from './metody.js';

declare module 'drizzle-orm/mysql-core/db' {
  interface MySqlDatabase<
    TQueryResult extends MySqlQueryResultHKT,
    TPreparedQueryHKT extends PreparedQueryHKTBase,
    TFullSchema extends Record<string, unknown> = {},
    TSchema extends TablesRelationalConfig = ExtractTablesWithRelations<TFullSchema>,
  > {
    wybierz: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['select'];
    wybierzUnikalne: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['selectDistinct'];
    dodaj: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['insert'];
    popraw: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['update'];
    skasuj: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['delete'];
    transakcja<T>(
      // `wycofaj` dodajemy tutaj: rozszerzenie interfejsu `MySqlTransaction` zapętla sprawdzanie typów.
      transakcja: (tx: MySqlTransaction<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema> & { wycofaj(): never }) => Promise<T>,
      konfiguracja?: MySqlTransactionConfig | Przełożone<MySqlTransactionConfig, typeof TRANSAKCJI>,
    ): Promise<T>;
    /** Zapytania relacyjne: `baza.zapytanie.autorzy.znajdźWiele(...)`. */
    zapytanie: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['query'];
    wykonaj: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['execute'];
    zWyrażeniami: ZPolskimiZapytaniami<MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['with']>;
    $wyrażenie: BudowniczyWyrażeniaMySql;
    $zlicz: MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['$count'];
    $pamięć: PamięćZapytań<MySqlDatabase<TQueryResult, TPreparedQueryHKT, TFullSchema, TSchema>['$cache']>;
  }
}

declare module 'drizzle-orm/mysql-core/query-builders/select' {
  interface MySqlSelectBuilder<
    TSelection extends SelectedFields | undefined,
    TPreparedQueryHKT extends PreparedQueryHKTBase,
    TBuilderMode extends 'db' | 'qb' = 'db',
  > {
    z: this['from'];
  }
}

declare module 'drizzle-orm/mysql-core/query-builders/insert' {
  interface MySqlInsertBuilder<TTable extends MySqlTable, TQueryResult extends MySqlQueryResultHKT, TPreparedQueryHKT extends PreparedQueryHKTBase> {
    wartości: this['values'];
    wybierz: this['select'];
    ignorując: this['ignore'];
  }
}

declare module 'drizzle-orm/mysql-core/query-builders/update' {
  interface MySqlUpdateBuilder<TTable extends MySqlTable, TQueryResult extends MySqlQueryResultHKT, TPreparedQueryHKT extends PreparedQueryHKTBase> {
    ustaw: this['set'];
  }
}

declare module 'drizzle-orm/mysql-core/query-builders/query' {
  interface RelationalQueryBuilder<TPreparedQueryHKT extends PreparedQueryHKTBase, TSchema extends TablesRelationalConfig, TFields extends TableRelationalConfig> {
    znajdźWiele: this['findMany'] &
      (<A extends PolskieZapytanie<DBQueryConfig<'many', true, TSchema, TFields>>>(
        konfiguracja: KnownKeysOnly<A, PolskieZapytanie<DBQueryConfig<'many', true, TSchema, TFields>>>,
      ) => MySqlRelationalQuery<TPreparedQueryHKT, BuildQueryResult<TSchema, TFields, ZapytaniePoAngielsku<A>>[]>);
    znajdźPierwszy: this['findFirst'] &
      (<A extends PolskieZapytanie<Omit<DBQueryConfig<'many', true, TSchema, TFields>, 'limit'>>>(
        konfiguracja: KnownKeysOnly<A, PolskieZapytanie<Omit<DBQueryConfig<'many', true, TSchema, TFields>, 'limit'>>>,
      ) => MySqlRelationalQuery<TPreparedQueryHKT, BuildQueryResult<TSchema, TFields, ZapytaniePoAngielsku<A>> | undefined>);
  }
}

declare module 'drizzle-orm/mysql-core/query-builders/query-builder' {
  interface QueryBuilder {
    wybierz: this['select'];
    wybierzUnikalne: this['selectDistinct'];
    zWyrażeniami: ZPolskimiZapytaniami<this['with']>;
    $wyrażenie: BudowniczyWyrażeniaMySql;
  }
}

declare module 'drizzle-orm/mysql-core/session' {
  interface MySqlPreparedQuery<T extends MySqlPreparedQueryConfig> {
    wykonaj: this['execute'];
  }
}

declare module 'drizzle-orm/mysql-core/indexes' {
  interface IndexBuilderOn {
    na: this['on'];
  }
  interface IndexBuilder {
    algorytm: this['algorithm'];
    blokada: this['lock'];
  }
}

declare module 'drizzle-orm/mysql-core/foreign-keys' {
  interface ForeignKeyBuilder {
    przyAktualizacji: this['onUpdate'];
    przyKasowaniu: this['onDelete'];
  }
}

declare module 'drizzle-orm/mysql-core/unique-constraint' {
  interface UniqueOnConstraintBuilder {
    na: this['on'];
  }
}

declare module 'drizzle-orm/mysql-core/view' {
  interface ViewBuilderCore<TConfig extends { name: string; columns?: unknown }> {
    algorytm: this['algorithm'];
    bezpieczeństwoSql: this['sqlSecurity'];
    zOpcjąSprawdzania: this['withCheckOption'];
  }
  interface ViewBuilder<TName extends string = string> {
    jako: this['as'];
  }
  interface ManualViewBuilder<TName extends string = string, TColumns extends Record<string, import('drizzle-orm/mysql-core').MySqlColumnBuilderBase> = Record<string, import('drizzle-orm/mysql-core').MySqlColumnBuilderBase>> {
    jako: this['as'];
    istniejący: this['existing'];
  }
}

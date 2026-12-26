/**
 * Polskie nazwy pól i metod obiektów z modułów dialektów: konfiguracji tabel i widoków, indeksów,
 * kluczy, schematów, kopii z replikami i kolumn w definicji indeksu.
 */
import { Column } from 'drizzle-orm';
import * as mysql from 'drizzle-orm/mysql-core';
import * as pg from 'drizzle-orm/pg-core';
import * as sqlite from 'drizzle-orm/sqlite-core';
import { przełóż, spolszcz, type ZPolami } from '@polishts/klucze';
import { TRANSAKCJI } from './konfiguracja.js';

const KONFIGURACJA_TABELI = {
  nazwa: 'name',
  schemat: 'schema',
  kolumny: 'columns',
  indeksy: 'indexes',
  kluczeObce: 'foreignKeys',
  sprawdzenia: 'checks',
  kluczeGłówne: 'primaryKeys',
  ograniczeniaUnikalności: 'uniqueConstraints',
  polityki: 'policies',
  włączRLS: 'enableRLS',
  nazwaBazowa: 'baseName',
} as const;

const KONFIGURACJA_WIDOKU = {
  nazwa: 'name',
  nazwaOryginalna: 'originalName',
  schemat: 'schema',
  wybranePola: 'selectedFields',
  czyIstniejący: 'isExisting',
  czyAlias: 'isAlias',
  zapytanie: 'query',
  algorytm: 'algorithm',
  bezpieczeństwoSql: 'sqlSecurity',
  zOpcjąSprawdzania: 'withCheckOption',
  zParametrami: 'with',
  używając: 'using',
  przestrzeńTabel: 'tablespace',
  bezDanych: 'withNoData',
} as const;

const INDEKS_W_TABELI = {
  nazwa: 'name',
  kolumny: 'columns',
  unikalny: 'unique',
  gdzie: 'where',
  współbieżnie: 'concurrently',
  metoda: 'method',
  zParametrami: 'with',
  tylko: 'only',
  algorytm: 'algorithm',
  blokada: 'lock',
  używając: 'using',
  tabela: 'table',
} as const;

const KOLUMNA_INDEKSU = { kolejność: 'order', puste: 'nulls', klasaOperatorów: 'opClass' } as const;
const ODWOŁANIE = { nazwa: 'name', kolumny: 'columns', tabelaObca: 'foreignTable', kolumnyObce: 'foreignColumns' } as const;
const KLUCZ_OBCY = { tabela: 'table', przyKasowaniu: 'onDelete', przyAktualizacji: 'onUpdate', pobierzNazwę: 'getName' } as const;
const OGRANICZENIE = { tabela: 'table', nazwa: 'name', kolumny: 'columns', pusteNieSąRóżne: 'nullsNotDistinct', pobierzNazwę: 'getName', wartość: 'value' } as const;

// Konfiguracje indeksu kolumny dostają polskie klucze w getterach. @tłumaczy indexConfig defaultConfig

/** Pole przez getter: pola przypisywane w konstruktorze czyta przez `this`. */
function pole(prototyp: object, polska: string, odczyt: (obiekt: any) => unknown): void {
  Object.defineProperty(prototyp, polska, {
    configurable: true,
    get(this: unknown) {
      return odczyt(this);
    },
  });
}

for (const klasa of [sqlite.ForeignKey, pg.ForeignKey, mysql.ForeignKey]) {
  spolszcz(klasa.prototype, KLUCZ_OBCY);
  Object.defineProperty(klasa.prototype, 'odwołanie', {
    configurable: true,
    writable: true,
    value(this: { reference(): object }) {
      return spolszcz(this.reference(), ODWOŁANIE);
    },
  });
}
for (const klasa of [sqlite.PrimaryKey, pg.PrimaryKey, mysql.PrimaryKey, sqlite.UniqueConstraint, pg.UniqueConstraint, mysql.UniqueConstraint, sqlite.Check, pg.Check, mysql.Check]) {
  spolszcz(klasa.prototype, OGRANICZENIE);
}
for (const klasa of [sqlite.Index, pg.Index, mysql.Index]) {
  pole(klasa.prototype, 'konfiguracja', (indeks) => spolszcz(indeks.config, INDEKS_W_TABELI));
}

spolszcz(pg.PgSchema.prototype, { nazwaSchematu: 'schemaName', tabela: 'table', widok: 'view', widokZmaterializowany: 'materializedView', wyliczenie: 'enum', sekwencja: 'sequence' });
spolszcz(mysql.MySqlSchema.prototype, { nazwaSchematu: 'schemaName', tabela: 'table', widok: 'view' });
spolszcz(pg.PgSequence.prototype, { nazwaSekwencji: 'seqName', opcjeSekwencji: 'seqOptions', schemat: 'schema' });
spolszcz(pg.PgPolicy.prototype, { powiąż: 'link', nazwa: 'name', jako: 'as', dla: 'for', do: 'to', używając: 'using', zeSprawdzeniem: 'withCheck' });
spolszcz(pg.PgTable.prototype, { włączRLS: 'enableRLS' });
spolszcz(pg.IndexedColumn.prototype, { nazwa: 'name', typ: 'type', nazwaZKlucza: 'keyAsName' });
pole(pg.IndexedColumn.prototype, 'konfiguracjaIndeksu', (kolumna) => spolszcz(kolumna.indexConfig, KOLUMNA_INDEKSU));

const KOLUMNA_DODATKOWA = { rosnąco: 'asc', malejąco: 'desc', pusteNaPoczątku: 'nullsFirst', pusteNaKońcu: 'nullsLast', klasaOperatorów: 'op' } as const;
spolszcz(pg.ExtraConfigColumn.prototype, KOLUMNA_DODATKOWA);
pole(pg.ExtraConfigColumn.prototype, 'konfiguracjaIndeksu', (kolumna) => spolszcz(kolumna.indexConfig, KOLUMNA_INDEKSU));
pole(pg.ExtraConfigColumn.prototype, 'domyślnaKonfiguracja', (kolumna) => spolszcz(kolumna.defaultConfig, KOLUMNA_INDEKSU));

// Pola tylko niektórych kolumn; na innych polska nazwa, tak jak angielska, daje `undefined`.

// `new PgDialect().naZapytanie(sql`…`)` pokazuje SQL i parametry bez bazy.
for (const klasa of [sqlite.SQLiteDialect, pg.PgDialect, mysql.MySqlDialect]) spolszcz(klasa.prototype, { naZapytanie: 'sqlToQuery' });

// `ForeignKey.reference` jest polem, które dostaje polską metodę `odwołanie`. @tłumaczy reference
spolszcz(Column.prototype, {
  długość: 'length',
  precyzja: 'precision',
  skala: 'scale',
  zeStrefą: 'withTimezone',
  ułamkiSekund: 'fsp',
  bezZnaku: 'unsigned',
  tryb: 'mode',
  wymiary: 'dimensions',
  pola: 'fields',
  maPrzyAktualizacjiTeraz: 'hasOnUpdateNow',
  rozmiar: 'size',
  zakres: 'range',
  kolumnaBazowa: 'baseColumn',
  typTekstu: 'textType',
});

declare module 'drizzle-orm/sqlite-core/dialect' {
  interface SQLiteDialect {
    naZapytanie: this['sqlToQuery'];
  }
}
declare module 'drizzle-orm/pg-core/dialect' {
  interface PgDialect {
    naZapytanie: this['sqlToQuery'];
  }
}
declare module 'drizzle-orm/mysql-core/dialect' {
  interface MySqlDialect {
    naZapytanie: this['sqlToQuery'];
  }
}
type Własne<O, K> = K extends keyof O ? O[K] : undefined;
declare module 'drizzle-orm/column' {
  interface Column<T, TRuntimeConfig, TTypeConfig> {
    readonly długość: Własne<this, 'length'>;
    readonly precyzja: Własne<this, 'precision'>;
    readonly skala: Własne<this, 'scale'>;
    readonly zeStrefą: Własne<this, 'withTimezone'>;
    readonly ułamkiSekund: Własne<this, 'fsp'>;
    readonly bezZnaku: Własne<this, 'unsigned'>;
    readonly tryb: Własne<this, 'mode'>;
    readonly wymiary: Własne<this, 'dimensions'>;
    readonly pola: Własne<this, 'fields'>;
  }
}
declare module 'drizzle-orm/sqlite-core/foreign-keys' {
  interface ForeignKey {
    readonly tabela: this['table'];
    readonly przyKasowaniu: this['onDelete'];
    readonly przyAktualizacji: this['onUpdate'];
    pobierzNazwę: this['getName'];
    odwołanie(): ZPolami<ReturnType<this['reference']>, typeof ODWOŁANIE>;
  }
}
declare module 'drizzle-orm/pg-core/foreign-keys' {
  interface ForeignKey {
    readonly tabela: this['table'];
    readonly przyKasowaniu: this['onDelete'];
    readonly przyAktualizacji: this['onUpdate'];
    pobierzNazwę: this['getName'];
    odwołanie(): ZPolami<ReturnType<this['reference']>, typeof ODWOŁANIE>;
  }
}
declare module 'drizzle-orm/mysql-core/foreign-keys' {
  interface ForeignKey {
    readonly tabela: this['table'];
    readonly przyKasowaniu: this['onDelete'];
    readonly przyAktualizacji: this['onUpdate'];
    pobierzNazwę: this['getName'];
    odwołanie(): ZPolami<ReturnType<this['reference']>, typeof ODWOŁANIE>;
  }
}
declare module 'drizzle-orm/sqlite-core/primary-keys' {
  interface PrimaryKey {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly kolumny: this['columns'];
    pobierzNazwę: this['getName'];
  }
}
declare module 'drizzle-orm/pg-core/primary-keys' {
  interface PrimaryKey {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly kolumny: this['columns'];
    pobierzNazwę: this['getName'];
  }
}
declare module 'drizzle-orm/mysql-core/primary-keys' {
  interface PrimaryKey {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly kolumny: this['columns'];
    pobierzNazwę: this['getName'];
  }
}
declare module 'drizzle-orm/sqlite-core/unique-constraint' {
  interface UniqueConstraint {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly kolumny: this['columns'];
    pobierzNazwę: this['getName'];
  }
}
declare module 'drizzle-orm/pg-core/unique-constraint' {
  interface UniqueConstraint {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly kolumny: this['columns'];
    readonly pusteNieSąRóżne: this['nullsNotDistinct'];
    pobierzNazwę: this['getName'];
  }
}
declare module 'drizzle-orm/mysql-core/unique-constraint' {
  interface UniqueConstraint {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly kolumny: this['columns'];
    pobierzNazwę: this['getName'];
  }
}
declare module 'drizzle-orm/sqlite-core/checks' {
  interface Check {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly wartość: this['value'];
  }
}
declare module 'drizzle-orm/pg-core/checks' {
  interface Check {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly wartość: this['value'];
  }
}
declare module 'drizzle-orm/mysql-core/checks' {
  interface Check {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly wartość: this['value'];
  }
}
declare module 'drizzle-orm/sqlite-core/indexes' {
  interface Index {
    readonly konfiguracja: ZPolami<this['config'], typeof INDEKS_W_TABELI>;
  }
}
declare module 'drizzle-orm/pg-core/indexes' {
  interface Index {
    readonly konfiguracja: ZPolami<this['config'], typeof INDEKS_W_TABELI>;
  }
}
declare module 'drizzle-orm/mysql-core/indexes' {
  interface Index {
    readonly konfiguracja: ZPolami<this['config'], typeof INDEKS_W_TABELI>;
  }
}
declare module 'drizzle-orm/pg-core/schema' {
  interface PgSchema<TName extends string = string> {
    readonly nazwaSchematu: this['schemaName'];
    tabela: this['table'];
    widok: this['view'];
    widokZmaterializowany: this['materializedView'];
    wyliczenie: this['enum'];
    sekwencja: this['sequence'];
  }
}
declare module 'drizzle-orm/mysql-core/schema' {
  interface MySqlSchema<TName extends string = string> {
    readonly nazwaSchematu: this['schemaName'];
    tabela: this['table'];
    widok: this['view'];
  }
}
declare module 'drizzle-orm/pg-core/sequence' {
  interface PgSequence {
    readonly nazwaSekwencji: this['seqName'];
    readonly opcjeSekwencji: this['seqOptions'];
    readonly schemat: this['schema'];
  }
}
declare module 'drizzle-orm/pg-core/policies' {
  interface PgPolicy {
    powiąż: this['link'];
    readonly nazwa: this['name'];
    readonly jako: this['as'];
    readonly dla: this['for'];
    readonly do: this['to'];
    readonly używając: this['using'];
    readonly zeSprawdzeniem: this['withCheck'];
  }
}
declare module 'drizzle-orm/pg-core/table' {
  interface PgTable<T> {
    włączRLS(): Omit<this, 'włączRLS' | 'enableRLS'>;
  }
}
declare module 'drizzle-orm/pg-core/columns/common' {
  interface ExtraConfigColumn<T> {
    rosnąco: this['asc'];
    malejąco: this['desc'];
    pusteNaPoczątku: this['nullsFirst'];
    pusteNaKońcu: this['nullsLast'];
    klasaOperatorów: this['op'];
    readonly konfiguracjaIndeksu: ZPolami<this['indexConfig'], typeof KOLUMNA_INDEKSU>;
    readonly domyślnaKonfiguracja: ZPolami<this['defaultConfig'], typeof KOLUMNA_INDEKSU>;
  }
  interface IndexedColumn {
    readonly nazwa: this['name'];
    readonly typ: this['type'];
    readonly nazwaZKlucza: this['keyAsName'];
    readonly konfiguracjaIndeksu: ZPolami<this['indexConfig'], typeof KOLUMNA_INDEKSU>;
  }
  interface PgArray<T, TBase> {
    readonly rozmiar: this['size'];
    readonly zakres: this['range'];
    readonly kolumnaBazowa: this['baseColumn'];
  }
}
declare module 'drizzle-orm/mysql-core/columns/date.common' {
  interface MySqlDateBaseColumn<T, TRuntimeConfig> {
    readonly maPrzyAktualizacjiTeraz: this['hasOnUpdateNow'];
  }
}
declare module 'drizzle-orm/mysql-core/columns/text' {
  interface MySqlText<T> {
    readonly typTekstu: this['textType'];
  }
}

type ZKonfiguracjąTabeli<F extends (...argumenty: any[]) => object> = ZPolami<ReturnType<F>, typeof KONFIGURACJA_TABELI>;

export const konfiguracjaTabeli = <F extends (tabela: any) => object>(pobierz: F): ((tabela: Parameters<F>[0]) => ZKonfiguracjąTabeli<F>) =>
  (tabela) => {
    const wynik = pobierz(tabela) as Record<string, unknown>;
    return spolszcz(wynik, KONFIGURACJA_TABELI) as ZKonfiguracjąTabeli<F>;
  };

export const konfiguracjaWidoku = (pobierz: (widok: any) => object) => (widok: unknown): any => spolszcz(pobierz(widok), KONFIGURACJA_WIDOKU);

export type KonfiguracjaWidokuPoPolsku<W> = ZPolami<W, typeof KONFIGURACJA_WIDOKU>;

const METODY_REPLIK = {
  wybierz: 'select',
  wybierzUnikalne: 'selectDistinct',
  wybierzUnikalneWg: 'selectDistinctOn',
  dodaj: 'insert',
  popraw: 'update',
  skasuj: 'delete',
  uruchom: 'run',
  wszystkie: 'all',
  pobierz: 'get',
  wykonaj: 'execute',
  wartości: 'values',
  odświeżWidokZmaterializowany: 'refreshMaterializedView',
  $zlicz: '$count',
} as const;

/**
 * `withReplicas` oddaje zwykły obiekt z kopią pól, bez metod z prototypu, więc polskie nazwy
 * trzeba dodać na nim samym. Wołają one angielskie metody tej kopii, która wybiera replikę.
 * @tłumaczy $primary $replicas
 */
export const zReplikami = <F extends (...argumenty: any[]) => any>(withReplicas: F): F => ((...argumenty: unknown[]) => {
  const baza = (withReplicas as (...a: unknown[]) => any)(...argumenty) as Record<string, any>;
  for (const [polska, angielska] of Object.entries(METODY_REPLIK)) {
    if (typeof baza[angielska] === 'function') baza[polska] = baza[angielska];
  }
  baza['transakcja'] = (transakcja: unknown, konfiguracja?: unknown) => baza['transaction']!(transakcja, przełóż(konfiguracja, TRANSAKCJI));
  const nazwy: Record<string, () => unknown> = {
    zapytanie: () => baza['query'],
    $główna: () => baza['$primary'],
    $repliki: () => baza['$replicas'],
    $pamięć: () => (argumenty[0] as { $pamięć?: unknown }).$pamięć,
    zWyrażeniami: () => (argumenty[0] as { zWyrażeniami?: unknown }).zWyrażeniami && ((...wyrażenia: unknown[]) => {
      const wynik = baza['with']!(...wyrażenia);
      for (const [polska, angielska] of Object.entries(METODY_REPLIK)) if (typeof wynik[angielska] === 'function') wynik[polska] = wynik[angielska];
      return wynik;
    }),
    $wyrażenie: () => (argumenty[0] as { $wyrażenie?: (...a: unknown[]) => unknown }).$wyrażenie?.bind(argumenty[0]),
  };
  for (const [polska, odczyt] of Object.entries(nazwy)) Object.defineProperty(baza, polska, { configurable: true, get: odczyt });
  return baza;
}) as F;

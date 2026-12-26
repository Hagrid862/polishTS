/**
 * Polskie nazwy pól i metod obiektów drizzle-orm: kolumn, zapytań SQL, relacji, błędów
 * i dziennika. To gettery na prototypach, więc czytają te same pola co angielskie nazwy.
 */
import { Column, DefaultLogger, DrizzleError, DrizzleQueryError, Many, Name, One, Param, Placeholder, Relation, Relations, SQL, StringChunk } from 'drizzle-orm';
import { spolszcz } from '@polishts/klucze';

const KOLUMNA = {
  tabela: 'table',
  nazwa: 'name',
  nazwaZKlucza: 'keyAsName',
  czyKluczGłówny: 'primary',
  wymagana: 'notNull',
  domyślnie: 'default',
  funkcjaDomyślna: 'defaultFn',
  funkcjaPrzyAktualizacji: 'onUpdateFn',
  maDomyślną: 'hasDefault',
  czyUnikalna: 'isUnique',
  nazwaUnikalna: 'uniqueName',
  rodzajUnikalności: 'uniqueType',
  typDanych: 'dataType',
  typKolumny: 'columnType',
  wartościWyliczenia: 'enumValues',
  generowana: 'generated',
  tożsamośćGenerowana: 'generatedIdentity',
  konfiguracja: 'config',
  pobierzTypSql: 'getSQLType',
} as const;

const SQL_ = {
  fragmentyZapytania: 'queryChunks',
  czyWstawiaćParametry: 'shouldInlineParams',
  dołącz: 'append',
  naZapytanie: 'toQuery',
  zbudujZapytanieZFragmentów: 'buildQueryFromSourceParams',
  odwzorujParametrWpisany: 'mapInlineParam',
  odwzorujPrzez: 'mapWith',
  wstawParametry: 'inlineParams',
  tylkoGdy: 'if',
  jako: 'as',
  pobierzSql: 'getSQL',
} as const;

const SQL_Z_ALIASEM = { aliasPola: 'fieldAlias', pobierzSql: 'getSQL' } as const;
const PARAMETR = { wartość: 'value', koder: 'encoder', pobierzSql: 'getSQL' } as const;
const WARTOŚĆ_SQL = { wartość: 'value', pobierzSql: 'getSQL' } as const;
const MIEJSCE = { pobierzSql: 'getSQL' } as const;

const RELACJA = {
  tabelaŹródłowa: 'sourceTable',
  tabelaWskazywana: 'referencedTable',
  nazwaRelacji: 'relationName',
  nazwaTabeliWskazywanej: 'referencedTableName',
  nazwaPola: 'fieldName',
  zNazwąPola: 'withFieldName',
} as const;

const DO_JEDNEGO = { konfiguracja: 'config', czyMożeByćPusta: 'isNullable' } as const;
const DO_WIELU = { konfiguracja: 'config' } as const;
const RELACJE = { tabela: 'table', konfiguracja: 'config' } as const;
const BŁĄD = { komunikat: 'message', przyczyna: 'cause' } as const;
const BŁĄD_ZAPYTANIA = { parametry: 'params' } as const;
const DZIENNIK = { pisarz: 'writer' } as const;

/** Pola z tabeli `T` obiektu `K` pod polskimi nazwami. */
type PoPolsku<K, T extends Readonly<Record<string, string>>> = {
  readonly [N in keyof T as T[N] extends keyof K ? N : never]: K[T[N] & keyof K];
};

export type { PoPolsku };

declare module 'drizzle-orm/column' {
  interface Column<T, TRuntimeConfig, TTypeConfig> {
    readonly tabela: this['table'];
    readonly nazwa: this['name'];
    readonly nazwaZKlucza: this['keyAsName'];
    readonly czyKluczGłówny: this['primary'];
    readonly wymagana: this['notNull'];
    readonly domyślnie: this['default'];
    readonly funkcjaDomyślna: this['defaultFn'];
    readonly funkcjaPrzyAktualizacji: this['onUpdateFn'];
    readonly maDomyślną: this['hasDefault'];
    readonly czyUnikalna: this['isUnique'];
    readonly nazwaUnikalna: this['uniqueName'];
    readonly rodzajUnikalności: this['uniqueType'];
    readonly typDanych: this['dataType'];
    readonly typKolumny: this['columnType'];
    readonly wartościWyliczenia: this['enumValues'];
    readonly generowana: this['generated'];
    readonly tożsamośćGenerowana: this['generatedIdentity'];
    pobierzTypSql: this['getSQLType'];
  }
}

declare module 'drizzle-orm/sql/sql' {
  interface SQL<T> {
    readonly fragmentyZapytania: this['queryChunks'];
    dołącz: this['append'];
    naZapytanie: this['toQuery'];
    zbudujZapytanieZFragmentów: this['buildQueryFromSourceParams'];
    odwzorujPrzez: this['mapWith'];
    wstawParametry: this['inlineParams'];
    tylkoGdy: this['if'];
    jako: this['as'];
    pobierzSql: this['getSQL'];
  }
  interface Param<TDataType, TDriverParamType> {
    readonly wartość: this['value'];
    readonly koder: this['encoder'];
    pobierzSql: this['getSQL'];
  }
  interface Name {
    readonly wartość: this['value'];
    pobierzSql: this['getSQL'];
  }
  interface StringChunk {
    readonly wartość: this['value'];
    pobierzSql: this['getSQL'];
  }
  interface Placeholder<TName, TValue> {
    pobierzSql: this['getSQL'];
  }
  namespace SQL {
    interface Aliased<T> {
      readonly aliasPola: this['fieldAlias'];
      pobierzSql: this['getSQL'];
    }
  }
}

declare module 'drizzle-orm/relations' {
  interface Relation<TTableName> {
    readonly tabelaŹródłowa: this['sourceTable'];
    readonly tabelaWskazywana: this['referencedTable'];
    readonly nazwaRelacji: this['relationName'];
    readonly nazwaTabeliWskazywanej: this['referencedTableName'];
    nazwaPola: this['fieldName'];
  }
  interface One<TTableName, TIsNullable> {
    readonly konfiguracja: this['config'];
    readonly czyMożeByćPusta: this['isNullable'];
    zNazwąPola: this['withFieldName'];
  }
  interface Many<TTableName> {
    readonly konfiguracja: this['config'];
    zNazwąPola: this['withFieldName'];
  }
  interface Relations<TTableName, TConfig> {
    readonly tabela: this['table'];
    readonly konfiguracja: this['config'];
  }
}

declare module 'drizzle-orm/errors' {
  interface DrizzleError {
    readonly komunikat: this['message'];
    readonly przyczyna: this['cause'];
  }
  interface DrizzleQueryError {
    readonly komunikat: this['message'];
    readonly przyczyna: this['cause'];
    readonly parametry: this['params'];
  }
}

declare module 'drizzle-orm/logger' {
  interface DefaultLogger {
    readonly pisarz: this['writer'];
  }
}

spolszcz(Column.prototype, KOLUMNA);
spolszcz(SQL.prototype, SQL_);
spolszcz(SQL.Aliased.prototype, SQL_Z_ALIASEM);
spolszcz(Param.prototype, PARAMETR);
spolszcz(Name.prototype, WARTOŚĆ_SQL);
spolszcz(StringChunk.prototype, WARTOŚĆ_SQL);
spolszcz(Placeholder.prototype, MIEJSCE);
spolszcz(Relation.prototype, RELACJA);
spolszcz(One.prototype, DO_JEDNEGO);
spolszcz(Many.prototype, DO_WIELU);
spolszcz(Relations.prototype, RELACJE);
spolszcz(DrizzleError.prototype, BŁĄD);
spolszcz(DrizzleQueryError.prototype, { ...BŁĄD, ...BŁĄD_ZAPYTANIA });
spolszcz(DefaultLogger.prototype, DZIENNIK);

/** Tabele i kolumny MySQL. Działa z każdym sterownikiem MySQL z drizzle-orm. */
import './metody.js';
import './pola.js';
import {
  bigint,
  binary,
  char,
  customType,
  date,
  datetime,
  decimal,
  double,
  float,
  foreignKey,
  int,
  longtext,
  mediumint,
  mediumtext,
  primaryKey,
  real,
  smallint,
  text,
  time,
  timestamp,
  tinyint,
  tinytext,
  varbinary,
  varchar,
} from 'drizzle-orm/mysql-core';
import type {
  AnyMySqlColumn,
  CustomTypeParams,
  CustomTypeValues,
  DatetimeFsp,
  ForeignKeyBuilder,
  MySqlBigInt53BuilderInitial,
  MySqlBigInt64BuilderInitial,
  MySqlBinaryBuilderInitial,
  MySqlCharBuilderInitial,
  MySqlDateBuilderInitial,
  MySqlDateStringBuilderInitial,
  MySqlDateTimeBuilderInitial,
  MySqlDateTimeStringBuilderInitial,
  MySqlDecimalBigIntBuilderInitial,
  MySqlDecimalBuilderInitial,
  MySqlDecimalNumberBuilderInitial,
  MySqlDoubleBuilderInitial,
  MySqlFloatBuilderInitial,
  MySqlIntBuilderInitial,
  MySqlMediumIntBuilderInitial,
  MySqlRealBuilderInitial,
  MySqlSmallIntBuilderInitial,
  MySqlTextBuilderInitial,
  MySqlTimeBuilderInitial,
  MySqlTimestampBuilderInitial,
  MySqlTimestampStringBuilderInitial,
  MySqlTinyIntBuilderInitial,
  MySqlVarBinaryBuilderInitial,
  MySqlVarCharBuilderInitial,
  PrimaryKeyBuilder,
  TimestampFsp,
} from 'drizzle-orm/mysql-core';
import type { Equal } from 'drizzle-orm';
import type { Writable } from 'drizzle-orm/utils';
import type { Przełożone } from '@polishts/klucze';
import { zOpcjami, type OPCJE } from './opcje.js';

export {
  mysqlTable as tabela,
  mysqlTableCreator as twórcaTabel,
  mysqlEnum as wyliczenieBazy,
  mysqlSchema as schematBazy,
  mysqlView as widok,
  serial as autonumer,
  boolean as kolumnaLogiczna,
  json,
  year as rok,
  unique as unikalne,
  index as indeks,
  uniqueIndex as indeksUnikalny,
  check as sprawdzenie,
  alias as aliasTabeli,
  getTableConfig as pobierzKonfiguracjęTabeli,
  getViewConfig as pobierzKonfiguracjęWidoku,
  withReplicas as zReplikami,
} from 'drizzle-orm/mysql-core';
export {
  unionAll as uniaWszystkich,
  union as unia,
  intersect as przecięcie,
  except as różnicaZbiorów,
} from 'drizzle-orm/mysql-core';

// Funkcje poniżej przyjmują te same argumenty co oryginały, a opcje także pod polskimi kluczami.
// @tłumaczy bigint binary char customType date datetime decimal double float foreignKey int longtext mediumint mediumtext primaryKey real smallint text time timestamp tinyint tinytext varbinary varchar
export const tekst: typeof text & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<TName, Writable<T>>;
  <U extends string, T extends Readonly<[U, ...U[]]>>(opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<'', Writable<T>>;
} = zOpcjami(text);
export const krótkiTekst: typeof tinytext & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<TName, Writable<T>>;
  <U extends string, T extends Readonly<[U, ...U[]]>>(opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<'', Writable<T>>;
} = zOpcjami(tinytext);
export const średniTekst: typeof mediumtext & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<TName, Writable<T>>;
  <U extends string, T extends Readonly<[U, ...U[]]>>(opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<'', Writable<T>>;
} = zOpcjami(mediumtext);
export const długiTekst: typeof longtext & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<TName, Writable<T>>;
  <U extends string, T extends Readonly<[U, ...U[]]>>(opcje?: { wyliczenie?: T | Writable<T> }): MySqlTextBuilderInitial<'', Writable<T>>;
} = zOpcjami(longtext);
export const tekstOgraniczony: typeof varchar & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(nazwa: TName, opcje: { wyliczenie?: T | Writable<T>; długość: L }): MySqlVarCharBuilderInitial<TName, Writable<T>, L>;
  <U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(opcje: { wyliczenie?: T | Writable<T>; długość: L }): MySqlVarCharBuilderInitial<'', Writable<T>, L>;
} = zOpcjami(varchar);
export const znaki: typeof char & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T>; długość?: L }): MySqlCharBuilderInitial<TName, Writable<T>, L>;
  <U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(opcje?: { wyliczenie?: T | Writable<T>; długość?: L }): MySqlCharBuilderInitial<'', Writable<T>, L>;
} = zOpcjami(char);
export const znacznikCzasu: typeof timestamp & {
  <TName extends string, TMode extends 'date' | 'string'>(nazwa: TName, opcje?: { tryb?: TMode; ułamkiSekund?: TimestampFsp }): Equal<TMode, 'string'> extends true ? MySqlTimestampStringBuilderInitial<TName> : MySqlTimestampBuilderInitial<TName>;
  <TMode extends 'date' | 'string'>(opcje?: { tryb?: TMode; ułamkiSekund?: TimestampFsp }): Equal<TMode, 'string'> extends true ? MySqlTimestampStringBuilderInitial<''> : MySqlTimestampBuilderInitial<''>;
} = zOpcjami(timestamp);
export const dataICzas: typeof datetime & {
  <TName extends string, TMode extends 'date' | 'string'>(nazwa: TName, opcje?: { tryb?: TMode; ułamkiSekund?: DatetimeFsp }): Equal<TMode, 'string'> extends true ? MySqlDateTimeStringBuilderInitial<TName> : MySqlDateTimeBuilderInitial<TName>;
  <TMode extends 'date' | 'string'>(opcje?: { tryb?: TMode; ułamkiSekund?: DatetimeFsp }): Equal<TMode, 'string'> extends true ? MySqlDateTimeStringBuilderInitial<''> : MySqlDateTimeBuilderInitial<''>;
} = zOpcjami(datetime);
export const data: typeof date & {
  <TName extends string, TMode extends 'date' | 'string'>(nazwa: TName, opcje?: { tryb?: TMode }): Equal<TMode, 'string'> extends true ? MySqlDateStringBuilderInitial<TName> : MySqlDateBuilderInitial<TName>;
  <TMode extends 'date' | 'string'>(opcje?: { tryb?: TMode }): Equal<TMode, 'string'> extends true ? MySqlDateStringBuilderInitial<''> : MySqlDateBuilderInitial<''>;
} = zOpcjami(date);
export const czas: typeof time & {
  <TName extends string>(nazwa: TName, opcje?: { ułamkiSekund?: TimestampFsp }): MySqlTimeBuilderInitial<TName>;
  (opcje?: { ułamkiSekund?: TimestampFsp }): MySqlTimeBuilderInitial<''>;
} = zOpcjami(time);
export const dużaCałkowita: typeof bigint & {
  <TName extends string, TMode extends 'number' | 'bigint'>(nazwa: TName, opcje: { tryb?: TMode; bezZnaku?: boolean }): TMode extends 'number' ? MySqlBigInt53BuilderInitial<TName> : MySqlBigInt64BuilderInitial<TName>;
  <TMode extends 'number' | 'bigint'>(opcje: { tryb?: TMode; bezZnaku?: boolean }): TMode extends 'number' ? MySqlBigInt53BuilderInitial<''> : MySqlBigInt64BuilderInitial<''>;
} = zOpcjami(bigint);
export const dziesiętna: typeof decimal & {
  <TName extends string, TMode extends 'string' | 'number' | 'bigint'>(nazwa: TName, opcje?: { tryb?: TMode; precyzja?: number; skala?: number; bezZnaku?: boolean }): Equal<TMode, 'number'> extends true ? MySqlDecimalNumberBuilderInitial<TName> : Equal<TMode, 'bigint'> extends true ? MySqlDecimalBigIntBuilderInitial<TName> : MySqlDecimalBuilderInitial<TName>;
  <TMode extends 'string' | 'number' | 'bigint'>(opcje?: { tryb?: TMode; precyzja?: number; skala?: number; bezZnaku?: boolean }): Equal<TMode, 'number'> extends true ? MySqlDecimalNumberBuilderInitial<''> : Equal<TMode, 'bigint'> extends true ? MySqlDecimalBigIntBuilderInitial<''> : MySqlDecimalBuilderInitial<''>;
} = zOpcjami(decimal);
export const całkowita: typeof int & {
  <TName extends string>(nazwa: TName, opcje?: { bezZnaku?: boolean }): MySqlIntBuilderInitial<TName>;
  (opcje?: { bezZnaku?: boolean }): MySqlIntBuilderInitial<''>;
} = zOpcjami(int);
export const bardzoMałaCałkowita: typeof tinyint & {
  <TName extends string>(nazwa: TName, opcje?: { bezZnaku?: boolean }): MySqlTinyIntBuilderInitial<TName>;
  (opcje?: { bezZnaku?: boolean }): MySqlTinyIntBuilderInitial<''>;
} = zOpcjami(tinyint);
export const małaCałkowita: typeof smallint & {
  <TName extends string>(nazwa: TName, opcje?: { bezZnaku?: boolean }): MySqlSmallIntBuilderInitial<TName>;
  (opcje?: { bezZnaku?: boolean }): MySqlSmallIntBuilderInitial<''>;
} = zOpcjami(smallint);
export const średniaCałkowita: typeof mediumint & {
  <TName extends string>(nazwa: TName, opcje?: { bezZnaku?: boolean }): MySqlMediumIntBuilderInitial<TName>;
  (opcje?: { bezZnaku?: boolean }): MySqlMediumIntBuilderInitial<''>;
} = zOpcjami(mediumint);
export const zmiennoprzecinkowa: typeof float & {
  <TName extends string>(nazwa: TName, opcje?: { precyzja?: number; skala?: number; bezZnaku?: boolean }): MySqlFloatBuilderInitial<TName>;
  (opcje?: { precyzja?: number; skala?: number; bezZnaku?: boolean }): MySqlFloatBuilderInitial<''>;
} = zOpcjami(float);
export const podwójnaPrecyzja: typeof double & {
  <TName extends string>(nazwa: TName, opcje?: { precyzja?: number; skala?: number; bezZnaku?: boolean }): MySqlDoubleBuilderInitial<TName>;
  (opcje?: { precyzja?: number; skala?: number; bezZnaku?: boolean }): MySqlDoubleBuilderInitial<''>;
} = zOpcjami(double);
export const rzeczywista: typeof real & {
  <TName extends string>(nazwa: TName, opcje?: { precyzja?: number; skala?: number; bezZnaku?: boolean }): MySqlRealBuilderInitial<TName>;
  (opcje?: { precyzja?: number; skala?: number; bezZnaku?: boolean }): MySqlRealBuilderInitial<''>;
} = zOpcjami(real);
export const binarna: typeof binary & {
  <TName extends string>(nazwa: TName, opcje?: { długość?: number }): MySqlBinaryBuilderInitial<TName>;
  (opcje?: { długość?: number }): MySqlBinaryBuilderInitial<''>;
} = zOpcjami(binary);
export const binarnaZmienna: typeof varbinary & {
  <TName extends string>(nazwa: TName, opcje: { długość: number }): MySqlVarBinaryBuilderInitial<TName>;
  (opcje: { długość: number }): MySqlVarBinaryBuilderInitial<''>;
} = zOpcjami(varbinary);

type Kolumny = [AnyMySqlColumn, ...AnyMySqlColumn[]];
export const kluczZłożony: typeof primaryKey & ((opcje: { nazwa?: string; kolumny: Kolumny }) => PrimaryKeyBuilder) = zOpcjami(primaryKey);
export const kluczObcy: typeof foreignKey & ((opcje: { nazwa?: string; kolumny: Kolumny; kolumnyObce: Kolumny }) => ForeignKeyBuilder) = zOpcjami(foreignKey);
/** Własny typ kolumny; definicję można podać jako `typDanych`, `doSterownika`, `zeSterownika`. */
export const typWłasny: typeof customType & (<T extends CustomTypeValues = CustomTypeValues>(definicja: Przełożone<CustomTypeParams<T>, typeof OPCJE>) => ReturnType<typeof customType<T>>) = zOpcjami(customType);

/** Tabele i kolumny SQLite. Działa z każdym sterownikiem SQLite z drizzle-orm. */
import './metody.js';
import './pola.js';
import {
  blob,
  customType,
  foreignKey,
  integer,
  numeric,
  primaryKey,
  text,
} from 'drizzle-orm/sqlite-core';
import type {
  AnySQLiteColumn,
  CustomTypeParams,
  CustomTypeValues,
  ForeignKeyBuilder,
  PrimaryKeyBuilder,
  SQLiteBigIntBuilderInitial,
  SQLiteBlobBufferBuilderInitial,
  SQLiteBlobJsonBuilderInitial,
  SQLiteBooleanBuilderInitial,
  SQLiteIntegerBuilderInitial,
  SQLiteNumericBigIntBuilderInitial,
  SQLiteNumericBuilderInitial,
  SQLiteNumericNumberBuilderInitial,
  SQLiteTextBuilderInitial,
  SQLiteTextJsonBuilderInitial,
  SQLiteTimestampBuilderInitial,
} from 'drizzle-orm/sqlite-core';
import type { Equal } from 'drizzle-orm';
import type { Writable, Or } from 'drizzle-orm/utils';
import type { Przełożone } from '@polishts/klucze';
import { zOpcjami, type OPCJE } from './opcje.js';

export {
  sqliteTable as tabela,
  sqliteTableCreator as twórcaTabel,
  sqliteView as widok,
  real as rzeczywista,
  unique as unikalne,
  index as indeks,
  uniqueIndex as indeksUnikalny,
  check as sprawdzenie,
  alias as aliasTabeli,
  getTableConfig as pobierzKonfiguracjęTabeli,
  getViewConfig as pobierzKonfiguracjęWidoku,
  withReplicas as zReplikami,
} from 'drizzle-orm/sqlite-core';
// `view` to ta sama funkcja co `sqliteView`, a `int` co `integer`.
// @tłumaczy view int
export {
  unionAll as uniaWszystkich,
  union as unia,
  intersect as przecięcie,
  except as różnicaZbiorów,
} from 'drizzle-orm/sqlite-core';

// Funkcje poniżej przyjmują te same argumenty co oryginały, a opcje także pod polskimi kluczami.
// @tłumaczy blob customType foreignKey integer numeric primaryKey text
export const tekst: typeof text & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined, TMode extends 'text' | 'json' = 'text'>(nazwa: TName, opcje?: { tryb?: TMode; wyliczenie?: T | Writable<T>; długość?: L }): Equal<TMode, 'json'> extends true ? SQLiteTextJsonBuilderInitial<TName> : SQLiteTextBuilderInitial<TName, Writable<T>, L>;
  <U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined, TMode extends 'text' | 'json' = 'text'>(opcje?: { tryb?: TMode; wyliczenie?: T | Writable<T>; długość?: L }): Equal<TMode, 'json'> extends true ? SQLiteTextJsonBuilderInitial<''> : SQLiteTextBuilderInitial<'', Writable<T>, L>;
} = zOpcjami(text);
export const całkowita: typeof integer & {
  <TName extends string, TMode extends 'number' | 'timestamp' | 'timestamp_ms' | 'boolean'>(nazwa: TName, opcje?: { tryb?: TMode }): Or<Equal<TMode, 'timestamp'>, Equal<TMode, 'timestamp_ms'>> extends true ? SQLiteTimestampBuilderInitial<TName> : Equal<TMode, 'boolean'> extends true ? SQLiteBooleanBuilderInitial<TName> : SQLiteIntegerBuilderInitial<TName>;
  <TMode extends 'number' | 'timestamp' | 'timestamp_ms' | 'boolean'>(opcje?: { tryb?: TMode }): Or<Equal<TMode, 'timestamp'>, Equal<TMode, 'timestamp_ms'>> extends true ? SQLiteTimestampBuilderInitial<''> : Equal<TMode, 'boolean'> extends true ? SQLiteBooleanBuilderInitial<''> : SQLiteIntegerBuilderInitial<''>;
} = zOpcjami(integer);
export const binarna: typeof blob & {
  <TName extends string, TMode extends 'buffer' | 'json' | 'bigint' = 'json'>(nazwa: TName, opcje?: { tryb?: TMode }): Equal<TMode, 'bigint'> extends true ? SQLiteBigIntBuilderInitial<TName> : Equal<TMode, 'buffer'> extends true ? SQLiteBlobBufferBuilderInitial<TName> : SQLiteBlobJsonBuilderInitial<TName>;
  <TMode extends 'buffer' | 'json' | 'bigint' = 'json'>(opcje?: { tryb?: TMode }): Equal<TMode, 'bigint'> extends true ? SQLiteBigIntBuilderInitial<''> : Equal<TMode, 'buffer'> extends true ? SQLiteBlobBufferBuilderInitial<''> : SQLiteBlobJsonBuilderInitial<''>;
} = zOpcjami(blob);
export const numeryczna: typeof numeric & {
  <TName extends string, TMode extends 'string' | 'number' | 'bigint'>(nazwa: TName, opcje?: { tryb?: TMode }): Equal<TMode, 'number'> extends true ? SQLiteNumericNumberBuilderInitial<TName> : Equal<TMode, 'bigint'> extends true ? SQLiteNumericBigIntBuilderInitial<TName> : SQLiteNumericBuilderInitial<TName>;
  <TMode extends 'string' | 'number' | 'bigint'>(opcje?: { tryb?: TMode }): Equal<TMode, 'number'> extends true ? SQLiteNumericNumberBuilderInitial<''> : Equal<TMode, 'bigint'> extends true ? SQLiteNumericBigIntBuilderInitial<''> : SQLiteNumericBuilderInitial<''>;
} = zOpcjami(numeric);

type Kolumny = [AnySQLiteColumn, ...AnySQLiteColumn[]];
export const kluczZłożony: typeof primaryKey & ((opcje: { nazwa?: string; kolumny: Kolumny }) => PrimaryKeyBuilder) = zOpcjami(primaryKey);
export const kluczObcy: typeof foreignKey & ((opcje: { nazwa?: string; kolumny: Kolumny; kolumnyObce: Kolumny }) => ForeignKeyBuilder) = zOpcjami(foreignKey);
/** Własny typ kolumny; definicję można podać jako `typDanych`, `doSterownika`, `zeSterownika`. */
export const typWłasny: typeof customType & (<T extends CustomTypeValues = CustomTypeValues>(definicja: Przełożone<CustomTypeParams<T>, typeof OPCJE>) => ReturnType<typeof customType<T>>) = zOpcjami(customType);

/** Tabele i kolumny SQLite. Działa z każdym sterownikiem SQLite z drizzle-orm. */
import './metody.js';
import './pola.js';
import type { BaseSQLiteDatabase, SQLiteWithReplicas } from 'drizzle-orm/sqlite-core';
import { getTableConfig, getViewConfig, withReplicas } from 'drizzle-orm/sqlite-core';
import { konfiguracjaTabeli, konfiguracjaWidoku, zReplikami as repliki, type KonfiguracjaWidokuPoPolsku } from './obiekty-dialektow.js';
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

// Konfiguracje i repliki oddają zwykłe obiekty, więc dostają polskie pola przy wywołaniu.
// @tłumaczy getTableConfig getViewConfig withReplicas
export const pobierzKonfiguracjęTabeli = konfiguracjaTabeli(getTableConfig);
export const pobierzKonfiguracjęWidoku = konfiguracjaWidoku(getViewConfig) as <N extends string, I extends boolean = boolean>(widok: Parameters<typeof getViewConfig<N, I>>[0]) => KonfiguracjaWidokuPoPolsku<ReturnType<typeof getViewConfig<N, I>>>;
/** `withReplicas`; obok angielskich nazw ma `wybierz`, `dodaj`, `transakcja`, `$główna` i `$repliki`. */
export const zReplikami = repliki(withReplicas) as <Q extends BaseSQLiteDatabase<any, any, any, any>>(
  główna: Q,
  repliki: [Q, ...Q[]],
  wybierzReplikę?: (repliki: Q[]) => Q,
) => SQLiteWithReplicas<Q> & { readonly $główna: Q; readonly $repliki: Q[] };

export {
  extractUsedTable as wyodrębnijUżytąTabelę,
  uniqueKeyName as nazwaKluczaUnikalnego,
} from 'drizzle-orm/sqlite-core';

// Klasy dialektu: te same obiekty co w drizzle-orm, więc `instanceof` działa z oboma nazwami.
export {
  CheckBuilder as BudowniczySprawdzenia,
  Check as Sprawdzenie,
  SQLiteBigIntBuilder as BudowniczyKolumnyDużejLiczbySQLite,
  SQLiteBigInt as KolumnaDużejLiczbySQLite,
  SQLiteBlobJsonBuilder as BudowniczyKolumnyBinarnejJsonSQLite,
  SQLiteBlobJson as KolumnaBinarnaJsonSQLite,
  SQLiteBlobBufferBuilder as BudowniczyKolumnyBinarnejBuforaSQLite,
  SQLiteBlobBuffer as KolumnaBinarnaBuforaSQLite,
  SQLiteColumnBuilder as BudowniczyKolumnySQLite,
  SQLiteColumn as KolumnaSQLite,
  SQLiteCustomColumnBuilder as BudowniczyKolumnyWłasnejSQLite,
  SQLiteCustomColumn as KolumnaWłasnaSQLite,
  SQLiteBaseIntegerBuilder as BudowniczyKolumnyBazowejCałkowitejSQLite,
  SQLiteBaseInteger as KolumnaBazowaCałkowitaSQLite,
  SQLiteIntegerBuilder as BudowniczyKolumnyCałkowitejSQLite,
  SQLiteInteger as KolumnaCałkowitaSQLite,
  SQLiteTimestampBuilder as BudowniczyKolumnyZnacznikaCzasuSQLite,
  SQLiteTimestamp as KolumnaZnacznikaCzasuSQLite,
  SQLiteBooleanBuilder as BudowniczyKolumnyLogicznejSQLite,
  SQLiteBoolean as KolumnaLogicznaSQLite,
  SQLiteNumericBuilder as BudowniczyKolumnyNumerycznejSQLite,
  SQLiteNumeric as KolumnaNumerycznaSQLite,
  SQLiteNumericNumberBuilder as BudowniczyKolumnyNumerycznejJakoLiczbaSQLite,
  SQLiteNumericNumber as KolumnaNumerycznaJakoLiczbaSQLite,
  SQLiteNumericBigIntBuilder as BudowniczyKolumnyNumerycznejJakoDużaLiczbaSQLite,
  SQLiteNumericBigInt as KolumnaNumerycznaJakoDużaLiczbaSQLite,
  SQLiteRealBuilder as BudowniczyKolumnyRzeczywistejSQLite,
  SQLiteReal as KolumnaRzeczywistaSQLite,
  SQLiteTextBuilder as BudowniczyKolumnyTekstowejSQLite,
  SQLiteText as KolumnaTekstowaSQLite,
  SQLiteTextJsonBuilder as BudowniczyKolumnyTekstowejJsonSQLite,
  SQLiteTextJson as KolumnaTekstowaJsonSQLite,
  BaseSQLiteDatabase as BazowaBazaDanychSQLite,
  SQLiteDialect as DialektSQLite,
  SQLiteSyncDialect as SynchronicznyDialektSQLite,
  SQLiteAsyncDialect as AsynchronicznyDialektSQLite,
  ForeignKeyBuilder as BudowniczyKluczaObcego,
  ForeignKey as KluczObcy,
  IndexBuilderOn as BudowniczyKolumnIndeksu,
  IndexBuilder as BudowniczyIndeksu,
  Index as Indeks,
  PrimaryKeyBuilder as BudowniczyKluczaGłównego,
  PrimaryKey as KluczGłówny,
  SQLiteDeleteBase as BazaKasowaniaSQLite,
  SQLiteInsertBuilder as BudowniczyWstawianiaSQLite,
  SQLiteInsertBase as BazaWstawianiaSQLite,
  QueryBuilder as BudowniczyZapytań,
  SQLiteSelectBuilder as BudowniczyWyboruSQLite,
  SQLiteSelectQueryBuilderBase as BazaBudowniczegoZapytaniaWyboruSQLite,
  SQLiteSelectBase as BazaWyboruSQLite,
  SQLiteUpdateBuilder as BudowniczyPoprawianiaSQLite,
  SQLiteUpdateBase as BazaPoprawianiaSQLite,
  ExecuteResultSync as SynchronicznyWynikWykonania,
  SQLitePreparedQuery as PrzygotowaneZapytanieSQLite,
  SQLiteSession as SesjaSQLite,
  SQLiteTransaction as TransakcjaSQLite,
  SQLiteTable as TabelaSQLite,
  UniqueConstraintBuilder as BudowniczyOgraniczeniaUnikalności,
  UniqueOnConstraintBuilder as BudowniczyKolumnOgraniczeniaUnikalności,
  UniqueConstraint as OgraniczenieUnikalności,
  ViewBuilderCore as RdzeńBudowniczegoWidoku,
  ViewBuilder as BudowniczyWidoku,
  ManualViewBuilder as RęcznyBudowniczyWidoku,
  SQLiteView as WidokSQLite,
} from 'drizzle-orm/sqlite-core';
export type * from './typy-sqlite.js';

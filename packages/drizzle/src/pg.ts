/** Tabele i kolumny PostgreSQL. Działa z każdym sterownikiem PostgreSQL z drizzle-orm. */
import './metody.js';
import './pola.js';
import {
  bigint,
  bigserial,
  bit as bitAngielskie,
  char,
  customType,
  date,
  decimal,
  foreignKey,
  geometry,
  halfvec,
  interval,
  line,
  numeric,
  pgPolicy,
  pgRole,
  pgSequence,
  point,
  primaryKey,
  sparsevec,
  text,
  time,
  timestamp,
  varchar,
  vector,
} from 'drizzle-orm/pg-core';
import type {
  AnyPgColumn,
  CustomTypeParams,
  CustomTypeValues,
  ForeignKeyBuilder,
  IntervalConfig,
  PgBigInt53BuilderInitial,
  PgBigInt64BuilderInitial,
  PgBigSerial53BuilderInitial,
  PgBigSerial64BuilderInitial,
  PgBinaryVectorBuilderInitial,
  PgCharBuilderInitial,
  PgDateBuilderInitial,
  PgDateStringBuilderInitial,
  PgGeometryBuilderInitial,
  PgGeometryObjectBuilderInitial,
  PgHalfVectorBuilderInitial,
  PgIntervalBuilderInitial,
  PgLineABCBuilderInitial,
  PgLineBuilderInitial,
  PgNumericBigIntBuilderInitial,
  PgNumericBuilderInitial,
  PgNumericNumberBuilderInitial,
  PgPointObjectBuilderInitial,
  PgPointTupleBuilderInitial,
  PgSparseVectorBuilderInitial,
  PgTextBuilderInitial,
  PgTimeBuilderInitial,
  PgTimestampBuilderInitial,
  PgTimestampStringBuilderInitial,
  PgVarcharBuilderInitial,
  PgVectorBuilderInitial,
  Precision,
  PrimaryKeyBuilder,
} from 'drizzle-orm/pg-core';
import type { Equal } from 'drizzle-orm';
import type { Writable } from 'drizzle-orm/utils';
import type { Przełożone } from '@polishts/klucze';
import { zOpcjami, type OPCJE } from './opcje.js';

export {
  pgTable as tabela,
  pgTableCreator as twórcaTabel,
  pgEnum as wyliczenieBazy,
  pgSchema as schematBazy,
  pgView as widok,
  pgMaterializedView as widokZmaterializowany,
  getMaterializedViewConfig as pobierzKonfiguracjęWidokuZmaterializowanego,
  serial as autonumer,
  smallserial as małyAutonumer,
  integer as całkowita,
  smallint as małaCałkowita,
  boolean as kolumnaLogiczna,
  real as rzeczywista,
  doublePrecision as podwójnaPrecyzja,
  json,
  jsonb,
  uuid,
  inet,
  cidr,
  macaddr,
  macaddr8,
  unique as unikalne,
  index as indeks,
  uniqueIndex as indeksUnikalny,
  check as sprawdzenie,
  alias as aliasTabeli,
  getTableConfig as pobierzKonfiguracjęTabeli,
  getViewConfig as pobierzKonfiguracjęWidoku,
  withReplicas as zReplikami,
} from 'drizzle-orm/pg-core';
export {
  unionAll as uniaWszystkich,
  union as unia,
  intersect as przecięcie,
  except as różnicaZbiorów,
} from 'drizzle-orm/pg-core';

// Funkcje poniżej przyjmują te same argumenty co oryginały, a opcje także pod polskimi kluczami.
// @tłumaczy bigint bigserial bit char customType date decimal foreignKey geometry halfvec interval line numeric pgPolicy pgRole pgSequence point primaryKey sparsevec text time timestamp varchar vector
export const tekst: typeof text & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T> }): PgTextBuilderInitial<TName, Writable<T>>;
  <U extends string, T extends Readonly<[U, ...U[]]>>(opcje?: { wyliczenie?: T | Writable<T> }): PgTextBuilderInitial<'', Writable<T>>;
} = zOpcjami(text);
export const tekstOgraniczony: typeof varchar & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T>; długość?: L }): PgVarcharBuilderInitial<TName, Writable<T>, L>;
  <U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(opcje?: { wyliczenie?: T | Writable<T>; długość?: L }): PgVarcharBuilderInitial<'', Writable<T>, L>;
} = zOpcjami(varchar);
export const znaki: typeof char & {
  <TName extends string, U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(nazwa: TName, opcje?: { wyliczenie?: T | Writable<T>; długość?: L }): PgCharBuilderInitial<TName, Writable<T>, L>;
  <U extends string, T extends Readonly<[U, ...U[]]>, L extends number | undefined>(opcje?: { wyliczenie?: T | Writable<T>; długość?: L }): PgCharBuilderInitial<'', Writable<T>, L>;
} = zOpcjami(char);
export const numeryczna: typeof numeric & {
  <TName extends string, TMode extends 'string' | 'number' | 'bigint'>(nazwa: TName, opcje?: { tryb?: TMode; precyzja?: number; skala?: number }): Equal<TMode, 'number'> extends true ? PgNumericNumberBuilderInitial<TName> : Equal<TMode, 'bigint'> extends true ? PgNumericBigIntBuilderInitial<TName> : PgNumericBuilderInitial<TName>;
  <TMode extends 'string' | 'number' | 'bigint'>(opcje?: { tryb?: TMode; precyzja?: number; skala?: number }): Equal<TMode, 'number'> extends true ? PgNumericNumberBuilderInitial<''> : Equal<TMode, 'bigint'> extends true ? PgNumericBigIntBuilderInitial<''> : PgNumericBuilderInitial<''>;
} = zOpcjami(numeric);
export const dziesiętna: typeof decimal & {
  <TName extends string, TMode extends 'string' | 'number' | 'bigint'>(nazwa: TName, opcje?: { tryb?: TMode; precyzja?: number; skala?: number }): Equal<TMode, 'number'> extends true ? PgNumericNumberBuilderInitial<TName> : Equal<TMode, 'bigint'> extends true ? PgNumericBigIntBuilderInitial<TName> : PgNumericBuilderInitial<TName>;
  <TMode extends 'string' | 'number' | 'bigint'>(opcje?: { tryb?: TMode; precyzja?: number; skala?: number }): Equal<TMode, 'number'> extends true ? PgNumericNumberBuilderInitial<''> : Equal<TMode, 'bigint'> extends true ? PgNumericBigIntBuilderInitial<''> : PgNumericBuilderInitial<''>;
} = zOpcjami(decimal);
export const znacznikCzasu: typeof timestamp & {
  <TName extends string, TMode extends 'date' | 'string'>(nazwa: TName, opcje?: { tryb?: TMode; precyzja?: Precision; zeStrefą?: boolean }): Equal<TMode, 'string'> extends true ? PgTimestampStringBuilderInitial<TName> : PgTimestampBuilderInitial<TName>;
  <TMode extends 'date' | 'string'>(opcje?: { tryb?: TMode; precyzja?: Precision; zeStrefą?: boolean }): Equal<TMode, 'string'> extends true ? PgTimestampStringBuilderInitial<''> : PgTimestampBuilderInitial<''>;
} = zOpcjami(timestamp);
export const czas: typeof time & {
  <TName extends string>(nazwa: TName, opcje?: { precyzja?: Precision; zeStrefą?: boolean }): PgTimeBuilderInitial<TName>;
  (opcje?: { precyzja?: Precision; zeStrefą?: boolean }): PgTimeBuilderInitial<''>;
} = zOpcjami(time);
export const data: typeof date & {
  <TName extends string, TMode extends 'date' | 'string'>(nazwa: TName, opcje?: { tryb?: TMode }): Equal<TMode, 'date'> extends true ? PgDateBuilderInitial<TName> : PgDateStringBuilderInitial<TName>;
  <TMode extends 'date' | 'string'>(opcje?: { tryb?: TMode }): Equal<TMode, 'date'> extends true ? PgDateBuilderInitial<''> : PgDateStringBuilderInitial<''>;
} = zOpcjami(date);
export const dużaCałkowita: typeof bigint & {
  <TName extends string, TMode extends 'number' | 'bigint'>(nazwa: TName, opcje: { tryb?: TMode }): TMode extends 'number' ? PgBigInt53BuilderInitial<TName> : PgBigInt64BuilderInitial<TName>;
  <TMode extends 'number' | 'bigint'>(opcje: { tryb?: TMode }): TMode extends 'number' ? PgBigInt53BuilderInitial<''> : PgBigInt64BuilderInitial<''>;
} = zOpcjami(bigint);
export const dużyAutonumer: typeof bigserial & {
  <TName extends string, TMode extends 'number' | 'bigint'>(nazwa: TName, opcje: { tryb?: TMode }): TMode extends 'number' ? PgBigSerial53BuilderInitial<TName> : PgBigSerial64BuilderInitial<TName>;
  <TMode extends 'number' | 'bigint'>(opcje: { tryb?: TMode }): TMode extends 'number' ? PgBigSerial53BuilderInitial<''> : PgBigSerial64BuilderInitial<''>;
} = zOpcjami(bigserial);
export const przedziałCzasu: typeof interval & {
  <TName extends string>(nazwa: TName, opcje?: { pola?: IntervalConfig['fields']; precyzja?: IntervalConfig['precision'] }): PgIntervalBuilderInitial<TName>;
  (opcje?: { pola?: IntervalConfig['fields']; precyzja?: IntervalConfig['precision'] }): PgIntervalBuilderInitial<''>;
} = zOpcjami(interval);
export const wektor: typeof vector & {
  <TName extends string, D extends number>(nazwa: TName, opcje: { wymiary: D }): PgVectorBuilderInitial<TName, D>;
  <D extends number>(opcje: { wymiary: D }): PgVectorBuilderInitial<'', D>;
} = zOpcjami(vector);
export const półwektor: typeof halfvec & {
  <TName extends string, D extends number>(nazwa: TName, opcje: { wymiary: D }): PgHalfVectorBuilderInitial<TName, D>;
  <D extends number>(opcje: { wymiary: D }): PgHalfVectorBuilderInitial<'', D>;
} = zOpcjami(halfvec);
export const wektorRzadki: typeof sparsevec & {
  <TName extends string>(nazwa: TName, opcje: { wymiary: number }): PgSparseVectorBuilderInitial<TName>;
  (opcje: { wymiary: number }): PgSparseVectorBuilderInitial<''>;
} = zOpcjami(sparsevec);
export const bit: typeof bitAngielskie & {
  <TName extends string, D extends number>(nazwa: TName, opcje: { wymiary: D }): PgBinaryVectorBuilderInitial<TName, D>;
  <D extends number>(opcje: { wymiary: D }): PgBinaryVectorBuilderInitial<'', D>;
} = zOpcjami(bitAngielskie);
export const punkt: typeof point & {
  <TName extends string, TMode extends 'tuple' | 'xy'>(nazwa: TName, opcje?: { tryb?: TMode }): Equal<TMode, 'xy'> extends true ? PgPointObjectBuilderInitial<TName> : PgPointTupleBuilderInitial<TName>;
  <TMode extends 'tuple' | 'xy'>(opcje?: { tryb?: TMode }): Equal<TMode, 'xy'> extends true ? PgPointObjectBuilderInitial<''> : PgPointTupleBuilderInitial<''>;
} = zOpcjami(point);
export const prosta: typeof line & {
  <TName extends string, TMode extends 'tuple' | 'abc'>(nazwa: TName, opcje?: { tryb?: TMode }): Equal<TMode, 'abc'> extends true ? PgLineABCBuilderInitial<TName> : PgLineBuilderInitial<TName>;
  <TMode extends 'tuple' | 'abc'>(opcje?: { tryb?: TMode }): Equal<TMode, 'abc'> extends true ? PgLineABCBuilderInitial<''> : PgLineBuilderInitial<''>;
} = zOpcjami(line);
export const geometria: typeof geometry & {
  <TName extends string, TMode extends 'tuple' | 'xy'>(nazwa: TName, opcje?: { tryb?: TMode; typ?: 'point'; srid?: number }): Equal<TMode, 'xy'> extends true ? PgGeometryObjectBuilderInitial<TName> : PgGeometryBuilderInitial<TName>;
  <TMode extends 'tuple' | 'xy'>(opcje?: { tryb?: TMode; typ?: 'point'; srid?: number }): Equal<TMode, 'xy'> extends true ? PgGeometryObjectBuilderInitial<''> : PgGeometryBuilderInitial<''>;
} = zOpcjami(geometry);

type Kolumny = [AnyPgColumn, ...AnyPgColumn[]];
export const kluczZłożony: typeof primaryKey & ((opcje: { nazwa?: string; kolumny: Kolumny }) => PrimaryKeyBuilder) = zOpcjami(primaryKey);
export const kluczObcy: typeof foreignKey & ((opcje: { nazwa?: string; kolumny: Kolumny; kolumnyObce: Kolumny }) => ForeignKeyBuilder) = zOpcjami(foreignKey);
/** Własny typ kolumny; definicję można podać jako `typDanych`, `doSterownika`, `zeSterownika`. */
export const typWłasny: typeof customType & (<T extends CustomTypeValues = CustomTypeValues>(definicja: Przełożone<CustomTypeParams<T>, typeof OPCJE>) => ReturnType<typeof customType<T>>) = zOpcjami(customType);

type Opcje<F extends (...argumenty: any[]) => unknown> = Przełożone<NonNullable<Parameters<F>[1]>, typeof OPCJE>;
export const sekwencja: typeof pgSequence & ((nazwa: string, opcje?: Opcje<typeof pgSequence>) => ReturnType<typeof pgSequence>) = zOpcjami(pgSequence);
export const polityka: typeof pgPolicy & ((nazwa: string, opcje?: Opcje<typeof pgPolicy>) => ReturnType<typeof pgPolicy>) = zOpcjami(pgPolicy);
export const rola: typeof pgRole & ((nazwa: string, opcje?: Opcje<typeof pgRole>) => ReturnType<typeof pgRole>) = zOpcjami(pgRole);

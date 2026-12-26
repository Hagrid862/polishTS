/** Tabele i kolumny PostgreSQL. Działa z każdym sterownikiem PostgreSQL z drizzle-orm. */
import './metody.js';
import './pola.js';
import type { PgDatabase, PgWithReplicas } from 'drizzle-orm/pg-core';
import { getTableConfig, getViewConfig, withReplicas, getMaterializedViewConfig } from 'drizzle-orm/pg-core';
import { konfiguracjaTabeli, konfiguracjaWidoku, zReplikami as repliki, type KonfiguracjaWidokuPoPolsku } from './obiekty-dialektow.js';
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

// Konfiguracje i repliki oddają zwykłe obiekty, więc dostają polskie pola przy wywołaniu.
// @tłumaczy getTableConfig getViewConfig withReplicas getMaterializedViewConfig
export const pobierzKonfiguracjęTabeli = konfiguracjaTabeli(getTableConfig);
export const pobierzKonfiguracjęWidoku = konfiguracjaWidoku(getViewConfig) as <N extends string, I extends boolean = boolean>(widok: Parameters<typeof getViewConfig<N, I>>[0]) => KonfiguracjaWidokuPoPolsku<ReturnType<typeof getViewConfig<N, I>>>;
export const pobierzKonfiguracjęWidokuZmaterializowanego = konfiguracjaWidoku(getMaterializedViewConfig) as <N extends string, I extends boolean = boolean>(widok: Parameters<typeof getMaterializedViewConfig<N, I>>[0]) => KonfiguracjaWidokuPoPolsku<ReturnType<typeof getMaterializedViewConfig<N, I>>>;
/** `withReplicas`; obok angielskich nazw ma `wybierz`, `dodaj`, `transakcja`, `$główna` i `$repliki`. */
export const zReplikami = repliki(withReplicas) as <Q extends PgDatabase<any, any, any>>(
  główna: Q,
  repliki: [Q, ...Q[]],
  wybierzReplikę?: (repliki: Q[]) => Q,
) => PgWithReplicas<Q> & { readonly $główna: Q; readonly $repliki: Q[] };

export {
  extractUsedTable as wyodrębnijUżytąTabelę,
  uniqueKeyName as nazwaKluczaUnikalnego,
  intersectAll as przecięcieWszystkich,
  exceptAll as różnicaZbiorówWszystkich,
  isPgEnum as czyWyliczeniePg,
  isPgSchema as czySchematPg,
  isPgSequence as czySekwencjaPg,
  isPgView as czyWidokPg,
  isPgMaterializedView as czyWidokZmaterializowanyPg,
  parsePgArray as parsujTablicęPg,
  parsePgNestedArray as parsujZagnieżdżonąTablicęPg,
  makePgArray as utwórzTablicęPg,
  PgViewConfig as SymbolKonfiguracjiWidokuPg,
  PgMaterializedViewConfig as SymbolKonfiguracjiWidokuZmaterializowanegoPg,
} from 'drizzle-orm/pg-core';

// Klasy dialektu: te same obiekty co w drizzle-orm, więc `instanceof` działa z oboma nazwami.
export {
  CheckBuilder as BudowniczySprawdzenia,
  Check as Sprawdzenie,
  PgBigInt53Builder as BudowniczyKolumnyDużejLiczby53Pg,
  PgBigInt53 as KolumnaDużejLiczby53Pg,
  PgBigInt64Builder as BudowniczyKolumnyDużejLiczby64Pg,
  PgBigInt64 as KolumnaDużejLiczby64Pg,
  PgBigSerial53Builder as BudowniczyKolumnyDużegoLicznika53Pg,
  PgBigSerial53 as KolumnaDużegoLicznika53Pg,
  PgBigSerial64Builder as BudowniczyKolumnyDużegoLicznika64Pg,
  PgBigSerial64 as KolumnaDużegoLicznika64Pg,
  PgBooleanBuilder as BudowniczyKolumnyLogicznejPg,
  PgBoolean as KolumnaLogicznaPg,
  PgCharBuilder as BudowniczyKolumnyZnakowejPg,
  PgChar as KolumnaZnakowaPg,
  PgCidrBuilder as BudowniczyKolumnyCidrPg,
  PgCidr as KolumnaCidrPg,
  PgColumnBuilder as BudowniczyKolumnyPg,
  PgColumn as KolumnaPg,
  ExtraConfigColumn as KolumnaDodatkowejKonfiguracji,
  IndexedColumn as KolumnaZIndeksu,
  PgArrayBuilder as BudowniczyKolumnyTablicowejPg,
  PgArray as KolumnaTablicowaPg,
  PgCustomColumnBuilder as BudowniczyKolumnyWłasnejPg,
  PgCustomColumn as KolumnaWłasnaPg,
  PgDateBuilder as BudowniczyKolumnyDatyPg,
  PgDate as KolumnaDatyPg,
  PgDateStringBuilder as BudowniczyKolumnyDatyJakoCiąguPg,
  PgDateString as KolumnaDatyJakoCiąguPg,
  PgDoublePrecisionBuilder as BudowniczyKolumnyPodwójnejPrecyzjiPg,
  PgDoublePrecision as KolumnaPodwójnejPrecyzjiPg,
  PgEnumObjectColumnBuilder as BudowniczyKolumnyWyliczeniaZObiektuPg,
  PgEnumObjectColumn as KolumnaWyliczeniaZObiektuPg,
  PgEnumColumnBuilder as BudowniczyKolumnyWyliczeniaPg,
  PgEnumColumn as KolumnaWyliczeniaPg,
  PgInetBuilder as BudowniczyKolumnyAdresuSieciowegoPg,
  PgInet as KolumnaAdresuSieciowegoPg,
  PgIntColumnBaseBuilder as BudowniczyKolumnyBazowejCałkowitejPg,
  PgIntegerBuilder as BudowniczyKolumnyCałkowitejPg,
  PgInteger as KolumnaCałkowitaPg,
  PgIntervalBuilder as BudowniczyKolumnyPrzedziałuPg,
  PgInterval as KolumnaPrzedziałuPg,
  PgJsonBuilder as BudowniczyKolumnyJsonPg,
  PgJson as KolumnaJsonPg,
  PgJsonbBuilder as BudowniczyKolumnyJsonbPg,
  PgJsonb as KolumnaJsonbPg,
  PgLineBuilder as BudowniczyKolumnyProstejPg,
  PgLineTuple as KolumnaProstejJakoKrotkaPg,
  PgLineABCBuilder as BudowniczyKolumnyProstejABCPg,
  PgLineABC as KolumnaProstejABCPg,
  PgMacaddrBuilder as BudowniczyKolumnyAdresuMacPg,
  PgMacaddr as KolumnaAdresuMacPg,
  PgMacaddr8Builder as BudowniczyKolumnyAdresuMac8Pg,
  PgMacaddr8 as KolumnaAdresuMac8Pg,
  PgNumericBuilder as BudowniczyKolumnyNumerycznejPg,
  PgNumeric as KolumnaNumerycznaPg,
  PgNumericNumberBuilder as BudowniczyKolumnyNumerycznejJakoLiczbaPg,
  PgNumericNumber as KolumnaNumerycznaJakoLiczbaPg,
  PgNumericBigIntBuilder as BudowniczyKolumnyNumerycznejJakoDużaLiczbaPg,
  PgNumericBigInt as KolumnaNumerycznaJakoDużaLiczbaPg,
  PgPointTupleBuilder as BudowniczyKolumnyPunktuJakoKrotkaPg,
  PgPointTuple as KolumnaPunktuJakoKrotkaPg,
  PgPointObjectBuilder as BudowniczyKolumnyPunktuJakoObiektPg,
  PgPointObject as KolumnaPunktuJakoObiektPg,
  PgGeometryBuilder as BudowniczyKolumnyGeometriiPg,
  PgGeometry as KolumnaGeometriiPg,
  PgGeometryObjectBuilder as BudowniczyKolumnyGeometriiJakoObiektPg,
  PgGeometryObject as KolumnaGeometriiJakoObiektPg,
  PgRealBuilder as BudowniczyKolumnyRzeczywistejPg,
  PgReal as KolumnaRzeczywistaPg,
  PgSerialBuilder as BudowniczyKolumnyLicznikaPg,
  PgSerial as KolumnaLicznikaPg,
  PgSmallIntBuilder as BudowniczyKolumnyMałejLiczbyPg,
  PgSmallInt as KolumnaMałejLiczbyPg,
  PgSmallSerialBuilder as BudowniczyKolumnyMałegoLicznikaPg,
  PgSmallSerial as KolumnaMałegoLicznikaPg,
  PgTextBuilder as BudowniczyKolumnyTekstowejPg,
  PgText as KolumnaTekstowaPg,
  PgTimeBuilder as BudowniczyKolumnyCzasuPg,
  PgTime as KolumnaCzasuPg,
  PgTimestampBuilder as BudowniczyKolumnyZnacznikaCzasuPg,
  PgTimestamp as KolumnaZnacznikaCzasuPg,
  PgTimestampStringBuilder as BudowniczyKolumnyZnacznikaCzasuJakoCiąguPg,
  PgTimestampString as KolumnaZnacznikaCzasuJakoCiąguPg,
  PgUUIDBuilder as BudowniczyKolumnyUUIDPg,
  PgUUID as KolumnaUUIDPg,
  PgVarcharBuilder as BudowniczyKolumnyZmiennoznakowejVarcharPg,
  PgVarchar as KolumnaZmiennoznakowaVarcharPg,
  PgBinaryVectorBuilder as BudowniczyKolumnyWektoraBinarnegoPg,
  PgBinaryVector as KolumnaWektoraBinarnegoPg,
  PgHalfVectorBuilder as BudowniczyKolumnyWektoraPołówkowegoPg,
  PgHalfVector as KolumnaWektoraPołówkowegoPg,
  PgSparseVectorBuilder as BudowniczyKolumnyWektoraRzadkiegoPg,
  PgSparseVector as KolumnaWektoraRzadkiegoPg,
  PgVectorBuilder as BudowniczyKolumnyWektoraPg,
  PgVector as KolumnaWektoraPg,
  PgDatabase as BazaDanychPg,
  PgDialect as DialektPg,
  ForeignKeyBuilder as BudowniczyKluczaObcego,
  ForeignKey as KluczObcy,
  IndexBuilderOn as BudowniczyKolumnIndeksu,
  IndexBuilder as BudowniczyIndeksu,
  Index as Indeks,
  PgPolicy as PolitykaDostępuPg,
  PrimaryKeyBuilder as BudowniczyKluczaGłównego,
  PrimaryKey as KluczGłówny,
  PgDeleteBase as BazaKasowaniaPg,
  PgInsertBuilder as BudowniczyWstawianiaPg,
  PgInsertBase as BazaWstawianiaPg,
  QueryBuilder as BudowniczyZapytań,
  PgRefreshMaterializedView as OdświeżenieWidokuZmaterializowanegoPg,
  PgSelectBuilder as BudowniczyWyboruPg,
  PgSelectQueryBuilderBase as BazaBudowniczegoZapytaniaWyboruPg,
  PgSelectBase as BazaWyboruPg,
  PgUpdateBuilder as BudowniczyPoprawianiaPg,
  PgUpdateBase as BazaPoprawianiaPg,
  PgRole as RolaPg,
  PgSchema as SchematPg,
  PgSequence as SekwencjaPg,
  PgPreparedQuery as PrzygotowaneZapytaniePg,
  PgSession as SesjaPg,
  PgTransaction as TransakcjaPg,
  PgTable as TabelaPg,
  UniqueConstraintBuilder as BudowniczyOgraniczeniaUnikalności,
  UniqueOnConstraintBuilder as BudowniczyKolumnOgraniczeniaUnikalności,
  UniqueConstraint as OgraniczenieUnikalności,
  DefaultViewBuilderCore as DomyślnyRdzeńBudowniczegoWidoku,
  ViewBuilder as BudowniczyWidoku,
  ManualViewBuilder as RęcznyBudowniczyWidoku,
  MaterializedViewBuilderCore as RdzeńBudowniczegoWidokuZmaterializowanego,
  MaterializedViewBuilder as BudowniczyWidokuZmaterializowanego,
  ManualMaterializedViewBuilder as RęcznyBudowniczyWidokuZmaterializowanego,
  PgView as WidokPg,
  PgMaterializedView as WidokZmaterializowanyPg,
} from 'drizzle-orm/pg-core';
export type * from './typy-pg.js';

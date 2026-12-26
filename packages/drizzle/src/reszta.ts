/** Pozostałe operatory i funkcje drizzle-orm. */
export {
  aliasedTable as tabelaZAliasem,
  aliasedTableColumn as kolumnaTabeliZAliasem,
  arrayContained as tablicaZawartaW,
  arrayContains as tablicaZawiera,
  arrayOverlaps as tabliceMająWspólne,
  avgDistinct as średniaRóżnych,
  sumDistinct as sumaRóżnych,
  cosineDistance as odległośćKosinusowa,
  hammingDistance as odległośćHamminga,
  innerProduct as iloczynSkalarny,
  jaccardDistance as odległośćJaccarda,
  l1Distance as odległośćL1,
  l2Distance as odległośćL2,
  notBetween as pozaPrzedziałem,
  notLike as niePasuje,
  notIlike as niePasujeBezWielkości,
  getTableColumns as pobierzKolumnyTabeli,
  getTableName as pobierzNazwęTabeli,
  getTableUniqueName as pobierzUnikalnąNazwęTabeli,
  getViewName as pobierzNazwęWidoku,
  getViewSelectedFields as pobierzPolaWidoku,
  isTable as czyTabela,
  isView as czyWidok,
  is as czyRodzaju,
  isConfig as czyKonfiguracja,
  isSQLWrapper as czyOpakowanieSql,
  param as parametrSql,
  placeholder as miejsceNaWartość,
  fillPlaceholders as wypełnijMiejsca,
  createMany as utwórzRelacjęDoWielu,
  createOne as utwórzRelacjęDoJednego,
  name as nazwaSql,
  // Wewnętrzne elementy drizzle, potrzebne przy rozszerzaniu biblioteki.
  ViewBaseConfig as KonfiguracjaBazowaWidoku,
  aliasedRelation as relacjaZAliasem,
  bindIfParam as zwiążJeśliParametr,
  createTableRelationsHelpers as utwórzPomocnikiRelacjiTabeli,
  entityKind as rodzajEncji,
  extractTablesRelationalConfig as wyodrębnijKonfiguracjęRelacjiTabel,
  hasOwnEntityKind as maWłasnyRodzajEncji,
  haveSameKeys as czyMająTeSameKlucze,
  isDriverValueEncoder as czyKoderWartościSterownika,
  mapColumnsInAliasedSQLToAlias as przypiszAliasKolumnomWSqlZAliasem,
  mapColumnsInSQLToAlias as przypiszAliasKolumnomWSql,
  mapRelationalRow as odwzorujWierszRelacyjny,
  noopDecoder as pustyDekoder,
  noopEncoder as pustyKoder,
  noopMapper as pusteOdwzorowanie,
  normalizeRelation as znormalizujRelację,
  textDecoder as dekoderTekstu,
} from 'drizzle-orm';

// Klasy drizzle-orm: te same obiekty pod polskimi nazwami, więc `instanceof` działa z oboma.
export {
  Column as Kolumna,
  ColumnBuilder as BudowniczyKolumny,
  Table as Tabela,
  View as Widok,
  Subquery as Podzapytanie,
  WithSubquery as PodzapytanieZWyrażeniem,
  QueryPromise as ObietnicaZapytania,
  SQL as ZapytanieSql,
  Name as Nazwa,
  Param as Parametr,
  FakePrimitiveParam as PozornyParametrProsty,
  Placeholder as MiejsceNaWartość,
  StringChunk as FragmentTekstu,
  Relation as Relacja,
  Relations as ZbiórRelacji,
  One as RelacjaDoJednego,
  Many as RelacjaDoWielu,
  DrizzleError as BłądDrizzle,
  DrizzleQueryError as BłądZapytaniaDrizzle,
  TransactionRollbackError as BłądWycofaniaTransakcji,
  ConsoleLogWriter as PisarzKonsoli,
  NoopLogger as DziennikBezczynny,
  ColumnAliasProxyHandler as PośrednikAliasuKolumny,
  TableAliasProxyHandler as PośrednikAliasuTabeli,
  RelationTableAliasProxyHandler as PośrednikAliasuTabeliRelacji,
} from 'drizzle-orm';

import { getOperators, getOrderByOperators } from 'drizzle-orm';
import { spolszcz } from '@polishts/klucze';
import { OPERATORY, type PolskieOperatory } from './konfiguracja.js';

/** `getOperators` i `getOrderByOperators`; operatory mają też polskie nazwy. @tłumaczy getOperators getOrderByOperators */
export const pobierzOperatory = (): ReturnType<typeof getOperators> & PolskieOperatory<ReturnType<typeof getOperators>> =>
  spolszcz(getOperators(), OPERATORY) as ReturnType<typeof getOperators> & PolskieOperatory<ReturnType<typeof getOperators>>;
export const pobierzOperatorySortowania = (): ReturnType<typeof getOrderByOperators> & PolskieOperatory<ReturnType<typeof getOrderByOperators>> =>
  spolszcz(getOrderByOperators(), { rosnąco: 'asc', malejąco: 'desc' }) as ReturnType<typeof getOrderByOperators> & PolskieOperatory<ReturnType<typeof getOrderByOperators>>;

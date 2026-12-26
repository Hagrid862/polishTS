/**
 * drizzle-orm z polskimi nazwami: operatory, agregaty i metody zapytań.
 * Tabele są w `@polishts/drizzle/sqlite`, `@polishts/drizzle/pg` i `@polishts/drizzle/mysql`.
 */
import './metody.js';
import './pola.js';
import type { InferInsertModel, InferSelectModel, Table } from 'drizzle-orm';

export type { Pole, ZPolskimiZapytaniami } from './metody.js';
export { relacje, DziennikDomyślny, type PomocnikiRelacji } from './relacje.js';

/** Typ wiersza odczytanego z tabeli: `Wiersz<typeof autorzy>`. */
export type Wiersz<T extends Table> = InferSelectModel<T>;
/** Typ wiersza do wstawienia. */
export type NowyWiersz<T extends Table> = InferInsertModel<T>;

export {
  eq as równe,
  ne as nierówne,
  gt as większeNiż,
  gte as większeLubRówne,
  lt as mniejszeNiż,
  lte as mniejszeLubRówne,
  and as oraz,
  or as albo,
  not as przeczenie,
  isNull as jestPuste,
  isNotNull as niePuste,
  inArray as wśród,
  notInArray as spoza,
  like as pasuje,
  ilike as pasujeBezWielkości,
  between as pomiędzy,
  exists as istnieje,
  notExists as nieIstnieje,
  asc as rosnąco,
  desc as malejąco,
  count as zlicz,
  countDistinct as zliczRóżne,
  sum as suma,
  avg as średnia,
  min as minimum,
  max as maksimum,
  sql,
} from 'drizzle-orm';
export * from './reszta.js';
export type * from './typy-pl.js';

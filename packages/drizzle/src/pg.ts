/** Tabele i kolumny PostgreSQL. Działa z każdym sterownikiem PostgreSQL z drizzle-orm. */
import './metody.js';
import './pola.js';

export {
  pgTable as tabela,
  pgEnum as wyliczenieBazy,
  serial as autonumer,
  integer as całkowita,
  bigint as dużaCałkowita,
  text as tekst,
  varchar as tekstOgraniczony,
  boolean as kolumnaLogiczna,
  real as rzeczywista,
  numeric as numeryczna,
  timestamp as znacznikCzasu,
  date as data,
  json,
  jsonb,
  uuid,
  primaryKey as kluczZłożony,
  foreignKey as kluczObcy,
  unique as unikalne,
  index as indeks,
  uniqueIndex as indeksUnikalny,
} from 'drizzle-orm/pg-core';

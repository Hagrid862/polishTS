/** Tabele i kolumny SQLite. Działa z każdym sterownikiem SQLite z drizzle-orm. */
import './metody.js';
import './pola.js';

export {
  sqliteTable as tabela,
  integer as całkowita,
  text as tekst,
  real as rzeczywista,
  numeric as numeryczna,
  blob as binarna,
  primaryKey as kluczZłożony,
  foreignKey as kluczObcy,
  unique as unikalne,
  index as indeks,
  uniqueIndex as indeksUnikalny,
} from 'drizzle-orm/sqlite-core';

/**
 * Baza drizzle na wbudowanym `node:sqlite`, bez dodatkowych paczek (przez `drizzle-orm/sqlite-proxy`).
 */
import './metody.js';
import './pola.js';
import type { DatabaseSync, SQLInputValue } from 'node:sqlite';
import type { DrizzleConfig } from 'drizzle-orm';
import { drizzle, type SqliteRemoteDatabase } from 'drizzle-orm/sqlite-proxy';

export function utwórzBazęNodeSqlite<Schemat extends Record<string, unknown> = Record<string, never>>(
  połączenie: DatabaseSync,
  opcje?: DrizzleConfig<Schemat>,
): SqliteRemoteDatabase<Schemat> {
  return drizzle<Schemat>(async (zapytanie, parametry, metoda) => {
    const polecenie = połączenie.prepare(zapytanie);
    const wartości = parametry as SQLInputValue[];
    if (metoda === 'run') {
      polecenie.run(...wartości);
      return { rows: [] };
    }
    // drizzle chce wierszy jako tablic, żeby kolumny o tej samej nazwie się nie nadpisały.
    polecenie.setReturnArrays(true);
    const wiersze: unknown = metoda === 'get' ? polecenie.get(...wartości) : polecenie.all(...wartości);
    return { rows: wiersze as unknown[] };
  }, opcje);
}

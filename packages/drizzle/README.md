# @polishts/drizzle

drizzle-orm z polskimi nazwami: tabele, kolumny, operatory i metody zapytań. To ten sam drizzle, z jego typami i inferencją; angielskie nazwy działają dalej.

```bash
npm install @polishts/drizzle drizzle-orm
```

```ts
importuj { równe, typ Wiersz } z "@polishts/drizzle";
importuj { tabela, tekst, całkowita } z "@polishts/drizzle/sqlite"; // PostgreSQL: /pg
importuj { utwórzBazęNodeSqlite } z "@polishts/drizzle/node-sqlite";
importuj { DatabaseSync } z "node:sqlite";

stała autorzy = tabela("autorzy", {
  id: całkowita("id").kluczGłówny(),
  imie: tekst("imie").wymagana(),
});

stała baza = utwórzBazęNodeSqlite(nowy DatabaseSync("baza.db"));
stała wynik = oczekuj baza.wybierz().z(autorzy).gdzie(równe(autorzy.id, 1));
```

Z innym sterownikiem tworzysz bazę jak zwykle (`drizzle(...)` z `drizzle-orm/node-postgres`, `drizzle-orm/better-sqlite3` itd.); polskie metody są dostępne po zaimportowaniu `@polishts/drizzle`. Migracje to dalej `drizzle-kit`.

| PolishTS | drizzle-orm |
|---|---|
| `tabela`, `całkowita`, `tekst`, `rzeczywista`, `numeryczna`, `binarna` | `sqliteTable`, `integer`, `text`, `real`, `numeric`, `blob` |
| (pg) `autonumer`, `tekstOgraniczony`, `kolumnaLogiczna`, `znacznikCzasu`, `data`, `dużaCałkowita`, `wyliczenieBazy` | `serial`, `varchar`, `boolean`, `timestamp`, `date`, `bigint`, `pgEnum` |
| `kluczZłożony`, `kluczObcy`, `unikalne`, `indeks`, `indeksUnikalny` | `primaryKey`, `foreignKey`, `unique`, `index`, `uniqueIndex` |
| `.wymagana()`, `.domyślnie()`, `.kluczGłówny()`, `.unikalna()`, `.odwołujeSięDo()` | `.notNull()`, `.default()`, `.primaryKey()`, `.unique()`, `.references()` |
| `wybierz`, `wybierzUnikalne`, `dodaj`, `popraw`, `skasuj`, `transakcja`, `zapytanie` | `select`, `selectDistinct`, `insert`, `update`, `delete`, `transaction`, `query` |
| `z`, `gdzie`, `sortuj`, `grupuj`, `mając`, `ogranicz`, `przesuń` | `from`, `where`, `orderBy`, `groupBy`, `having`, `limit`, `offset` |
| `dołączLewo`, `dołączPrawo`, `dołączWewnętrznie`, `dołączPełne`, `unia`, `uniaWszystkich`, `jakoPodzapytanie` | `leftJoin`, `rightJoin`, `innerJoin`, `fullJoin`, `union`, `unionAll`, `as` |
| `wartości`, `ustaw`, `zwracając`, `przyKonflikcieNic`, `przyKonflikciePopraw` | `values`, `set`, `returning`, `onConflictDoNothing`, `onConflictDoUpdate` |
| `wykonaj`, `uruchom`, `wszystkie`, `pobierz`, `przygotuj`, `doSql` | `execute`, `run`, `all`, `get`, `prepare`, `toSQL` |
| `znajdźWiele`, `znajdźPierwszy`, `relacje`, `jeden`, `wiele` (opcje `pola`, `odniesienia`, `nazwaRelacji`) | `findMany`, `findFirst`, `relations`, `one`, `many` (`fields`, `references`, `relationName`) |
| `zWyrażeniami`, `wybierzUnikalneWg`, `wartości`, `zBlokadą`, `wycofaj`, `ustawTransakcję` | `with`, `selectDistinctOn`, `values`, `for`, `rollback`, `setTransaction` |
| `dołączKartezjańsko`, `dołączLewoLateral`, `przecięcie`, `różnicaZbiorów` | `crossJoin`, `leftJoinLateral`, `intersect`, `except` |
| `generowanaZawszeJako`, `tablica`, `domyślnieTeraz`, `domyślnieLosowo` | `generatedAlwaysAs`, `array`, `defaultNow`, `defaultRandom` |
| `na`, `gdzie`, `używając`, `współbieżnie`, `przyKasowaniu`, `przyAktualizacji`, `jako`, `istniejący` | indeksy, klucze obce i widoki: `on`, `where`, `using`, `concurrently`, `onDelete`, `onUpdate`, `as`, `existing` |
| pola kolumn i błędów: `nazwa`, `tabela`, `wymagana`, `typKolumny`, `przyczyna`, `parametry`; `DziennikDomyślny({ pisarz })` | `name`, `table`, `notNull`, `columnType`, `cause`, `params`; `DefaultLogger({ writer })` |
| `równe`, `nierówne`, `większeNiż`, `większeLubRówne`, `mniejszeNiż`, `mniejszeLubRówne` | `eq`, `ne`, `gt`, `gte`, `lt`, `lte` |
| `oraz`, `albo`, `przeczenie`, `jestPuste`, `niePuste`, `wśród`, `spoza` | `and`, `or`, `not`, `isNull`, `isNotNull`, `inArray`, `notInArray` |
| `pasuje`, `pasujeBezWielkości`, `pomiędzy`, `istnieje`, `nieIstnieje`, `rosnąco`, `malejąco` | `like`, `ilike`, `between`, `exists`, `notExists`, `asc`, `desc` |
| `zlicz`, `zliczRóżne`, `suma`, `średnia`, `minimum`, `maksimum` | `count`, `countDistinct`, `sum`, `avg`, `min`, `max` |

Klucze konfiguracji metod (`with`, `where`, `target`, `set`, `autoIncrement`) zostają angielskie; po polsku można pisać opcje `jeden` i `wiele` w `relacje`.

## Ograniczenia i testy

- Testy działają na SQLite w pamięci (`node:sqlite`). PostgreSQL sprawdzono tylko przez generowanie SQL (`drizzle-orm/pg-proxy`), **bez prawdziwego serwera**. Sterowników `better-sqlite3`, `libsql`, `node-postgres` itd. nie testowano.
- MySQL nie ma polskich tabel ani metod budowniczych (poza tymi wspólnymi dla wszystkich zapytań).
- `utwórzBazęNodeSqlite` używa `drizzle-orm/sqlite-proxy` i wymaga Node 22.16 lub nowszego. Transakcja to `begin`/`commit` na jednym połączeniu, więc nie puszczaj równolegle innych zapytań w jej trakcie.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 534 z 588 nazw publicznego API (mierzone: `drizzle-orm`, `sqlite-core SQLiteSelectBuilder`, `sqlite-core SQLiteSelectBase`, `sqlite-core SQLiteInsertBuilder`, `sqlite-core SQLiteInsertBase`, `sqlite-core SQLiteUpdateBuilder`, `sqlite-core SQLiteUpdateBase`, `sqlite-core SQLiteDeleteBase`, `sqlite-core BaseSQLiteDatabase`, `sqlite-core SQLiteTransaction`, `sqlite-core SQLitePreparedQuery`, `sqlite-core SQLiteColumnBuilder`, `sqlite-core QueryBuilder`, `sqlite-core IndexBuilder`, `sqlite-core IndexBuilderOn`, `sqlite-core ForeignKeyBuilder`, `sqlite-core UniqueConstraintBuilder`, `sqlite-core UniqueOnConstraintBuilder`, `sqlite-core ViewBuilder`, `sqlite-core ManualViewBuilder`, `pg-core PgSelectBuilder`, `pg-core PgSelectBase`, `pg-core PgInsertBuilder`, `pg-core PgInsertBase`, `pg-core PgUpdateBuilder`, `pg-core PgUpdateBase`, `pg-core PgDeleteBase`, `pg-core PgDatabase`, `pg-core PgTransaction`, `pg-core PgPreparedQuery`, `pg-core PgColumnBuilder`, `pg-core PgTimestampBuilder`, `pg-core PgUUIDBuilder`, `pg-core PgIntegerBuilder`, `pg-core PgRefreshMaterializedView`, `pg-core QueryBuilder`, `pg-core IndexBuilder`, `pg-core IndexBuilderOn`, `pg-core ForeignKeyBuilder`, `pg-core UniqueConstraintBuilder`, `pg-core UniqueOnConstraintBuilder`, `pg-core ViewBuilder`, `pg-core ManualViewBuilder`, `pg-core MaterializedViewBuilder`, `pg-core ManualMaterializedViewBuilder`, `typy drizzle-orm`, `opcje i wyniki drizzle-orm`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `drizzle-orm` | 78 | 1 | 79 |
| `sqlite-core SQLiteSelectBuilder` | 1 | 0 | 1 |
| `sqlite-core SQLiteSelectBase` | 24 | 3 | 27 |
| `sqlite-core SQLiteInsertBuilder` | 2 | 0 | 2 |
| `sqlite-core SQLiteInsertBase` | 11 | 4 | 15 |
| `sqlite-core SQLiteUpdateBuilder` | 1 | 0 | 1 |
| `sqlite-core SQLiteUpdateBase` | 17 | 4 | 21 |
| `sqlite-core SQLiteDeleteBase` | 12 | 4 | 16 |
| `sqlite-core BaseSQLiteDatabase` | 12 | 0 | 12 |
| `sqlite-core SQLiteTransaction` | 13 | 0 | 13 |
| `sqlite-core SQLitePreparedQuery` | 10 | 0 | 10 |
| `sqlite-core SQLiteColumnBuilder` | 5 | 0 | 5 |
| `sqlite-core QueryBuilder` | 3 | 0 | 3 |
| `sqlite-core IndexBuilder` | 1 | 0 | 1 |
| `sqlite-core IndexBuilderOn` | 1 | 0 | 1 |
| `sqlite-core ForeignKeyBuilder` | 2 | 0 | 2 |
| `sqlite-core UniqueConstraintBuilder` | 0 | 0 | 0 |
| `sqlite-core UniqueOnConstraintBuilder` | 1 | 0 | 1 |
| `sqlite-core ViewBuilder` | 1 | 0 | 1 |
| `sqlite-core ManualViewBuilder` | 2 | 0 | 2 |
| `pg-core PgSelectBuilder` | 1 | 0 | 1 |
| `pg-core PgSelectBase` | 26 | 4 | 30 |
| `pg-core PgInsertBuilder` | 3 | 0 | 3 |
| `pg-core PgInsertBase` | 7 | 4 | 11 |
| `pg-core PgUpdateBuilder` | 2 | 0 | 2 |
| `pg-core PgUpdateBase` | 11 | 4 | 15 |
| `pg-core PgDeleteBase` | 6 | 4 | 10 |
| `pg-core PgDatabase` | 11 | 0 | 11 |
| `pg-core PgTransaction` | 13 | 0 | 13 |
| `pg-core PgPreparedQuery` | 3 | 0 | 3 |
| `pg-core PgColumnBuilder` | 6 | 0 | 6 |
| `pg-core PgTimestampBuilder` | 7 | 0 | 7 |
| `pg-core PgUUIDBuilder` | 7 | 0 | 7 |
| `pg-core PgIntegerBuilder` | 8 | 0 | 8 |
| `pg-core PgRefreshMaterializedView` | 6 | 4 | 10 |
| `pg-core QueryBuilder` | 4 | 0 | 4 |
| `pg-core IndexBuilder` | 3 | 1 | 4 |
| `pg-core IndexBuilderOn` | 3 | 0 | 3 |
| `pg-core ForeignKeyBuilder` | 2 | 0 | 2 |
| `pg-core UniqueConstraintBuilder` | 1 | 0 | 1 |
| `pg-core UniqueOnConstraintBuilder` | 1 | 0 | 1 |
| `pg-core ViewBuilder` | 2 | 0 | 2 |
| `pg-core ManualViewBuilder` | 3 | 0 | 3 |
| `pg-core MaterializedViewBuilder` | 5 | 0 | 5 |
| `pg-core ManualMaterializedViewBuilder` | 6 | 0 | 6 |
| `typy drizzle-orm` | 115 | 0 | 115 |
| `opcje i wyniki drizzle-orm` | 75 | 17 | 92 |

- to samo słowo lub skrót po polsku: `sql`
- wymaga tego protokół języka lub biblioteka szuka tej nazwy sama (`then`; własny dziennik, koder i `SQLWrapper` implementujesz Ty, a drizzle je woła): `then`, `catch`, `finally`, `logQuery`, `write`, `mapFromDriverValue`, `mapToDriverValue`, `shouldOmitSQLParens`
- pola i metody wewnętrzne drizzle (metadane relacji i widoków, aliasowanie, pola `protected`): `alias`, `brand`, `build`, `columns`, `dbName`, `protected`, `replaceOriginalName`, `schema`, `selectedFields`, `tableNamesMap`, `tables`, `tsName`
- MySQL nie ma polskich tabel ani budowniczych. Klucze konfiguracji metod (`target` i `set` w `onConflictDoUpdate`, `with` i `columns` w `findMany`, opcje kolumn i transakcji) zostają po angielsku; po polsku można pisać opcje `jeden` i `wiele` w `relacje`.
<!-- /po-angielsku -->

# @polishts/drizzle

drizzle-orm z polskimi nazwami: tabele, kolumny, operatory i metody zapytań. To ten sam drizzle, z jego typami i inferencją; angielskie nazwy działają dalej.

```bash
npm install @polishts/drizzle drizzle-orm
```

```ts
importuj { równe, typ Wiersz } z "@polishts/drizzle";
importuj { tabela, tekst, całkowita } z "@polishts/drizzle/sqlite"; // PostgreSQL: /pg, MySQL: /mysql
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

## Opcje i konfiguracja po polsku

Przyjmują je polskie funkcje i metody (`tekst`, nie `text`; `przyKonflikciePopraw`, nie `onConflictDoUpdate`). Angielskie klucze też w nich działają.

| Gdzie | PolishTS | drizzle-orm |
|---|---|---|
| opcje kolumn | `tryb`, `długość`, `wyliczenie`, `precyzja`, `skala`, `zeStrefą`, `bezZnaku`, `ułamkiSekund`, `wymiary`, `pola` | `mode`, `length`, `enum`, `precision`, `scale`, `withTimezone`, `unsigned`, `fsp`, `dimensions`, `fields` |
| `kluczZłożony`, `kluczObcy`, `typWłasny` | `kolumny`, `kolumnyObce`, `nazwa`, `typDanych`, `doSterownika`, `zeSterownika` | `columns`, `foreignColumns`, `name`, `dataType`, `toDriver`, `fromDriver` |
| `znajdźWiele`, `znajdźPierwszy` (także w `dołącz`) | `kolumny`, `dołącz`, `gdzie`, `sortuj`, `ogranicz`, `przesuń`, `dodatki` | `columns`, `with`, `where`, `orderBy`, `limit`, `offset`, `extras` |
| `przyKonflikciePopraw`, `przyKonflikcieNic`, `przyPowtórzonymKluczuPopraw` | `cel`, `ustaw`, `gdzie`, `gdzieCel`, `gdzieUstaw` | `target`, `set`, `where`, `targetWhere`, `setWhere` |
| `zBlokadą` | `tylkoDla`, `bezCzekania`, `pomińZablokowane` | `of`, `noWait`, `skipLocked` |
| `transakcja` | `zachowanie`, `poziomIzolacji`, `trybDostępu`, `odraczalna`, `zeSpójnąMigawką` | `behavior`, `isolationLevel`, `accessMode`, `deferrable`, `withConsistentSnapshot` |
| `odwołujeSięDo`, `generowanaZawszeJako`, `kluczGłówny` (SQLite) | `przyKasowaniu`, `przyAktualizacji`, `tryb`, `autoNumeracja`, `przyKonflikcie` | `onDelete`, `onUpdate`, `mode`, `autoIncrement`, `onConflict` |
| `utwórzBazęNodeSqlite` | `schemat`, `dziennik`, `nazewnictwo` | `schema`, `logger`, `casing` |

W `gdzie` i `sortuj` zapytań relacyjnych drugi argument wywołania zwrotnego ma angielskie nazwy (`eq`, `desc`); możesz też użyć zaimportowanych `równe` i `malejąco`.

## MySQL

`@polishts/drizzle/mysql` ma tabelę, kolumny (`tekstOgraniczony`, `całkowita`, `dziesiętna`, `dataICzas`, `wyliczenieBazy`…) i te same metody, a do tego `ignorując`, `przyPowtórzonymKluczuPopraw`, `zAutonumerem`, `przyAktualizacjiTeraz`, `algorytm`, `blokada`, `bezpieczeństwoSql`, `zOpcjąSprawdzania`.

## Ograniczenia i testy

- Testy działają na SQLite w pamięci (`node:sqlite`). PostgreSQL sprawdzono tylko przez generowanie SQL (`drizzle-orm/pg-proxy`), **bez prawdziwego serwera**. Sterowników `better-sqlite3`, `libsql`, `node-postgres` itd. nie testowano.
- MySQL sprawdzono tylko przez generowanie SQL (`drizzle-orm/mysql-proxy`), bez prawdziwego serwera.
- `utwórzBazęNodeSqlite` używa `drizzle-orm/sqlite-proxy` i wymaga Node 22.16 lub nowszego. Transakcja to `begin`/`commit` na jednym połączeniu, więc nie puszczaj równolegle innych zapytań w jej trakcie.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 2103 z 2342 nazw publicznego API (mierzone: `drizzle-orm`, `sqlite-core SQLiteSelectBuilder`, `sqlite-core SQLiteSelectBase`, `sqlite-core SQLiteInsertBuilder`, `sqlite-core SQLiteInsertBase`, `sqlite-core SQLiteUpdateBuilder`, `sqlite-core SQLiteUpdateBase`, `sqlite-core SQLiteDeleteBase`, `sqlite-core BaseSQLiteDatabase`, `sqlite-core SQLiteTransaction`, `sqlite-core SQLitePreparedQuery`, `sqlite-core SQLiteColumnBuilder`, `sqlite-core QueryBuilder`, `sqlite-core IndexBuilder`, `sqlite-core IndexBuilderOn`, `sqlite-core ForeignKeyBuilder`, `sqlite-core UniqueConstraintBuilder`, `sqlite-core UniqueOnConstraintBuilder`, `sqlite-core ViewBuilder`, `sqlite-core ManualViewBuilder`, `pg-core PgSelectBuilder`, `pg-core PgSelectBase`, `pg-core PgInsertBuilder`, `pg-core PgInsertBase`, `pg-core PgUpdateBuilder`, `pg-core PgUpdateBase`, `pg-core PgDeleteBase`, `pg-core PgDatabase`, `pg-core PgTransaction`, `pg-core PgPreparedQuery`, `pg-core PgColumnBuilder`, `pg-core PgTimestampBuilder`, `pg-core PgUUIDBuilder`, `pg-core PgIntegerBuilder`, `pg-core PgRefreshMaterializedView`, `pg-core QueryBuilder`, `pg-core IndexBuilder`, `pg-core IndexBuilderOn`, `pg-core ForeignKeyBuilder`, `pg-core UniqueConstraintBuilder`, `pg-core UniqueOnConstraintBuilder`, `pg-core ViewBuilder`, `pg-core ManualViewBuilder`, `pg-core MaterializedViewBuilder`, `pg-core ManualMaterializedViewBuilder`, `mysql-core MySqlSelectBuilder`, `mysql-core MySqlSelectBase`, `mysql-core MySqlInsertBuilder`, `mysql-core MySqlInsertBase`, `mysql-core MySqlUpdateBuilder`, `mysql-core MySqlUpdateBase`, `mysql-core MySqlDeleteBase`, `mysql-core MySqlDatabase`, `mysql-core MySqlTransaction`, `mysql-core MySqlPreparedQuery`, `mysql-core MySqlColumnBuilder`, `mysql-core MySqlColumnBuilderWithAutoIncrement`, `mysql-core MySqlTimestampBuilder`, `mysql-core MySqlDateTimeBuilder`, `mysql-core QueryBuilder`, `mysql-core IndexBuilder`, `mysql-core IndexBuilderOn`, `mysql-core ForeignKeyBuilder`, `mysql-core UniqueConstraintBuilder`, `mysql-core UniqueOnConstraintBuilder`, `mysql-core ViewBuilder`, `mysql-core ManualViewBuilder`, `drizzle-orm/sqlite-core`, `drizzle-orm/pg-core`, `drizzle-orm/mysql-core`, `typy drizzle-orm`, `typy drizzle-orm/sqlite-core`, `typy drizzle-orm/pg-core`, `typy drizzle-orm/mysql-core`, `opcje i wyniki drizzle-orm`, `opcje i wyniki drizzle-orm/sqlite-core`, `opcje i wyniki drizzle-orm/pg-core`, `opcje i wyniki drizzle-orm/mysql-core`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `drizzle-orm` | 104 | 1 | 105 |
| `sqlite-core SQLiteSelectBuilder` | 1 | 0 | 1 |
| `sqlite-core SQLiteSelectBase` | 26 | 3 | 29 |
| `sqlite-core SQLiteInsertBuilder` | 2 | 0 | 2 |
| `sqlite-core SQLiteInsertBase` | 12 | 4 | 16 |
| `sqlite-core SQLiteUpdateBuilder` | 1 | 0 | 1 |
| `sqlite-core SQLiteUpdateBase` | 18 | 4 | 22 |
| `sqlite-core SQLiteDeleteBase` | 13 | 4 | 17 |
| `sqlite-core BaseSQLiteDatabase` | 15 | 0 | 15 |
| `sqlite-core SQLiteTransaction` | 16 | 0 | 16 |
| `sqlite-core SQLitePreparedQuery` | 10 | 0 | 10 |
| `sqlite-core SQLiteColumnBuilder` | 10 | 0 | 10 |
| `sqlite-core QueryBuilder` | 4 | 0 | 4 |
| `sqlite-core IndexBuilder` | 1 | 0 | 1 |
| `sqlite-core IndexBuilderOn` | 1 | 0 | 1 |
| `sqlite-core ForeignKeyBuilder` | 2 | 0 | 2 |
| `sqlite-core UniqueConstraintBuilder` | 0 | 0 | 0 |
| `sqlite-core UniqueOnConstraintBuilder` | 1 | 0 | 1 |
| `sqlite-core ViewBuilder` | 1 | 0 | 1 |
| `sqlite-core ManualViewBuilder` | 2 | 0 | 2 |
| `pg-core PgSelectBuilder` | 1 | 0 | 1 |
| `pg-core PgSelectBase` | 28 | 4 | 32 |
| `pg-core PgInsertBuilder` | 3 | 0 | 3 |
| `pg-core PgInsertBase` | 8 | 4 | 12 |
| `pg-core PgUpdateBuilder` | 2 | 0 | 2 |
| `pg-core PgUpdateBase` | 12 | 4 | 16 |
| `pg-core PgDeleteBase` | 7 | 4 | 11 |
| `pg-core PgDatabase` | 14 | 0 | 14 |
| `pg-core PgTransaction` | 16 | 0 | 16 |
| `pg-core PgPreparedQuery` | 3 | 0 | 3 |
| `pg-core PgColumnBuilder` | 11 | 0 | 11 |
| `pg-core PgTimestampBuilder` | 12 | 0 | 12 |
| `pg-core PgUUIDBuilder` | 12 | 0 | 12 |
| `pg-core PgIntegerBuilder` | 13 | 0 | 13 |
| `pg-core PgRefreshMaterializedView` | 6 | 4 | 10 |
| `pg-core QueryBuilder` | 5 | 0 | 5 |
| `pg-core IndexBuilder` | 3 | 1 | 4 |
| `pg-core IndexBuilderOn` | 3 | 0 | 3 |
| `pg-core ForeignKeyBuilder` | 2 | 0 | 2 |
| `pg-core UniqueConstraintBuilder` | 1 | 0 | 1 |
| `pg-core UniqueOnConstraintBuilder` | 1 | 0 | 1 |
| `pg-core ViewBuilder` | 2 | 0 | 2 |
| `pg-core ManualViewBuilder` | 3 | 0 | 3 |
| `pg-core MaterializedViewBuilder` | 5 | 0 | 5 |
| `pg-core ManualMaterializedViewBuilder` | 6 | 0 | 6 |
| `mysql-core MySqlSelectBuilder` | 1 | 0 | 1 |
| `mysql-core MySqlSelectBase` | 27 | 4 | 31 |
| `mysql-core MySqlInsertBuilder` | 3 | 0 | 3 |
| `mysql-core MySqlInsertBase` | 7 | 5 | 12 |
| `mysql-core MySqlUpdateBuilder` | 1 | 0 | 1 |
| `mysql-core MySqlUpdateBase` | 8 | 5 | 13 |
| `mysql-core MySqlDeleteBase` | 7 | 4 | 11 |
| `mysql-core MySqlDatabase` | 12 | 0 | 12 |
| `mysql-core MySqlTransaction` | 13 | 0 | 13 |
| `mysql-core MySqlPreparedQuery` | 1 | 1 | 2 |
| `mysql-core MySqlColumnBuilder` | 10 | 0 | 10 |
| `mysql-core MySqlColumnBuilderWithAutoIncrement` | 11 | 0 | 11 |
| `mysql-core MySqlTimestampBuilder` | 12 | 0 | 12 |
| `mysql-core MySqlDateTimeBuilder` | 10 | 0 | 10 |
| `mysql-core QueryBuilder` | 4 | 0 | 4 |
| `mysql-core IndexBuilder` | 3 | 1 | 4 |
| `mysql-core IndexBuilderOn` | 1 | 0 | 1 |
| `mysql-core ForeignKeyBuilder` | 2 | 0 | 2 |
| `mysql-core UniqueConstraintBuilder` | 0 | 0 | 0 |
| `mysql-core UniqueOnConstraintBuilder` | 1 | 0 | 1 |
| `mysql-core ViewBuilder` | 4 | 0 | 4 |
| `mysql-core ManualViewBuilder` | 5 | 0 | 5 |
| `drizzle-orm/sqlite-core` | 91 | 0 | 91 |
| `drizzle-orm/pg-core` | 197 | 7 | 204 |
| `drizzle-orm/mysql-core` | 152 | 1 | 153 |
| `typy drizzle-orm` | 116 | 0 | 116 |
| `typy drizzle-orm/sqlite-core` | 113 | 0 | 113 |
| `typy drizzle-orm/pg-core` | 167 | 0 | 167 |
| `typy drizzle-orm/mysql-core` | 145 | 0 | 145 |
| `opcje i wyniki drizzle-orm` | 87 | 14 | 101 |
| `opcje i wyniki drizzle-orm/sqlite-core` | 124 | 51 | 175 |
| `opcje i wyniki drizzle-orm/pg-core` | 204 | 54 | 258 |
| `opcje i wyniki drizzle-orm/mysql-core` | 145 | 55 | 200 |

- to samo słowo lub skrót po polsku: `sql`
- wymaga tego protokół języka lub biblioteka szuka tej nazwy sama (`then`; własny dziennik, koder i `SQLWrapper` implementujesz Ty, a drizzle je woła): `then`, `catch`, `finally`, `logQuery`, `write`, `mapFromDriverValue`, `mapToDriverValue`, `shouldOmitSQLParens`
- pola i metody wewnętrzne drizzle (metadane relacji i widoków, aliasowanie, pola `protected`): `brand`, `$brand`, `$relationBrand`, `$columns`, `$MySqlViewBrand`, `build`, `dbName`, `protected`, `replaceOriginalName`, `tableNamesMap`, `tsName`
- to samo słowo lub skrót po polsku: `iterator`
- nazwa typu danych SQL, pisana tak samo po polsku: `cidr`, `inet`, `json`, `jsonb`, `macaddr`, `macaddr8`, `uuid`
- to samo słowo lub skrót po polsku: `srid`
- metody dialektów i sesji, które drizzle woła sam przy budowaniu i wykonywaniu zapytań (`sqlToQuery` ma polską nazwę `naZapytanie`): `buildDeleteQuery`, `buildFromTable`, `buildIndex`, `buildInsertQuery`, `buildJoins`, `buildLimit`, `buildOrderBy`, `buildRefreshMaterializedViewQuery`, `buildRelationalQuery`, `buildRelationalQueryWithoutLateralSubqueries`, `buildRelationalQueryWithoutPK`, `buildSelectQuery`, `buildSelection`, `buildSetOperationQuery`, `buildSetOperations`, `buildUpdateQuery`, `buildUpdateSet`, `buildWithCTE`, `escapeName`, `escapeParam`, `escapeString`, `migrate`, `prepareTyping`, `prepareQuery`, `prepareOneTimeQuery`, `getSetTransactionSQL`, `getStartTransactionSQL`
- pola prywatne i chronione budowniczych, sesji i kolumn własnych oraz konfiguracja przekazywana między konstruktorami (Ty podajesz ją funkcjami budowniczych): `authToken`, `baseBuilder`, `cacheConfig`, `createJoin`, `createSetOperator`, `customTypeParams`, `dialect`, `dialectConfig`, `distinct`, `executeMethod`, `fieldConfig`, `foreignKeyConfigs`, `fullSchema`, `getDialect`, `intervalConfig`, `isPartialSelect`, `joinsNotNullableMap`, `mapFrom`, `mapTo`, `mysqlConfig`, `nestedIndex`, `overridingSystemValue_`, `pgConfig`, `queryMetadata`, `resultKind`, `session`, `shouldIgnore`, `sqlName`, `tableName`, `usedTables`, `withList`
- Polskie klucze konfiguracji i opcji kolumn przyjmują polskie funkcje i metody (`tekst`, `przyKonflikciePopraw`, `znajdźWiele`, `transakcja`), nie ich angielskie odpowiedniki. Wartości (`'cascade'`, `'immediate'`) i nazwy z bazy zostają. Klasy, funkcje i typy z modułów `sqlite-core`, `pg-core` i `mysql-core` mają polskie nazwy w tych samych modułach.
<!-- /po-angielsku -->

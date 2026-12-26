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
| `znajdźWiele`, `znajdźPierwszy`, `relacje` | `findMany`, `findFirst`, `relations` |
| `równe`, `nierówne`, `większeNiż`, `większeLubRówne`, `mniejszeNiż`, `mniejszeLubRówne` | `eq`, `ne`, `gt`, `gte`, `lt`, `lte` |
| `oraz`, `albo`, `przeczenie`, `jestPuste`, `niePuste`, `wśród`, `spoza` | `and`, `or`, `not`, `isNull`, `isNotNull`, `inArray`, `notInArray` |
| `pasuje`, `pasujeBezWielkości`, `pomiędzy`, `istnieje`, `nieIstnieje`, `rosnąco`, `malejąco` | `like`, `ilike`, `between`, `exists`, `notExists`, `asc`, `desc` |
| `zlicz`, `zliczRóżne`, `suma`, `średnia`, `minimum`, `maksimum` | `count`, `countDistinct`, `sum`, `avg`, `min`, `max` |

Klucze konfiguracji (`with`, `where`, `target`, `set`, `autoIncrement`) zostają angielskie.

## Ograniczenia i testy

- Testy działają na SQLite w pamięci (`node:sqlite`). PostgreSQL sprawdzono tylko przez generowanie SQL (`drizzle-orm/pg-proxy`), **bez prawdziwego serwera**. Sterowników `better-sqlite3`, `libsql`, `node-postgres` itd. nie testowano.
- MySQL nie ma polskich tabel ani metod budowniczych (poza tymi wspólnymi dla wszystkich zapytań).
- `utwórzBazęNodeSqlite` używa `drizzle-orm/sqlite-proxy` i wymaga Node 22.16 lub nowszego. Transakcja to `begin`/`commit` na jednym połączeniu, więc nie puszczaj równolegle innych zapytań w jej trakcie.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 174 z 194 nazw publicznego API (mierzone: `drizzle-orm`, `typy drizzle-orm`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `drizzle-orm` | 59 | 20 | 79 |
| `typy drizzle-orm` | 115 | 0 | 115 |

- to samo słowo lub skrót po polsku: `sql`
- wewnętrzne elementy biblioteki, nie do użytku w aplikacji: `ViewBaseConfig`, `aliasedRelation`, `bindIfParam`, `createTableRelationsHelpers`, `entityKind`, `extractTablesRelationalConfig`, `getOperators`, `getOrderByOperators`, `hasOwnEntityKind`, `haveSameKeys`, `isDriverValueEncoder`, `mapColumnsInAliasedSQLToAlias`, `mapColumnsInSQLToAlias`, `mapRelationalRow`, `noopDecoder`, `noopEncoder`, `noopMapper`, `normalizeRelation`, `textDecoder`
- Metody budowniczych (`src/metody.ts`) nie są mierzone; MySQL nie ma polskich tabel. Klucze konfiguracji (`with`, `target`, `set`) zostają.
<!-- /po-angielsku -->

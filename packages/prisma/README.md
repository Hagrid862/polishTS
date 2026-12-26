# @polishts/prisma

Prisma Client z polskimi nazwami operacji. Klienta nadal generuje Prisma z Twojego schematu; ta paczka nakłada nazwy na gotowy obiekt. Argumenty zapytań mają polskie klucze, typy wyników zawężają się jak w Prismie, a angielskie nazwy działają dalej.

```bash
npm install @polishts/prisma @prisma/client@6
npm install -D prisma@6
npx prisma generate
```

```ts
importuj { PrismaClient } z "@prisma/client";
importuj { spolszcz, czyNaruszaUnikalność } z "@polishts/prisma";

stała baza = spolszcz(nowy PrismaClient());

stała ludzie = oczekuj baza.user.znajdźWiele({ gdzie: { email: { kończySięNa: ".pl" } }, wybierz: { id: prawda } });
oczekuj baza.transakcja(asynchroniczna (transakcja) => {
  oczekuj transakcja.user.utwórz({ dane: { email: "ola@example.com" } });
});
oczekuj baza.rozłącz();
```

Nazwy modeli i pól zostają takie jak w schemacie. Po `$extends` spolszcz wynik: `spolszcz(prisma.$extends(...))`.

| PolishTS | Prisma |
|---|---|
| `znajdźUnikalny`, `pobierzUnikalny` | `findUnique`, `findUniqueOrThrow` |
| `znajdźPierwszy`, `pobierzPierwszy`, `znajdźWiele` | `findFirst`, `findFirstOrThrow`, `findMany` |
| `utwórz`, `utwórzWiele`, `utwórzWieleIZwróć` | `create`, `createMany`, `createManyAndReturn` |
| `popraw`, `poprawWiele`, `poprawWieleIZwróć`, `poprawLubUtwórz` | `update`, `updateMany`, `updateManyAndReturn`, `upsert` |
| `skasuj`, `skasujWiele` | `delete`, `deleteMany` |
| `zlicz`, `agreguj`, `grupuj` | `count`, `aggregate`, `groupBy` |
| `połącz`, `rozłącz`, `transakcja`, `gdy` | `$connect`, `$disconnect`, `$transaction`, `$on` |
| `zapytanieSurowe`, `wykonajSurowe` (i warianty `...Niebezpieczne`) | `$queryRaw`, `$executeRaw` (`...Unsafe`) |
| `BłądZapytaniaPrismy`, `BłądWalidacjiPrismy`, `BłądPołączeniaPrismy` | `PrismaClientKnownRequestError`, `PrismaClientValidationError`, `PrismaClientInitializationError` |
| `czyNaruszaUnikalność`, `czyBrakRekordu`, `czyNaruszaKluczObcy` | kody `P2002`, `P2025`, `P2003` |

## Argumenty po polsku

Działają z polskimi nazwami operacji (`znajdźWiele`, nie `findMany`).

| PolishTS | Prisma |
|---|---|
| `gdzie`, `dane`, `wybierz`, `dołącz`, `pomiń`, `uporządkuj` | `where`, `data`, `select`, `include`, `omit`, `orderBy` |
| `weź`, `przeskocz`, `kursor`, `bezPowtórzeń` | `take`, `skip`, `cursor`, `distinct` |
| `utwórz`, `popraw` (w `poprawLubUtwórz`), `według`, `mając` | `create`, `update`, `by`, `having` |
| `oraz`, `lub`, `przeczenie` | `AND`, `OR`, `NOT` |
| `równy`, `nie`, `wśród`, `nieWśród` | `equals`, `not`, `in`, `notIn` |
| `mniejszeNiż`, `mniejszeLubRówne`, `większeNiż`, `większeLubRówne` | `lt`, `lte`, `gt`, `gte` |
| `zawiera`, `zaczynaSięOd`, `kończySięNa`, `tryb`, `szukaj` | `contains`, `startsWith`, `endsWith`, `mode`, `search` |
| `którykolwiek`, `każdy`, `żaden`, `jest`, `nieJest` | `some`, `every`, `none`, `is`, `isNot` |
| `ma`, `maWszystkie`, `maKtórykolwiek`, `czyPusty` | `has`, `hasEvery`, `hasSome`, `isEmpty` |
| `ścieżka`, `ciągZawiera`, `tablicaZawiera` (i `...ZaczynaSięOd`, `...KończySięNa`) | `path`, `string_contains`, `array_contains` |
| `ustaw`, `zwiększ`, `zmniejsz`, `pomnóż`, `podziel`, `dodajNaKoniec` | `set`, `increment`, `decrement`, `multiply`, `divide`, `push` |
| `utwórzWiele`, `połącz`, `połączLubUtwórz`, `rozłącz`, `skasuj`, `skasujWiele`, `poprawWiele`, `poprawLubUtwórz` | `createMany`, `connect`, `connectOrCreate`, `disconnect`, `delete`, `deleteMany`, `updateMany`, `upsert` |
| `kierunek`, `puste`, `pomińPowtórzone`, `strategiaWczytywania` | `sort`, `nulls`, `skipDuplicates`, `relationLoadStrategy` |
| `_zlicz`, `_suma`, `_średnia`, `_minimum`, `_maksimum`, `_wszystko` | `_count`, `_sum`, `_avg`, `_min`, `_max`, `_all` |
| `_trafność` z `pola`, `szukaj`, `kierunek` | `_relevance` z `fields`, `search`, `sort` |
| wynik `.liczba` (`utwórzWiele`, `skasujWiele`…) | `.count` |
| opcje `transakcja`: `maksymalneOczekiwanie`, `limitCzasu`, `poziomIzolacji` | `maxWait`, `timeout`, `isolationLevel` |
| zdarzenie `gdy`: `zapytanie`, `parametry`, `czasTrwania`, `cel`, `sygnaturaCzasowa`, `komunikat` | `query`, `params`, `duration`, `target`, `timestamp`, `message` |
| błąd: `kod`, `metadane`, `wersjaKlienta`, `kodBłędu` | `code`, `meta`, `clientVersion`, `errorCode` |

Zasady:

- Nazwa pola z Twojego schematu ma pierwszeństwo: pole `dane` albo `tryb` zostaje polem.
- Wartości (`'asc'`, `'insensitive'`, zawartość JSON) zostają bez zmian.
- Łańcuch relacji (`.posts()`) działa po argumentach angielskich albo bez argumentów, nie po polskich.
- `findRaw` i `aggregateRaw` (MongoDB) przyjmują angielskie klucze: to surowe zapytania bazy.
- Gdy argumenty nie pasują do typu, kompilator wskazuje błędny klucz (`never`) albo zgłasza „argumenty nie pasują do schematu”.

## Ograniczenia i testy

Klient generowany do własnego katalogu (`output` w `schema.prisma`) ma własną kopię klas błędów: nie rozpoznają go `instanceof BłądZapytaniaPrismy` ani `czyNaruszaUnikalność`, a jego błędy nie mają polskich nazw pól.

Testy pakietu używają atrapy klienta i klas błędów z obu wersji modułu Prismy, ESM i CommonJS.

Argumenty po polsku (typy i zapytania) sprawdzono też na kliencie wygenerowanym przez `prisma-client-js` 6.19.3 z SQLite.

Osobno sprawdzono klienta wygenerowanego przez `prisma-client-js` 6.19.3 z PostgreSQL 17.12. Test objął typy i wyniki `select` oraz `include`, oba warianty transakcji, wycofanie zmian, zapytanie surowe, `$extends` i kody błędów P2002, P2003 oraz P2025.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 259 z 260 nazw publicznego API (mierzone: `Operation`, `PrismaClient`, `błędy`, `argumenty zapytań`, `opcje i pola klienta`, `typy @prisma/client/runtime/library`, `opcje i wyniki @prisma/client/runtime/library`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Operation` | 24 | 0 | 24 |
| `PrismaClient` | 6 | 1 | 7 |
| `błędy` | 5 | 0 | 5 |
| `argumenty zapytań` | 72 | 0 | 72 |
| `opcje i pola klienta` | 14 | 0 | 14 |
| `typy @prisma/client/runtime/library` | 138 | 0 | 138 |
| `opcje i wyniki @prisma/client/runtime/library` | 0 | 0 | 0 |

- nazwy nie ma ani w czasie działania, ani w typach (middleware usunięty z Prismy; użyj `rozszerz`): `$use`
- Nazwy modeli i pól pochodzą z Twojego schematu. Surowe zapytania (`findRaw`, `aggregateRaw`, `$runCommandRaw`) przyjmują klucze bazy danych, więc te zostają.
<!-- /po-angielsku -->

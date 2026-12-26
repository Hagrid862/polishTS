# @polishts/prisma

Prisma Client z polskimi nazwami operacji. Klienta nadal generuje Prisma z Twojego schematu; ta paczka nakłada nazwy na gotowy obiekt. Typy argumentów i wyników (z `select`/`include`) są te same, a angielskie nazwy działają dalej.

```bash
npm install @polishts/prisma @prisma/client@6
npm install -D prisma@6
npx prisma generate
```

```ts
importuj { PrismaClient } z "@prisma/client";
importuj { spolszcz, czyNaruszaUnikalność } z "@polishts/prisma";

stała baza = spolszcz(nowy PrismaClient());

stała ludzie = oczekuj baza.user.znajdźWiele({ where: { email: { endsWith: ".pl" } }, select: { id: prawda } });
oczekuj baza.transakcja(asynchroniczna (transakcja) => {
  oczekuj transakcja.user.utwórz({ data: { email: "ola@example.com" } });
});
oczekuj baza.rozłącz();
```

Nazwy modeli i argumenty (`where`, `data`, `select`, `include`, `orderBy`) zostają takie jak w schemacie i Prismie. Po `$extends` spolszcz wynik: `spolszcz(prisma.$extends(...))`.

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

## Ograniczenia i testy

Testy pakietu używają atrapy klienta i klas błędów z obu wersji modułu Prismy, ESM i CommonJS.

Osobno sprawdzono klienta wygenerowanego przez `prisma-client-js` 6.19.3 z PostgreSQL 17.12. Test objął typy i wyniki `select` oraz `include`, oba warianty transakcji, wycofanie zmian, zapytanie surowe, `$extends` i kody błędów P2002, P2003 oraz P2025.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 173 z 174 nazw publicznego API (mierzone: `Operation`, `PrismaClient`, `błędy`, `typy @prisma/client/runtime/library`, `opcje i wyniki @prisma/client/runtime/library`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Operation` | 24 | 0 | 24 |
| `PrismaClient` | 6 | 1 | 7 |
| `błędy` | 5 | 0 | 5 |
| `typy @prisma/client/runtime/library` | 138 | 0 | 138 |
| `opcje i wyniki @prisma/client/runtime/library` | 0 | 0 | 0 |

- nazwy nie ma ani w czasie działania, ani w typach (middleware usunięty z Prismy; użyj `rozszerz`): `$use`
- Argumenty zapytań i pola wyników (`where`, `data`, `select`, `include`, `orderBy`) zostają: to typy wygenerowane z Twojego schematu.
<!-- /po-angielsku -->

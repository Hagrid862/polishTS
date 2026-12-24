# @polishts/prisma

Prisma Client z polskimi nazwami operacji. Klienta nadal generuje Prisma z Twojego schematu; ta paczka nakłada nazwy na gotowy obiekt. Typy argumentów i wyników (z `select`/`include`) są te same, a angielskie nazwy działają dalej.

```bash
npm install @polishts/prisma @prisma/client
npm install -D prisma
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

**Nie testowano z wygenerowanym klientem ani z prawdziwą bazą.** Testy używają atrapy z klientem w pamięci o podobnych, uproszczonych typach generycznych. Niesprawdzone są więc typy z `prisma generate`, `$extends`, zapytania surowe i zachowanie transakcji w bazie.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

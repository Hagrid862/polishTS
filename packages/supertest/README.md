# @polishts/supertest

Testy HTTP z Supertest i polskim łańcuchem żądań.

```ts
importuj { żądanie, sesja } z "@polishts/supertest";

stała odpowiedź = oczekuj żądanie(aplikacja)
  .dodaj("/osoby")
  .żeton("abc")
  .wyślij({ imie: "Jan" })
  .sprawdźStatus(201)
  .sprawdźNagłówek("content-type", /json/);

odpowiedź.treść; // { imie: "Jan" }
```

`żądanie` przyjmuje aplikację Express (także z `@polishts/express`), `http.Server` albo adres URL. `sesja` zachowuje ciasteczka między żądaniami. Żądanie jest wysyłane dopiero po `oczekuj`.

| PolishTS | Supertest |
|---|---|
| `pobierz`, `dodaj`, `zastąp`, `popraw`, `skasuj` | `get`, `post`, `put`, `patch`, `delete` |
| `sprawdźNagłówki`, `opcje` | `head`, `options` |
| `nagłówek`, `nagłówki`, `zapytanie`, `wyślij` | `set`, `set`, `query`, `send` |
| `typ`, `akceptuj`, `żeton`, `logowanie` | `type`, `accept`, `auth` |
| `pole`, `plik`, `limitCzasu`, `przekierowania` | `field`, `attach`, `timeout`, `redirects` |
| `sprawdźStatus`, `sprawdźNagłówek`, `sprawdźTreść`, `sprawdź` | `expect` |

Odpowiedź ma pola `status`, `treść`, `tekst`, `nagłówki`, `nagłówek()` i `oryginał`.
Działa z `@polishts/jest`, `@polishts/vitest` i `node:test`.

## Komunikaty po polsku

Nieudane sprawdzenia (`sprawdźStatus`, `sprawdźNagłówek`, `sprawdźTreść`) zgłaszane są po polsku, np. `oczekiwano statusu 404 "Not Found", otrzymano 200 "OK"`. Nazwy statusów HTTP i błędy sieci zostają po angielsku.

Pola `app`, `req` i `res` żądania to `aplikacja`, `żądanie` i `odpowiedź`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 49 z 59 nazw publicznego API (mierzone: `Test`, `typy supertest`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Test` | 42 | 7 | 49 |
| `typy supertest` | 7 | 3 | 10 |

- to samo słowo lub skrót po polsku: `agent`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `http2`, `pfx`
- wymaga tego protokół języka (Promise, `toJSON`): `then`, `catch`, `finally`, `toJSON`
- Teksty statusów HTTP i błędy sieci zostają po angielsku.
<!-- /po-angielsku -->

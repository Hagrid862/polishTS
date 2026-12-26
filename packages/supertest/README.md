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

Są też pozostałe metody HTTP (`kopiuj`, `scal`, `śledź`, `wyczyśćPamięć` itd.), a `sesja` ma dodatkowo `na`, `raz` i `magazynCiasteczek`.

Odpowiedź ma pola `status`, `treść`, `tekst`, `nagłówki`, `nagłówek()` i `oryginał` oraz po polsku pola superagenta: `kodStatusu`, `klasaStatusu`, `błąd`, `błądKlienta`, `błądSerwera`, `nieZnaleziono`, `zabronione`, `nieuwierzytelnione`, `błędneŻądanie`, `zaakceptowane`, `brakTreści`, `nieDoPrzyjęcia`, `przekierowanie`, `informacja`, `zestawZnaków`, `odnośniki`, `pliki`, `żądanie`.

## Opcje po polsku

| Metoda | Klucze |
|---|---|
| `pole(n, w, opcje)`, `plik(p, f, opcje)` | `typTreści`, `nazwaPliku`, `pełnaŚcieżkaPliku`, `nagłówek`, `znanaDługość` |
| `logowanie(u, h, opcje)` | `typ` |
| `limitCzasu(opcje)` | `termin` (`deadline`), `odpowiedź` (`response`) |
| `pfx({ pfx, hasłoKlucza })` | `passphrase` |

Działa z `@polishts/jest`, `@polishts/vitest` i `node:test`.

## Komunikaty po polsku

Nieudane sprawdzenia (`sprawdźStatus`, `sprawdźNagłówek`, `sprawdźTreść`) zgłaszane są po polsku, np. `oczekiwano statusu 404 "Not Found", otrzymano 200 "OK"`. Nazwy statusów HTTP i błędy sieci zostają po angielsku.

Pola `app`, `req` i `res` żądania to `aplikacja`, `żądanie` i `odpowiedź`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 139 z 187 nazw publicznego API (mierzone: `Test`, `typy supertest`, `opcje i wyniki supertest`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Test` | 42 | 7 | 49 |
| `typy supertest` | 7 | 3 | 10 |
| `opcje i wyniki supertest` | 90 | 38 | 128 |

- to samo słowo lub skrót po polsku: `agent`, `status`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `http2`, `pfx`
- wymaga tego protokół języka (Promise, `toJSON`): `then`, `catch`, `finally`, `toJSON`
- są tylko w typach superagenta: metod HTTP zapisanych wielkimi literami nie ma w czasie działania: `ACL`, `BIND`, `CHECKOUT`, `CONNECT`, `COPY`, `DELETE`, `GET`, `HEAD`, `LINK`, `LOCK`, `M-SEARCH`, `MERGE`, `MKACTIVITY`, `MKCALENDAR`, `MKCOL`, `MOVE`, `NOTIFY`, `OPTIONS`, `PATCH`, `POST`, `PROPFIND`, `PROPPATCH`, `PURGE`, `PUT`, `REBIND`, `REPORT`, `SEARCH`, `SOURCE`, `SUBSCRIBE`, `TRACE`, `UNBIND`, `UNLINK`, `UNLOCK`, `UNSUBSCRIBE`
- jest tylko w typach: w Node odpowiedź nie ma tego pola (to pole przeglądarkowe): `xhr`
- jest tylko w typach: w Node superagent pomija ten koder i zawsze koduje base64 (działa tylko w przeglądarce): `encoder`
- Teksty statusów HTTP i błędy sieci zostają po angielsku.
<!-- /po-angielsku -->

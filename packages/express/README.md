# @polishts/express

Express 5 z polskimi nazwami. Pod spodem to zwykły Express, więc każde middleware działa.

```ts
importuj { utwórzAplikację, parsujJson } z "@polishts/express";

stała aplikacja = utwórzAplikację();
aplikacja.użyj(parsujJson());
aplikacja.pobierz("/osoby/:imie", (żądanie, odpowiedź) => odpowiedź.wyślij(żądanie.parametry.imie));
aplikacja.nasłuchuj(3000);
```

| PolishTS | HTTP / Express |
|---|---|
| `pobierz`, `dodaj`, `zastąp`, `popraw`, `skasuj` | GET, POST, PUT, PATCH, DELETE |
| `użyj`, `wszystkie`, `nasłuchuj` | `use`, `all`, `listen` |
| `parametry`, `zapytanie`, `treść` | `params`, `query`, `body` |
| `wyślij`, `przekieruj`, `zakończ` | `send`, `redirect`, `end` |

Uruchomienie: `pltsn serwer.plts` z paczki `@polishts/node`.

## Komunikaty po polsku

Domyślna strona 404 aplikacji z `utwórzAplikację` mówi `Nie znaleziono: GET /adres`. Domyślna obsługa błędów (500) pozostaje ta z Express.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 169 z 175 nazw publicznego API (mierzone: `express`, `Application`, `Request`, `Response`, `Router`, `typy express`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `express` | 9 | 0 | 9 |
| `Application` | 53 | 0 | 53 |
| `Request` | 30 | 3 | 33 |
| `Response` | 25 | 2 | 27 |
| `Router` | 34 | 0 | 34 |
| `typy express` | 18 | 1 | 19 |

- to samo słowo lub skrót po polsku: `host`, `ip`, `status`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `jsonp`, `xhr`
- Nie są przetłumaczone ustawienia `app.set(...)` ani opcje `express.json()`, `urlencoded()` i `static()`.
<!-- /po-angielsku -->

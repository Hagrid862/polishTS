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

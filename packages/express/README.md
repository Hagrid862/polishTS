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

## Opcje po polsku

| Funkcja | Klucze |
|---|---|
| `parsujJson`, `parsujFormularz`, `parsujTekst`, `parsujSurowe` | `typ`, `limit`, `rozpakowuj`, `zweryfikuj`, `ścisły`, `funkcjaOdtwarzająca`, `domyślnyZestawZnaków`, `rozszerzone`, `głębia`, `limitParametrów`, `interpretujEncjeLiczbowe`, `wartownikZestawuZnaków` |
| `statyczne`, `odpowiedź.wyślijPlik`, `pobierzPlik` | `maksWiek`, `plikiUkryte`, `rozszerzenia`, `plikIndeksowy`, `niezmienne`, `sterowaniePamięciąPodręczną`, `akceptujZakresy`, `ostatniaModyfikacja`, `przepuszczaj`, `przekierowanie`, `ustawNagłówki`, `katalogGłówny`, `nagłówki`, `początekZakresu`, `koniecZakresu` |
| `odpowiedź.ciasteczko`, `skasujCiasteczko` | `maksWiek`, `tylkoHttp`, `bezpieczne`, `taSamaWitryna`, `ścieżka`, `wygasa`, `domena`, `podpisane`, `zakoduj`, `partycjonowane`, `priorytet` |
| `utwórzTrasownik` | `ścisły`, `rozróżniajWielkośćLiter`, `scalajParametry` |
| `żądanie.zakres(n, opcje)` | `połącz` |

Nazwy ustawień w `ustaw`, `pobierz`, `włącz`, `wyłącz`, `czyWłączone` i `czyWyłączone` też można pisać po polsku (`etag` i `x-powered-by` to nazwy nagłówków, więc zostają):

| Po polsku | `app.set` |
|---|---|
| `rozróżnianie wielkości liter w trasach` | `case sensitive routing` |
| `ścisłe trasy` | `strict routing` |
| `środowisko` | `env` |
| `parser zapytania` | `query parser` |
| `przesunięcie subdomen` | `subdomain offset` |
| `ufaj pośrednikowi` | `trust proxy` |
| `katalog szablonów` | `views` |
| `pamięć podręczna szablonów` | `view cache` |
| `silnik szablonów` | `view engine` |
| `nazwa funkcji zwrotnej jsonp` | `jsonp callback name` |
| `kodowanie json` | `json escape` |
| `funkcja zamieniająca json` | `json replacer` |
| `wcięcia json` | `json spaces` |

`aplikacja.pobierz(nazwa)` z jednym argumentem czyta ustawienie, tak jak `app.get(nazwa)`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 280 z 293 nazw publicznego API (mierzone: `express`, `Application`, `Request`, `Response`, `Router`, `typy express`, `opcje i wyniki express`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `express` | 9 | 0 | 9 |
| `Application` | 53 | 0 | 53 |
| `Request` | 30 | 3 | 33 |
| `Response` | 25 | 2 | 27 |
| `Router` | 34 | 0 | 34 |
| `typy express` | 18 | 1 | 19 |
| `opcje i wyniki express` | 111 | 7 | 118 |

- to samo słowo lub skrót po polsku: `host`, `ip`, `status`, `limit`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `jsonp`, `xhr`
- nazwa nagłówka HTTP `ETag` (standard): `etag`
- Polskie nazwy ustawień przyjmują `ustaw`, `pobierz`, `włącz` i `wyłącz`, nie `app.set` ani obiekt `ustawienia`. Polskie klucze opcji przyjmują polskie funkcje i metody (`parsujJson`, `statyczne`, `utwórzTrasownik`, `ciasteczko`, `wyślijPlik`, `zakres`), nie ich angielskie odpowiedniki.
<!-- /po-angielsku -->

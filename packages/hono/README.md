# @polishts/hono

Hono 4 z polskimi nazwami. Pod spodem zwykłe Hono: te same typy (w tym RPC przez `hc`), middleware i `fetch`.

```bash
npm install @polishts/hono hono
```

```ts
importuj { utwórzAplikację } z "@polishts/hono";

stała aplikacja = utwórzAplikację()
  .pobierz("/osoby/:imie", (c) => c.json({ imie: c.żądanie.parametr("imie") }));

domyślny_eksport aplikacja;
```

Na Cloudflare Workers, Bun i Deno to wystarczy. W Node potrzebny jest `@hono/node-server`: `serve(aplikacja)`.

| PolishTS | Hono |
|---|---|
| `utwórzAplikację` | `new Hono()` |
| `pobierz`, `dodaj`, `zastąp`, `popraw`, `skasuj`, `wszystkie` | `get`, `post`, `put`, `patch`, `delete`, `all` |
| `użyj`, `obsłuż`, `podłącz`, `ścieżkaBazowa` | `use`, `on`, `route`, `basePath` |
| `przyBłędzie`, `gdyNieZnaleziono`, `żądanie` | `onError`, `notFound`, `request` |
| `c.żądanie`, `środowisko`, `zmienne`, `błąd`, `odpowiedź` | `c.req`, `env`, `var`, `error`, `res` |
| `c.tekst`, `treść`, `przekieruj`, `nieZnaleziono`, `renderuj` | `c.text`, `body`, `redirect`, `notFound`, `render` |
| `c.ustawKod`, `ustawNagłówek`, `ustaw`, `pobierz` | `c.status`, `header`, `set`, `get` |
| `parametr`, `zapytanie`, `zapytania`, `nagłówek`, `tekst` | `req.param`, `query`, `queries`, `header`, `text` |
| `parsujTreść`, `zwalidowane`, `metoda`, `ścieżka`, `adres`, `surowe` | `parseBody`, `valid`, `method`, `path`, `url`, `raw` |
| `WyjątekHttp` | `HTTPException` |

`c.json`, `c.html`, `req.json` i `fetch` mają te same nazwy. Angielskie metody nadal działają. Polskie nazwy są dodawane do klas Hono przy imporcie paczki, więc ma je też każde `new Hono()`.

## Opcje po polsku

Polskie metody przyjmują opcje także z polskimi kluczami:

| PolishTS | Hono |
|---|---|
| `c.tekst(t, { nagłówki })`, `c.treść`, `c.nowaOdpowiedź` | `headers` |
| `c.ustawNagłówek(n, w, { dopisz: prawda })` | `append` |
| `c.żądanie.parsujTreść({ wszystkie, kropki })` | `all`, `dot` |
| `aplikacja.zamontuj(ś, f, { obsługaOpcji, zastąpŻądanie })` | `optionHandler`, `replaceRequest` |

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

## Komunikaty po polsku

Domyślna odpowiedź 404 aplikacji z `utwórzAplikację` to `404 Nie znaleziono`; `gdyNieZnaleziono` ją zastępuje. Domyślne 500 (`Internal Server Error`) zostaje z Hono: zmiana przejęłaby błędy podaplikacji podłączonych przez `podłącz`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 107 z 117 nazw publicznego API (mierzone: `Hono`, `Context`, `HonoRequest`, `typy hono`, `opcje i wyniki hono`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Hono` | 21 | 0 | 21 |
| `Context` | 21 | 2 | 23 |
| `HonoRequest` | 19 | 2 | 21 |
| `typy hono` | 18 | 0 | 18 |
| `opcje i wyniki hono` | 28 | 6 | 34 |

- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `html`, `json`, `blob`
- interfejs środowiska uruchomieniowego (Cloudflare Workers `ExecutionContext`): obiekt przekazywany do `fetch`/`request` tworzy i czyta platforma: `exports`, `passThroughOnException`, `props`, `waitUntil`
- pole prywatne aplikacji; ustawiasz je przez `przyBłędzie`: `errorHandler`
- jest tylko w typach: Hono nie czyta go przy budowaniu odpowiedzi: `statusText`
- Opcje konstruktora i middleware oraz opcje metod `json` i `html` zostają po angielsku.
<!-- /po-angielsku -->

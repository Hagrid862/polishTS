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
| `utwórzAplikację({ ścisły, trasownik, pobierzŚcieżkę })` | `strict`, `router`, `getPath` |
| `c.jakoJson(obiekt, { status, nagłówki })`, `c.jakoHtml(html, opcje)` | `c.json`, `c.html` |
| `c.kontekstWykonania.poczekajAż`, `.przepuśćPrzyWyjątku` | `c.executionCtx.waitUntil`, `.passThroughOnException` |

`c.json` i `c.html` zachowują angielskie klucze: są ustawiane w konstruktorze `Context`, więc nie da się ich podmienić.

## Oprogramowanie pośrednie

```ts
importuj { cors, uwierzytelnienieBasic, limitTreści, dziennik } z "@polishts/hono/middleware";

aplikacja
  .użyj(dziennik())
  .użyj("/api/*", cors({ pochodzenie: "https://example.com", dozwoloneMetody: ["GET"] }))
  .użyj("/admin/*", uwierzytelnienieBasic({ użytkownik: "ola", hasło: "tajne" }))
  .użyj(limitTreści({ maksRozmiar: 1024 }));
```

| `@polishts/hono/middleware` | Hono |
|---|---|
| `cors`, `csrf`, `etag`, `jwt`, `jwk` | tak samo |
| `uwierzytelnienieBasic`, `uwierzytelnienieBearer`, `ograniczenieIp` | `basicAuth`, `bearerAuth`, `ipRestriction` |
| `limitTreści`, `limitCzasu`, `pamięćPodręczna`, `kompresja` | `bodyLimit`, `timeout`, `cache`, `compress` |
| `dziennik`, `czytelnyJson`, `identyfikatorŻądania`, `bezpieczneNagłówki` | `logger`, `prettyJSON`, `requestId`, `secureHeaders` |
| `pomiarCzasu`, `rozpocznijPomiar`, `zakończPomiar`, `ustawMetrykę`, `zmierzCzas` | `timing`, `startTime`, `endTime`, `setMetric`, `wrapTime` |
| `przytnijUkośnikNaKońcu`, `dodajUkośnikNaKońcu` | `trimTrailingSlash`, `appendTrailingSlash` |
| `nadpisanieMetody`, `niedozwolonaMetoda`, `nagłówekPoweredBy` | `methodOverride`, `methodNotAllowed`, `poweredBy` |
| `magazynKontekstu`, `pobierzKontekst`, `poszukajKontekstu` | `contextStorage`, `getContext`, `tryGetContext` |
| `wykrywanieJęzyka`, `wykryjZ…` | `languageDetector`, `detectFrom…` |
| `któryś`, `każdy`, `oprócz` | `some`, `every`, `except` |
| `podpisz`, `zweryfikuj`, `zweryfikujZJwks`, `odkoduj` | `sign`, `verify`, `verifyWithJwks`, `decode` |

Opcje można pisać po polsku (np. `maksWiek`, `przyBłędzie`, `żeton`, `sekret`) albo po angielsku. Nazwy nagłówków i pól JWT (`xFrameOptions`, `alg`, `exp`) zostają. Obiekt z wymaganymi polami pisz w całości w jednym języku.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

## Komunikaty po polsku

Domyślna odpowiedź 404 aplikacji z `utwórzAplikację` to `404 Nie znaleziono`; `gdyNieZnaleziono` ją zastępuje. Domyślne 500 (`Internal Server Error`) zostaje z Hono: zmiana przejęłaby błędy podaplikacji podłączonych przez `podłącz`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 285 z 319 nazw publicznego API (mierzone: `Hono`, `Context`, `HonoRequest`, `hono/basic-auth`, `hono/bearer-auth`, `hono/body-limit`, `hono/cache`, `hono/combine`, `hono/compress`, `hono/context-storage`, `hono/cors`, `hono/csrf`, `hono/etag`, `hono/ip-restriction`, `hono/jwk`, `hono/jwt`, `hono/language`, `hono/logger`, `hono/method-not-allowed`, `hono/method-override`, `hono/powered-by`, `hono/pretty-json`, `hono/request-id`, `hono/secure-headers`, `hono/timeout`, `hono/timing`, `hono/trailing-slash`, `typy hono`, `typy hono/basic-auth`, `typy hono/bearer-auth`, `typy hono/body-limit`, `typy hono/cache`, `typy hono/combine`, `typy hono/compress`, `typy hono/context-storage`, `typy hono/cors`, `typy hono/csrf`, `typy hono/etag`, `typy hono/ip-restriction`, `typy hono/jwk`, `typy hono/jwt`, `typy hono/language`, `typy hono/logger`, `typy hono/method-not-allowed`, `typy hono/method-override`, `typy hono/powered-by`, `typy hono/pretty-json`, `typy hono/request-id`, `typy hono/secure-headers`, `typy hono/timeout`, `typy hono/timing`, `typy hono/trailing-slash`, `opcje i wyniki hono`, `opcje i wyniki hono/basic-auth`, `opcje i wyniki hono/bearer-auth`, `opcje i wyniki hono/body-limit`, `opcje i wyniki hono/cache`, `opcje i wyniki hono/combine`, `opcje i wyniki hono/compress`, `opcje i wyniki hono/context-storage`, `opcje i wyniki hono/cors`, `opcje i wyniki hono/csrf`, `opcje i wyniki hono/etag`, `opcje i wyniki hono/ip-restriction`, `opcje i wyniki hono/jwk`, `opcje i wyniki hono/jwt`, `opcje i wyniki hono/language`, `opcje i wyniki hono/logger`, `opcje i wyniki hono/method-not-allowed`, `opcje i wyniki hono/method-override`, `opcje i wyniki hono/powered-by`, `opcje i wyniki hono/pretty-json`, `opcje i wyniki hono/request-id`, `opcje i wyniki hono/secure-headers`, `opcje i wyniki hono/timeout`, `opcje i wyniki hono/timing`, `opcje i wyniki hono/trailing-slash`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Hono` | 21 | 0 | 21 |
| `Context` | 23 | 0 | 23 |
| `HonoRequest` | 20 | 1 | 21 |
| `hono/basic-auth` | 1 | 0 | 1 |
| `hono/bearer-auth` | 1 | 0 | 1 |
| `hono/body-limit` | 1 | 0 | 1 |
| `hono/cache` | 1 | 0 | 1 |
| `hono/combine` | 3 | 0 | 3 |
| `hono/compress` | 2 | 0 | 2 |
| `hono/context-storage` | 3 | 0 | 3 |
| `hono/cors` | 1 | 0 | 1 |
| `hono/csrf` | 1 | 0 | 1 |
| `hono/etag` | 2 | 0 | 2 |
| `hono/ip-restriction` | 1 | 0 | 1 |
| `hono/jwk` | 1 | 0 | 1 |
| `hono/jwt` | 6 | 0 | 6 |
| `hono/language` | 5 | 0 | 5 |
| `hono/logger` | 1 | 0 | 1 |
| `hono/method-not-allowed` | 1 | 0 | 1 |
| `hono/method-override` | 1 | 0 | 1 |
| `hono/powered-by` | 1 | 0 | 1 |
| `hono/pretty-json` | 1 | 0 | 1 |
| `hono/request-id` | 1 | 0 | 1 |
| `hono/secure-headers` | 1 | 1 | 2 |
| `hono/timeout` | 1 | 0 | 1 |
| `hono/timing` | 5 | 0 | 5 |
| `hono/trailing-slash` | 2 | 0 | 2 |
| `typy hono` | 18 | 0 | 18 |
| `typy hono/basic-auth` | 0 | 0 | 0 |
| `typy hono/bearer-auth` | 0 | 0 | 0 |
| `typy hono/body-limit` | 0 | 0 | 0 |
| `typy hono/cache` | 0 | 0 | 0 |
| `typy hono/combine` | 0 | 0 | 0 |
| `typy hono/compress` | 0 | 0 | 0 |
| `typy hono/context-storage` | 0 | 0 | 0 |
| `typy hono/cors` | 0 | 0 | 0 |
| `typy hono/csrf` | 0 | 0 | 0 |
| `typy hono/etag` | 0 | 0 | 0 |
| `typy hono/ip-restriction` | 2 | 0 | 2 |
| `typy hono/jwk` | 0 | 0 | 0 |
| `typy hono/jwt` | 1 | 0 | 1 |
| `typy hono/language` | 4 | 0 | 4 |
| `typy hono/logger` | 0 | 0 | 0 |
| `typy hono/method-not-allowed` | 0 | 0 | 0 |
| `typy hono/method-override` | 0 | 0 | 0 |
| `typy hono/powered-by` | 0 | 0 | 0 |
| `typy hono/pretty-json` | 0 | 0 | 0 |
| `typy hono/request-id` | 1 | 0 | 1 |
| `typy hono/secure-headers` | 2 | 0 | 2 |
| `typy hono/timeout` | 1 | 0 | 1 |
| `typy hono/timing` | 1 | 0 | 1 |
| `typy hono/trailing-slash` | 0 | 0 | 0 |
| `opcje i wyniki hono` | 32 | 2 | 34 |
| `opcje i wyniki hono/basic-auth` | 7 | 0 | 7 |
| `opcje i wyniki hono/bearer-auth` | 12 | 0 | 12 |
| `opcje i wyniki hono/body-limit` | 2 | 0 | 2 |
| `opcje i wyniki hono/cache` | 8 | 0 | 8 |
| `opcje i wyniki hono/combine` | 0 | 0 | 0 |
| `opcje i wyniki hono/compress` | 3 | 0 | 3 |
| `opcje i wyniki hono/context-storage` | 23 | 0 | 23 |
| `opcje i wyniki hono/cors` | 6 | 0 | 6 |
| `opcje i wyniki hono/csrf` | 1 | 1 | 2 |
| `opcje i wyniki hono/etag` | 3 | 0 | 3 |
| `opcje i wyniki hono/ip-restriction` | 2 | 0 | 2 |
| `opcje i wyniki hono/jwk` | 6 | 2 | 8 |
| `opcje i wyniki hono/jwt` | 9 | 9 | 18 |
| `opcje i wyniki hono/language` | 12 | 0 | 12 |
| `opcje i wyniki hono/logger` | 0 | 0 | 0 |
| `opcje i wyniki hono/method-not-allowed` | 2 | 0 | 2 |
| `opcje i wyniki hono/method-override` | 4 | 0 | 4 |
| `opcje i wyniki hono/powered-by` | 1 | 0 | 1 |
| `opcje i wyniki hono/pretty-json` | 3 | 0 | 3 |
| `opcje i wyniki hono/request-id` | 2 | 1 | 3 |
| `opcje i wyniki hono/secure-headers` | 2 | 17 | 19 |
| `opcje i wyniki hono/timeout` | 0 | 0 | 0 |
| `opcje i wyniki hono/timing` | 5 | 0 | 5 |
| `opcje i wyniki hono/trailing-slash` | 2 | 0 | 2 |

- to samo słowo lub skrót po polsku: `generator`, `NONCE`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `blob`
- nazwy pól i parametrów standardu JWT/JOSE przekazywane dosłownie: `alg`, `aud`, `exp`, `iat`, `iss`, `jwks_uri`, `kid`, `nbf`, `typ`
- nazwy nagłówków HTTP (i odpowiadających im opcji `secureHeaders`), przekazywane dosłownie: `contentSecurityPolicy`, `contentSecurityPolicyReportOnly`, `crossOriginEmbedderPolicy`, `crossOriginOpenerPolicy`, `crossOriginResourcePolicy`, `originAgentCluster`, `permissionsPolicy`, `referrerPolicy`, `reportTo`, `reportingEndpoints`, `secFetchSite`, `strictTransportSecurity`, `xContentTypeOptions`, `xDnsPrefetchControl`, `xDownloadOptions`, `xFrameOptions`, `xPermittedCrossDomainPolicies`, `xXssProtection`
- pole prywatne aplikacji; ustawiasz je przez `przyBłędzie`: `errorHandler`
- jest tylko w typach: Hono nie czyta go przy budowaniu odpowiedzi: `statusText`
- `c.json` i `c.html` są ustawiane w konstruktorze `Context`, więc ich opcji nie da się przełożyć: po polsku przyjmują je `c.jakoJson` i `c.jakoHtml`. Opcje konstruktora przyjmuje `utwórzAplikację` (nie `new Hono()`), a opcje oprogramowania pośredniego funkcje z `@polishts/hono/middleware` (nie z `hono/*`). Dyrektywy CSP i Permissions-Policy w `bezpieczneNagłówki` to nazwy standardu.
<!-- /po-angielsku -->

# @polishts/fastify

Fastify 5 z polskimi nazwami. Pod spodem zwykły Fastify: te same typy (`<{ Body, Params, Querystring }>`, type providery), schematy i wtyczki.

```bash
npm install @polishts/fastify fastify
```

```ts
importuj { utwórzSerwer } z "@polishts/fastify";

stała serwer = utwórzSerwer({ logger: prawda });

serwer.pobierz<{ Params: { imie: ciąg } }>("/osoby/:imie", asynchroniczna (żądanie) => {
  zwróć { imie: żądanie.parametry.imie };
});

oczekuj serwer.nasłuchuj({ port: 3000 });
```

| PolishTS | Fastify |
|---|---|
| `utwórzSerwer` | `fastify()` |
| `pobierz`, `dodaj`, `zastąp`, `popraw`, `skasuj`, `wszystkie` | `get`, `post`, `put`, `patch`, `delete`, `all` |
| `trasa`, `zarejestruj`, `nasłuchuj`, `zamknij`, `gotowy`, `wstrzyknij` | `route`, `register`, `listen`, `close`, `ready`, `inject` |
| `dodajHak`, `dodajSchemat` | `addHook`, `addSchema` |
| `ozdób`, `ozdóbŻądanie`, `ozdóbOdpowiedź` | `decorate`, `decorateRequest`, `decorateReply` |
| `ustawObsługęBłędów`, `ustawObsługęNieznalezionych` | `setErrorHandler`, `setNotFoundHandler` |
| `żądanie.treść`, `parametry`, `zapytanie`, `nagłówki`, `metoda`, `adres` | `request.body`, `params`, `query`, `headers`, `method`, `url` |
| `odpowiedź.wyślij`, `kod`, `przekieruj`, `serializuj`, `nieZnaleziono`, `wysłano` | `reply.send`, `code`, `redirect`, `serialize`, `callNotFound`, `sent` |
| `ustawNagłówek`, `ustawNagłówki`, `pobierzNagłówek`, `maNagłówek`, `skasujNagłówek` | `header`, `headers`, `getHeader`, `hasHeader`, `removeHeader` |
| `dziennik` | `log` |

Opcje, klucze schematów (`method`, `url`, `schema`, `handler`) i nazwy haków zostają po angielsku. Angielskie metody nadal działają.

Polskie nazwy dodaje `utwórzSerwer` (instancje wtyczek je dziedziczą). Instancję z `fastify()` można spolszczyć przez `spolszczSerwer(serwer)`, przed rejestracją wtyczek. Typy są rozszerzeniem modułu `fastify`, więc obowiązują każdą instancję.

Uruchomienie: `pltsn serwer.plts` z paczki `@polishts/node`.

## Komunikaty po polsku

W serwerze z `utwórzSerwer` domyślna odpowiedź 404 i najczęstsze błędy walidacji schematu są po polsku. Własne `ustawObsługęNieznalezionych` i `schemaErrorFormatter` mają pierwszeństwo. Kody (`FST_ERR_VALIDATION`), nazwy statusów HTTP i rzadsze reguły Ajv zostają po angielsku.

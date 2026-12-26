# @polishts/axios

[axios](https://axios-http.com) z polskimi nazwami i polskimi komunikatami błędów. Klient to zwykła instancja axiosa w cienkiej nakładce.

```bash
npm install @polishts/axios axios
```

```ts
importuj { utwórzKlienta, czyBłądHttp } z "@polishts/axios";

stała api = utwórzKlienta({ adresBazowy: "https://example.com", limitCzasu: 5000 });

spróbuj {
  stała { dane } = oczekuj api.pobierz<{ imie: ciąg }>("/osoby/1", { parametry: { pełne: prawda } });
  console.log(dane.imie);
} złap (błąd) {
  jeżeli (czyBłądHttp(błąd)) console.log(błąd.message, błąd.odpowiedź?.status);
  inaczej rzuć błąd;
}
```

| PolishTS | axios |
|---|---|
| `http`, `utwórzKlienta`, `naKlienta(instancja)` | `axios`, `axios.create` |
| `żądanie`, `pobierz`, `dodaj`, `zastąp`, `popraw`, `skasuj` | `request`, `get`, `post`, `put`, `patch`, `delete` |
| `pobierzNagłówki`, `opcje` | `head`, `options` |
| `dodajFormularz`, `zastąpFormularz`, `poprawFormularz` | `postForm`, `putForm`, `patchForm` |
| `pobierzAdres`, `domyślne` | `getUri`, `defaults` |
| `przechwytywacze.żądanie` / `.odpowiedź`: `użyj`, `skasuj`, `wyczyść` | `interceptors`: `use`, `eject`, `clear` |
| `dane`, `status`, `tekstStatusu`, `nagłówki`, `konfiguracja` | `data`, `status`, `statusText`, `headers`, `config` |
| `błąd.kod`, `błąd.odpowiedź` | `error.code`, `error.response` |
| `czyBłądHttp`, `czyBłądAxios`, `czyAnulowane` | `isAxiosError`, `isCancel` |
| `BłądAxios`, `BłądAnulowania`, `NagłówkiAxios`, `KodStatusuHttp` | `AxiosError`, `CanceledError`, `AxiosHeaders`, `HttpStatusCode` |
| `wszystkie`, `rozpakuj`, `naFormData`, `formularzNaJson`, `połączKonfiguracje` | `all`, `spread`, `toFormData`, `formToJSON`, `mergeConfig` |

## Opcje

| PolishTS | axios |
|---|---|
| `adres` | `url` |
| `adresBazowy` | `baseURL` |
| `metoda` | `method` |
| `nagłówki` | `headers` |
| `parametry` | `params` |
| `dane` | `data` |
| `limitCzasu` | `timeout` |
| `uwierzytelnienie` | `auth` |
| `typOdpowiedzi` | `responseType` |
| `sygnał` | `signal` |
| `sprawdźStatus` | `validateStatus` |
| `maksPrzekierowań` | `maxRedirects` |
| `zPoświadczeniami` | `withCredentials` |
| `przyPostępieWysyłania` | `onUploadProgress` |
| `przyPostępiePobierania` | `onDownloadProgress` |

`uwierzytelnienie` przyjmuje też `{ użytkownik, hasło }`. Angielskie nazwy opcji nadal działają; gdy podasz obie, wygrywa polska. `klient.domyślne`, konfiguracja w przechwytywaczach oraz `odpowiedź.konfiguracja` i `błąd.konfiguracja` mają te same pola także po polsku (odczyt i zapis), np. `domyślne.limitCzasu = 5000` albo `konfiguracja.nagłówki.ustaw("x-a", "1")`. Grupy domyślnych nagłówków to `domyślne.nagłówki.wspólne`, `.pobierz`, `.dodaj` itd. Kopia `{ ...konfiguracja }` ma tylko angielskie pola, ale polskie klucze dopisane do niej w przechwytywaczu żądań działają. `użyj` przyjmuje też `synchronicznie` i `uruchomGdy`.

Po polsku można też pisać opcje `serializatorFormularza`, `serializatorParametrów` i trzeci argument `naFormData`: `kropki` (`dots`), `indeksy` (`indexes`), `maksGłębia` (`maxDepth`), `metaznaczniki` (`metaTokens`), `odwiedzający` (`visitor`), `zakoduj` (`encode`), `serializuj` (`serialize`).

`NagłówkiAxios` (także `odpowiedź.nagłówki`) mają polskie metody: `ustaw`, `pobierz`, `ma`, `skasuj`, `wyczyść`, `sklej`, `normalizuj` oraz np. `ustawTypTreści`, `pobierzDługośćTreści`, `maUwierzytelnienie`.

## Błędy

`message` jest po polsku dla domyślnych komunikatów axiosa (status, limit czasu, anulowanie, przekierowania, rozmiar, adres, protokół, odmowa połączenia, nieznany host). Własny `timeoutErrorMessage` i inne komunikaty zostają bez zmian. `kod` to oryginalny kod (`ECONNABORTED`, `ERR_BAD_REQUEST`).

`axios` (pole klienta) to instancja pod spodem, np. dla bibliotek do ponawiania lub atrap. Globalny `axios` nie jest zmieniany.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 245 z 259 nazw publicznego API (mierzone: `axios`, `AxiosInstance`, `AxiosRequestConfig`, `AxiosResponse`, `AxiosError`, `typy axios`, `opcje i wyniki axios`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `axios` | 14 | 0 | 14 |
| `AxiosInstance` | 16 | 0 | 16 |
| `AxiosRequestConfig` | 49 | 2 | 51 |
| `AxiosResponse` | 6 | 1 | 7 |
| `AxiosError` | 7 | 2 | 9 |
| `typy axios` | 49 | 0 | 49 |
| `opcje i wyniki axios` | 104 | 9 | 113 |

- to samo słowo lub skrót po polsku: `adapter`, `transport`, `status`
- wymaga tego protokół języka (Promise, `toJSON`): `toJSON`
- wymaga tego protokół języka (`Error.name`, `toString`): `name`, `toString`
- standardowe składowe `FormData` i formularza HTML, które axios woła lub czyta sam na przekazanym obiekcie: `append`, `submit`
- nazwa klasy standardu WHATWG przekazywana dosłownie: `Blob`
- Polskie pola mają obiekty z polskiego klienta (`domyślne`, konfiguracja w `przechwytywacze`, odpowiedzi i błędy), nie zwykła instancja z `axios.create()`.
<!-- /po-angielsku -->

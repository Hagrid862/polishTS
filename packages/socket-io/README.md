# @polishts/socket-io

Serwer i klient Socket.IO 4 z polskimi nazwami. To te same klasy i typy zdarzeń, więc zwykli klienci, adaptery i middleware działają bez zmian.

```bash
npm install @polishts/socket-io socket.io
npm install socket.io-client   # tylko dla klienta
```

```ts
importuj { utwórzSerwer } z "@polishts/socket-io";

interfejs OdKlienta { wiadomosc: (tekst: ciąg) => nic; }
interfejs DoKlienta { wiadomosc: (tekst: ciąg) => nic; }

stała serwer = utwórzSerwer<OdKlienta, DoKlienta>(3000);

serwer.na("connection", (gniazdo) => {
  gniazdo.na("wiadomosc", (tekst) => serwer.emituj("wiadomosc", tekst));
});
```

| PolishTS | socket.io |
|---|---|
| `utwórzSerwer`, `Serwer`, `Gniazdo`, `PrzestrzeńNazw` | `new Server`, `Server`, `Socket`, `Namespace` |
| `na`, `raz`, `wyłącz`, `naKażde` | `on`, `once`, `off`, `onAny` |
| `emituj`, `wyślij`, `emitujZPotwierdzeniem`, `limitCzasu` | `emit`, `send`, `emitWithAck`, `timeout` |
| `użyj`, `przestrzeń`, `nasłuchuj`, `zamknij` | `use`, `of`, `listen`, `close` |
| `doPokoju`, `wPokoju`, `oprócz`, `rozgłoś`, `lokalnie`, `ulotnie` | `to`, `in`, `except`, `broadcast`, `local`, `volatile` |
| `dołącz`, `opuść`, `rozłącz`, `pokoje` | `join`, `leave`, `disconnect`, `rooms` |
| `dane`, `uścisk`, `połączone` | `data`, `handshake`, `connected` |
| `pobierzGniazda`, `dołączGniazda`, `opuśćGniazda`, `rozłączGniazda` | `fetchSockets`, `socketsJoin`, `socketsLeave`, `disconnectSockets` |
| `emitujMiędzySerwerami` | `serverSideEmit` |

Zdarzenia `połączenie`, `rozłączenie`, `rozłączanie` i `błąd` działają w `na`, `raz` i `wyłącz`. Angielskie nazwy też, a Twoje własne zdarzenia zostają takie, jakie im nadasz. Angielskie metody nadal działają.

## Opcje po polsku

Opcje serwera i silnika można pisać po polsku w `utwórzSerwer`, `nasłuchuj`, `podłącz` i `podłączAplikację`: `ścieżka`, `limitCzasuPing`, `odstępPing`, `maksRozmiarWiadomości`, `transporty`, `udostępniajKlienta`, `limitCzasuPołączenia`, `odzyskiwanieStanu`, `sprzątajPustePodprzestrzenie`, `zezwólNaEIO3`, `zezwólNaŻądanie`, `zezwólNaUlepszenia`, `ciasteczko`, `kompresjaHttp`, `kompresjaWiadomości`, `limitCzasuTreściŻądaniaHttp`, `pakietPoczątkowy`, `maksBuforowanychFragmentów`, `limitCzasuUlepszenia`, `silnikWs`, `dodajUkośnikNaKońcu`, `niszczUlepszenia`, `limitCzasuNiszczeniaUlepszenia`. Klucze wewnątrz `cors` i `ciasteczko` zostają.

Uruchomienie: `pltsn serwer.plts` z paczki `@polishts/node`.

## Klient

```ts
importuj { połącz } z "@polishts/socket-io/klient";

stała gniazdo = połącz("http://localhost:3000", { ponawiajPołączenie: fałsz });

gniazdo.na("połączenie", () => gniazdo.emituj("wiadomosc", "cześć"));
gniazdo.na("błądPołączenia", (błąd) => konsola.błąd(błąd.message));
```

| PolishTS | socket.io-client |
|---|---|
| `połącz`, `new Zarządca`, `Gniazdo` | `io`, `new Manager`, `Socket` |
| `na`, `raz`, `wyłącz`, `emituj`, `emitujZPotwierdzeniem`, `limitCzasu` | `on`, `once`, `off`, `emit`, `emitWithAck`, `timeout` |
| `połącz`, `rozłącz`, `połączone`, `odzyskane`, `zarządca` | `connect`, `disconnect`, `connected`, `recovered`, `io` |
| `zarządca.gniazdo`, `zarządca.ponawiajPołączenie` | `manager.socket`, `manager.reconnection` |

Zdarzenia `połączenie`, `rozłączenie` i `błądPołączenia` działają w `na`, `raz` i `wyłącz`. `połącz`, `new Zarządca` i `zarządca.gniazdo` przyjmują polskie klucze opcji: `uwierzytelnienie`, `ścieżka`, `transporty`, `ponawiajPołączenie`, `próbyPonownegoPołączenia`, `łączAutomatycznie`, `limitCzasu`, `dodatkoweNagłówki`, `zPoświadczeniami` i pozostałe.

Własny transport piszesz przez dziedziczenie po `WebSocket`, `NodeWebSocket`, `XHR` lub `Fetch` i nadpisujesz metody po polsku (`utwórzGniazdo`, `wykonajOtwarcie`, `przyPakiecie`, `wykonajZapis`); `nadklasa` (`super`) daje oryginał. W TypeScript nadpisanie metody chronionej pod polską nazwą jest publiczne.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 360 z 442 nazw publicznego API (mierzone: `Server`, `Namespace`, `Socket`, `BroadcastOperator`, `socket.io-client`, `klient Socket`, `klient Manager`, `typy socket.io`, `typy socket.io-client`, `opcje i wyniki socket.io`, `opcje i wyniki socket.io-client`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Server` | 34 | 1 | 35 |
| `Namespace` | 24 | 1 | 25 |
| `Socket` | 37 | 1 | 38 |
| `BroadcastOperator` | 14 | 0 | 14 |
| `socket.io-client` | 5 | 6 | 11 |
| `klient Socket` | 33 | 1 | 34 |
| `klient Manager` | 19 | 0 | 19 |
| `typy socket.io` | 5 | 0 | 5 |
| `typy socket.io-client` | 6 | 0 | 6 |
| `opcje i wyniki socket.io` | 83 | 30 | 113 |
| `opcje i wyniki socket.io-client` | 100 | 42 | 142 |

- to samo słowo lub skrót po polsku: `adapter`, `agent`, `ca`, `host`, `id`, `parser`, `port`, `uri`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `Fetch`, `NodeWebSocket`, `NodeXHR`, `WebSocket`, `WebTransport`, `XHR`, `pfx`
- nazwa standardu przekazywana dosłownie (CORS): `cors`
- prywatna składowa klas Socket.IO po stronie serwera: `attachServe`, `eio`, `extractFilename`, `initEngine`, `onconnection`, `parentNamespacesFromRegExp`, `parentNsps`, `serve`, `run`, `exceptRooms`, `flags`, `ack`, `acks`, `buildHandshake`, `dispatch`, `fns`, `leaveAll`, `newBroadcastOperator`, `notifyOutgoingListeners`, `onack`, `ondisconnect`, `onevent`, `pid`, `registerAckCallback`
- prywatna składowa klas `socket.io-client`: `addEventListeners`, `backoff`, `cleanup`, `clearTimeoutFn`, `decoder`, `emitBuffered`, `emitEvent`, `ids`, `maybeReconnectOnOpen`, `nsps`, `onclose`, `onconnect`, `ondata`, `ondecoded`, `onerror`, `onopen`, `onpacket`, `onping`, `onreconnect`, `pollXhr`, `skipReconnect`, `subEvents`, `subs`
- metoda dekodera własnego parsera, którą Socket.IO woła pod tą nazwą (`Socket.destroy` jest prywatna): `destroy`
- pola pakietu przyjmowane przez wewnętrzne `_packet` i `_onpacket`: `attachments`, `options`, `type`
- Dane zdarzeń i klucze wewnątrz `cors` i `ciasteczko` zostają po angielsku. Polskie nazwy klienta daje `@polishts/socket-io/klient` (`połącz`, `Zarządca`); `io()` z `socket.io-client` chce kluczy angielskich. Nadpisanie metody chronionej pod polską nazwą (`przyPakiecie`, `emitujZastrzeżone`) jest w TypeScript publiczne.
<!-- /po-angielsku -->

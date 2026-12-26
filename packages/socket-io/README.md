# @polishts/socket-io

Serwer Socket.IO 4 z polskimi nazwami. To te same klasy i typy zdarzeń, więc klienci, adaptery i middleware działają bez zmian. Klienta (`socket.io-client`) paczka nie obejmuje.

```bash
npm install @polishts/socket-io socket.io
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

Uruchomienie: `pltsn serwer.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 114 z 117 nazw publicznego API (mierzone: `Server`, `Namespace`, `Socket`, `BroadcastOperator`, `typy socket.io`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Server` | 34 | 1 | 35 |
| `Namespace` | 24 | 1 | 25 |
| `Socket` | 37 | 1 | 38 |
| `BroadcastOperator` | 14 | 0 | 14 |
| `typy socket.io` | 5 | 0 | 5 |

- to samo słowo lub skrót po polsku: `adapter`, `id`
- Dane zdarzeń i opcje klienta `socket.io-client` zostają po angielsku.
<!-- /po-angielsku -->

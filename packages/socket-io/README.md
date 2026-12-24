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

Nazwy zdarzeń (`connection`, `disconnect`) zostają po angielsku. Angielskie metody nadal działają.

Uruchomienie: `pltsn serwer.plts` z paczki `@polishts/node`.

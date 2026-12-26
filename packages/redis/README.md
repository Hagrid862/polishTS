# @polishts/redis

Klient `redis` (node-redis) z polskimi nazwami. To ten sam klient, z tymi samymi typami; angielskie nazwy działają dalej.

```bash
npm install @polishts/redis redis
```

```ts
importuj { utwórzKlienta } z "@polishts/redis";

stała klient = utwórzKlienta({ url: "redis://localhost:6379" });
klient.gdy("error", (błąd) => console.error(błąd));
oczekuj klient.połączSię();

oczekuj klient.ustaw("klucz", "wartość", { EX: 60 });
stała wartość = oczekuj klient.pobierz("klucz");
stała [licznik, odczyt] = oczekuj klient.transakcja().zwiększ("licznik").pobierz("klucz").wykonaj();
oczekuj klient.zamknij();
```

Istniejącego klienta lub klaster spolszczysz przez `spolszcz(klient)`. Opcje poleceń i gniazda też mają polskie klucze (angielskie dalej działają):

```ts
oczekuj klient.ustaw("sesja", "abc", { wygasaZa: 60, tylkoGdyBrak: prawda }); // SET sesja abc EX 60 NX
oczekuj klient.przejrzyj("0", { wzorzec: "użytkownik:*", ile: 100 });           // SCAN 0 MATCH … COUNT 100
stała k = utwórzKlienta({ gniazdo: { host: "localhost", port: 6379, limitPołączenia: 2000 } });
```

Przekładane są tylko obiekty opcji. Twoje dane (pola haszy i strumieni, dokumenty JSON, `PARAMS`, nazwy pól w schemacie) i wartości (`'EX'`, `'NX'`, `'TEXT'`) zostają bez zmian. Polskie klucze przyjmują polskie nazwy metod (`ustaw`, nie `set`).

Polską nazwę ma każde polecenie klienta i modułów (`klient.json.pobierz`, `klient.ft.szukaj`, `klient.ts.dodaj`, `klient.bf.dodaj` itd.), także w transakcji; pełna tabela jest w `src/polecenia.ts`. Opcje fabryk (`utwórzKlienta`, `utwórzKlaster`, `utwórzStrażnika`, `utwórzPulęKlientów`, `zdefiniujSkrypt`, `PamięćPoStronieKlienta`) można pisać po polsku:

```ts
stała klient = utwórzKlienta({ adres: "redis://localhost:6379", odstępPingów: 1000 });
oczekuj klient.json.ustaw("osoba:1", "$", { imie: "Ola" });
stała pula = utwórzPulęKlientów({ adres: "redis://localhost:6379" }, { maksimum: 10 });
```

| PolishTS | redis |
|---|---|
| `utwórzKlienta`, `połączSię`, `zamknij`, `zerwij`, `powiel`, `gdy` | `createClient`, `connect`, `close`, `destroy`, `duplicate`, `on` |
| `pobierz`, `ustaw`, `ustawNaCzas`, `pobierzWiele`, `ustawWiele` | `get`, `set`, `setEx`, `mGet`, `mSet` |
| `skasuj`, `istnieje`, `klucze`, `przenieś`, `przeglądajKlucze` | `del`, `exists`, `keys`, `rename`, `scanIterator` |
| `wygasaj`, `wygasajO`, `czasŻycia`, `utrwal` | `expire`, `expireAt`, `ttl`, `persist` |
| `zwiększ`, `zwiększO`, `zmniejsz`, `zmniejszO` | `incr`, `incrBy`, `decr`, `decrBy` |
| `ustawPole`, `pobierzPole`, `pobierzPola`, `skasujPole`, `istniejePole`, `zwiększPole` | `hSet`, `hGet`, `hGetAll`, `hDel`, `hExists`, `hIncrBy` |
| `dodajNaPoczątek`, `dodajNaKoniec`, `zdejmijZPoczątku`, `zdejmijZKońca`, `zakresListy`, `długośćListy` | `lPush`, `rPush`, `lPop`, `rPop`, `lRange`, `lLen` |
| `dodajDoZbioru`, `elementyZbioru`, `należyDoZbioru`, `skasujZeZbioru`, `rozmiarZbioru` | `sAdd`, `sMembers`, `sIsMember`, `sRem`, `sCard` |
| `dodajDoRankingu`, `zakresRankingu`, `zakresRankinguZWynikami`, `wynikWRankingu`, `miejsceWRankingu`, `zwiększWynik`, `skasujZRankingu` | `zAdd`, `zRange`, `zRangeWithScores`, `zScore`, `zRank`, `zIncrBy`, `zRem` |
| `opublikuj`, `subskrybuj`, `odsubskrybuj`, `wyślijPolecenie`, `wyczyśćBazę` | `publish`, `subscribe`, `unsubscribe`, `sendCommand`, `flushDb` |
| `transakcja()...wykonaj()` | `multi()...execTyped()` |

W transakcji dostępne są polskie nazwy wszystkich poleceń (bez subskrypcji i zarządzania połączeniem). `ping` i `echo` brzmią tak samo po polsku.

## Ograniczenia i testy

**Nic nie testowano na prawdziwym serwerze Redis.** Testy łączą prawdziwego klienta node-redis z małą atrapą serwera (RESP2, kilka poleceń). Dla każdej polskiej nazwy polecenia sprawdzane jest, że trafia w angielską metodę, ale same polecenia, subskrypcje, klaster, Sentinel, RESP3, skrypty i `WATCH` nie były uruchamiane na serwerze.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 1444 z 1495 nazw publicznego API (mierzone: `redis`, `klient redis`, `redis createClient().multi()`, `redis createClient().json`, `redis createClient().ft`, `redis createClient().ts`, `redis createClient().bf`, `redis createClient().cf`, `redis createClient().cms`, `redis createClient().topK`, `redis createClient().tDigest`, `opcje poleceń`, `opcje gniazda`, `typy redis`, `opcje i wyniki redis`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `redis` | 46 | 1 | 47 |
| `klient redis` | 415 | 10 | 425 |
| `redis createClient().multi()` | 376 | 10 | 386 |
| `redis createClient().json` | 23 | 0 | 23 |
| `redis createClient().ft` | 34 | 0 | 34 |
| `redis createClient().ts` | 30 | 0 | 30 |
| `redis createClient().bf` | 10 | 0 | 10 |
| `redis createClient().cf` | 11 | 0 | 11 |
| `redis createClient().cms` | 6 | 0 | 6 |
| `redis createClient().topK` | 8 | 0 | 8 |
| `redis createClient().tDigest` | 14 | 0 | 14 |
| `opcje poleceń` | 256 | 8 | 264 |
| `opcje gniazda` | 12 | 4 | 16 |
| `typy redis` | 48 | 1 | 49 |
| `opcje i wyniki redis` | 155 | 17 | 172 |

- to samo słowo lub skrót po polsku: `echo`, `format`, `json`, `lru`, `minimum`, `ping`, `host`, `port`, `tls`, `ca`, `limit`, `LIMIT`, `EPSILON`, `SEPARATOR`, `BETA`
- nazwy parametrów algorytmów (HNSW `M`, `EF`; `K` najbliższych sąsiadów) przekazywane dosłownie: `EF`, `M`, `K`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `OpenTelemetry`, `SHA1`, `tDigest`, `topK`
- nazwy protokołu Redis przekazywane dosłownie (prefiksy poleceń modułów, polecenia zapisane wielkimi literami, wersja protokołu RESP): `bf`, `cf`, `cms`, `ft`, `ts`, `RESP`, `MONITOR`, `MULTI`, `PSUBSCRIBE`, `PUNSUBSCRIBE`, `QUIT`, `SELECT`, `SSUBSCRIBE`, `SUBSCRIBE`, `SUNSUBSCRIBE`, `UNSUBSCRIBE`, `UNWATCH`, `WATCH`
- Polecenia zapisane wielkimi literami (`HSET`) nie są mierzone: tę samą metodę w zapisie camelCase nazywa po polsku `src/polecenia.ts`. Polskie klucze opcji przyjmują polskie nazwy poleceń (`ustaw`, `przejrzyj`), nie `set` i `scan`. Wartości (`'EX'`, `'NX'`) i pola odpowiedzi modułów zostają.
<!-- /po-angielsku -->

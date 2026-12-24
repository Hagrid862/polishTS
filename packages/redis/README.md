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

Istniejącego klienta lub klaster spolszczysz przez `spolszcz(klient)`. Opcje poleceń (`EX`, `NX`, `MATCH`) zostają angielskie, tak jak w protokole Redis.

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

W transakcji dostępne są polskie nazwy poleceń z tabeli (bez subskrypcji i zarządzania połączeniem). `ping` i pozostałe polecenia wywołujesz po angielsku.

## Ograniczenia i testy

**Nic nie testowano na prawdziwym serwerze Redis.** Testy łączą prawdziwego klienta node-redis z małą atrapą serwera (RESP2, kilka poleceń). Niesprawdzone są: subskrypcje, klaster, Sentinel, RESP3, moduły, skrypty, `WATCH`, wygasanie oraz większość poleceń z tabeli (to proste przekierowania do node-redis).

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

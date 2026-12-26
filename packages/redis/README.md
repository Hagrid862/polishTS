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

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 75 z 96 nazw publicznego API (mierzone: `redis`, `typy redis`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `redis` | 27 | 20 | 47 |
| `typy redis` | 48 | 1 | 49 |

- stałe protokołu Redis i OpenTelemetry, przekazywane serwerowi dosłownie: `CHANNELS`, `CLIENT_KILL_FILTERS`, `CLUSTER_SLOT_STATES`, `COMMAND_LIST_FILTER_BY`, `FAILOVER_MODES`, `FT_AGGREGATE_GROUP_BY_REDUCERS`, `FT_AGGREGATE_STEPS`, `GEO_REPLY_WITH`, `OpenTelemetry`, `REDISEARCH_LANGUAGE`, `REDIS_FLUSH_MODES`, `RESP_TYPES`, `SCHEMA_FIELD_TYPE`, `SCHEMA_TEXT_FIELD_PHONETIC`, `SCHEMA_VECTOR_FIELD_ALGORITHM`, `TIME_SERIES_AGGREGATION_TYPE`, `TIME_SERIES_BUCKET_TIMESTAMP`, `TIME_SERIES_DUPLICATE_POLICIES`, `TIME_SERIES_ENCODING`, `TIME_SERIES_REDUCERS`
- Przetłumaczona jest tylko część poleceń Redis (tabela w `src/index.ts`); pozostałe i ich opcje (`EX`, `NX`) wywołujesz po angielsku. Polecenia nie są mierzone.
<!-- /po-angielsku -->

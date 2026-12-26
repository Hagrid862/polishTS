# @polishts/tanstack-query

[TanStack Query](https://tanstack.com/query) (React) z polskimi nazwami. Opcje i pola wyników można pisać po polsku (`kluczZapytania`, `dane`, `mutuj`); angielskie nazwy (`queryKey`, `data`, `mutate`) też działają. Typy zostają zachowane.

```bash
npm install @polishts/tanstack-query @tanstack/react-query react
```

```tsx
importuj { DostawcaKlientaZapytań, KlientZapytań, useZapytanie } z "@polishts/tanstack-query";

stała klient = nowy KlientZapytań();

funkcja Zadania() {
  stała { dane, czyOczekuje } = useZapytanie({
    kluczZapytania: ["zadania"],
    funkcjaZapytania: asynchroniczna () => (oczekuj fetch("/zadania")).json(),
  });
  zwróć <p>{czyOczekuje ? "Ładowanie" : dane.length}</p>;
}

eksportuj funkcja Aplikacja() {
  zwróć <DostawcaKlientaZapytań klient={klient}><Zadania /></DostawcaKlientaZapytań>;
}
```

| PolishTS | @tanstack/react-query |
|---|---|
| `KlientZapytań`, `DostawcaKlientaZapytań` | `QueryClient`, `QueryClientProvider` |
| `useKlientZapytań` | `useQueryClient` |
| `useZapytanie`, `useZapytania` | `useQuery`, `useQueries` |
| `useZapytanieNieskończone` | `useInfiniteQuery` |
| `useZapytanieZawieszające`, `useZapytaniaZawieszające`, `useZapytanieNieskończoneZawieszające` | `useSuspenseQuery`, `useSuspenseQueries`, `useSuspenseInfiniteQuery` |
| `useMutacja`, `useStanMutacji` | `useMutation`, `useMutationState` |
| `useLiczbaPobierań`, `useLiczbaMutacji` | `useIsFetching`, `useIsMutating` |
| `usePobranieZWyprzedzeniem`, `useResetBłędów` | `usePrefetchQuery`, `useQueryErrorResetBoundary` |
| `opcjeZapytania`, `opcjeZapytaniaNieskończonego`, `opcjeMutacji` | `queryOptions`, `infiniteQueryOptions`, `mutationOptions` |
| `pomińZapytanie`, `zachowajPoprzednieDane` | `skipToken`, `keepPreviousData` |
| `PamięćZapytań`, `PamięćMutacji` | `QueryCache`, `MutationCache` |
| `GranicaNawodnienia`, `odwodnij`, `nawodnij` | `HydrationBoundary`, `dehydrate`, `hydrate` |
| `GranicaResetuBłędów` | `QueryErrorResetBoundary` |
| `menedżerFokusu`, `menedżerSieci` | `focusManager`, `onlineManager` |

Metody klienta:

| PolishTS | QueryClient |
|---|---|
| `pobierzZapytanie`, `pobierzZWyprzedzeniem`, `zapewnijDaneZapytania` | `fetchQuery`, `prefetchQuery`, `ensureQueryData` |
| `pobierzDaneZapytania`, `ustawDaneZapytania`, `pobierzStanZapytania` | `getQueryData`, `setQueryData`, `getQueryState` |
| `unieważnijZapytania`, `odświeżZapytania`, `anulujZapytania` | `invalidateQueries`, `refetchQueries`, `cancelQueries` |
| `skasujZapytania`, `zresetujZapytania`, `wyczyść` | `removeQueries`, `resetQueries`, `clear` |

Angielskie metody nadal działają.

## Opcje i wyniki po polsku

Klucze opcji (`czasŚwieżości`, `poSukcesie`, `parametrNastępnejStrony`) przyjmują hooki, metody i konstruktor klienta, funkcje `opcje…`, pamięci, obserwatorzy i komponenty. Wyniki hooków i metod mają polskie pola (`dane`, `czyBłąd`, `pobierzNastępnąStronę`), a zapytania i obserwatorzy z pamięci mają też polskie metody (`znajdź`, `unieważnij`, `subskrybuj`). Twoje dane nie są przekładane.

Funkcje podane pod polskim kluczem (`funkcjaZapytania`, `funkcjaMutacji`, `poSukcesie`…) dostają kontekst z polskimi polami (`kluczZapytania`, `sygnał`, `parametrStrony`, `klient`, `metadane`), a zdarzenia z `subskrybuj` pamięci mają `rodzaj`, `zapytanie` i `mutacja`.

```ts
stała zadania = useZapytanie({
  kluczZapytania: ["zadania"],
  funkcjaZapytania: ({ sygnał }) => pobierz("/zadania", { signal: sygnał }),
});
```

```ts
stała klient = nowy KlientZapytań({ opcjeDomyślne: { zapytania: { czasŚwieżości: 60_000 } } });
oczekuj klient.unieważnijZapytania({ kluczZapytania: ["zadania"] }, { anulujTrwające: prawda });
```

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 469 z 474 nazw publicznego API (mierzone: `@tanstack/react-query`, `QueryClient`, `typy @tanstack/react-query`, `opcje i wyniki @tanstack/react-query`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@tanstack/react-query` | 63 | 0 | 63 |
| `QueryClient` | 34 | 0 | 34 |
| `typy @tanstack/react-query` | 154 | 0 | 154 |
| `opcje i wyniki @tanstack/react-query` | 218 | 5 | 223 |

- to samo słowo lub skrót po polsku: `status`
- tych właściwości szuka sam React (element JSX i `Context.Provider`): `children`, `key`, `props`, `value`
- Kontekst z polskimi polami (`kluczZapytania`, `sygnał`, `parametrStrony`) dostają funkcje podane pod polskim kluczem; pod `queryFn` i `onSuccess` kontekst jest jak w oryginale. Kontekst `utrwalacz` i pola `akcja` w zdarzeniach pamięci zostają po angielsku.
<!-- /po-angielsku -->

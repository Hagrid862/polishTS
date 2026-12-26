# @polishts/tanstack-query

[TanStack Query](https://tanstack.com/query) (React) z polskimi nazwami. Opcje (`queryKey`, `queryFn`) i pola wyników (`data`, `isPending`, `mutate`) zachowują nazwy z biblioteki, razem z typami.

```bash
npm install @polishts/tanstack-query @tanstack/react-query react
```

```tsx
importuj { DostawcaKlientaZapytań, KlientZapytań, useZapytanie } z "@polishts/tanstack-query";

stała klient = nowy KlientZapytań();

funkcja Zadania() {
  stała { data, isPending } = useZapytanie({
    queryKey: ["zadania"],
    queryFn: asynchroniczna () => (oczekuj fetch("/zadania")).json(),
  });
  zwróć <p>{isPending ? "Ładowanie" : data.length}</p>;
}

eksportuj funkcja Aplikacja() {
  zwróć <DostawcaKlientaZapytań client={klient}><Zadania /></DostawcaKlientaZapytań>;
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

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 248 z 251 nazw publicznego API (mierzone: `@tanstack/react-query`, `QueryClient`, `typy @tanstack/react-query`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@tanstack/react-query` | 60 | 3 | 63 |
| `QueryClient` | 34 | 0 | 34 |
| `typy @tanstack/react-query` | 154 | 0 | 154 |

- wewnętrzne elementy biblioteki, nie do użytku w aplikacji: `dataTagErrorSymbol`, `dataTagSymbol`
- wewnętrzne lub eksperymentalne API (`UNSAFE_*`, `unstable_*`, `experimental_*`), może zniknąć w każdej wersji: `experimental_streamedQuery`
- Polskie klucze opcji i wyników mają `useZapytanie` i `useMutacja`; `useInfiniteQuery`, `useQueries` i `QueryClient` przyjmują opcje po angielsku.
<!-- /po-angielsku -->

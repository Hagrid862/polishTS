/** Tabele polskich kluczy opcji i pól wyników: `{ polska: 'angielska' }`. Angielskie nazwy też działają. */
import { spolszcz, type Schemat } from '@polishts/klucze';

export const OPCJE_ZAPYTANIA = {
  kluczZapytania: 'queryKey',
  funkcjaZapytania: 'queryFn',
  włączone: 'enabled',
  czasŚwieżości: 'staleTime',
  czasPrzechowywania: 'gcTime',
  ponawiaj: 'retry',
  opóźnieniePonowienia: 'retryDelay',
  odświeżajCo: 'refetchInterval',
  odświeżajWTle: 'refetchIntervalInBackground',
  odświeżPrzyFokusie: 'refetchOnWindowFocus',
  odświeżPrzyMontowaniu: 'refetchOnMount',
  odświeżPoPołączeniu: 'refetchOnReconnect',
  ponawiajPrzyMontowaniu: 'retryOnMount',
  wybierz: 'select',
  daneZastępcze: 'placeholderData',
  danePoczątkowe: 'initialData',
  czasDanychPoczątkowych: 'initialDataUpdatedAt',
  zachowanie: 'behavior',
  trybSieci: 'networkMode',
  metadane: 'meta',
  skrótZapytania: 'queryHash',
  funkcjaSkrótuKlucza: 'queryKeyHashFn',
  utrwalacz: 'persister',
  współdzielenieStruktury: 'structuralSharing',
  maksStron: 'maxPages',
  strony: 'pages',
  parametrPierwszejStrony: 'initialPageParam',
  parametrNastępnejStrony: 'getNextPageParam',
  parametrPoprzedniejStrony: 'getPreviousPageParam',
  powiadamiajOZmianach: 'notifyOnChangeProps',
  rzucajBłędy: 'throwOnError',
  zawieszanie: 'suspense',
  subskrybowane: 'subscribed',
  odświeżJeśliNieaktualne: 'revalidateIfStale',
} as const;

export const OPCJE_MUTACJI = {
  kluczMutacji: 'mutationKey',
  funkcjaMutacji: 'mutationFn',
  przyMutacji: 'onMutate',
  poSukcesie: 'onSuccess',
  przyBłędzie: 'onError',
  poZakończeniu: 'onSettled',
  ponawiaj: 'retry',
  opóźnieniePonowienia: 'retryDelay',
  czasPrzechowywania: 'gcTime',
  trybSieci: 'networkMode',
  metadane: 'meta',
  zakres: 'scope',
  rzucajBłędy: 'throwOnError',
} as const;

/** Drugi argument `mutuj` i `mutujAsynchronicznie`. */
export const OPCJE_WYWOŁANIA = { poSukcesie: 'onSuccess', przyBłędzie: 'onError', poZakończeniu: 'onSettled' } as const;

/** `onSuccess`, `onError`… w konfiguracji `PamięćZapytań` i `PamięćMutacji`. */
export const OPCJE_PAMIĘCI = { poSukcesie: 'onSuccess', przyBłędzie: 'onError', poZakończeniu: 'onSettled', przyMutacji: 'onMutate' } as const;

export const FILTRY = {
  kluczZapytania: 'queryKey',
  kluczMutacji: 'mutationKey',
  rodzaj: 'type',
  dokładnie: 'exact',
  warunek: 'predicate',
  nieaktualne: 'stale',
  stanPobierania: 'fetchStatus',
  rodzajOdświeżania: 'refetchType',
} as const;

/** Opcje `odśwież`, `unieważnijZapytania`, `pobierzNastępnąStronę`… */
export const OPCJE_ODŚWIEŻANIA = { anulujTrwające: 'cancelRefetch', rzucajBłędy: 'throwOnError' } as const;
export const OPCJE_ANULOWANIA = { przywróćStan: 'revert', cicho: 'silent' } as const;
export const OPCJE_DANYCH = { czasAktualizacji: 'updatedAt' } as const;

export const OPCJE_ODWADNIANIA = {
  serializujDane: 'serializeData',
  czyOdwadniaćMutację: 'shouldDehydrateMutation',
  czyOdwadniaćZapytanie: 'shouldDehydrateQuery',
  czyUkrywaćBłędy: 'shouldRedactErrors',
} as const;

/** Klucze `defaultOptions` klienta i `nawodnij`. */
export const OPCJE_DOMYŚLNE = {
  zapytania: 'queries',
  mutacje: 'mutations',
  nawodnij: 'hydrate',
  odwodnij: 'dehydrate',
  deserializujDane: 'deserializeData',
} as const;

export const KONFIGURACJA = {
  pamięćZapytań: 'queryCache',
  pamięćMutacji: 'mutationCache',
  opcjeDomyślne: 'defaultOptions',
} as const;

export const OPCJE_STRUMIENIA = {
  funkcjaStrumienia: 'streamFn',
  trybOdświeżania: 'refetchMode',
  reduktor: 'reducer',
  wartośćPoczątkowa: 'initialValue',
} as const;

/** Argument `useZapytania` i `useZapytaniaZawieszające`. */
export const OPCJE_WIELU = { zapytania: 'queries', połącz: 'combine', subskrybowane: 'subscribed' } as const;
export const OPCJE_STANU_MUTACJI = { filtry: 'filters', wybierz: 'select' } as const;
/** Właściwości `GranicaNawodnienia`. */
export const OPCJE_GRANICY = { stan: 'state', opcje: 'options', klientZapytań: 'queryClient' } as const;
export const OPCJE_DOSTAWCY = { klient: 'client' } as const;
/** Dostawca przekazany do `menedżerLimitówCzasu.ustawDostawcęLimitówCzasu`. */
export const DOSTAWCA_CZASU = {
  ustawLimitCzasu: 'setTimeout',
  wyczyśćLimitCzasu: 'clearTimeout',
  ustawInterwał: 'setInterval',
  wyczyśćInterwał: 'clearInterval',
} as const;

export const POLA_WYNIKU = {
  dane: 'data',
  błąd: 'error',
  czyOczekuje: 'isPending',
  czyŁadowanie: 'isLoading',
  czyPobiera: 'isFetching',
  czyBłąd: 'isError',
  czySukces: 'isSuccess',
  czyBezczynne: 'isIdle',
  czyWstrzymane: 'isPaused',
  czyPobrano: 'isFetched',
  czyPobranoPoZamontowaniu: 'isFetchedAfterMount',
  czyBłądŁadowania: 'isLoadingError',
  czyBłądOdświeżania: 'isRefetchError',
  czyPierwszeŁadowanie: 'isInitialLoading',
  czyDaneZastępcze: 'isPlaceholderData',
  czyOdświeża: 'isRefetching',
  czyNieaktualne: 'isStale',
  czyWłączone: 'isEnabled',
  czasAktualizacjiDanych: 'dataUpdatedAt',
  czasAktualizacjiBłędu: 'errorUpdatedAt',
  liczbaNiepowodzeń: 'failureCount',
  przyczynaNiepowodzenia: 'failureReason',
  liczbaBłędów: 'errorUpdateCount',
  obietnica: 'promise',
  stanPobierania: 'fetchStatus',
  odśwież: 'refetch',
  mutuj: 'mutate',
  mutujAsynchronicznie: 'mutateAsync',
  zmienne: 'variables',
  zresetuj: 'reset',
  czasWysłania: 'submittedAt',
  kontekst: 'context',
  pobierzNastępnąStronę: 'fetchNextPage',
  pobierzPoprzedniąStronę: 'fetchPreviousPage',
  maNastępnąStronę: 'hasNextPage',
  maPoprzedniąStronę: 'hasPreviousPage',
  czyBłądNastępnejStrony: 'isFetchNextPageError',
  czyBłądPoprzedniejStrony: 'isFetchPreviousPageError',
  czyPobieraNastępnąStronę: 'isFetchingNextPage',
  czyPobieraPoprzedniąStronę: 'isFetchingPreviousPage',
} as const;

/** Stan zapytania i mutacji (`pobierzStanZapytania`, `useStanMutacji`, `ustawStan`). */
export const POLA_STANU = {
  dane: 'data',
  błąd: 'error',
  liczbaAktualizacjiDanych: 'dataUpdateCount',
  czasAktualizacjiDanych: 'dataUpdatedAt',
  liczbaBłędów: 'errorUpdateCount',
  czasAktualizacjiBłędu: 'errorUpdatedAt',
  liczbaNiepowodzeńPobierania: 'fetchFailureCount',
  przyczynaNiepowodzeniaPobierania: 'fetchFailureReason',
  metadanePobierania: 'fetchMeta',
  czyUnieważnione: 'isInvalidated',
  stanPobierania: 'fetchStatus',
  liczbaNiepowodzeń: 'failureCount',
  przyczynaNiepowodzenia: 'failureReason',
  czyWstrzymane: 'isPaused',
  zmienne: 'variables',
  kontekst: 'context',
  czasWysłania: 'submittedAt',
} as const;

/** Elementy wyniku `odwodnij`. */
export const POLA_ODWODNIONE = {
  stan: 'state',
  kluczZapytania: 'queryKey',
  skrótZapytania: 'queryHash',
  czasOdwodnienia: 'dehydratedAt',
  rodzajZapytania: 'queryType',
  kluczMutacji: 'mutationKey',
  metadane: 'meta',
  zakres: 'scope',
  obietnica: 'promise',
} as const;

/** Zdarzenia z `subskrybuj` pamięci zapytań i mutacji. */
export const ZDARZENIE = { rodzaj: 'type', zapytanie: 'query', mutacja: 'mutation', akcja: 'action', obserwator: 'observer' } as const;

/** `zdarzenie.akcja`: akcja, którą zapytanie albo mutacja zmieniły swój stan. */
export const AKCJA = { ...POLA_STANU, rodzaj: 'type', metadane: 'meta', ręcznie: 'manual', stan: 'state' } as const;

export const STRONY = { strony: 'pages', parametryStron: 'pageParams' } as const;
export const ZAPYTANIA_I_MUTACJE = { zapytania: 'queries', mutacje: 'mutations' } as const;
/** Wartość z `useResetBłędów` i z funkcji w `GranicaResetuBłędów`. */
export const RESET_BŁĘDÓW = { zresetuj: 'reset', wyczyśćZresetowanie: 'clearReset', czyZresetowano: 'isReset' } as const;

export const SCHEMAT_DOMYŚLNYCH: Schemat = {
  klucze: OPCJE_DOMYŚLNE,
  wewnątrz: {
    queries: { klucze: OPCJE_ZAPYTANIA },
    mutations: { klucze: OPCJE_MUTACJI },
    hydrate: {
      klucze: OPCJE_DOMYŚLNE,
      wewnątrz: { queries: { klucze: OPCJE_ZAPYTANIA }, mutations: { klucze: OPCJE_MUTACJI } },
    },
    dehydrate: { klucze: OPCJE_ODWADNIANIA },
  },
};

/** `nawodnij(klient, stan, { opcjeDomyślne })`. */
export const SCHEMAT_NAWADNIANIA: Schemat = { klucze: KONFIGURACJA, wewnątrz: { defaultOptions: SCHEMAT_DOMYŚLNYCH } };
export const SCHEMAT_KONFIGURACJI = SCHEMAT_NAWADNIANIA;
export const SCHEMAT_GRANICY: Schemat = { klucze: OPCJE_GRANICY, wewnątrz: { options: SCHEMAT_NAWADNIANIA } };

/** Opcje zapytania albo mutacji (klucze się nie kłócą). */
export const WSZYSTKIE_OPCJE = { ...OPCJE_ZAPYTANIA, ...OPCJE_MUTACJI };

/**
 * Polskie nazwy tylko dla pól, które obiekt ma. Opcje domyślne wracają potem do biblioteki, więc
 * brakujący klucz nie może się w nich pojawić nawet jako `undefined`.
 */
export function dopiszObecne<T>(wartość: T, tabela: Readonly<Record<string, string>>): T {
  if (!wartość || typeof wartość !== 'object') return wartość;
  const obecne = Object.fromEntries(Object.entries(tabela).filter(([, angielska]) => angielska in wartość));
  return spolszcz(wartość, obecne);
}

/** Wynik `pobierzOpcjeDomyślne`. */
export function spolszczDomyślne<T>(opcje: T): T {
  const o = opcje as { queries?: unknown; mutations?: unknown };
  dopiszObecne(o.queries, OPCJE_ZAPYTANIA);
  dopiszObecne(o.mutations, OPCJE_MUTACJI);
  return dopiszObecne(opcje, OPCJE_DOMYŚLNE);
}

/** Dodaje polskie nazwy elementom tablicy albo pojedynczemu obiektowi. */
export function spolszczKażdy<T>(wartość: T, tabela: Readonly<Record<string, string>>): T {
  if (!Array.isArray(wartość)) return spolszcz(wartość, tabela);
  for (const element of wartość) spolszcz(element, tabela);
  return wartość;
}

/** `{ pages, pageParams }` z zapytania nieskończonego; inne dane zostają nietknięte. */
export function spolszczStrony<T>(dane: T): T {
  const d = dane as { pages?: unknown; pageParams?: unknown } | null | undefined;
  return Array.isArray(d?.pages) && Array.isArray(d.pageParams) ? spolszcz(dane, STRONY) : dane;
}

export function spolszczOdwodnione<T>(stan: T): T {
  const s = stan as { queries?: unknown; mutations?: unknown };
  spolszczKażdy(s.queries, POLA_ODWODNIONE);
  spolszczKażdy(s.mutations, POLA_ODWODNIONE);
  return spolszcz(stan, ZAPYTANIA_I_MUTACJE);
}

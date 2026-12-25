/** Polskie metody na prototypie `QueryClient`, więc mają je też klienci utworzeni przez inne biblioteki. */
import { QueryClient } from '@tanstack/react-query';

const METODY = {
  pobierzZapytanie: 'fetchQuery',
  pobierzZWyprzedzeniem: 'prefetchQuery',
  zapewnijDaneZapytania: 'ensureQueryData',
  pobierzDaneZapytania: 'getQueryData',
  ustawDaneZapytania: 'setQueryData',
  pobierzStanZapytania: 'getQueryState',
  unieważnijZapytania: 'invalidateQueries',
  odświeżZapytania: 'refetchQueries',
  anulujZapytania: 'cancelQueries',
  skasujZapytania: 'removeQueries',
  zresetujZapytania: 'resetQueries',
  wyczyść: 'clear',
  domyślneOpcjeMutacji: 'defaultMutationOptions',
  domyślneOpcjeZapytania: 'defaultQueryOptions',
  zapewnijDaneNieskończone: 'ensureInfiniteQueryData',
  pobierzNieskończone: 'fetchInfiniteQuery',
  pobierzOpcjeDomyślne: 'getDefaultOptions',
  pobierzPamięćMutacji: 'getMutationCache',
  pobierzDomyślneMutacji: 'getMutationDefaults',
  pobierzDaneZapytań: 'getQueriesData',
  pobierzPamięćZapytań: 'getQueryCache',
  pobierzDomyślneZapytania: 'getQueryDefaults',
  zapytajNieskończenie: 'infiniteQuery',
  liczbaPobierań: 'isFetching',
  liczbaMutacji: 'isMutating',
  zamontuj: 'mount',
  pobierzNieskończoneZWyprzedzeniem: 'prefetchInfiniteQuery',
  zapytaj: 'query',
  wznówWstrzymaneMutacje: 'resumePausedMutations',
  ustawOpcjeDomyślne: 'setDefaultOptions',
  ustawDomyślneMutacji: 'setMutationDefaults',
  ustawDaneZapytań: 'setQueriesData',
  ustawDomyślneZapytania: 'setQueryDefaults',
  odmontuj: 'unmount',
} as const;

type Metody = typeof METODY;

declare module '@tanstack/react-query' {
  interface QueryClient {
    pobierzZapytanie: QueryClient[Metody['pobierzZapytanie']];
    pobierzZWyprzedzeniem: QueryClient[Metody['pobierzZWyprzedzeniem']];
    zapewnijDaneZapytania: QueryClient[Metody['zapewnijDaneZapytania']];
    pobierzDaneZapytania: QueryClient[Metody['pobierzDaneZapytania']];
    ustawDaneZapytania: QueryClient[Metody['ustawDaneZapytania']];
    pobierzStanZapytania: QueryClient[Metody['pobierzStanZapytania']];
    unieważnijZapytania: QueryClient[Metody['unieważnijZapytania']];
    odświeżZapytania: QueryClient[Metody['odświeżZapytania']];
    anulujZapytania: QueryClient[Metody['anulujZapytania']];
    skasujZapytania: QueryClient[Metody['skasujZapytania']];
    zresetujZapytania: QueryClient[Metody['zresetujZapytania']];
    wyczyść: QueryClient[Metody['wyczyść']];
    domyślneOpcjeMutacji: QueryClient[Metody['domyślneOpcjeMutacji']];
    domyślneOpcjeZapytania: QueryClient[Metody['domyślneOpcjeZapytania']];
    zapewnijDaneNieskończone: QueryClient[Metody['zapewnijDaneNieskończone']];
    pobierzNieskończone: QueryClient[Metody['pobierzNieskończone']];
    pobierzOpcjeDomyślne: QueryClient[Metody['pobierzOpcjeDomyślne']];
    pobierzPamięćMutacji: QueryClient[Metody['pobierzPamięćMutacji']];
    pobierzDomyślneMutacji: QueryClient[Metody['pobierzDomyślneMutacji']];
    pobierzDaneZapytań: QueryClient[Metody['pobierzDaneZapytań']];
    pobierzPamięćZapytań: QueryClient[Metody['pobierzPamięćZapytań']];
    pobierzDomyślneZapytania: QueryClient[Metody['pobierzDomyślneZapytania']];
    zapytajNieskończenie: QueryClient[Metody['zapytajNieskończenie']];
    liczbaPobierań: QueryClient[Metody['liczbaPobierań']];
    liczbaMutacji: QueryClient[Metody['liczbaMutacji']];
    zamontuj: QueryClient[Metody['zamontuj']];
    pobierzNieskończoneZWyprzedzeniem: QueryClient[Metody['pobierzNieskończoneZWyprzedzeniem']];
    zapytaj: QueryClient[Metody['zapytaj']];
    wznówWstrzymaneMutacje: QueryClient[Metody['wznówWstrzymaneMutacje']];
    ustawOpcjeDomyślne: QueryClient[Metody['ustawOpcjeDomyślne']];
    ustawDomyślneMutacji: QueryClient[Metody['ustawDomyślneMutacji']];
    ustawDaneZapytań: QueryClient[Metody['ustawDaneZapytań']];
    ustawDomyślneZapytania: QueryClient[Metody['ustawDomyślneZapytania']];
    odmontuj: QueryClient[Metody['odmontuj']];
  }
}

export function zainstalujMetody(): void {
  const prototyp = QueryClient.prototype as any;
  for (const [polska, angielska] of Object.entries(METODY)) {
    prototyp[polska] = function (this: any, ...argumenty: unknown[]) {
      return this[angielska](...argumenty);
    };
  }
}

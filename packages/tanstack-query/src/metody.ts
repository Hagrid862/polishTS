/** Polskie metody na prototypie `QueryClient`, więc mają je też klienci utworzeni przez inne biblioteki. */
import type { ZPolami, ZPolskimi } from '@polishts/klucze';
import {
  QueryClient,
  type CancelOptions,
  type DefaultError,
  type DefaultOptions,
  type DefaultedQueryObserverOptions,
  type EnsureInfiniteQueryDataOptions,
  type FetchInfiniteQueryOptions,
  type InferDataFromTag,
  type InferErrorFromTag,
  type InfiniteData,
  type InvalidateOptions,
  type InvalidateQueryFilters,
  type MutationFilters,
  type MutationOptions,
  type QueryFilters,
  type QueryKey,
  type QueryState,
  type RefetchOptions,
  type RefetchQueryFilters,
  type ResetOptions,
  type SetDataOptions,
  type Updater,
} from '@tanstack/react-query';
import { aliasy, type Przekład } from './aliasy.js';
import type { OpcjeDomyślnePoPolsku, DomyślneMutacji, DomyślneZapytań } from './klasy.js';
import type { OpcjeNieskończoneZPolskimiKluczami } from './hooki.js';
import type { OpcjeMutacjiZPolskimiKluczami, OpcjeZPolskimiKluczami, ZeStronami } from './klucze.js';
import {
  FILTRY,
  OPCJE_ANULOWANIA,
  OPCJE_DANYCH,
  OPCJE_MUTACJI,
  OPCJE_ODŚWIEŻANIA,
  OPCJE_ZAPYTANIA,
  POLA_STANU,
  OPCJE_DOMYŚLNE,
  SCHEMAT_DOMYŚLNYCH,
  dopiszObecne,
  spolszczDomyślne,
  spolszczStrony,
} from './tabele.js';
import { spolszcz } from '@polishts/klucze';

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

const zapytanie: Przekład = { argumenty: [OPCJE_ZAPYTANIA] };
const nieskończone: Przekład = { argumenty: [OPCJE_ZAPYTANIA], wynik: spolszczStrony };
const filtry: Przekład = { argumenty: [FILTRY] };
const odświeżanie: Przekład = { argumenty: [FILTRY, OPCJE_ODŚWIEŻANIA] };

/** Które argumenty metody mają polskie klucze i którym wynikom dodać polskie pola. */
const PRZEKŁADY: Partial<Record<keyof Metody, Przekład>> = {
  pobierzZapytanie: zapytanie,
  pobierzZWyprzedzeniem: zapytanie,
  zapewnijDaneZapytania: zapytanie,
  zapytaj: zapytanie,
  domyślneOpcjeZapytania: zapytanie,
  domyślneOpcjeMutacji: { argumenty: [OPCJE_MUTACJI] },
  pobierzNieskończone: nieskończone,
  zapewnijDaneNieskończone: nieskończone,
  zapytajNieskończenie: nieskończone,
  pobierzNieskończoneZWyprzedzeniem: zapytanie,
  unieważnijZapytania: odświeżanie,
  odświeżZapytania: odświeżanie,
  zresetujZapytania: odświeżanie,
  anulujZapytania: { argumenty: [FILTRY, OPCJE_ANULOWANIA] },
  skasujZapytania: filtry,
  liczbaPobierań: filtry,
  liczbaMutacji: filtry,
  pobierzDaneZapytań: filtry,
  ustawDaneZapytania: { argumenty: [undefined, undefined, OPCJE_DANYCH] },
  ustawDaneZapytań: { argumenty: [FILTRY, undefined, OPCJE_DANYCH] },
  ustawOpcjeDomyślne: { argumenty: [SCHEMAT_DOMYŚLNYCH] },
  ustawDomyślneZapytania: { argumenty: [undefined, OPCJE_ZAPYTANIA] },
  ustawDomyślneMutacji: { argumenty: [undefined, OPCJE_MUTACJI] },
  pobierzStanZapytania: { wynik: (stan) => spolszcz(stan, POLA_STANU) },
  pobierzOpcjeDomyślne: { wynik: spolszczDomyślne },
  pobierzDomyślneZapytania: { wynik: (opcje) => dopiszObecne(opcje, OPCJE_ZAPYTANIA) },
  pobierzDomyślneMutacji: { wynik: (opcje) => dopiszObecne(opcje, OPCJE_MUTACJI) },
};

type Zapytanie<F, E, D, K extends QueryKey> = OpcjeZPolskimiKluczami<F, E, D, K> & { odświeżJeśliNieaktualne?: boolean };
type Nieskończone<F, E, D, K extends QueryKey, P> = OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P> & { strony?: number };
type Filtry<F = QueryFilters> = ZPolskimi<F, typeof FILTRY>;
type Odświeżanie<O> = ZPolskimi<O, typeof OPCJE_ODŚWIEŻANIA>;
type Strony<F, P> = Promise<ZeStronami<InfiniteData<F, P>>>;

/** `pobierzZapytanie` i `zapytaj` z polskimi kluczami opcji. */
type PobieraniePoPolsku = <F, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: Zapytanie<F, E, D, K>) => Promise<D>;

declare module '@tanstack/react-query' {
  interface QueryClient {
    pobierzDaneZapytania: QueryClient[Metody['pobierzDaneZapytania']];
    wyczyść: QueryClient[Metody['wyczyść']];
    pobierzPamięćMutacji: QueryClient[Metody['pobierzPamięćMutacji']];
    pobierzDomyślneMutacji: (kluczMutacji: QueryKey) => ZPolami<ReturnType<QueryClient['getMutationDefaults']>, typeof OPCJE_MUTACJI>;
    pobierzPamięćZapytań: QueryClient[Metody['pobierzPamięćZapytań']];
    pobierzDomyślneZapytania: (kluczZapytania: QueryKey) => ZPolami<ReturnType<QueryClient['getQueryDefaults']>, typeof OPCJE_ZAPYTANIA>;
    zamontuj: QueryClient[Metody['zamontuj']];
    wznówWstrzymaneMutacje: QueryClient[Metody['wznówWstrzymaneMutacje']];
    odmontuj: QueryClient[Metody['odmontuj']];
    pobierzZapytanie: QueryClient['fetchQuery'] & PobieraniePoPolsku;
    zapytaj: QueryClient['query'] & PobieraniePoPolsku;
    zapewnijDaneZapytania: QueryClient['ensureQueryData'] & PobieraniePoPolsku;
    pobierzZWyprzedzeniem: QueryClient['prefetchQuery']
      & (<F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: Zapytanie<F, E, D, K>) => Promise<void>);
    domyślneOpcjeZapytania: QueryClient['defaultQueryOptions']
      & (<F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: Zapytanie<F, E, D, K>) => DefaultedQueryObserverOptions<F, E, D, F, K>);
    domyślneOpcjeMutacji: QueryClient['defaultMutationOptions']
      & (<D = unknown, E = DefaultError, Z = void, K = unknown>(opcje?: OpcjeMutacjiZPolskimiKluczami<D, E, Z, K>) => MutationOptions<D, E, Z, K>);

    pobierzNieskończone: (<F, E = DefaultError, D = F, K extends QueryKey = QueryKey, P = unknown>(opcje: FetchInfiniteQueryOptions<F, E, D, K, P>) => Strony<D, P>)
      & (<F, E = DefaultError, K extends QueryKey = QueryKey, P = unknown>(opcje: Nieskończone<F, E, InfiniteData<F>, K, P>) => Strony<F, P>);
    zapewnijDaneNieskończone: (<F, E = DefaultError, D = F, K extends QueryKey = QueryKey, P = unknown>(opcje: EnsureInfiniteQueryDataOptions<F, E, D, K, P>) => Strony<D, P>)
      & (<F, E = DefaultError, K extends QueryKey = QueryKey, P = unknown>(opcje: Nieskończone<F, E, InfiniteData<F>, K, P> & { odświeżJeśliNieaktualne?: boolean }) => Strony<F, P>);
    zapytajNieskończenie: QueryClient['infiniteQuery']
      & (<F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(opcje: Nieskończone<F, E, D, K, P>) => Promise<ZeStronami<D>>);
    pobierzNieskończoneZWyprzedzeniem: QueryClient['prefetchInfiniteQuery']
      & (<F, E = DefaultError, K extends QueryKey = QueryKey, P = unknown>(opcje: Nieskończone<F, E, InfiniteData<F>, K, P>) => Promise<void>);

    // Trzeci argument jest tu wymagany, żeby wywołanie z dwoma sprawdzał tylko typ z biblioteki.
    ustawDaneZapytania: QueryClient['setQueryData'] & (<F = unknown, T extends QueryKey = QueryKey, W = InferDataFromTag<F, T>>(
      kluczZapytania: T,
      aktualizacja: Updater<InferDataFromTag<NoInfer<F>, T> | undefined, NoInfer<W> | undefined>,
      opcje: ZPolskimi<SetDataOptions, typeof OPCJE_DANYCH>,
    ) => NoInfer<W> | undefined);
    ustawDaneZapytań: QueryClient['setQueriesData'] & (<F>(
      filtry: Filtry,
      aktualizacja: Updater<NoInfer<F> | undefined, NoInfer<F> | undefined>,
      opcje?: ZPolskimi<SetDataOptions, typeof OPCJE_DANYCH>,
    ) => Array<[QueryKey, F | undefined]>);
    pobierzStanZapytania: <F = unknown, E = DefaultError, T extends QueryKey = QueryKey, W = InferDataFromTag<F, T>, B = InferErrorFromTag<E, T>>(
      kluczZapytania: T,
    ) => ZPolami<QueryState<W, B>, typeof POLA_STANU> | undefined;
    pobierzDaneZapytań: QueryClient['getQueriesData'] & (<F = unknown>(filtry: Filtry) => Array<[QueryKey, F | undefined]>);

    unieważnijZapytania: QueryClient['invalidateQueries']
      & (<T extends QueryKey = QueryKey>(filtry?: Filtry<InvalidateQueryFilters<T>>, opcje?: Odświeżanie<InvalidateOptions>) => Promise<void>);
    odświeżZapytania: QueryClient['refetchQueries']
      & (<T extends QueryKey = QueryKey>(filtry?: Filtry<RefetchQueryFilters<T>>, opcje?: Odświeżanie<RefetchOptions>) => Promise<void>);
    zresetujZapytania: QueryClient['resetQueries']
      & (<T extends QueryKey = QueryKey>(filtry?: Filtry<QueryFilters<T>>, opcje?: Odświeżanie<ResetOptions>) => Promise<void>);
    anulujZapytania: QueryClient['cancelQueries']
      & (<T extends QueryKey = QueryKey>(filtry?: Filtry<QueryFilters<T>>, opcje?: ZPolskimi<CancelOptions, typeof OPCJE_ANULOWANIA>) => Promise<void>);
    skasujZapytania: QueryClient['removeQueries'] & (<T extends QueryKey = QueryKey>(filtry?: Filtry<QueryFilters<T>>) => void);
    liczbaPobierań: QueryClient['isFetching'] & ((filtry?: Filtry) => number);
    liczbaMutacji: QueryClient['isMutating'] & ((filtry?: Filtry<Omit<MutationFilters, 'status'>>) => number);

    pobierzOpcjeDomyślne: () => ZPolami<Omit<DefaultOptions, 'queries' | 'mutations'> & {
      queries?: ZPolami<NonNullable<DefaultOptions['queries']>, typeof OPCJE_ZAPYTANIA>;
      mutations?: ZPolami<NonNullable<DefaultOptions['mutations']>, typeof OPCJE_MUTACJI>;
    }, typeof OPCJE_DOMYŚLNE>;
    ustawOpcjeDomyślne: QueryClient['setDefaultOptions'] & ((opcje: OpcjeDomyślnePoPolsku) => void);
    ustawDomyślneZapytania: QueryClient['setQueryDefaults'] & ((kluczZapytania: QueryKey, opcje: DomyślneZapytań) => void);
    ustawDomyślneMutacji: QueryClient['setMutationDefaults'] & ((kluczMutacji: QueryKey, opcje: DomyślneMutacji) => void);
  }
}

export function zainstalujMetody(): void {
  aliasy(QueryClient.prototype, METODY, {}, PRZEKŁADY);
}

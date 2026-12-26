/** Pozostałe hooki, funkcje opcji i komponenty z polskimi kluczami. Angielskie też działają. */
import { spolszcz, type Schemat, type ZPolskimi } from '@polishts/klucze';
import { przełóż, zKluczami, type FunkcjaZapytaniaPoPolsku, type KontekstZapytania } from './kontekst.js';
import {
  HydrationBoundary,
  QueryClientProvider,
  QueryErrorResetBoundary,
  dehydrate,
  dehydrateQuery,
  experimental_streamedQuery,
  hydrate,
  infiniteQueryOptions,
  mutationOptions,
  queryOptions,
  useInfiniteQuery,
  useIsFetching,
  useIsMutating,
  useMutationState,
  usePrefetchInfiniteQuery,
  usePrefetchQuery,
  useQueries,
  useQueryErrorResetBoundary,
  useSuspenseInfiniteQuery,
  useSuspenseQueries,
  useSuspenseQuery,
  type DataTag,
  type DefaultError,
  type DefinedInitialDataInfiniteOptions,
  type DefinedUseInfiniteQueryResult,
  type DehydrateOptions,
  type DehydratedState,
  type GetNextPageParamFunction,
  type GetPreviousPageParamFunction,
  type HydrationBoundaryProps,
  type InfiniteData,
  type Mutation,
  type MutationFilters,
  type MutationState,
  type QueriesOptions,
  type QueriesResults,
  type QueryClient,
  type QueryClientProviderProps,
  type QueryErrorResetBoundaryProps,
  type QueryFilters,
  type QueryFunction,
  type QueryKey,
  type SkipToken,
  type SuspenseQueriesOptions,
  type SuspenseQueriesResults,
  type UseInfiniteQueryOptions,
  type UseInfiniteQueryResult,
  type UsePrefetchInfiniteQueryOptions,
  type UsePrefetchQueryOptions,
  type UseQueryOptions,
  type UseQueryResult,
  type UseSuspenseInfiniteQueryOptions,
  type UseSuspenseInfiniteQueryResult,
  type UseSuspenseQueryOptions,
  type UseSuspenseQueryResult,
} from '@tanstack/react-query';
import { createElement, type ReactElement, type ReactNode } from 'react';
import {
  spolszczWynik,
  type OpcjeMutacjiZPolskimiKluczami,
  type OpcjeZPolskimiKluczami,
  type PolskieOpcjeZapytania,
  type ZPolskimStanem,
  type ZPolskimiPolami,
  type ZPolskimiStronami,
} from './klucze.js';
import type { DomyślneNawadniania } from './klasy.js';
import {
  FILTRY,
  OPCJE_DOSTAWCY,
  OPCJE_MUTACJI,
  OPCJE_ODWADNIANIA,
  OPCJE_STANU_MUTACJI,
  OPCJE_STRUMIENIA,
  OPCJE_WIELU,
  OPCJE_ZAPYTANIA,
  POLA_STANU,
  POLA_ODWODNIONE,
  RESET_BŁĘDÓW,
  SCHEMAT_GRANICY,
  SCHEMAT_NAWADNIANIA,
  spolszczKażdy,
  spolszczOdwodnione,
} from './tabele.js';

type Funkcja = (...argumenty: any[]) => any;

// Hooki wołają oryginały przez ten rzut: typy opisują interfejsy `Use…` poniżej.
const f = (funkcja: unknown): Funkcja => funkcja as Funkcja;

const zapytanie = <T>(opcje: T): T => przełóż(opcje, OPCJE_ZAPYTANIA);

// ——— Zapytania zawieszające i nieskończone ———

type Zawieszające<F, E, D, K extends QueryKey> =
  Omit<OpcjeZPolskimiKluczami<F, E, D, K>, 'enabled' | 'włączone' | 'placeholderData' | 'daneZastępcze' | 'throwOnError' | 'rzucajBłędy' | 'funkcjaZapytania'>
  & { funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<F, K> };

export interface UseZapytanieZawieszające {
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: UseSuspenseQueryOptions<F, E, D, K>, klient?: QueryClient): ZPolskimiPolami<UseSuspenseQueryResult<D, E>>;
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: Zawieszające<F, E, D, K>, klient?: QueryClient): ZPolskimiPolami<UseSuspenseQueryResult<D, E>>;
}

/** `useSuspenseQuery`. @tłumaczy useSuspenseQuery */
export const useZapytanieZawieszające = ((opcje: object, klient?: QueryClient) =>
  spolszczWynik(f(useSuspenseQuery)(zapytanie(opcje), klient))) as UseZapytanieZawieszające;

/** Opcje zapytania nieskończonego z kluczami po polsku. */
export type OpcjeNieskończoneZPolskimiKluczami<F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown> =
  Omit<UseInfiniteQueryOptions<F, E, D, K, P>, 'queryKey' | 'queryFn' | 'initialPageParam' | 'getNextPageParam' | 'getPreviousPageParam' | 'select'>
  & Omit<PolskieOpcjeZapytania<F, E, D, K>, 'włączone' | 'odświeżajCo' | 'odświeżPrzyFokusie' | 'odświeżPrzyMontowaniu' | 'odświeżPoPołączeniu' | 'ponawiajPrzyMontowaniu' | 'czasŚwieżości' | 'zachowanie' | 'utrwalacz' | 'rzucajBłędy' | 'powiadamiajOZmianach' | 'czasDanychPoczątkowych'>
  & Pick<ZPolskimi<UseInfiniteQueryOptions<F, E, D, K, P>, typeof OPCJE_ZAPYTANIA>, 'włączone' | 'czasŚwieżości' | 'odświeżajCo' | 'odświeżPrzyFokusie' | 'odświeżPrzyMontowaniu' | 'odświeżPoPołączeniu' | 'ponawiajPrzyMontowaniu' | 'powiadamiajOZmianach' | 'rzucajBłędy' | 'czasDanychPoczątkowych' | 'daneZastępcze' | 'danePoczątkowe' | 'maksStron'>
  & {
    kluczZapytania: K;
    funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<F, K, P> | SkipToken;
    parametrPierwszejStrony: P;
    parametrNastępnejStrony: GetNextPageParamFunction<P, F>;
    parametrPoprzedniejStrony?: GetPreviousPageParamFunction<P, F>;
    wybierz?: (dane: InfiniteData<F, P>) => D;
  };

export interface UseZapytanieNieskończone {
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(opcje: DefinedInitialDataInfiniteOptions<F, E, D, K, P>, klient?: QueryClient): ZPolskimiStronami<DefinedUseInfiniteQueryResult<D, E>>;
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(opcje: UseInfiniteQueryOptions<F, E, D, K, P>, klient?: QueryClient): ZPolskimiStronami<UseInfiniteQueryResult<D, E>>;
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(opcje: OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P>, klient?: QueryClient): ZPolskimiStronami<UseInfiniteQueryResult<D, E>>;
}

/** `useInfiniteQuery`. @tłumaczy useInfiniteQuery */
export const useZapytanieNieskończone = ((opcje: object, klient?: QueryClient) =>
  spolszczWynik(f(useInfiniteQuery)(zapytanie(opcje), klient), true)) as UseZapytanieNieskończone;

export interface UseZapytanieNieskończoneZawieszające {
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(opcje: UseSuspenseInfiniteQueryOptions<F, E, D, K, P>, klient?: QueryClient): ZPolskimiStronami<UseSuspenseInfiniteQueryResult<D, E>>;
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(
    opcje: Omit<OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P>, 'enabled' | 'włączone' | 'placeholderData' | 'daneZastępcze' | 'throwOnError' | 'rzucajBłędy' | 'funkcjaZapytania'> & { funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<F, K, P> },
    klient?: QueryClient,
  ): ZPolskimiStronami<UseSuspenseInfiniteQueryResult<D, E>>;
}

/** `useSuspenseInfiniteQuery`. @tłumaczy useSuspenseInfiniteQuery */
export const useZapytanieNieskończoneZawieszające = ((opcje: object, klient?: QueryClient) =>
  spolszczWynik(f(useSuspenseInfiniteQuery)(zapytanie(opcje), klient), true)) as UseZapytanieNieskończoneZawieszające;

// ——— Wiele zapytań naraz ———

type KażdyZPolami<T> = { [I in keyof T]: ZPolskimiPolami<T[I]> };

/** Jedno zapytanie na liście, z kluczami po polsku albo po angielsku. */
export type ZapytanieZListy =
  | (Omit<OpcjeZPolskimiKluczami<any, any, any, any>, 'queryKey' | 'queryFn' | 'wybierz' | 'select'> & { wybierz?: (dane: any) => unknown })
  | UseQueryOptions<any, any, any, any>;

type DaneZapytania<Q> = Q extends { wybierz: (dane: any) => infer D } ? D
  : Q extends { select: (dane: any) => infer D } ? D
    : Q extends { funkcjaZapytania: (...argumenty: any[]) => infer W } ? Awaited<W>
      : Q extends { queryFn: (...argumenty: any[]) => infer W } ? Awaited<W> : unknown;

type WynikiZListy<Q> = { -readonly [I in keyof Q]: ZPolskimiPolami<UseQueryResult<DaneZapytania<Q[I]>>> };

export interface UseZapytania {
  <T extends any[], C = KażdyZPolami<QueriesResults<T>>>(
    opcje: { queries: readonly [...QueriesOptions<T>]; combine?: (wyniki: KażdyZPolami<QueriesResults<T>>) => C; połącz?: (wyniki: KażdyZPolami<QueriesResults<T>>) => C; subscribed?: boolean; subskrybowane?: boolean },
    klient?: QueryClient,
  ): C;
  <const Q extends readonly ZapytanieZListy[], C = WynikiZListy<Q>>(
    opcje: { zapytania: Q; połącz?: (wyniki: WynikiZListy<Q>) => C; subscribed?: boolean; subskrybowane?: boolean },
    klient?: QueryClient,
  ): C;
}

export interface UseZapytaniaZawieszające {
  <T extends any[], C = KażdyZPolami<SuspenseQueriesResults<T>>>(
    opcje: { queries: readonly [...SuspenseQueriesOptions<T>]; combine?: (wyniki: KażdyZPolami<SuspenseQueriesResults<T>>) => C; połącz?: (wyniki: KażdyZPolami<SuspenseQueriesResults<T>>) => C },
    klient?: QueryClient,
  ): C;
  <const Q extends readonly ZapytanieZListy[], C = WynikiZListy<Q>>(
    opcje: { zapytania: Q; połącz?: (wyniki: WynikiZListy<Q>) => C },
    klient?: QueryClient,
  ): C;
}

const SCHEMAT_WIELU: Schemat = { klucze: OPCJE_WIELU, wewnątrz: { queries: { klucze: OPCJE_ZAPYTANIA } } };
const listy = new WeakMap<object, unknown[]>();
const łączenia = new WeakMap<Funkcja, Funkcja>();

function spolszczListę(wyniki: object[]): unknown[] {
  let lista = listy.get(wyniki);
  if (!lista) listy.set(wyniki, (lista = wyniki.map((w) => spolszczWynik(w))));
  return lista;
}

/** Jedno opakowanie na funkcję `połącz`, żeby TanStack Query mógł zapamiętać jej wynik. */
function zPolskimiWynikami(połącz: Funkcja): Funkcja {
  let opakowana = łączenia.get(połącz);
  if (!opakowana) łączenia.set(połącz, (opakowana = (wyniki: object[]) => połącz(spolszczListę(wyniki))));
  return opakowana;
}

function wiele(hook: unknown, opcje: object, klient?: QueryClient): any {
  const angielskie = przełóż(opcje, SCHEMAT_WIELU) as { combine?: Funkcja };
  const { combine } = angielskie;
  if (combine) return f(hook)({ ...angielskie, combine: zPolskimiWynikami(combine) }, klient);
  return spolszczListę(f(hook)(angielskie, klient));
}

/** `useQueries`. @tłumaczy useQueries */
export const useZapytania = ((opcje: object, klient?: QueryClient) => wiele(useQueries, opcje, klient)) as UseZapytania;
/** `useSuspenseQueries`. @tłumaczy useSuspenseQueries */
export const useZapytaniaZawieszające = ((opcje: object, klient?: QueryClient) => wiele(useSuspenseQueries, opcje, klient)) as UseZapytaniaZawieszające;

// ——— Pobieranie z wyprzedzeniem, liczniki, stan mutacji ———

export interface UsePobranieZWyprzedzeniem {
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: UsePrefetchQueryOptions<F, E, D, K>, klient?: QueryClient): void;
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: OpcjeZPolskimiKluczami<F, E, D, K>, klient?: QueryClient): void;
}

/** `usePrefetchQuery`. @tłumaczy usePrefetchQuery */
export const usePobranieZWyprzedzeniem = ((opcje: object, klient?: QueryClient) =>
  f(usePrefetchQuery)(zapytanie(opcje), klient)) as UsePobranieZWyprzedzeniem;

export interface UsePobranieNieskończoneZWyprzedzeniem {
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey, P = unknown>(opcje: UsePrefetchInfiniteQueryOptions<F, E, D, K, P>, klient?: QueryClient): void;
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(opcje: OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P>, klient?: QueryClient): void;
}

/** `usePrefetchInfiniteQuery`. @tłumaczy usePrefetchInfiniteQuery */
export const usePobranieNieskończoneZWyprzedzeniem = ((opcje: object, klient?: QueryClient) =>
  f(usePrefetchInfiniteQuery)(zapytanie(opcje), klient)) as UsePobranieNieskończoneZWyprzedzeniem;

/** `useIsFetching`. @tłumaczy useIsFetching */
export const useLiczbaPobierań = (filtry?: ZPolskimi<QueryFilters, typeof FILTRY>, klient?: QueryClient): number =>
  useIsFetching(przełóż(filtry, FILTRY), klient);

/** `useIsMutating`. @tłumaczy useIsMutating */
export const useLiczbaMutacji = (filtry?: ZPolskimi<Omit<MutationFilters, 'status'>, typeof FILTRY>, klient?: QueryClient): number =>
  useIsMutating(przełóż(filtry, FILTRY), klient);

export interface UseStanMutacji {
  <R = MutationState, M extends Mutation<any, any, any, any> = Mutation>(
    opcje?: { filters?: ZPolskimi<MutationFilters, typeof FILTRY>; filtry?: ZPolskimi<MutationFilters, typeof FILTRY>; select?: (mutacja: M) => R; wybierz?: (mutacja: M) => R },
    klient?: QueryClient,
  ): ZPolskimStanem<R>[];
}

const SCHEMAT_STANU_MUTACJI: Schemat = { klucze: OPCJE_STANU_MUTACJI, wewnątrz: { filters: { klucze: FILTRY } } };

/** `useMutationState`. @tłumaczy useMutationState */
export const useStanMutacji = ((opcje?: object, klient?: QueryClient) => {
  const angielskie = przełóż(opcje, SCHEMAT_STANU_MUTACJI) as { select?: unknown } | undefined;
  const wynik = f(useMutationState)(angielskie, klient);
  // Z `wybierz` wynik to dane użytkownika; bez niego to stany mutacji.
  return angielskie?.select ? wynik : spolszczKażdy(wynik, POLA_STANU);
}) as UseStanMutacji;

type WartośćResetu = ReturnType<typeof useQueryErrorResetBoundary>;
export type ResetBłędów = WartośćResetu & {
  readonly zresetuj: WartośćResetu['reset'];
  readonly wyczyśćZresetowanie: WartośćResetu['clearReset'];
  readonly czyZresetowano: WartośćResetu['isReset'];
};

/** `useQueryErrorResetBoundary`. @tłumaczy useQueryErrorResetBoundary */
export const useResetBłędów = (): ResetBłędów => spolszcz(useQueryErrorResetBoundary(), RESET_BŁĘDÓW) as ResetBłędów;

// ——— Funkcje opcji ———

const zPolskimKluczem = <T>(opcje: T): T => spolszcz(opcje, { kluczZapytania: 'queryKey' });

export type OpcjeZKluczem<O, K extends QueryKey, F, E> = O & {
  queryKey: DataTag<K, F, E>;
  readonly kluczZapytania: DataTag<K, F, E>;
};

// Jak w bibliotece: bez `pomińZapytanie` wynik nadaje się także dla hooków zawieszających.
type BezPomijania<O, F> = Omit<O, 'queryFn'> & { queryFn?: F };

export type OpcjeZapytaniaPoPolsku = typeof queryOptions & {
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(
    opcje: OpcjeZPolskimiKluczami<F, E, D, K> & { funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<F, K> },
  ): OpcjeZKluczem<BezPomijania<UseQueryOptions<F, E, D, K>, QueryFunction<F, K>>, K, F, E>;
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: OpcjeZPolskimiKluczami<F, E, D, K>): OpcjeZKluczem<UseQueryOptions<F, E, D, K>, K, F, E>;
};

/** `queryOptions`. @tłumaczy queryOptions */
export const opcjeZapytania = ((opcje: object) => zPolskimKluczem(f(queryOptions)(zapytanie(opcje)))) as OpcjeZapytaniaPoPolsku;

export type OpcjeZapytaniaNieskończonegoPoPolsku = typeof infiniteQueryOptions & {
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(
    opcje: OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P> & { funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<F, K, P> },
  ): OpcjeZKluczem<BezPomijania<UseInfiniteQueryOptions<F, E, D, K, P>, QueryFunction<F, K, P>>, K, InfiniteData<F, P>, E>;
  <F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown>(
    opcje: OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P>,
  ): OpcjeZKluczem<UseInfiniteQueryOptions<F, E, D, K, P>, K, InfiniteData<F, P>, E>;
};

/** `infiniteQueryOptions`. @tłumaczy infiniteQueryOptions */
export const opcjeZapytaniaNieskończonego = ((opcje: object) =>
  zPolskimKluczem(f(infiniteQueryOptions)(zapytanie(opcje)))) as OpcjeZapytaniaNieskończonegoPoPolsku;

export type OpcjeMutacjiPoPolsku = typeof mutationOptions & {
  <D = unknown, E = DefaultError, Z = void, K = unknown>(opcje: OpcjeMutacjiZPolskimiKluczami<D, E, Z, K>): OpcjeMutacjiZPolskimiKluczami<D, E, Z, K>;
};

/** `mutationOptions`. @tłumaczy mutationOptions */
export const opcjeMutacji = ((opcje: object) => f(mutationOptions)(przełóż(opcje, OPCJE_MUTACJI))) as OpcjeMutacjiPoPolsku;

export type ZapytanieStrumieniowane = typeof experimental_streamedQuery & {
  <F = unknown, D = F[], K extends QueryKey = QueryKey>(opcje: {
    funkcjaStrumienia: (kontekst: KontekstZapytania<K>) => AsyncIterable<F> | Promise<AsyncIterable<F>>;
    trybOdświeżania?: Parameters<typeof experimental_streamedQuery<F, D, K>>[0]['refetchMode'];
    reduktor?: (zebrane: D, fragment: F) => D;
    wartośćPoczątkowa?: D;
  }): QueryFunction<D, K>;
};

/** `experimental_streamedQuery`. @tłumaczy experimental_streamedQuery */
export const eksperymentalne_zapytanieStrumieniowane = zKluczami(experimental_streamedQuery as Funkcja, { argumenty: [OPCJE_STRUMIENIA] }) as ZapytanieStrumieniowane;

// ——— Odwadnianie ———

export type Odwodnione<T> = T & { readonly zapytania: unknown; readonly mutacje: unknown };
type Elementy<T, M extends Readonly<Record<string, string>>> = T & { readonly [N in keyof M as M[N] extends keyof T ? N : never]: T[M[N] & keyof T] };
export type StanOdwodnionyZPolami = DehydratedState & {
  readonly zapytania: Elementy<DehydratedState['queries'][number], typeof POLA_ODWODNIONE>[];
  readonly mutacje: Elementy<DehydratedState['mutations'][number], typeof POLA_ODWODNIONE>[];
};

/** `dehydrate`. @tłumaczy dehydrate */
export const odwodnij = (klient: QueryClient, opcje?: ZPolskimi<DehydrateOptions, typeof OPCJE_ODWADNIANIA>): StanOdwodnionyZPolami =>
  spolszczOdwodnione(dehydrate(klient, przełóż(opcje, OPCJE_ODWADNIANIA))) as StanOdwodnionyZPolami;

/** `dehydrateQuery`. @tłumaczy dehydrateQuery */
export const odwodnijZapytanie = (...argumenty: Parameters<typeof dehydrateQuery>): StanOdwodnionyZPolami['zapytania'][number] =>
  spolszcz(dehydrateQuery(...argumenty), POLA_ODWODNIONE) as StanOdwodnionyZPolami['zapytania'][number];

type OpcjeNawadniania = { defaultOptions?: DomyślneNawadniania; opcjeDomyślne?: DomyślneNawadniania };

/** `hydrate`. @tłumaczy hydrate */
export const nawodnij = (klient: QueryClient, stan: Parameters<typeof hydrate>[1], opcje?: OpcjeNawadniania): void =>
  hydrate(klient, stan, przełóż(opcje, SCHEMAT_NAWADNIANIA));

// ——— Komponenty ———

export type WłaściwościDostawcy =
  | (QueryClientProviderProps & { klient?: never })
  | { klient: QueryClient; client?: never; children?: ReactNode };

/** `QueryClientProvider`. @tłumaczy QueryClientProvider */
export const DostawcaKlientaZapytań = (właściwości: WłaściwościDostawcy): ReactElement =>
  createElement(QueryClientProvider, przełóż(właściwości, OPCJE_DOSTAWCY) as QueryClientProviderProps);

export type WłaściwościGranicy = Omit<HydrationBoundaryProps, 'state'> & {
  state?: HydrationBoundaryProps['state'];
  stan?: HydrationBoundaryProps['state'];
  opcje?: HydrationBoundaryProps['options'];
  klientZapytań?: QueryClient;
};

/** `HydrationBoundary`. @tłumaczy HydrationBoundary */
export const GranicaNawodnienia = (właściwości: WłaściwościGranicy): ReactElement =>
  createElement(HydrationBoundary, przełóż(właściwości, SCHEMAT_GRANICY) as HydrationBoundaryProps);

export type WłaściwościResetu = { children?: ReactNode | ((wartość: ResetBłędów) => ReactNode) };

/** `QueryErrorResetBoundary`. @tłumaczy QueryErrorResetBoundary */
export const GranicaResetuBłędów = ({ children }: WłaściwościResetu): ReactElement =>
  createElement(QueryErrorResetBoundary, {
    children: (typeof children === 'function'
      ? (wartość) => children(spolszcz(wartość, RESET_BŁĘDÓW) as ResetBłędów)
      : children) as QueryErrorResetBoundaryProps['children'],
  });

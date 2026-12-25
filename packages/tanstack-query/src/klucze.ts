/** `useZapytanie` i `useMutacja` z polskimi kluczami opcji i polami wyniku. Angielskie też działają. */
import {
  useMutation,
  useQuery,
  type DefaultError,
  type DefinedInitialDataOptions,
  type DefinedUseQueryResult,
  type QueryClient,
  type QueryFunction,
  type QueryKey,
  type SkipToken,
  type UseMutationOptions,
  type UseMutationResult,
  type UseQueryOptions,
  type UseQueryResult,
} from '@tanstack/react-query';

export const OPCJE_ZAPYTANIA = {
  kluczZapytania: 'queryKey',
  funkcjaZapytania: 'queryFn',
  włączone: 'enabled',
  czasŚwieżości: 'staleTime',
  czasPrzechowywania: 'gcTime',
  ponawiaj: 'retry',
  opóźnieniePonowienia: 'retryDelay',
  odświeżajCo: 'refetchInterval',
  odświeżPrzyFokusie: 'refetchOnWindowFocus',
  odświeżPrzyMontowaniu: 'refetchOnMount',
  odświeżPoPołączeniu: 'refetchOnReconnect',
  wybierz: 'select',
  daneZastępcze: 'placeholderData',
  danePoczątkowe: 'initialData',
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
} as const;

export const POLA_WYNIKU = {
  dane: 'data',
  błąd: 'error',
  czyOczekuje: 'isPending',
  czyŁadowanie: 'isLoading',
  czyPobiera: 'isFetching',
  czyBłąd: 'isError',
  czySukces: 'isSuccess',
  stanPobierania: 'fetchStatus',
  odśwież: 'refetch',
  mutuj: 'mutate',
  mutujAsynchronicznie: 'mutateAsync',
  zmienne: 'variables',
  zresetuj: 'reset',
} as const;

type Pola = typeof POLA_WYNIKU;

/** Wynik hooka z polskimi polami; rozkłada się po unii, więc zawężanie typów działa. */
export type ZPolskimiPolami<R> = R extends unknown
  ? R & { readonly [N in keyof Pola as Pola[N] extends keyof R ? N : never]: R[Pola[N] & keyof R] }
  : never;

type Zapytanie<F, E, D, K extends QueryKey> = UseQueryOptions<F, E, D, K>;

export interface OpcjeZPolskimiKluczami<F, E = DefaultError, D = F, K extends QueryKey = QueryKey>
  extends Omit<Zapytanie<F, E, D, K>, 'queryKey' | 'queryFn'> {
  kluczZapytania: K;
  funkcjaZapytania?: QueryFunction<F, K> | SkipToken;
  włączone?: Zapytanie<F, E, D, K>['enabled'];
  czasŚwieżości?: Zapytanie<F, E, D, K>['staleTime'];
  czasPrzechowywania?: Zapytanie<F, E, D, K>['gcTime'];
  ponawiaj?: Zapytanie<F, E, D, K>['retry'];
  opóźnieniePonowienia?: Zapytanie<F, E, D, K>['retryDelay'];
  odświeżajCo?: Zapytanie<F, E, D, K>['refetchInterval'];
  odświeżPrzyFokusie?: Zapytanie<F, E, D, K>['refetchOnWindowFocus'];
  odświeżPrzyMontowaniu?: Zapytanie<F, E, D, K>['refetchOnMount'];
  odświeżPoPołączeniu?: Zapytanie<F, E, D, K>['refetchOnReconnect'];
  wybierz?: (dane: F) => D;
  daneZastępcze?: Zapytanie<F, E, D, K>['placeholderData'];
  danePoczątkowe?: F | (() => F);
}

export interface OpcjeMutacjiZPolskimiKluczami<D = unknown, E = DefaultError, Z = void, K = unknown>
  extends UseMutationOptions<D, E, Z, K> {
  kluczMutacji?: UseMutationOptions<D, E, Z, K>['mutationKey'];
  funkcjaMutacji?: (zmienne: Z) => Promise<D>;
  przyMutacji?: UseMutationOptions<D, E, Z, K>['onMutate'];
  poSukcesie?: UseMutationOptions<D, E, Z, K>['onSuccess'];
  przyBłędzie?: UseMutationOptions<D, E, Z, K>['onError'];
  poZakończeniu?: UseMutationOptions<D, E, Z, K>['onSettled'];
  ponawiaj?: UseMutationOptions<D, E, Z, K>['retry'];
  opóźnieniePonowienia?: UseMutationOptions<D, E, Z, K>['retryDelay'];
  czasPrzechowywania?: UseMutationOptions<D, E, Z, K>['gcTime'];
}

function przełóż(opcje: object, tabela: Record<string, string>): any {
  const kopia = { ...opcje } as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (!(polska in kopia)) continue;
    kopia[angielska] ??= kopia[polska];
    delete kopia[polska];
  }
  return kopia;
}

/** Odczyt przez pośrednika idzie przez angielską nazwę, więc śledzenie pól w TanStack Query działa. */
function spolszczWynik(wynik: object): any {
  return new Proxy(wynik, {
    get: (cel, pole) => Reflect.get(cel, typeof pole === 'string' && Object.hasOwn(POLA_WYNIKU, pole) ? POLA_WYNIKU[pole as keyof Pola] : pole),
  });
}

export interface UseZapytanie {
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: DefinedInitialDataOptions<F, E, D, K>, klient?: QueryClient): ZPolskimiPolami<DefinedUseQueryResult<D, E>>;
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: UseQueryOptions<F, E, D, K>, klient?: QueryClient): ZPolskimiPolami<UseQueryResult<D, E>>;
  <F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey>(opcje: OpcjeZPolskimiKluczami<F, E, D, K>, klient?: QueryClient): ZPolskimiPolami<UseQueryResult<D, E>>;
}

export interface UseMutacja {
  <D = unknown, E = DefaultError, Z = void, K = unknown>(opcje: OpcjeMutacjiZPolskimiKluczami<D, E, Z, K>, klient?: QueryClient): ZPolskimiPolami<UseMutationResult<D, E, Z, K>>;
}

/** `useQuery`. @tłumaczy useQuery */
export const useZapytanie = ((opcje: object, klient?: QueryClient) =>
  spolszczWynik(useQuery(przełóż(opcje, OPCJE_ZAPYTANIA), klient))) as UseZapytanie;

/** `useMutation`. @tłumaczy useMutation */
export const useMutacja = ((opcje: object, klient?: QueryClient) =>
  spolszczWynik(useMutation(przełóż(opcje, OPCJE_MUTACJI), klient))) as UseMutacja;

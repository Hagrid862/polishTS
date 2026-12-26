/** `useZapytanie` i `useMutacja` z polskimi kluczami opcji i polami wyniku. Angielskie też działają. */
import { spolszcz, type ZPolskimi } from '@polishts/klucze';
import { przełóż, zKluczami, type FunkcjaZapytaniaPoPolsku, type KontekstMutacji, type KontekstZapytania } from './kontekst.js';
import {
  useMutation,
  useQuery,
  type DefaultError,
  type DefinedInitialDataOptions,
  type DefinedUseQueryResult,
  type InfiniteData,
  type MutateOptions,
  type MutationState,
  type QueryClient,
  type QueryFunction,
  type QueryKey,
  type SkipToken,
  type UseMutationOptions,
  type UseMutationResult,
  type UseQueryOptions,
  type UseQueryResult,
} from '@tanstack/react-query';
import {
  OPCJE_MUTACJI,
  OPCJE_ODŚWIEŻANIA,
  OPCJE_WYWOŁANIA,
  OPCJE_ZAPYTANIA,
  POLA_STANU,
  POLA_WYNIKU,
  spolszczStrony,
} from './tabele.js';

export { OPCJE_MUTACJI, OPCJE_ZAPYTANIA, POLA_WYNIKU } from './tabele.js';

type Pola = typeof POLA_WYNIKU;

/** Drugi argument `mutuj` z kluczami po polsku. */
export interface OpcjeWywołaniaPoPolsku<D, E, Z, K> extends MutateOptions<D, E, Z, K> {
  poSukcesie?: (dane: D, zmienne: Z, wynik: K | undefined, kontekst: KontekstMutacji) => void;
  przyBłędzie?: (błąd: E, zmienne: Z, wynik: K | undefined, kontekst: KontekstMutacji) => void;
  poZakończeniu?: (dane: D | undefined, błąd: E | null, zmienne: Z, wynik: K | undefined, kontekst: KontekstMutacji) => void;
}

export type MutujPoPolsku<F> = F extends (zmienne: infer Z, opcje?: MutateOptions<infer D, infer E, any, infer K>) => infer W
  ? F & ((zmienne: Z, opcje?: OpcjeWywołaniaPoPolsku<D, E, Z, K>) => W)
  : F;
type ZOpcjamiOdświeżania<F> = F extends (opcje?: infer O) => infer W
  ? F & ((opcje?: ZPolskimi<NonNullable<O>, typeof OPCJE_ODŚWIEŻANIA>) => W)
  : F;
type PoleWyniku<R, K extends keyof R> = K extends 'mutate' | 'mutateAsync'
  ? MutujPoPolsku<R[K]>
  : K extends 'refetch' | 'fetchNextPage' | 'fetchPreviousPage'
    ? ZOpcjamiOdświeżania<R[K]>
    : R[K];

/** Wynik hooka z polskimi polami; rozkłada się po unii, więc zawężanie typów działa. */
export type ZPolskimiPolami<R> = R extends unknown
  ? R & { readonly [N in keyof Pola as Pola[N] extends keyof R ? N : never]: PoleWyniku<R, Pola[N] & keyof R> }
  : never;

/** `InfiniteData` z polami `strony` i `parametryStron`. */
export type ZeStronami<D> = D extends InfiniteData<unknown, unknown>
  ? D & { readonly strony: D['pages']; readonly parametryStron: D['pageParams'] }
  : D;

/** Wynik zapytania nieskończonego z polskimi polami, także w `dane`. */
export type ZPolskimiStronami<R> = R extends unknown
  ? ZPolskimiPolami<R> & (R extends { data: infer D } ? { readonly dane: ZeStronami<D> } : unknown)
  : never;

/** Stan mutacji z polskimi polami; inne wartości (z `wybierz`) zostają. */
export type ZPolskimStanem<S> = S extends MutationState<any, any, any, any>
  ? S & { readonly [N in keyof typeof POLA_STANU as (typeof POLA_STANU)[N] extends keyof S ? N : never]: S[(typeof POLA_STANU)[N] & keyof S] }
  : S;

type Zapytanie<F, E, D, K extends QueryKey> = UseQueryOptions<F, E, D, K>;

/** Polskie klucze opcji zapytania, które nie biorą udziału we wnioskowaniu typów. */
export interface PolskieOpcjeZapytania<F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey> {
  włączone?: Zapytanie<F, E, D, K>['enabled'];
  czasŚwieżości?: Zapytanie<F, E, D, K>['staleTime'];
  czasPrzechowywania?: Zapytanie<F, E, D, K>['gcTime'];
  ponawiaj?: Zapytanie<F, E, D, K>['retry'];
  opóźnieniePonowienia?: Zapytanie<F, E, D, K>['retryDelay'];
  odświeżajCo?: Zapytanie<F, E, D, K>['refetchInterval'];
  odświeżajWTle?: Zapytanie<F, E, D, K>['refetchIntervalInBackground'];
  odświeżPrzyFokusie?: Zapytanie<F, E, D, K>['refetchOnWindowFocus'];
  odświeżPrzyMontowaniu?: Zapytanie<F, E, D, K>['refetchOnMount'];
  odświeżPoPołączeniu?: Zapytanie<F, E, D, K>['refetchOnReconnect'];
  ponawiajPrzyMontowaniu?: Zapytanie<F, E, D, K>['retryOnMount'];
  czasDanychPoczątkowych?: number | (() => number | undefined);
  zachowanie?: Zapytanie<F, E, D, K>['behavior'];
  trybSieci?: Zapytanie<F, E, D, K>['networkMode'];
  metadane?: Zapytanie<F, E, D, K>['meta'];
  skrótZapytania?: string;
  funkcjaSkrótuKlucza?: Zapytanie<F, E, D, K>['queryKeyHashFn'];
  utrwalacz?: (
    funkcjaZapytania: Parameters<NonNullable<Zapytanie<F, E, D, K>['persister']>>[0],
    kontekst: KontekstZapytania<K>,
    zapytanie: Parameters<NonNullable<Zapytanie<F, E, D, K>['persister']>>[2],
  ) => F | Promise<F>;
  współdzielenieStruktury?: Zapytanie<F, E, D, K>['structuralSharing'];
  powiadamiajOZmianach?: Zapytanie<F, E, D, K>['notifyOnChangeProps'];
  rzucajBłędy?: Zapytanie<F, E, D, K>['throwOnError'];
  subskrybowane?: boolean;
}

export interface OpcjeZPolskimiKluczami<F, E = DefaultError, D = F, K extends QueryKey = QueryKey>
  extends Omit<Zapytanie<F, E, D, K>, 'queryKey' | 'queryFn'>, PolskieOpcjeZapytania<F, E, D, K> {
  kluczZapytania: K;
  funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<F, K> | SkipToken;
  wybierz?: (dane: F) => D;
  daneZastępcze?: Zapytanie<F, E, D, K>['placeholderData'];
  danePoczątkowe?: F | (() => F);
}

export interface OpcjeMutacjiZPolskimiKluczami<D = unknown, E = DefaultError, Z = void, K = unknown>
  extends UseMutationOptions<D, E, Z, K> {
  kluczMutacji?: UseMutationOptions<D, E, Z, K>['mutationKey'];
  funkcjaMutacji?: (zmienne: Z, kontekst: KontekstMutacji) => Promise<D>;
  przyMutacji?: (zmienne: Z, kontekst: KontekstMutacji) => Promise<K> | K;
  poSukcesie?: (dane: D, zmienne: Z, wynik: K, kontekst: KontekstMutacji) => unknown;
  przyBłędzie?: (błąd: E, zmienne: Z, wynik: K | undefined, kontekst: KontekstMutacji) => unknown;
  poZakończeniu?: (dane: D | undefined, błąd: E | null, zmienne: Z, wynik: K | undefined, kontekst: KontekstMutacji) => unknown;
  ponawiaj?: UseMutationOptions<D, E, Z, K>['retry'];
  opóźnieniePonowienia?: UseMutationOptions<D, E, Z, K>['retryDelay'];
  czasPrzechowywania?: UseMutationOptions<D, E, Z, K>['gcTime'];
  trybSieci?: UseMutationOptions<D, E, Z, K>['networkMode'];
  metadane?: UseMutationOptions<D, E, Z, K>['meta'];
  zakres?: UseMutationOptions<D, E, Z, K>['scope'];
  rzucajBłędy?: UseMutationOptions<D, E, Z, K>['throwOnError'];
}

type Funkcja = (...argumenty: any[]) => any;

/** Metody wyniku, którym trzeba przełożyć opcje, gdy woła się je po polsku. */
const Z_OPCJAMI: Partial<Record<keyof Pola, Parameters<typeof zKluczami>[1]>> = {
  mutuj: { argumenty: [undefined, OPCJE_WYWOŁANIA] },
  mutujAsynchronicznie: { argumenty: [undefined, OPCJE_WYWOŁANIA] },
  odśwież: { argumenty: [OPCJE_ODŚWIEŻANIA] },
  pobierzNastępnąStronę: { argumenty: [OPCJE_ODŚWIEŻANIA] },
  pobierzPoprzedniąStronę: { argumenty: [OPCJE_ODŚWIEŻANIA] },
};

const opakowaneFunkcje = new WeakMap<Funkcja, Funkcja>();
const pośredniki = new WeakMap<object, unknown>();

/** Metoda wyniku, która przyjmie też polskie klucze; jedno opakowanie na funkcję. */
function zPolskimiOpcjami(pole: string, wartość: unknown): unknown {
  const opis = Z_OPCJAMI[pole as keyof Pola];
  if (!opis || typeof wartość !== 'function') return wartość;
  let opakowana = opakowaneFunkcje.get(wartość as Funkcja);
  if (!opakowana) opakowaneFunkcje.set(wartość as Funkcja, (opakowana = zKluczami(wartość as Funkcja, opis)));
  return opakowana;
}

/** Polskie pola na samym obiekcie wyniku (obserwatorzy oddają go bez pośrednika). */
export function dopiszPolaWyniku<T>(wynik: T): T {
  if (!wynik || typeof wynik !== 'object' || !Object.isExtensible(wynik)) return wynik;
  for (const polska in Z_OPCJAMI) {
    const angielska = POLA_WYNIKU[polska as keyof Pola];
    if (polska in wynik || !(angielska in wynik)) continue;
    Object.defineProperty(wynik, polska, {
      configurable: true,
      get(this: Record<string, unknown>) {
        return zPolskimiOpcjami(polska, this[angielska]);
      },
    });
  }
  return spolszcz(wynik, POLA_WYNIKU);
}

/**
 * Odczyt przez pośrednika idzie przez angielską nazwę, więc śledzenie pól w TanStack Query działa.
 * `strony` mówi, że to zapytanie nieskończone i `dane` mają też `strony`.
 */
export function spolszczWynik(wynik: object, strony = false): any {
  let pośrednik = pośredniki.get(wynik);
  if (!pośrednik) {
    pośrednik = new Proxy(wynik, {
      get: (cel, pole) => {
        if (typeof pole !== 'string' || !Object.hasOwn(POLA_WYNIKU, pole)) return Reflect.get(cel, pole);
        const wartość = Reflect.get(cel, POLA_WYNIKU[pole as keyof Pola]);
        if (Object.hasOwn(Z_OPCJAMI, pole)) return zPolskimiOpcjami(pole, wartość);
        return strony && pole === 'dane' ? spolszczStrony(wartość) : wartość;
      },
    });
    pośredniki.set(wynik, pośrednik);
  }
  return pośrednik;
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
  spolszczWynik(useQuery(przełóż(opcje, OPCJE_ZAPYTANIA) as any, klient))) as UseZapytanie;

/** `useMutation`. @tłumaczy useMutation */
export const useMutacja = ((opcje: object, klient?: QueryClient) =>
  spolszczWynik(useMutation(przełóż(opcje, OPCJE_MUTACJI) as any, klient))) as UseMutacja;

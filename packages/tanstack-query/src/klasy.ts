/**
 * Klasy TanStack Query z polskimi metodami, polami i kluczami opcji. Metody są na prototypach, więc
 * mają je także obiekty utworzone przez samą bibliotekę (np. zapytania w pamięci).
 */
import { spolszcz, type Schemat, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import { zKluczami, type FunkcjaZapytaniaPoPolsku, type KontekstMutacji } from './kontekst.js';
import type { OpcjeNieskończoneZPolskimiKluczami, ZapytanieZListy } from './hooki.js';
import {
  CancelledError,
  InfiniteQueryObserver,
  MutationCache,
  MutationObserver,
  QueriesObserver,
  Query,
  QueryCache,
  QueryClient,
  QueryObserver,
  Mutation,
  focusManager,
  onlineManager,
  timeoutManager,
  type CancelOptions,
  type DefaultError,
  type DefaultOptions,
  type InfiniteData,
  type MutationCacheConfig,
  type MutationFilters,
  type MutationObserverResult,
  type MutationState,
  type QueryCacheConfig,
  type QueryCacheNotifyEvent,
  type MutationCacheNotifyEvent,
  type SkipToken,
  type QueryClientConfig,
  type QueryFilters,
  type QueryKey,
  type QueryObserverResult,
  type QueryState,
  type RefetchOptions,
  type SetDataOptions,
  type TimeoutProvider,
} from '@tanstack/react-query';
import { aliasy, type Przekład } from './aliasy.js';
import { dopiszPolaWyniku, type MutujPoPolsku, type OpcjeMutacjiZPolskimiKluczami, type OpcjeZPolskimiKluczami, type ZPolskimStanem, type ZPolskimiPolami } from './klucze.js';
import {
  DOSTAWCA_CZASU,
  FILTRY,
  OPCJE_ANULOWANIA,
  OPCJE_DANYCH,
  OPCJE_MUTACJI,
  OPCJE_ODWADNIANIA,
  OPCJE_ODŚWIEŻANIA,
  OPCJE_PAMIĘCI,
  OPCJE_WIELU,
  OPCJE_WYWOŁANIA,
  OPCJE_ZAPYTANIA,
  POLA_STANU,
  POLA_WYNIKU,
  SCHEMAT_KONFIGURACJI,
  WSZYSTKIE_OPCJE,
  ZDARZENIE,
  AKCJA,
} from './tabele.js';

const stan = (wartość: object) => spolszcz(wartość, POLA_STANU);
const wynikObserwatora = (wartość: unknown): unknown =>
  Array.isArray(wartość) ? (wartość.forEach(dopiszPolaWyniku), wartość) : dopiszPolaWyniku(wartość);
const zdarzeniePamięci = (zdarzenie: unknown) => {
  const akcja = (zdarzenie as { action?: { state?: object } }).action;
  if (akcja) spolszcz(akcja, AKCJA);
  if (akcja?.state) spolszcz(akcja.state, POLA_STANU);
  return spolszcz(zdarzenie, ZDARZENIE);
};

type Funkcja = (...argumenty: any[]) => any;

/** `subskrybuj`, którego słuchacz dostaje obiekty z polskimi polami. */
function subskrybujPoPolsku(prototyp: object, przekształć: (wartość: unknown) => unknown): void {
  const opakowane = new WeakMap<Funkcja, Funkcja>();
  Object.defineProperty(prototyp, 'subskrybuj', {
    configurable: true,
    writable: true,
    value: function (this: { subscribe: (słuchacz: Funkcja) => () => void }, słuchacz: Funkcja) {
      // Jedno opakowanie na słuchacza, żeby ponowna subskrypcja nie dodawała drugiej.
      let opakowany = opakowane.get(słuchacz);
      if (!opakowany) opakowane.set(słuchacz, (opakowany = (wartość: unknown) => słuchacz(przekształć(wartość))));
      return this.subscribe(opakowany);
    },
  });
}

// ——— Wspólne ———

const SUBSKRYBOWALNE = {
  subskrybuj: 'subscribe',
  maNasłuchujących: 'hasListeners',
  przySubskrypcji: 'onSubscribe',
  przyAnulowaniuSubskrypcji: 'onUnsubscribe',
} as const;

const USUWALNE = {
  zniszcz: 'destroy',
  zaplanujSprzątanie: 'scheduleGc',
  poprawCzasPrzechowywania: 'updateGcTime',
  anulujSprzątanie: 'clearGcTimeout',
  skasujJeśliZbędne: 'optionalRemove',
} as const;

// `Subscribable` i `Removable` to klasy bazowe, których biblioteka nie eksportuje.
aliasy(Object.getPrototypeOf(QueryCache.prototype), SUBSKRYBOWALNE, { nasłuchujący: 'listeners' });
aliasy(Object.getPrototypeOf(Query.prototype), USUWALNE, { czasPrzechowywania: 'gcTime' });
for (const pamięć of [QueryCache, MutationCache]) subskrybujPoPolsku(pamięć.prototype, zdarzeniePamięci);
for (const obserwator of [QueryObserver, MutationObserver, QueriesObserver]) subskrybujPoPolsku(obserwator.prototype, wynikObserwatora);

// ——— Pamięć zapytań i mutacji ———

const PAMIĘĆ = {
  zbuduj: 'build',
  dodaj: 'add',
  skasuj: 'remove',
  wyczyść: 'clear',
  pobierzWszystkie: 'getAll',
  znajdź: 'find',
  znajdźWszystkie: 'findAll',
  powiadom: 'notify',
} as const;

const SZUKANIE: Record<string, Przekład> = {
  znajdź: { argumenty: [FILTRY] },
  znajdźWszystkie: { argumenty: [FILTRY] },
};

aliasy(QueryCache.prototype, { ...PAMIĘĆ, pobierz: 'get', przyFokusie: 'onFocus', przyPołączeniu: 'onOnline' }, { konfiguracja: 'config' }, {
  ...SZUKANIE,
  zbuduj: { argumenty: [undefined, OPCJE_ZAPYTANIA, POLA_STANU] },
});
aliasy(MutationCache.prototype, {
  ...PAMIĘĆ,
  ma: 'has',
  czyMożeRuszyć: 'canRun',
  uruchomNastępną: 'runNext',
  wznówWstrzymaneMutacje: 'resumePausedMutations',
}, { konfiguracja: 'config' }, { ...SZUKANIE, zbuduj: { argumenty: [undefined, OPCJE_MUTACJI, POLA_STANU] } });

// ——— Zapytanie i mutacja ———

aliasy(Query.prototype, {
  ustawOpcje: 'setOptions',
  ustawDane: 'setData',
  ustawStan: 'setState',
  anuluj: 'cancel',
  zresetuj: 'reset',
  czyAktywne: 'isActive',
  czyWyłączone: 'isDisabled',
  czyPobrano: 'isFetched',
  czyStatyczne: 'isStatic',
  czyNieaktualne: 'isStale',
  czyNieaktualnePoCzasie: 'isStaleByTime',
  przyFokusie: 'onFocus',
  przyPołączeniu: 'onOnline',
  dodajObserwatora: 'addObserver',
  skasujObserwatora: 'removeObserver',
  liczbaObserwatorów: 'getObserversCount',
  unieważnij: 'invalidate',
  pobierz: 'fetch',
}, {
  kluczZapytania: 'queryKey',
  skrótZapytania: 'queryHash',
  opcje: 'options',
  stan: 'state',
  stanPoResecie: 'resetState',
  obserwatorzy: 'observers',
  metadane: 'meta',
  rodzajZapytania: 'queryType',
  obietnica: 'promise',
}, {
  stan: { wynik: stan },
  stanPoResecie: { wynik: stan },
  ustawOpcje: { argumenty: [OPCJE_ZAPYTANIA] },
  ustawDane: { argumenty: [undefined, OPCJE_DANYCH] },
  ustawStan: { argumenty: [POLA_STANU] },
  anuluj: { argumenty: [OPCJE_ANULOWANIA] },
  pobierz: { argumenty: [OPCJE_ZAPYTANIA, OPCJE_ODŚWIEŻANIA] },
});

aliasy(Mutation.prototype, {
  ustawOpcje: 'setOptions',
  dodajObserwatora: 'addObserver',
  skasujObserwatora: 'removeObserver',
  kontynuuj: 'continue',
  wykonaj: 'execute',
}, { stan: 'state', opcje: 'options', identyfikatorMutacji: 'mutationId', metadane: 'meta' }, {
  stan: { wynik: stan },
  ustawOpcje: { argumenty: [OPCJE_MUTACJI] },
});

// ——— Obserwatorzy ———

const OBSERWATOR_ZAPYTANIA = {
  powiążMetody: 'bindMethods',
  czyPobraćPoPołączeniu: 'shouldFetchOnReconnect',
  czyPobraćPrzyFokusie: 'shouldFetchOnWindowFocus',
  zniszcz: 'destroy',
  ustawOpcje: 'setOptions',
  pobierzWynikOptymistyczny: 'getOptimisticResult',
  pobierzBieżącyWynik: 'getCurrentResult',
  śledźWynik: 'trackResult',
  śledźPole: 'trackProp',
  pobierzBieżąceZapytanie: 'getCurrentQuery',
  odśwież: 'refetch',
  pobierzOptymistycznie: 'fetchOptimistic',
  pobierz: 'fetch',
  utwórzWynik: 'createResult',
  poprawWynik: 'updateResult',
  przyZmianieZapytania: 'onQueryUpdate',
} as const;

aliasy(QueryObserver.prototype, OBSERWATOR_ZAPYTANIA, { opcje: 'options' }, {
  ustawOpcje: { argumenty: [OPCJE_ZAPYTANIA] },
  pobierzWynikOptymistyczny: { argumenty: [OPCJE_ZAPYTANIA], wynik: wynikObserwatora },
  pobierzBieżącyWynik: { wynik: wynikObserwatora },
  utwórzWynik: { argumenty: [undefined, OPCJE_ZAPYTANIA], wynik: wynikObserwatora },
  odśwież: { argumenty: [OPCJE_ODŚWIEŻANIA], wynik: wynikObserwatora },
  pobierzOptymistycznie: { argumenty: [OPCJE_ZAPYTANIA], wynik: wynikObserwatora },
});

aliasy(InfiniteQueryObserver.prototype, { pobierzNastępnąStronę: 'fetchNextPage', pobierzPoprzedniąStronę: 'fetchPreviousPage' }, {}, {
  pobierzNastępnąStronę: { argumenty: [OPCJE_ODŚWIEŻANIA], wynik: wynikObserwatora },
  pobierzPoprzedniąStronę: { argumenty: [OPCJE_ODŚWIEŻANIA], wynik: wynikObserwatora },
});

aliasy(MutationObserver.prototype, {
  powiążMetody: 'bindMethods',
  ustawOpcje: 'setOptions',
  przyZmianieMutacji: 'onMutationUpdate',
  pobierzBieżącyWynik: 'getCurrentResult',
  zresetuj: 'reset',
  mutuj: 'mutate',
}, { opcje: 'options' }, {
  ustawOpcje: { argumenty: [OPCJE_MUTACJI] },
  pobierzBieżącyWynik: { wynik: wynikObserwatora },
  mutuj: { argumenty: [undefined, OPCJE_WYWOŁANIA] },
});

aliasy(QueriesObserver.prototype, {
  zniszcz: 'destroy',
  ustawZapytania: 'setQueries',
  pobierzBieżącyWynik: 'getCurrentResult',
  pobierzZapytania: 'getQueries',
  pobierzObserwatorów: 'getObservers',
  pobierzWynikOptymistyczny: 'getOptimisticResult',
}, {}, {
  ustawZapytania: { argumenty: [OPCJE_ZAPYTANIA, OPCJE_WIELU] },
  pobierzBieżącyWynik: { wynik: wynikObserwatora },
  pobierzWynikOptymistyczny: { argumenty: [OPCJE_ZAPYTANIA] },
});

// ——— Menedżery ———

aliasy(Object.getPrototypeOf(focusManager), {
  ustawNasłuchiwanie: 'setEventListener',
  ustawFokus: 'setFocused',
  przyFokusie: 'onFocus',
  czyMaFokus: 'isFocused',
});
aliasy(Object.getPrototypeOf(onlineManager), {
  ustawNasłuchiwanie: 'setEventListener',
  ustawPołączenie: 'setOnline',
  czyPołączony: 'isOnline',
});
aliasy(Object.getPrototypeOf(timeoutManager), {
  ustawDostawcęLimitówCzasu: 'setTimeoutProvider',
  ustawLimitCzasu: 'setTimeout',
  wyczyśćLimitCzasu: 'clearTimeout',
  ustawInterwał: 'setInterval',
  wyczyśćInterwał: 'clearInterval',
}, {}, { ustawDostawcęLimitówCzasu: { argumenty: [DOSTAWCA_CZASU] } });

aliasy(CancelledError.prototype, {}, { przywróćStan: 'revert', cicho: 'silent' });

// ——— Klasy, którym przekłada się opcje konstruktora ———

const zOpcjami = <K>(klasa: K, ...argumenty: (Schemat | Readonly<Record<string, string>> | undefined)[]): K =>
  zKluczami(klasa as unknown as Funkcja, { argumenty }) as unknown as K;

export type DomyślneZapytań = Omit<ZPolskimi<NonNullable<DefaultOptions['queries']>, typeof OPCJE_ZAPYTANIA>, 'funkcjaZapytania'> & {
  funkcjaZapytania?: FunkcjaZapytaniaPoPolsku<unknown> | SkipToken;
};
type FunkcjeMutacji = 'funkcjaMutacji' | 'przyMutacji' | 'poSukcesie' | 'przyBłędzie' | 'poZakończeniu';
export type DomyślneMutacji = Omit<ZPolskimi<NonNullable<DefaultOptions['mutations']>, typeof OPCJE_MUTACJI>, FunkcjeMutacji>
  & Pick<OpcjeMutacjiZPolskimiKluczami<any, DefaultError, any, any>, FunkcjeMutacji>;

/** `onSuccess`, `onError`… pamięci zapytań: dostają zapytanie, które ma polskie metody. */
export type OpcjePamięciZapytańPoPolsku = ZPolskimi<QueryCacheConfig, typeof OPCJE_PAMIĘCI>;

type DowolnaMutacja = Mutation<unknown, unknown, unknown>;
export type OpcjePamięciMutacjiPoPolsku = MutationCacheConfig & {
  przyMutacji?: (zmienne: unknown, mutacja: DowolnaMutacja, kontekst: KontekstMutacji) => unknown;
  poSukcesie?: (dane: unknown, zmienne: unknown, wynik: unknown, mutacja: DowolnaMutacja, kontekst: KontekstMutacji) => unknown;
  przyBłędzie?: (błąd: DefaultError, zmienne: unknown, wynik: unknown, mutacja: DowolnaMutacja, kontekst: KontekstMutacji) => unknown;
  poZakończeniu?: (dane: unknown, błąd: DefaultError | null, zmienne: unknown, wynik: unknown, mutacja: DowolnaMutacja, kontekst: KontekstMutacji) => unknown;
};

type Domyślne = DefaultOptions & {
  queries?: DomyślneZapytań;
  zapytania?: DomyślneZapytań;
  mutations?: DomyślneMutacji;
  mutacje?: DomyślneMutacji;
};
export type DomyślneNawadniania = Pick<NonNullable<DefaultOptions['hydrate']>, 'deserializeData'> & {
  deserializujDane?: NonNullable<DefaultOptions['hydrate']>['deserializeData'];
  queries?: DomyślneZapytań;
  zapytania?: DomyślneZapytań;
  mutations?: DomyślneMutacji;
  mutacje?: DomyślneMutacji;
};
type DomyślneOdwadniania = ZPolskimi<NonNullable<DefaultOptions['dehydrate']>, typeof OPCJE_ODWADNIANIA>;

/** `defaultOptions` z kluczami po polsku lub po angielsku. */
export type OpcjeDomyślnePoPolsku = Domyślne & {
  hydrate?: DomyślneNawadniania;
  nawodnij?: DomyślneNawadniania;
  dehydrate?: DomyślneOdwadniania;
  odwodnij?: DomyślneOdwadniania;
};

export interface KonfiguracjaKlienta extends QueryClientConfig {
  pamięćZapytań?: QueryCache;
  pamięćMutacji?: MutationCache;
  opcjeDomyślne?: OpcjeDomyślnePoPolsku;
  defaultOptions?: OpcjeDomyślnePoPolsku;
}

/** `QueryClient`. @tłumaczy QueryClient */
export const KlientZapytań = zOpcjami(QueryClient, SCHEMAT_KONFIGURACJI) as new (konfiguracja?: KonfiguracjaKlienta) => QueryClient;
export type KlientZapytań = QueryClient;

/** `QueryCache`. @tłumaczy QueryCache */
export const PamięćZapytań = zOpcjami(QueryCache, OPCJE_PAMIĘCI) as new (konfiguracja?: OpcjePamięciZapytańPoPolsku) => QueryCache;
export type PamięćZapytań = QueryCache;

/** `MutationCache`. @tłumaczy MutationCache */
export const PamięćMutacji = zOpcjami(MutationCache, OPCJE_PAMIĘCI) as new (konfiguracja?: OpcjePamięciMutacjiPoPolsku) => MutationCache;
export type PamięćMutacji = MutationCache;

/** `QueryObserver`. @tłumaczy QueryObserver */
export const ObserwatorZapytania = zOpcjami(QueryObserver, undefined, OPCJE_ZAPYTANIA) as typeof QueryObserver & (new <
  F = unknown, E = DefaultError, D = F, K extends QueryKey = QueryKey,
>(klient: QueryClient, opcje: OpcjeZPolskimiKluczami<F, E, D, K>) => QueryObserver<F, E, D, F, K>);
export type ObserwatorZapytania<F = unknown, E = DefaultError, D = F, Q = F, K extends QueryKey = QueryKey> = QueryObserver<F, E, D, Q, K>;

/** `InfiniteQueryObserver`. @tłumaczy InfiniteQueryObserver */
export const ObserwatorZapytaniaNieskończonego = zOpcjami(InfiniteQueryObserver, undefined, OPCJE_ZAPYTANIA) as typeof InfiniteQueryObserver & (new <
  F, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown,
>(klient: QueryClient, opcje: OpcjeNieskończoneZPolskimiKluczami<F, E, D, K, P>) => InfiniteQueryObserver<F, E, D, K, P>);
export type ObserwatorZapytaniaNieskończonego<F = unknown, E = DefaultError, D = InfiniteData<F>, K extends QueryKey = QueryKey, P = unknown> = InfiniteQueryObserver<F, E, D, K, P>;

/** `MutationObserver`. @tłumaczy MutationObserver */
export const ObserwatorMutacji = zOpcjami(MutationObserver, undefined, OPCJE_MUTACJI) as typeof MutationObserver & (new <
  D = unknown, E = DefaultError, Z = void, K = unknown,
>(klient: QueryClient, opcje: OpcjeMutacjiZPolskimiKluczami<D, E, Z, K>) => MutationObserver<D, E, Z, K>);
export type ObserwatorMutacji<D = unknown, E = DefaultError, Z = void, K = unknown> = MutationObserver<D, E, Z, K>;

/** `QueriesObserver`. @tłumaczy QueriesObserver */
export const ObserwatorZapytań = zOpcjami(QueriesObserver, undefined, OPCJE_ZAPYTANIA, OPCJE_WIELU) as typeof QueriesObserver
  & (new <W = QueryObserverResult[]>(klient: QueryClient, zapytania: ZapytanieZListy[], opcje?: { subskrybowane?: boolean }) => QueriesObserver<W>);
export type ObserwatorZapytań<W = QueryObserverResult[]> = QueriesObserver<W>;

/** `CancelledError`. @tłumaczy CancelledError */
export const BłądAnulowania = zOpcjami(CancelledError, OPCJE_ANULOWANIA) as new (
  opcje?: ZPolskimi<CancelOptions, typeof OPCJE_ANULOWANIA>,
) => CancelledError;
export type BłądAnulowania = CancelledError;

// ——— Typy polskich nazw ———

type StanZ<S> = ZPolami<S, typeof POLA_STANU>;
type Filtry = ZPolskimi<QueryFilters, typeof FILTRY>;
type FiltryMutacji = ZPolskimi<MutationFilters, typeof FILTRY>;
type Odświeżanie = ZPolskimi<RefetchOptions, typeof OPCJE_ODŚWIEŻANIA>;
type Dane = ZPolskimi<SetDataOptions & { manual: boolean }, typeof OPCJE_DANYCH>;
type Słuchacz<A> = (wartość: A) => void;
type Subskrybuj<A> = (słuchacz: Słuchacz<A>) => () => void;
type Zdarzenie<Z> = Z extends { action: infer A } ? ZPolami<Z, typeof ZDARZENIE> & { readonly akcja: ZPolami<A, typeof AKCJA> } : ZPolami<Z, typeof ZDARZENIE>;

declare module '@tanstack/react-query' {
  interface QueryCache {
    subskrybuj: Subskrybuj<Zdarzenie<QueryCacheNotifyEvent>>;
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<QueryCache['subscribe']>[0]>;
    zbuduj: QueryCache['build'];
    dodaj: QueryCache['add'];
    skasuj: QueryCache['remove'];
    wyczyść: QueryCache['clear'];
    pobierz: QueryCache['get'];
    pobierzWszystkie: QueryCache['getAll'];
    znajdź: QueryCache['find'] & ((filtry: Filtry) => Query | undefined);
    znajdźWszystkie: QueryCache['findAll'] & ((filtry?: Filtry) => Query[]);
    powiadom: QueryCache['notify'];
    przyFokusie(): void;
    przyPołączeniu(): void;
    readonly konfiguracja: QueryCacheConfig;
  }

  interface MutationCache {
    subskrybuj: Subskrybuj<Zdarzenie<MutationCacheNotifyEvent>>;
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<MutationCache['subscribe']>[0]>;
    zbuduj: MutationCache['build'];
    dodaj: MutationCache['add'];
    skasuj: MutationCache['remove'];
    wyczyść: MutationCache['clear'];
    pobierzWszystkie: MutationCache['getAll'];
    znajdź: MutationCache['find'] & ((filtry: FiltryMutacji) => Mutation | undefined);
    znajdźWszystkie: MutationCache['findAll'] & ((filtry?: FiltryMutacji) => Mutation[]);
    powiadom: MutationCache['notify'];
    ma: MutationCache['has'];
    czyMożeRuszyć: MutationCache['canRun'];
    uruchomNastępną: MutationCache['runNext'];
    wznówWstrzymaneMutacje: MutationCache['resumePausedMutations'];
    readonly konfiguracja: MutationCacheConfig;
  }

  interface Query<TQueryFnData, TError, TData, TQueryKey> {
    ustawOpcje: Query<TQueryFnData, TError, TData, TQueryKey>['setOptions'];
    ustawDane(dane: TData, opcje?: Dane): TData;
    ustawStan(stan: ZPolskimi<Partial<QueryState<TData, TError>>, typeof POLA_STANU>): void;
    anuluj(opcje?: ZPolskimi<CancelOptions, typeof OPCJE_ANULOWANIA>): Promise<void>;
    zresetuj(): void;
    czyAktywne(): boolean;
    czyWyłączone(): boolean;
    czyPobrano(): boolean;
    czyStatyczne(): boolean;
    czyNieaktualne(): boolean;
    czyNieaktualnePoCzasie: Query<TQueryFnData, TError, TData, TQueryKey>['isStaleByTime'];
    przyFokusie(): void;
    przyPołączeniu(): void;
    dodajObserwatora: Query<TQueryFnData, TError, TData, TQueryKey>['addObserver'];
    skasujObserwatora: Query<TQueryFnData, TError, TData, TQueryKey>['removeObserver'];
    liczbaObserwatorów(): number;
    unieważnij(): void;
    pobierz: Query<TQueryFnData, TError, TData, TQueryKey>['fetch'];
    zniszcz(): void;
    zaplanujSprzątanie(): void;
    poprawCzasPrzechowywania(czas: number | undefined): void;
    anulujSprzątanie(): void;
    skasujJeśliZbędne(): void;
    czasPrzechowywania: number;
    readonly kluczZapytania: TQueryKey;
    readonly skrótZapytania: string;
    readonly opcje: Query<TQueryFnData, TError, TData, TQueryKey>['options'];
    readonly stan: StanZ<QueryState<TData, TError>>;
    readonly stanPoResecie: StanZ<QueryState<TData, TError>>;
    readonly obserwatorzy: Query<TQueryFnData, TError, TData, TQueryKey>['observers'];
    readonly metadane: Query<TQueryFnData, TError, TData, TQueryKey>['meta'];
    readonly rodzajZapytania: 'infinite' | undefined;
    readonly obietnica: Promise<TData> | undefined;
  }

  interface Mutation<TData, TError, TVariables, TOnMutateResult> {
    ustawOpcje: Mutation<TData, TError, TVariables, TOnMutateResult>['setOptions'];
    dodajObserwatora: Mutation<TData, TError, TVariables, TOnMutateResult>['addObserver'];
    skasujObserwatora: Mutation<TData, TError, TVariables, TOnMutateResult>['removeObserver'];
    kontynuuj(): Promise<unknown>;
    wykonaj(zmienne: TVariables): Promise<TData>;
    zniszcz(): void;
    zaplanujSprzątanie(): void;
    poprawCzasPrzechowywania(czas: number | undefined): void;
    anulujSprzątanie(): void;
    skasujJeśliZbędne(): void;
    czasPrzechowywania: number;
    readonly stan: ZPolskimStanem<MutationState<TData, TError, TVariables, TOnMutateResult>>;
    readonly opcje: Mutation<TData, TError, TVariables, TOnMutateResult>['options'];
    readonly identyfikatorMutacji: number;
    readonly metadane: Mutation<TData, TError, TVariables, TOnMutateResult>['meta'];
  }

  interface QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey> {
    subskrybuj: Subskrybuj<ZPolskimiPolami<QueryObserverResult<TData, TError>>>;
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['subscribe']>[0]>;
    powiążMetody(): void;
    czyPobraćPoPołączeniu(): boolean;
    czyPobraćPrzyFokusie(): boolean;
    zniszcz(): void;
    ustawOpcje(
      opcje: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['options'] | OpcjeZPolskimiKluczami<TQueryFnData, TError, TData, TQueryKey>,
    ): void;
    pobierzWynikOptymistyczny(opcje: Parameters<QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['getOptimisticResult']>[0]): ZPolskimiPolami<QueryObserverResult<TData, TError>>;
    pobierzBieżącyWynik(): ZPolskimiPolami<QueryObserverResult<TData, TError>>;
    śledźWynik: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['trackResult'];
    śledźPole: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['trackProp'];
    pobierzBieżąceZapytanie: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['getCurrentQuery'];
    odśwież(opcje?: Odświeżanie): Promise<ZPolskimiPolami<QueryObserverResult<TData, TError>>>;
    pobierzOptymistycznie(opcje: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['options']): Promise<ZPolskimiPolami<QueryObserverResult<TData, TError>>>;
    pobierz(opcje?: object): Promise<QueryObserverResult<TData, TError>>;
    utwórzWynik(zapytanie: Query<TQueryFnData, TError, TQueryData, TQueryKey>, opcje: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['options']): ZPolskimiPolami<QueryObserverResult<TData, TError>>;
    poprawWynik(): void;
    przyZmianieZapytania(): void;
    readonly opcje: QueryObserver<TQueryFnData, TError, TData, TQueryData, TQueryKey>['options'];
  }

  interface InfiniteQueryObserver<TQueryFnData, TError, TData, TQueryKey, TPageParam> {
    pobierzNastępnąStronę(opcje?: Odświeżanie): ReturnType<InfiniteQueryObserver<TQueryFnData, TError, TData, TQueryKey, TPageParam>['fetchNextPage']>;
    pobierzPoprzedniąStronę(opcje?: Odświeżanie): ReturnType<InfiniteQueryObserver<TQueryFnData, TError, TData, TQueryKey, TPageParam>['fetchPreviousPage']>;
  }

  interface MutationObserver<TData, TError, TVariables, TOnMutateResult> {
    subskrybuj: Subskrybuj<ZPolskimiPolami<MutationObserverResult<TData, TError, TVariables, TOnMutateResult>>>;
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<MutationObserver<TData, TError, TVariables, TOnMutateResult>['subscribe']>[0]>;
    powiążMetody(): void;
    ustawOpcje(opcje: OpcjeMutacjiZPolskimiKluczami<TData, TError, TVariables, TOnMutateResult>): void;
    przyZmianieMutacji: MutationObserver<TData, TError, TVariables, TOnMutateResult>['onMutationUpdate'];
    pobierzBieżącyWynik(): ZPolskimiPolami<MutationObserverResult<TData, TError, TVariables, TOnMutateResult>>;
    zresetuj(): void;
    mutuj: MutujPoPolsku<MutationObserver<TData, TError, TVariables, TOnMutateResult>['mutate']>;
    readonly opcje: MutationObserver<TData, TError, TVariables, TOnMutateResult>['options'];
  }

  interface QueriesObserver<TCombinedResult> {
    subskrybuj: Subskrybuj<ZPolskimiPolami<QueryObserverResult>[]>;
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<QueriesObserver<TCombinedResult>['subscribe']>[0]>;
    zniszcz(): void;
    ustawZapytania: QueriesObserver<TCombinedResult>['setQueries'];
    pobierzBieżącyWynik(): ZPolskimiPolami<QueryObserverResult>[];
    pobierzZapytania: QueriesObserver<TCombinedResult>['getQueries'];
    pobierzObserwatorów: QueriesObserver<TCombinedResult>['getObservers'];
    pobierzWynikOptymistyczny: QueriesObserver<TCombinedResult>['getOptimisticResult'];
  }

  interface FocusManager {
    subskrybuj: FocusManager['subscribe'];
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<FocusManager['subscribe']>[0]>;
    ustawNasłuchiwanie: FocusManager['setEventListener'];
    ustawFokus: FocusManager['setFocused'];
    przyFokusie(): void;
    czyMaFokus(): boolean;
  }

  interface OnlineManager {
    subskrybuj: OnlineManager['subscribe'];
    maNasłuchujących(): boolean;
    przySubskrypcji(): void;
    przyAnulowaniuSubskrypcji(): void;
    readonly nasłuchujący: Set<Parameters<OnlineManager['subscribe']>[0]>;
    ustawNasłuchiwanie: OnlineManager['setEventListener'];
    ustawPołączenie: OnlineManager['setOnline'];
    czyPołączony(): boolean;
  }

  interface TimeoutManager {
    ustawDostawcęLimitówCzasu: TimeoutManager['setTimeoutProvider'] & ((dostawca: {
      ustawLimitCzasu: TimeoutProvider['setTimeout'];
      wyczyśćLimitCzasu: TimeoutProvider['clearTimeout'];
      ustawInterwał: TimeoutProvider['setInterval'];
      wyczyśćInterwał: TimeoutProvider['clearInterval'];
    }) => void);
    ustawLimitCzasu: TimeoutManager['setTimeout'];
    wyczyśćLimitCzasu: TimeoutManager['clearTimeout'];
    ustawInterwał: TimeoutManager['setInterval'];
    wyczyśćInterwał: TimeoutManager['clearInterval'];
  }

  interface CancelledError {
    readonly przywróćStan?: boolean;
    readonly cicho?: boolean;
  }
}

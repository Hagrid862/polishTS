/**
 * node-redis (`redis`) z polskimi nazwami. Klient to zwykły klient node-redis z dodanymi
 * polskimi nazwami metod; angielskie działają nadal, a typy argumentów i odpowiedzi są te same.
 */
import {
  BasicClientSideCache,
  BasicPooledClientSideCache,
  MultiErrorReply,
  ReconnectStrategyError,
  createClient,
  createClientPool,
  createCluster,
  createSentinel,
  defineScript,
} from 'redis';
import type {
  RedisClientOptions,
  RedisClientPoolType,
  RedisClientType,
  RedisClusterOptions,
  RedisClusterType,
  RedisDefaultModules,
  RedisFunctions,
  RedisModules,
  RedisPoolOptions,
  RedisScripts,
  RedisSentinelOptions,
  RedisSentinelType,
  RespVersions,
  TypeMapping,
} from 'redis';
import { przełóż, spolszcz as dodajPola, zKluczami, type Przełożone, type Schemat, type ZPolskimi } from '@polishts/klucze';
import { KLIENT, MODUŁY, POLA, POLECENIA, TRANSAKCJA } from './polecenia.js';
import { OPCJE_METOD, OPCJE_MODUŁÓW, TABELE_NAZW, type Kształt, type PolskieKlucze } from './opcje-polecen.js';

/** Polskie nazwy zdarzeń klienta. */
const ZDARZENIA = {
  gotowy: 'ready',
  błąd: 'error',
  koniec: 'end',
  ponawianie: 'reconnecting',
  połączenie: 'connect',
} as const;

/** Klucze opcji `utwórzKlienta`. */
const OPCJE = {
  adres: 'url',
  hasło: 'password',
  użytkownik: 'username',
  bazaDanych: 'database',
  nazwa: 'name',
  gniazdo: 'socket',
  dostawcaPoświadczeń: 'credentialsProvider',
  maksDługośćKolejkiPoleceń: 'commandsQueueMaxLength',
  bezKolejkiOffline: 'disableOfflineQueue',
  tylkoDoOdczytu: 'readonly',
  odstępPingów: 'pingInterval',
  opcjePoleceń: 'commandOptions',
  pamięćPoStronieKlienta: 'clientSideCache',
  bezInformacjiOKliencie: 'disableClientInfo',
  znacznikKlienta: 'clientInfoTag',
  zgłaszajUnieważnienia: 'emitInvalidate',
  powiadomieniaKonserwacyjne: 'maintNotifications',
  rodzajAdresuKonserwacji: 'maintEndpointType',
  limitPoleceniaPodczasKonserwacji: 'maintRelaxedCommandTimeout',
  limitGniazdaPodczasKonserwacji: 'maintRelaxedSocketTimeout',
  moduły: 'modules',
  funkcje: 'functions',
  skrypty: 'scripts',
  niestabilnyResp3: 'unstableResp3',
  niestabilneModułyResp3: 'unstableResp3Modules',
} as const;

/** Klucze ustawień pamięci po stronie klienta. */
const OPCJE_PAMIĘCI = {
  czasŻycia: 'ttl',
  maksWpisów: 'maxEntries',
  zasadaUsuwania: 'evictPolicy',
  zbierajStatystyki: 'recordStats',
} as const;

/** Klucze opcji `utwórzKlaster`. */
const OPCJE_KLASTRA = {
  węzłyPoczątkowe: 'rootNodes',
  domyślneOpcje: 'defaults',
  minimalizujPołączenia: 'minimizeConnections',
  używajReplik: 'useReplicas',
  maksPrzekierowań: 'maxCommandRedirections',
  mapaAdresówWęzłów: 'nodeAddressMap',
  pamięćPoStronieKlienta: 'clientSideCache',
  opcjePoleceń: 'commandOptions',
  moduły: 'modules',
  funkcje: 'functions',
  skrypty: 'scripts',
  niestabilnyResp3: 'unstableResp3',
} as const;

/** Klucze opcji `utwórzStrażnika` (Sentinel). */
const OPCJE_STRAŻNIKA = {
  nazwa: 'name',
  węzłyStrażników: 'sentinelRootNodes',
  maksPonownychWykryć: 'maxCommandRediscovers',
  opcjeKlientówWęzłów: 'nodeClientOptions',
  opcjeKlientówStrażników: 'sentinelClientOptions',
  rozmiarPuliGłównej: 'masterPoolSize',
  rozmiarPuliReplik: 'replicaPoolSize',
  mapaAdresówWęzłów: 'nodeAddressMap',
  odstępSkanowania: 'scanInterval',
  przekazujZdarzeniaBłędów: 'passthroughClientErrorEvents',
  zarezerwujKlienta: 'reserveClient',
  pamięćPoStronieKlienta: 'clientSideCache',
  opcjePoleceń: 'commandOptions',
  moduły: 'modules',
  funkcje: 'functions',
  skrypty: 'scripts',
  niestabilnyResp3: 'unstableResp3',
} as const;

/** Klucze opcji puli połączeń. */
const OPCJE_PULI = {
  maksimum: 'maximum',
  limitWypożyczenia: 'acquireTimeout',
  opóźnienieSprzątania: 'cleanupDelay',
  limitSprzątania: 'cleanupTimeout',
  pamięćPoStronieKlienta: 'clientSideCache',
  niestabilneModułyResp3: 'unstableResp3Modules',
} as const;

/** Klucze definicji skryptu Lua. */
const OPCJE_SKRYPTU = {
  skrypt: 'SCRIPT',
  liczbaKluczy: 'NUMBER_OF_KEYS',
  parsujPolecenie: 'parseCommand',
  przekształćOdpowiedź: 'transformReply',
  przekształćStarąOdpowiedź: 'TRANSFORM_LEGACY_REPLY',
  buforowalne: 'CACHEABLE',
  tylkoDoOdczytu: 'IS_READ_ONLY',
  przekazywane: 'IS_FORWARD_COMMAND',
  bezKlucza: 'NOT_KEYED_COMMAND',
  niestabilnyResp3: 'unstableResp3',
} as const;

/** Klucze opcji gniazda (`gniazdo`); `host`, `port`, `tls` i `ca` brzmią tak samo po polsku. */
const OPCJE_GNIAZDA = {
  ścieżka: 'path',
  limitPołączenia: 'connectTimeout',
  limitGniazda: 'socketTimeout',
  strategiaPonawiania: 'reconnectStrategy',
  podtrzymuj: 'keepAlive',
  opóźnieniePodtrzymania: 'keepAliveInitialDelay',
  bezOpóźnienia: 'noDelay',
  certyfikat: 'cert',
  kluczPrywatny: 'key',
  hasłoKlucza: 'passphrase',
  odrzucajNieuprawnione: 'rejectUnauthorized',
  nazwaSerwera: 'servername',
} as const;

const SCHEMAT_KLIENTA: Schemat = { klucze: OPCJE, wewnątrz: { clientSideCache: { klucze: OPCJE_PAMIĘCI }, socket: { klucze: OPCJE_GNIAZDA } } };

/** Angielski klucz opcji polecenia → polski. */
const PO_POLSKU = new Map<string, string>(TABELE_NAZW.flatMap((tabela) => Object.entries(tabela).map(([polska, angielska]): [string, string] => [angielska, polska])));
const ODWROTNE = new WeakMap<Kształt, Map<string, string>>();

const zwykły = (wartość: unknown): wartość is Record<string, unknown> => {
  if (!wartość || typeof wartość !== 'object') return false;
  const prototyp = Object.getPrototypeOf(wartość);
  return prototyp === Object.prototype || prototyp === null;
};

/** Argument z angielskimi kluczami. Schodzi tylko tam, gdzie kształt opisuje obiekt opcji. */
function przełóżOpcje(wartość: unknown, kształt: Kształt): unknown {
  if (Array.isArray(wartość)) return wartość.map((e) => przełóżOpcje(e, kształt));
  if (!zwykły(wartość)) return wartość;
  let nazwy = ODWROTNE.get(kształt);
  if (!nazwy) {
    nazwy = new Map(kształt[0].split(' ').flatMap((k) => (PO_POLSKU.has(k) ? [[PO_POLSKU.get(k)!, k] as const] : [])));
    ODWROTNE.set(kształt, nazwy);
  }
  const wynik: Record<string, unknown> = {};
  for (const [klucz, w] of Object.entries(wartość)) {
    const angielski = nazwy.get(klucz) ?? klucz;
    // Klucz angielski podany wprost ma pierwszeństwo przed polskim.
    if (angielski !== klucz && Object.hasOwn(wartość, angielski)) continue;
    const głębiej = kształt[1]?.[angielski] ?? kształt[1]?.['*'];
    wynik[angielski] = głębiej ? przełóżOpcje(w, głębiej) : w;
  }
  return wynik;
}

type OpcjeArgumentów = Readonly<Record<string, Readonly<Record<number, Kształt>>>>;

/** Typ argumentu z polskimi kluczami opcji. */
type Polskie<T> = T extends string | number | boolean | bigint | symbol | null | undefined | Uint8Array | Date | ((...argumenty: any[]) => unknown)
  ? T
  : T extends readonly unknown[]
    ? { [I in keyof T]: Polskie<T[I]> }
    : { [K in keyof T as K extends keyof PolskieKlucze ? PolskieKlucze[K] : K]: Polskie<T[K]> };

/**
 * Argumenty, z których te na pozycjach z `P` przyjmują też polskie klucze. Tylko te: dane (np. JSON)
 * mają typy rekurencyjne i nie wolno ich przekształcać.
 */
type ArgumentyPolskie<A, P> = { [I in keyof A]: I extends `${keyof P & number}` ? A[I] | Polskie<A[I]> : A[I] };

/** Metoda, która przyjmuje też polskie klucze opcji. */
type ZOpcjami<F, P> = F extends (...argumenty: infer A) => infer R ? F & ((...argumenty: ArgumentyPolskie<A, P>) => R) : F;

/** Pola i metody pamięci po stronie klienta. */
const SKŁADOWE_PAMIĘCI = {
  maksWpisów: 'maxEntries',
  rozmiar: 'size',
  ma: 'has',
  skasuj: 'delete',
  wyczyść: 'clear',
  unieważnij: 'invalidate',
  obsłużPamięć: 'handleCache',
  śledzenieWłączone: 'trackingOn',
  utwórzWpisWartości: 'createValueEntry',
  utwórzWpisObietnicy: 'createPromiseEntry',
  statystyki: 'stats',
  zapiszTrafienia: 'recordHits',
  zapiszChybienia: 'recordMisses',
  zapiszUsunięcia: 'recordEvictions',
  przyBłędzie: 'onError',
  przyZamknięciu: 'onClose',
  skasujNajstarszy: 'deleteOldest',
  wpisyPamięci: 'entryEntries',
  wpisyZbiorówKluczy: 'keySetEntries',
  włącz: 'enable',
  wyłącz: 'disable',
  przyZamknięciuPuli: 'onPoolClose',
} as const;

/** Dodatkowe pola błędów node-redis. */
const POLA_BŁĘDÓW = {
  oryginalnyBłąd: 'originalError',
  błądGniazda: 'socketError',
} as const;

const POLA_BŁĘDÓW_ZBIORCZYCH = {
  odpowiedzi: 'replies',
  indeksyBłędów: 'errorIndexes',
  błędy: 'errors',
} as const;

type Metoda = (...argumenty: any[]) => any;
type Argumenty<F> = F extends (...argumenty: infer A) => unknown ? A : never;
type Odpowiedź<F> = F extends (...argumenty: any[]) => infer O ? Awaited<O> : never;

/** Składowe `K` pod polskimi nazwami z tabeli `T`. */
type PoPolsku<K, T extends Readonly<Record<string, string>>> = {
  [N in keyof T as T[N] extends keyof K ? N : never]: K[T[N] & keyof K];
};

/** Jak `PoPolsku`, ale polecenia z opcjami (nazwy w `Z`) przyjmują też polskie klucze. */
type Polecenia<K, T extends Readonly<Record<string, string>>, Z> = {
  [N in keyof T as T[N] extends keyof K ? N : never]: T[N] extends keyof Z ? ZOpcjami<K[T[N] & keyof K], Z[T[N] & keyof Z]> : K[T[N] & keyof K];
};

type Moduły = typeof MODUŁY;
type OpcjeModułu<M> = M extends keyof typeof OPCJE_MODUŁÓW ? (typeof OPCJE_MODUŁÓW)[M] : Record<never, never>;

/** `json`, `ft`, `ts`, … z polskimi nazwami poleceń. */
type ModułyPoPolsku<K> = {
  [M in keyof Moduły as M extends keyof K ? M : never]: K[M & keyof K] & Polecenia<K[M & keyof K], Moduły[M], OpcjeModułu<M>>;
};

type PoleceniaTransakcji<K, P, T extends Readonly<Record<string, string>>, O extends unknown[], Z> = {
  [N in keyof T as T[N] extends keyof P ? N : never]: (
    ...argumenty: T[N] extends keyof Z ? Extract<ArgumentyPolskie<Argumenty<P[T[N] & keyof P]>, Z[T[N] & keyof Z]>, unknown[]> : Argumenty<P[T[N] & keyof P]>
  ) => Transakcja<K, [...O, Odpowiedź<P[T[N] & keyof P]>]>;
};

/** Transakcja (MULTI/EXEC). `wykonaj` zwraca odpowiedzi w kolejności poleceń, z typami. */
export type Transakcja<K, Odpowiedzi extends unknown[] = []> = PoleceniaTransakcji<K, K, typeof POLECENIA, Odpowiedzi, typeof OPCJE_METOD> & {
  [M in keyof Moduły as M extends keyof K ? M : never]: PoleceniaTransakcji<K, K[M & keyof K], Moduły[M], Odpowiedzi, OpcjeModułu<M>>;
} & {
  wykonaj(): Promise<Odpowiedzi>;
  wykonajJakoPotok(): Promise<Odpowiedzi>;
  wykonajBezTypów(): Promise<unknown[]>;
  wykonajJakoPotokBezTypów(): Promise<unknown[]>;
  dodajPolecenie(...argumenty: any[]): Transakcja<K, [...Odpowiedzi, unknown]>;
};

type OpcjePolecenia = { asap?: boolean; abortSignal?: AbortSignal; timeout?: number; typeMapping?: never };

/** Klient node-redis (także klaster, strażnik i pula) z polskimi nazwami. */
export type ZPolskimiNazwami<K> = K &
  Polecenia<K, typeof POLECENIA, typeof OPCJE_METOD> &
  PoPolsku<K, Omit<typeof KLIENT, 'jakNajszybciej' | 'zSygnałemPrzerwania' | 'zOpcjamiPoleceń'>> & {
    // Te zwracają klienta tego samego typu, więc polskie nazwy zostają w łańcuchu. Po zmianie
    // `typeMapping` typ jest jak w node-redis, bez polskich nazw (`spolszcz` je doda).
    [N in 'zOpcjamiPoleceń' as 'withCommandOptions' extends keyof K ? N : never]: ((opcje: OpcjePolecenia) => ZPolskimiNazwami<K>) &
      K['withCommandOptions' & keyof K];
  } & {
    [N in 'jakNajszybciej' as 'asap' extends keyof K ? N : never]: () => ZPolskimiNazwami<K>;
  } & {
    [N in 'zSygnałemPrzerwania' as 'withAbortSignal' extends keyof K ? N : never]: (sygnał: AbortSignal) => ZPolskimiNazwami<K>;
  } & Readonly<PoPolsku<K, typeof POLA>> &
  ModułyPoPolsku<K> & {
    gdy: ((zdarzenie: keyof typeof ZDARZENIA, obsługa: (...argumenty: any[]) => void) => unknown) & ('on' extends keyof K ? K['on'] : never);
    połączSię(): Promise<ZPolskimiNazwami<K>>;
    powiel(opcje?: ZPolskimi<Partial<RedisClientOptions>, typeof OPCJE>): ZPolskimiNazwami<K>;
    utwórzPulę(opcje?: OpcjePuli): ZPolskimiNazwami<RedisClientPoolType>;
    transakcja(): Transakcja<K>;
  };

function nazwij(cel: object, nazwa: string, wartość: Metoda): void {
  Object.defineProperty(cel, nazwa, { configurable: true, writable: true, value: wartość });
}

/**
 * Metody pod polskimi nazwami. Wołają angielską metodę na tym samym obiekcie (`this`), więc
 * działają też na pośrednikach (`withCommandOptions`); wyjęte z obiektu trafiają w `cel`.
 */
function przelotki(cel: object, tabela: Readonly<Record<string, string>>, opcje: OpcjeArgumentów = OPCJE_METOD): void {
  const metody = cel as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (polska === angielska || typeof metody[angielska] !== 'function') continue;
    const kształty = Object.hasOwn(opcje, angielska) ? opcje[angielska] : undefined;
    nazwij(cel, polska, function (this: unknown, ...argumenty: unknown[]) {
      const przełożone = kształty ? argumenty.map((a, i) => (kształty[i] ? przełóżOpcje(a, kształty[i]!) : a)) : argumenty;
      return ((this ?? cel) as Record<string, Metoda>)[angielska]!(...przełożone);
    });
  }
}

/** Pola pod polskimi nazwami, tylko te, które obiekt ma. */
function pola(cel: object, tabela: Readonly<Record<string, string>>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (!(angielska in cel) || polska in cel) continue;
    Object.defineProperty(cel, polska, {
      configurable: true,
      get(this: Record<string, unknown>) {
        return this[angielska];
      },
    });
  }
}

/**
 * Obiekt z poleceniami modułu (`json`, `ft`), wspólny dla wszystkich instancji klasy klienta.
 * node-redis tworzy przestrzeń przy pierwszym odczycie i zapamiętuje ją w kliencie, razem z jego
 * ówczesnymi opcjami, więc getter jest tu wołany na pustym obiekcie, a nie na kliencie.
 */
function przestrzeńModułu(klient: object, nazwa: string): object | undefined {
  let obiekt: object | null = klient;
  while (obiekt && !Object.getOwnPropertyDescriptor(obiekt, nazwa)) obiekt = Object.getPrototypeOf(obiekt);
  if (!obiekt) return undefined;
  const opis = Object.getOwnPropertyDescriptor(obiekt, nazwa)!;
  const przestrzeń = (opis.get ? opis.get.call({}) : opis.value) as { _self?: unknown } | undefined;
  // Tylko przestrzenie node-redis; cudze obiekty zostają nietknięte.
  return przestrzeń && typeof przestrzeń === 'object' && '_self' in przestrzeń ? Object.getPrototypeOf(przestrzeń) : undefined;
}

function moduły(klient: object): void {
  for (const [nazwa, tabela] of Object.entries(MODUŁY)) {
    const przestrzeń = przestrzeńModułu(klient, nazwa);
    if (przestrzeń) przelotki(przestrzeń, tabela, (OPCJE_MODUŁÓW as Record<string, OpcjeArgumentów>)[nazwa] ?? {});
  }
}

function spolszczTransakcję(transakcja: any): void {
  // Klasa transakcji jest jedna na klienta, więc nazwy dodajemy raz, do jej prototypu.
  const prototyp = Object.getPrototypeOf(transakcja);
  const cel = prototyp === Object.prototype ? transakcja : prototyp;
  if (Object.hasOwn(cel, 'wykonaj')) return;
  przelotki(cel, { ...POLECENIA, ...TRANSAKCJA });
  moduły(cel);
  nazwij(cel, 'wykonaj', function (this: any) {
    return this.execTyped();
  });
}

/**
 * Dodaje polskie nazwy do istniejącego klienta (także klastra, strażnika i puli) i zwraca ten sam obiekt.
 * @tłumaczy multi connect duplicate createPool execTyped
 */
export function spolszcz<K extends object>(klient: K): ZPolskimiNazwami<K> {
  const k = klient as Record<string, any>;
  // `createClient` zwraca `Object.create(klient)`, a pośredniki (`asap`, `withCommandOptions`) powstają
  // z obiektu pod spodem (`_self`). Nazwy stawiamy na nim, żeby dziedziczyły je wszystkie.
  const spód: object = k['_self'] && Object.prototype.isPrototypeOf.call(k['_self'], klient) ? k['_self'] : klient;
  przelotki(spód, { ...POLECENIA, ...KLIENT });
  pola(spód, POLA);
  moduły(klient);
  if (typeof k['on'] === 'function') {
    nazwij(spód, 'gdy', function (this: any, zdarzenie: string, obsługa: unknown) {
      return (this ?? klient).on(Object.hasOwn(ZDARZENIA, zdarzenie) ? ZDARZENIA[zdarzenie as keyof typeof ZDARZENIA] : zdarzenie, obsługa);
    });
  }
  nazwij(spód, 'połączSię', async function (this: any) {
    const ten = this ?? klient;
    await ten.connect();
    return ten;
  });
  nazwij(spód, 'powiel', function (this: any, ...argumenty: unknown[]) {
    return spolszcz((this ?? klient).duplicate(...argumenty.map((a) => przełóż(a, SCHEMAT_KLIENTA))) as object);
  });
  nazwij(spód, 'utwórzPulę', function (this: any, opcje?: OpcjePuli) {
    return spolszcz((this ?? klient).createPool(przełóż(opcje, OPCJE_PULI)) as object);
  });
  nazwij(spód, 'transakcja', function (this: any, ...argumenty: unknown[]) {
    const transakcja = (this ?? klient).multi(...argumenty);
    spolszczTransakcję(transakcja);
    return transakcja;
  });
  return klient as ZPolskimiNazwami<K>;
}

/** Rozszerzenia klienta (moduły, funkcje, skrypty) pod polskimi kluczami, z wnioskowaniem typów. */
type Rozszerzenia<M, F, S> = { moduły?: M; funkcje?: F; skrypty?: S };

type ZPolskimiWUnii<T> = T extends unknown ? ZPolskimi<T, typeof OPCJE_GNIAZDA> : never;
/** Opcje gniazda z kluczami po angielsku lub po polsku. */
export type OpcjeGniazda = ZPolskimiWUnii<NonNullable<RedisClientOptions['socket']>>;

type OpcjeKlienta<M extends RedisModules, F extends RedisFunctions, S extends RedisScripts, RESP extends RespVersions, T extends TypeMapping> = Omit<
  ZPolskimi<RedisClientOptions<M, F, S, RESP, T>, typeof OPCJE>,
  'moduły' | 'funkcje' | 'skrypty' | 'pamięćPoStronieKlienta' | 'socket' | 'gniazdo'
> &
  Rozszerzenia<M, F, S> & { pamięćPoStronieKlienta?: RedisClientOptions['clientSideCache'] | OpcjePamięci; socket?: OpcjeGniazda; gniazdo?: OpcjeGniazda };

/** Ustawienia pamięci po stronie klienta z kluczami po angielsku lub po polsku. */
export type OpcjePamięci = ZPolskimi<NonNullable<ConstructorParameters<typeof BasicClientSideCache>[0]>, typeof OPCJE_PAMIĘCI>;

/** `createClient` z polskimi nazwami. Klucze opcji można pisać po polsku lub po angielsku. */
export function utwórzKlienta<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
>(opcje?: OpcjeKlienta<M, F, S, RESP, T>): ZPolskimiNazwami<RedisClientType<RedisDefaultModules & M, F, S, RESP, T>> {
  return spolszcz(createClient(przełóż(opcje, SCHEMAT_KLIENTA) as RedisClientOptions<M, F, S, RESP, T>)) as unknown as ZPolskimiNazwami<RedisClientType<RedisDefaultModules & M, F, S, RESP, T>>;
}

type OpcjeWęzła = ZPolskimi<RedisClusterOptions['rootNodes'][number], typeof OPCJE>;

/** Opcje klastra z kluczami po angielsku lub po polsku. */
export type OpcjeKlastra<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
> = Omit<ZPolskimi<RedisClusterOptions<M, F, S, RESP, T>, typeof OPCJE_KLASTRA>, 'rootNodes' | 'węzłyPoczątkowe' | 'defaults' | 'domyślneOpcje' | 'moduły' | 'funkcje' | 'skrypty'> &
  Rozszerzenia<M, F, S> &
  ({ rootNodes: OpcjeWęzła[]; węzłyPoczątkowe?: never } | { węzłyPoczątkowe: OpcjeWęzła[]; rootNodes?: never }) & {
    defaults?: Partial<OpcjeWęzła>;
    domyślneOpcje?: Partial<OpcjeWęzła>;
  };

/** `createCluster` z polskimi nazwami. @tłumaczy createCluster */
export function utwórzKlaster<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
>(opcje: OpcjeKlastra<M, F, S, RESP, T>): ZPolskimiNazwami<RedisClusterType<RedisDefaultModules & M, F, S, RESP, T>> {
  const angielskie = przełóż(opcje, {
    klucze: OPCJE_KLASTRA,
    wewnątrz: { rootNodes: SCHEMAT_KLIENTA, defaults: SCHEMAT_KLIENTA, clientSideCache: { klucze: OPCJE_PAMIĘCI } },
  });
  return spolszcz(createCluster(angielskie as unknown as RedisClusterOptions<M, F, S, RESP, T>)) as unknown as ZPolskimiNazwami<RedisClusterType<RedisDefaultModules & M, F, S, RESP, T>>;
}

/** Opcje strażnika (Sentinel) z kluczami po angielsku lub po polsku. */
export type OpcjeStrażnika<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
> = Omit<
  ZPolskimi<RedisSentinelOptions<M, F, S, RESP, T>, typeof OPCJE_STRAŻNIKA>,
  'name' | 'nazwa' | 'sentinelRootNodes' | 'węzłyStrażników' | 'moduły' | 'funkcje' | 'skrypty'
> &
  Rozszerzenia<M, F, S> &
  ({ name: string; nazwa?: never } | { nazwa: string; name?: never }) &
  (
    | { sentinelRootNodes: RedisSentinelOptions['sentinelRootNodes']; węzłyStrażników?: never }
    | { węzłyStrażników: RedisSentinelOptions['sentinelRootNodes']; sentinelRootNodes?: never }
  );

/** `createSentinel` z polskimi nazwami. @tłumaczy createSentinel */
export function utwórzStrażnika<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
>(opcje: OpcjeStrażnika<M, F, S, RESP, T>): ZPolskimiNazwami<RedisSentinelType<RedisDefaultModules & M, F, S, RESP, T>> {
  const angielskie = przełóż(opcje, {
    klucze: OPCJE_STRAŻNIKA,
    wewnątrz: { nodeClientOptions: SCHEMAT_KLIENTA, sentinelClientOptions: SCHEMAT_KLIENTA, clientSideCache: { klucze: OPCJE_PAMIĘCI } },
  });
  return spolszcz(createSentinel(angielskie as unknown as RedisSentinelOptions<M, F, S, RESP, T>)) as unknown as ZPolskimiNazwami<RedisSentinelType<RedisDefaultModules & M, F, S, RESP, T>>;
}

/** Opcje puli połączeń z kluczami po angielsku lub po polsku. */
export type OpcjePuli = ZPolskimi<Partial<RedisPoolOptions>, typeof OPCJE_PULI>;

/** `createClientPool` z polskimi nazwami. @tłumaczy createClientPool */
export function utwórzPulęKlientów<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
>(
  opcjeKlienta?: OpcjeKlienta<M, F, S, RESP, T>,
  opcjePuli?: OpcjePuli,
): ZPolskimiNazwami<RedisClientPoolType<RedisDefaultModules & M, F, S, RESP, T>> {
  const pula = createClientPool(
    przełóż(opcjeKlienta, SCHEMAT_KLIENTA) as RedisClientOptions<M, F, S, RESP, T>,
    przełóż(opcjePuli, { klucze: OPCJE_PULI, wewnątrz: { clientSideCache: { klucze: OPCJE_PAMIĘCI } } }) as Partial<RedisPoolOptions>,
  );
  return spolszcz(pula) as unknown as ZPolskimiNazwami<RedisClientPoolType<RedisDefaultModules & M, F, S, RESP, T>>;
}

type Skrypt = Parameters<typeof defineScript>[0];
type NaAngielskie<S> = { [K in keyof S as K extends keyof typeof OPCJE_SKRYPTU ? (typeof OPCJE_SKRYPTU)[K] : K]: S[K] };

/**
 * `defineScript` z polskimi kluczami definicji.
 * @tłumaczy defineScript
 */
export function zdefiniujSkrypt<S extends Skrypt>(definicja: S): S & { SHA1: string };
export function zdefiniujSkrypt<S extends Przełożone<Skrypt, typeof OPCJE_SKRYPTU>>(definicja: S): NaAngielskie<S> & { SHA1: string };
export function zdefiniujSkrypt(definicja: object): unknown {
  return defineScript(przełóż(definicja, OPCJE_SKRYPTU) as Skrypt);
}

/** Dodaje niewyliczalne polskie nazwy składowych do prototypu klasy. */
function naPrototypie(klasa: { prototype: object }, tabela: Readonly<Record<string, string>>): void {
  const prototyp = klasa.prototype as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (polska in prototyp) continue;
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      get(this: Record<string, unknown>) {
        const wartość = this[angielska];
        return typeof wartość === 'function' ? wartość.bind(this) : wartość;
      },
    });
  }
}

naPrototypie(BasicClientSideCache, SKŁADOWE_PAMIĘCI);
naPrototypie(BasicPooledClientSideCache, SKŁADOWE_PAMIĘCI);
dodajPola(ReconnectStrategyError.prototype, POLA_BŁĘDÓW);
dodajPola(MultiErrorReply.prototype, POLA_BŁĘDÓW_ZBIORCZYCH);

type KlasaPamięci<K extends abstract new (...argumenty: any[]) => any> = (new (
  ustawienia?: OpcjePamięci,
) => InstanceType<K> & PoPolsku<InstanceType<K>, typeof SKŁADOWE_PAMIĘCI>) &
  K;

/** Pamięć po stronie klienta (`BasicClientSideCache`). @tłumaczy BasicClientSideCache BasicPooledClientSideCache */
export const PamięćPoStronieKlienta = zKluczami(BasicClientSideCache, { argumenty: [OPCJE_PAMIĘCI] }) as KlasaPamięci<typeof BasicClientSideCache>;
export type PamięćPoStronieKlienta = InstanceType<typeof PamięćPoStronieKlienta>;
export const PamięćPoStronieKlientaZPulą = zKluczami(BasicPooledClientSideCache, { argumenty: [OPCJE_PAMIĘCI] }) as KlasaPamięci<typeof BasicPooledClientSideCache>;
export type PamięćPoStronieKlientaZPulą = InstanceType<typeof PamięćPoStronieKlientaZPulą>;

type ZPolamiBłędu<K extends abstract new (...argumenty: any[]) => any, T extends Readonly<Record<string, string>>> = (new (
  ...argumenty: ConstructorParameters<K>
) => InstanceType<K> & Readonly<PoPolsku<InstanceType<K>, T>>) &
  K;

/** @tłumaczy ReconnectStrategyError */
export const BłądStrategiiPonawiania = ReconnectStrategyError as ZPolamiBłędu<typeof ReconnectStrategyError, typeof POLA_BŁĘDÓW>;
export type BłądStrategiiPonawiania = InstanceType<typeof BłądStrategiiPonawiania>;
/** @tłumaczy MultiErrorReply */
export const OdpowiedźZBłędami = MultiErrorReply as ZPolamiBłędu<typeof MultiErrorReply, typeof POLA_BŁĘDÓW_ZBIORCZYCH>;
export type OdpowiedźZBłędami = InstanceType<typeof OdpowiedźZBłędami>;

export * from './reszta.js';
export type * from './typy-pl.js';

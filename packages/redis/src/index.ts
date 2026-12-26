/**
 * node-redis (`redis`) z polskimi nazwami. Klient to zwykły klient node-redis z dodanymi
 * polskimi nazwami metod; angielskie działają nadal, a typy argumentów i odpowiedzi są te same.
 */
import { createClient } from 'redis';
import type { RedisClientOptions, RedisClientType, RedisFunctions, RedisModules, RedisScripts, RespVersions, TypeMapping } from 'redis';

/** Polska nazwa → metoda node-redis, także w transakcji. */
const POLECENIA = {
  // Klucze i ciągi
  pobierz: 'get',
  ustaw: 'set',
  ustawNaCzas: 'setEx',
  pobierzWiele: 'mGet',
  ustawWiele: 'mSet',
  skasuj: 'del',
  istnieje: 'exists',
  klucze: 'keys',
  przenieś: 'rename',
  wygasaj: 'expire',
  wygasajO: 'expireAt',
  czasŻycia: 'ttl',
  utrwal: 'persist',
  zwiększ: 'incr',
  zwiększO: 'incrBy',
  zmniejsz: 'decr',
  zmniejszO: 'decrBy',
  // Słowniki (hash)
  ustawPole: 'hSet',
  pobierzPole: 'hGet',
  pobierzPola: 'hGetAll',
  skasujPole: 'hDel',
  istniejePole: 'hExists',
  zwiększPole: 'hIncrBy',
  // Listy
  dodajNaPoczątek: 'lPush',
  dodajNaKoniec: 'rPush',
  zdejmijZPoczątku: 'lPop',
  zdejmijZKońca: 'rPop',
  zakresListy: 'lRange',
  długośćListy: 'lLen',
  // Zbiory
  dodajDoZbioru: 'sAdd',
  elementyZbioru: 'sMembers',
  należyDoZbioru: 'sIsMember',
  skasujZeZbioru: 'sRem',
  rozmiarZbioru: 'sCard',
  // Rankingi (zbiory uporządkowane)
  dodajDoRankingu: 'zAdd',
  zakresRankingu: 'zRange',
  zakresRankinguZWynikami: 'zRangeWithScores',
  wynikWRankingu: 'zScore',
  miejsceWRankingu: 'zRank',
  zwiększWynik: 'zIncrBy',
  skasujZRankingu: 'zRem',
  // Pozostałe
  opublikuj: 'publish',
  wyczyśćBazę: 'flushDb',
} as const;

/** Metody, których nie ma w transakcji. */
const KLIENT = {
  subskrybuj: 'subscribe',
  odsubskrybuj: 'unsubscribe',
  przeglądajKlucze: 'scanIterator',
  wyślijPolecenie: 'sendCommand',
  zamknij: 'close',
  zerwij: 'destroy',
  gdy: 'on',
} as const;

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
} as const;

type Nazwy = typeof POLECENIA & typeof KLIENT;
type Metoda = (...argumenty: any[]) => any;
type Argumenty<F> = F extends (...argumenty: infer A) => unknown ? A : never;
type Odpowiedź<F> = F extends (...argumenty: any[]) => infer O ? Awaited<O> : never;

/** Transakcja (MULTI/EXEC). `wykonaj` zwraca odpowiedzi w kolejności poleceń, z typami. */
export type Transakcja<K, Odpowiedzi extends unknown[] = []> = {
  [N in keyof typeof POLECENIA as (typeof POLECENIA)[N] extends keyof K ? N : never]: (
    ...argumenty: Argumenty<K[(typeof POLECENIA)[N] & keyof K]>
  ) => Transakcja<K, [...Odpowiedzi, Odpowiedź<K[(typeof POLECENIA)[N] & keyof K]>]>;
} & {
  wykonaj(): Promise<Odpowiedzi>;
};

/** Klient node-redis z polskimi nazwami. */
export type ZPolskimiNazwami<K> = K & {
  [N in Exclude<keyof Nazwy, 'gdy'> as Nazwy[N] extends keyof K ? N : never]: K[Nazwy[N] & keyof K];
} & {
  gdy: ((zdarzenie: keyof typeof ZDARZENIA, obsługa: (...argumenty: any[]) => void) => unknown) & ('on' extends keyof K ? K['on'] : never);
  połączSię(): Promise<ZPolskimiNazwami<K>>;
  powiel(): ZPolskimiNazwami<K>;
  transakcja(): Transakcja<K>;
};

function nazwij(cel: object, nazwa: string, wartość: Metoda): void {
  Object.defineProperty(cel, nazwa, { configurable: true, writable: true, value: wartość });
}

function przelotki(cel: object, tabela: Record<string, string>): void {
  const metody = cel as Record<string, Metoda | undefined>;
  for (const [polska, angielska] of Object.entries(tabela)) {
    // Metoda jest wołana na `cel`, bo klient node-redis ma pola prywatne.
    if (polska !== angielska && typeof metody[angielska] === 'function') nazwij(cel, polska, (...argumenty) => metody[angielska]!(...argumenty));
  }
}

/** Dodaje polskie nazwy do istniejącego klienta (także klastra) i zwraca ten sam obiekt. */
export function spolszcz<K extends object>(klient: K): ZPolskimiNazwami<K> {
  const k = klient as Record<string, any>;
  przelotki(klient, { ...POLECENIA, ...KLIENT });
  if (typeof k['on'] === 'function') {
    nazwij(klient, 'gdy', (zdarzenie: string, obsługa: unknown) =>
      k['on'](Object.hasOwn(ZDARZENIA, zdarzenie) ? ZDARZENIA[zdarzenie as keyof typeof ZDARZENIA] : zdarzenie, obsługa));
  }
  nazwij(klient, 'połączSię', async () => {
    await k['connect']();
    return klient;
  });
  nazwij(klient, 'powiel', () => spolszcz(k['duplicate']() as object));
  nazwij(klient, 'transakcja', () => {
    const transakcja = k['multi']();
    przelotki(transakcja, POLECENIA);
    nazwij(transakcja, 'wykonaj', () => transakcja.execTyped());
    return transakcja;
  });
  return klient as ZPolskimiNazwami<K>;
}

/** `createClient` z polskimi nazwami. Opcje są takie jak w node-redis. */
export function utwórzKlienta<
  M extends RedisModules = Record<never, never>,
  F extends RedisFunctions = Record<never, never>,
  S extends RedisScripts = Record<never, never>,
  RESP extends RespVersions = 2,
  T extends TypeMapping = Record<never, never>,
>(opcje?: RedisClientOptions<M, F, S, RESP, T> & { [N in keyof typeof OPCJE]?: N extends 'bazaDanych' ? number : string }): ZPolskimiNazwami<RedisClientType<M, F, S, RESP, T>> {
  const angielskie = opcje && ({ ...opcje } as Record<string, unknown>);
  for (const [polska, angielska] of Object.entries(OPCJE)) {
    if (!angielskie || !(polska in angielskie)) continue;
    angielskie[angielska] ??= angielskie[polska];
    delete angielskie[polska];
  }
  return spolszcz(createClient(angielskie as typeof opcje)) as unknown as ZPolskimiNazwami<RedisClientType<M, F, S, RESP, T>>;
}
export * from './reszta.js';
export type * from './typy-pl.js';

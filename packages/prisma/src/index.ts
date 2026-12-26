/**
 * Prisma Client z polskimi nazwami. Klient jest generowany z Twojego schematu, więc paczka go nie
 * tworzy, tylko nakłada nazwy na gotowy: `spolszcz(nowy PrismaClient())`. Typy argumentów i wyników
 * to typy wygenerowane przez Prismę, razem z zawężaniem przez `select` i `include`.
 */
import { createRequire } from 'node:module';
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
  PrismaClientValidationError,
} from '@prisma/client/runtime/library';
import { dodajPola, maPolaPrismy, przełóżArgumenty, uzupełnijWynik, type ModelDanych, type PolskieArgumenty } from './argumenty.js';

/** Polska nazwa → operacja na modelu. */
const OPERACJE = {
  znajdźUnikalny: 'findUnique',
  pobierzUnikalny: 'findUniqueOrThrow',
  znajdźPierwszy: 'findFirst',
  pobierzPierwszy: 'findFirstOrThrow',
  znajdźWiele: 'findMany',
  utwórz: 'create',
  utwórzWiele: 'createMany',
  utwórzWieleIZwróć: 'createManyAndReturn',
  popraw: 'update',
  poprawWiele: 'updateMany',
  poprawWieleIZwróć: 'updateManyAndReturn',
  poprawLubUtwórz: 'upsert',
  skasuj: 'delete',
  skasujWiele: 'deleteMany',
  zlicz: 'count',
  agreguj: 'aggregate',
  grupuj: 'groupBy',
  // Tylko MongoDB:
  znajdźSurowo: 'findRaw',
  agregujSurowo: 'aggregateRaw',
  pola: 'fields',
} as const;

/** Polska nazwa → metoda klienta. */
const KLIENT = {
  połącz: '$connect',
  rozłącz: '$disconnect',
  transakcja: '$transaction',
  zapytanieSurowe: '$queryRaw',
  wykonajSurowe: '$executeRaw',
  zapytanieSuroweNiebezpieczne: '$queryRawUnsafe',
  wykonajSuroweNiebezpieczne: '$executeRawUnsafe',
  gdy: '$on',
  rozszerz: '$extends',
  zapytanieTypowane: '$queryRawTyped',
  wykonajPolecenieSurowe: '$runCommandRaw',
} as const;

/** Polskie nazwy zdarzeń dziennika dla `gdy`. */
const ZDARZENIA = { zapytanie: 'query', informacja: 'info', ostrzeżenie: 'warn', błąd: 'error' } as const;
/** Pola obiektu zdarzenia. */
const POLA_ZDARZENIA = { zapytanie: 'query', parametry: 'params', czasTrwania: 'duration', cel: 'target', sygnaturaCzasowa: 'timestamp', komunikat: 'message' } as const;
/** Klucze opcji `transakcja`. */
const OPCJE_TRANSAKCJI = { maksymalneOczekiwanie: 'maxWait', limitCzasu: 'timeout', poziomIzolacji: 'isolationLevel' } as const;

type Operacje = typeof OPERACJE;
type Klient = typeof KLIENT;

/** Operacje, których argumenty mają polskie nazwy. */
type ZArgumentami = Exclude<Operacje[keyof Operacje], 'findRaw' | 'aggregateRaw' | 'fields'>;

/** Polskie argumenty dostają tylko wygenerowane modele: to one niosą typy argumentów pod kluczem symbolowym. */
type PoPolsku<D, O> = symbol extends keyof D ? (O extends ZArgumentami ? PolskieArgumenty<D, O> : unknown) : unknown;

/** Model z polskimi operacjami i argumentami: `klient.user.znajdźWiele({ gdzie: … })`. */
export type Model<D> = D & {
  [N in keyof Operacje as Operacje[N] extends keyof D ? N : never]: D[Operacje[N] & keyof D] & PoPolsku<D, Operacje[N]>;
};

type Modele<K> = {
  [P in keyof K as P extends `$${string}` ? never : K[P] extends { findMany: unknown } ? P : never]: Model<K[P]>;
};

/** Klient w środku transakcji, jak `Prisma.TransactionClient`. */
export type KlientTransakcji<K> = Spolszczony<Omit<K, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>>;

type PoziomIzolacji = 'ReadUncommitted' | 'ReadCommitted' | 'RepeatableRead' | 'Snapshot' | 'Serializable';

export interface OpcjeTransakcji {
  maxWait?: number;
  timeout?: number;
  isolationLevel?: PoziomIzolacji;
  maksymalneOczekiwanie?: number;
  limitCzasu?: number;
  poziomIzolacji?: PoziomIzolacji;
}

export interface Transakcja<K> {
  /** Transakcja interaktywna. */
  <Wynik>(funkcja: (transakcja: KlientTransakcji<K>) => Promise<Wynik>, opcje?: OpcjeTransakcji): Promise<Wynik>;
  /** Lista operacji w jednej transakcji. */
  <P extends PromiseLike<unknown>[]>(operacje: [...P], opcje?: Pick<OpcjeTransakcji, 'isolationLevel' | 'poziomIzolacji'>): Promise<{ [I in keyof P]: Awaited<P[I]> }>;
}

export type Spolszczony<K> = K &
  Modele<K> & {
    [N in keyof Klient as Klient[N] extends keyof K ? N : never]: N extends 'transakcja'
      ? Transakcja<K>
      : N extends 'gdy'
        ? K[Klient[N] & keyof K] & ((zdarzenie: keyof typeof ZDARZENIA, obsługa: (zdarzenie: any) => void) => void)
        : K[Klient[N] & keyof K];
  };

type Obiekt = Record<PropertyKey, any>;

/** Pośrednik, który pod polską nazwą oddaje angielską metodę obiektu `cel`. */
function pośrednik(cel: Obiekt, nazwy: Record<string, string>, przekształć: (angielska: string | symbol, wartość: any) => unknown): Obiekt {
  return new Proxy(cel, {
    get(obiekt, właściwość) {
      const angielska = typeof właściwość === 'string' && Object.hasOwn(nazwy, właściwość) ? nazwy[właściwość]! : właściwość;
      return przekształć(angielska, obiekt[angielska]);
    },
  });
}

const czyModel = (wartość: unknown): wartość is Obiekt => typeof wartość === 'object' && wartość !== null && 'findMany' in wartość;

/** Obietnice operacji, których wynik trzeba jeszcze uzupełnić o polskie nazwy pól. */
const DOPEŁNIENIA = new WeakMap<object, (wynik: unknown) => unknown>();

/**
 * Obietnica Prismy, która po spełnieniu uzupełnia wynik. Nadal jest leniwa i nadal można ją podać
 * w tablicy do `transakcja`: wszystko poza `then`, `catch` i `finally` idzie do oryginału.
 */
function zDopełnieniem(obietnica: Obiekt, dopełnij: (wynik: unknown) => unknown): Obiekt {
  const wykonaj = (transakcja?: unknown): Promise<unknown> => obietnica['then'](dopełnij, undefined, transakcja);
  const nowa: Obiekt = new Proxy(obietnica, {
    get(cel, klucz) {
      if (klucz === 'then') return (spełnienie?: any, odrzucenie?: any, transakcja?: unknown) => wykonaj(transakcja).then(spełnienie, odrzucenie);
      if (klucz === 'catch') return (odrzucenie?: any) => wykonaj().catch(odrzucenie);
      if (klucz === 'finally') return (porządki?: any) => wykonaj().finally(porządki);
      return cel[klucz as string];
    },
  });
  DOPEŁNIENIA.set(nowa, dopełnij);
  return nowa;
}

/** Operacje modelu pod polskimi nazwami. Argumenty są przekładane, a wyniki uzupełniane. */
function modelPoPolsku(model: Obiekt, nazwaDelegata: string, dane: ModelDanych | undefined): Obiekt {
  const nazwaModelu = Object.keys(dane?.models ?? {}).find((m) => m[0]!.toLowerCase() + m.slice(1) === nazwaDelegata) ?? nazwaDelegata;
  return new Proxy(model, {
    get(obiekt, właściwość) {
      const polska = typeof właściwość === 'string' && Object.hasOwn(OPERACJE, właściwość);
      const angielska = polska ? OPERACJE[właściwość as keyof Operacje] : (właściwość as string);
      const operacja = obiekt[angielska];
      if (typeof operacja !== 'function') return operacja;
      if (!polska) return operacja.bind(model);
      return (argumenty?: unknown, ...reszta: unknown[]) => {
        const przełożone = przełóżArgumenty(argumenty, dane, nazwaModelu);
        const obietnica = operacja.call(model, przełożone, ...reszta);
        return maPolaPrismy(angielska, przełożone)
          ? zDopełnieniem(obietnica, (wynik) => uzupełnijWynik(wynik, angielska, dane, nazwaModelu))
          : obietnica;
      };
    },
  });
}

/** Opcje transakcji z angielskimi kluczami. */
function opcjeTransakcji(opcje: unknown): unknown {
  if (!opcje || typeof opcje !== 'object') return opcje;
  return Object.fromEntries(Object.entries(opcje).map(([k, w]) => [Object.hasOwn(OPCJE_TRANSAKCJI, k) ? OPCJE_TRANSAKCJI[k as keyof typeof OPCJE_TRANSAKCJI] : k, w]));
}

/** Nakłada polskie nazwy na klienta Prismy (także po `$extends`). Angielskie działają dalej. */
export function spolszcz<K extends object>(klient: K): Spolszczony<K> {
  const cel = klient as Obiekt;
  return pośrednik(cel, KLIENT, (nazwa, wartość) => {
    if (nazwa === '$transaction' && typeof wartość === 'function') {
      return async (argument: unknown, opcjePoPolsku?: unknown) => {
        const opcje = opcjeTransakcji(opcjePoPolsku);
        if (typeof argument === 'function') return cel['$transaction']((transakcja: object) => argument(spolszcz(transakcja)), opcje);
        const wyniki = await cel['$transaction'](argument, opcje);
        // Lista operacji omija ich `then`, więc wyniki uzupełniamy tutaj.
        return Array.isArray(argument) ? wyniki.map((w: unknown, i: number) => DOPEŁNIENIA.get(argument[i])?.(w) ?? w) : wyniki;
      };
    }
    if (nazwa === '$on' && typeof wartość === 'function') {
      return (zdarzenie: string, obsługa: (zdarzenie: unknown) => unknown) =>
        wartość.call(cel, Object.hasOwn(ZDARZENIA, zdarzenie) ? ZDARZENIA[zdarzenie as keyof typeof ZDARZENIA] : zdarzenie, (dane: unknown) => {
          if (dane && typeof dane === 'object') dodajPola(dane, POLA_ZDARZENIA);
          return obsługa(dane);
        });
    }
    if (typeof wartość === 'function') return wartość.bind(cel);
    if (typeof nazwa === 'string' && !/^[$_]/.test(nazwa) && czyModel(wartość)) {
      return modelPoPolsku(wartość, nazwa, cel['_runtimeDataModel']);
    }
    return wartość;
  }) as Spolszczony<K>;
}

// Wygenerowany prisma-client-js używa CommonJS nawet w aplikacji ESM.
// Każde wejście definiuje własne klasy. instanceof ma działać dla obu.
const commonjs: typeof import('@prisma/client/runtime/library') = createRequire(import.meta.url)('@prisma/client/runtime/library');

function obaFormaty<T extends new (...args: any[]) => Error>(esm: T, cjs: T): T {
  const proxy = new Proxy(esm, {
    get(target, key, receiver) {
      if (key === Symbol.hasInstance && receiver === proxy) {
        return (value: unknown) => value instanceof target || value instanceof cjs;
      }
      return Reflect.get(target, key, receiver);
    },
  });
  return proxy;
}

/** Pola obiektów błędów. */
const POLA_BŁĘDU = { kod: 'code', metadane: 'meta', wersjaKlienta: 'clientVersion', kodBłędu: 'errorCode' } as const;

type PolaBłędu<B> = {
  readonly [N in keyof typeof POLA_BŁĘDU as (typeof POLA_BŁĘDU)[N] extends keyof B ? N : never]: B[(typeof POLA_BŁĘDU)[N] & keyof B];
};
type ZPolamiBłędu<B> = B & PolaBłędu<B>;
type KlasaBłędu<T extends new (...args: any[]) => Error> = Omit<T, 'prototype'> & {
  new (...args: ConstructorParameters<T>): ZPolamiBłędu<InstanceType<T>>;
  prototype: ZPolamiBłędu<InstanceType<T>>;
};

/** Klasa błędu rozpoznająca obie wersje modułu, z polskimi nazwami pól na prototypach. */
function klasaBłędu<T extends new (...args: any[]) => Error>(esm: T, cjs: T): KlasaBłędu<T> {
  for (const klasa of [esm, cjs]) {
    for (const [polska, angielska] of Object.entries(POLA_BŁĘDU)) {
      if (Object.hasOwn(klasa.prototype, polska)) continue;
      Object.defineProperty(klasa.prototype, polska, {
        configurable: true,
        get(this: Record<string, unknown>) {
          return this[angielska];
        },
      });
    }
  }
  return obaFormaty(esm, cjs) as unknown as KlasaBłędu<T>;
}

// Klasy błędów pod polskimi nazwami.
// @tłumaczy PrismaClientKnownRequestError PrismaClientUnknownRequestError PrismaClientRustPanicError PrismaClientInitializationError PrismaClientValidationError
export type BłądNieznanyPrismy = ZPolamiBłędu<PrismaClientUnknownRequestError>;
export const BłądNieznanyPrismy = klasaBłędu(PrismaClientUnknownRequestError, commonjs.PrismaClientUnknownRequestError);
export type BłądKrytycznyPrismy = ZPolamiBłędu<PrismaClientRustPanicError>;
export const BłądKrytycznyPrismy = klasaBłędu(PrismaClientRustPanicError, commonjs.PrismaClientRustPanicError);
export type BłądZapytaniaPrismy = ZPolamiBłędu<PrismaClientKnownRequestError>;
export const BłądZapytaniaPrismy = klasaBłędu(PrismaClientKnownRequestError, commonjs.PrismaClientKnownRequestError);
export type BłądWalidacjiPrismy = ZPolamiBłędu<PrismaClientValidationError>;
export const BłądWalidacjiPrismy = klasaBłędu(PrismaClientValidationError, commonjs.PrismaClientValidationError);
export type BłądPołączeniaPrismy = ZPolamiBłędu<PrismaClientInitializationError>;
export const BłądPołączeniaPrismy = klasaBłędu(PrismaClientInitializationError, commonjs.PrismaClientInitializationError);

const maKod = (błąd: unknown, kod: string): błąd is BłądZapytaniaPrismy =>
  błąd instanceof BłądZapytaniaPrismy && błąd.code === kod;

/** P2002: złamane ograniczenie unikalności. */
export const czyNaruszaUnikalność = (błąd: unknown): błąd is BłądZapytaniaPrismy => maKod(błąd, 'P2002');
/** P2025: rekord wymagany przez operację nie istnieje. */
export const czyBrakRekordu = (błąd: unknown): błąd is BłądZapytaniaPrismy => maKod(błąd, 'P2025');
/** P2003: złamany klucz obcy. */
export const czyNaruszaKluczObcy = (błąd: unknown): błąd is BłądZapytaniaPrismy => maKod(błąd, 'P2003');
export { ARGUMENTY, FILTRY, LOGICZNE, SORTOWANIE, ZAPISY, ZMIANY } from './argumenty.js';
export type { NaAngielskie, PolskieArgumenty } from './argumenty.js';
export type * from './typy-pl.js';

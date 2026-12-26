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

type Operacje = typeof OPERACJE;
type Klient = typeof KLIENT;

/** Model z polskimi operacjami: `klient.user.znajdźWiele(...)`. */
export type Model<D> = D & {
  [N in keyof Operacje as Operacje[N] extends keyof D ? N : never]: D[Operacje[N] & keyof D];
};

type Modele<K> = {
  [P in keyof K as P extends `$${string}` ? never : K[P] extends { findMany: unknown } ? P : never]: Model<K[P]>;
};

/** Klient w środku transakcji, jak `Prisma.TransactionClient`. */
export type KlientTransakcji<K> = Spolszczony<Omit<K, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'>>;

export interface OpcjeTransakcji {
  maxWait?: number;
  timeout?: number;
  isolationLevel?: 'ReadUncommitted' | 'ReadCommitted' | 'RepeatableRead' | 'Snapshot' | 'Serializable';
}

export interface Transakcja<K> {
  /** Transakcja interaktywna. */
  <Wynik>(funkcja: (transakcja: KlientTransakcji<K>) => Promise<Wynik>, opcje?: OpcjeTransakcji): Promise<Wynik>;
  /** Lista operacji w jednej transakcji. */
  <P extends PromiseLike<unknown>[]>(operacje: [...P], opcje?: Pick<OpcjeTransakcji, 'isolationLevel'>): Promise<{ [I in keyof P]: Awaited<P[I]> }>;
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

/** Nakłada polskie nazwy na klienta Prismy (także po `$extends`). Angielskie działają dalej. */
export function spolszcz<K extends object>(klient: K): Spolszczony<K> {
  const cel = klient as Obiekt;
  return pośrednik(cel, KLIENT, (nazwa, wartość) => {
    if (nazwa === '$transaction' && typeof wartość === 'function') {
      return (argument: unknown, opcje?: unknown) =>
        cel['$transaction'](
          typeof argument === 'function' ? (transakcja: object) => argument(spolszcz(transakcja)) : argument,
          opcje,
        );
    }
    if (nazwa === '$on' && typeof wartość === 'function') {
      return (zdarzenie: string, obsługa: unknown) =>
        wartość.call(cel, Object.hasOwn(ZDARZENIA, zdarzenie) ? ZDARZENIA[zdarzenie as keyof typeof ZDARZENIA] : zdarzenie, obsługa);
    }
    if (typeof wartość === 'function') return wartość.bind(cel);
    if (typeof nazwa === 'string' && !/^[$_]/.test(nazwa) && czyModel(wartość)) {
      return pośrednik(wartość, OPERACJE, (_, operacja) => (typeof operacja === 'function' ? operacja.bind(wartość) : operacja));
    }
    return wartość;
  }) as Spolszczony<K>;
}

// The generated prisma-client-js uses CommonJS even in an ESM application.
// Each entry point defines its own classes. Keep instanceof valid for both.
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

// Klasy błędów pod polskimi nazwami.
// @tłumaczy PrismaClientKnownRequestError PrismaClientUnknownRequestError PrismaClientRustPanicError PrismaClientInitializationError PrismaClientValidationError
export type BłądNieznanyPrismy = PrismaClientUnknownRequestError;
export const BłądNieznanyPrismy = obaFormaty(PrismaClientUnknownRequestError, commonjs.PrismaClientUnknownRequestError);
export type BłądKrytycznyPrismy = PrismaClientRustPanicError;
export const BłądKrytycznyPrismy = obaFormaty(PrismaClientRustPanicError, commonjs.PrismaClientRustPanicError);
export type BłądZapytaniaPrismy = PrismaClientKnownRequestError;
export const BłądZapytaniaPrismy = obaFormaty(PrismaClientKnownRequestError, commonjs.PrismaClientKnownRequestError);
export type BłądWalidacjiPrismy = PrismaClientValidationError;
export const BłądWalidacjiPrismy = obaFormaty(PrismaClientValidationError, commonjs.PrismaClientValidationError);
export type BłądPołączeniaPrismy = PrismaClientInitializationError;
export const BłądPołączeniaPrismy = obaFormaty(PrismaClientInitializationError, commonjs.PrismaClientInitializationError);

const maKod = (błąd: unknown, kod: string): błąd is PrismaClientKnownRequestError =>
  błąd instanceof BłądZapytaniaPrismy && błąd.code === kod;

/** P2002: złamane ograniczenie unikalności. */
export const czyNaruszaUnikalność = (błąd: unknown): błąd is PrismaClientKnownRequestError => maKod(błąd, 'P2002');
/** P2025: rekord wymagany przez operację nie istnieje. */
export const czyBrakRekordu = (błąd: unknown): błąd is PrismaClientKnownRequestError => maKod(błąd, 'P2025');
/** P2003: złamany klucz obcy. */
export const czyNaruszaKluczObcy = (błąd: unknown): błąd is PrismaClientKnownRequestError => maKod(błąd, 'P2003');
export type * from './typy-pl.js';

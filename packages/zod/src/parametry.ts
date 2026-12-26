/** Polskie klucze parametrów i pola wyników zoda: `{ polska: 'angielska' }`. Angielskie też działają. */
import type * as z from 'zod';
import { przełóż, spolszcz, type Tabela, type ZPolami, type ZPolskimi } from '@polishts/klucze';

/** Parametry schematów i sprawdzeń (drugi argument `minimum`, `email` i podobnych). */
export const PARAMETRY = {
  komunikat: 'message',
  błąd: 'error',
  przerwij: 'abort',
  ścieżka: 'path',
  kiedy: 'when',
  parametry: 'params',
  wzorzec: 'pattern',
  lokalny: 'local',
  przesunięcie: 'offset',
  precyzja: 'precision',
  pozycja: 'position',
  wersja: 'version',
  protokół: 'protocol',
  separator: 'delimiter',
  włącznie: 'inclusive',
  zastępczaUnia: 'unionFallback',
  tryb: 'mode',
  kodowanie: 'enc',
  prawdziwe: 'truthy',
  fałszywe: 'falsy',
  wielkośćLiter: 'case',
  nadrzędny: 'parent',
} as const;

/** Drugi argument `parsuj`, `zakoduj`, `waliduj` i pozostałych. */
export const PARSOWANIE = { zgłaszajWejście: 'reportInput', bezKompilacji: 'jitless', błąd: 'error' } as const;
export const PARAMETRY_JSON = {
  cel: 'target',
  metadane: 'metadata',
  niereprezentowalne: 'unrepresentable',
  cykle: 'cycles',
  wielokrotnieUżyte: 'reused',
  kierunek: 'io',
  nadpisz: 'override',
} as const;
export const PARAMETRY_Z_JSON = { domyślnyCel: 'defaultTarget', rejestr: 'registry' } as const;
export const KONFIGURACJA = { błądNiestandardowy: 'customError', błądLokalizacji: 'localeError', bezKompilacji: 'jitless' } as const;
/** Pojedynczy problem z `błąd.problemy` i argument `dodajProblem`. */
export const PROBLEM = { komunikat: 'message', ścieżka: 'path', kod: 'code' } as const;
/** Trzeci argument `kodek` i argument `funkcjaSchematu`. */
export const CODEC = { odkoduj: 'decode', zakoduj: 'encode' } as const;
export const FUNKCJA = { wejście: 'input', wyjście: 'output' } as const;
export const SPŁASZCZONY = { błędyFormularza: 'formErrors', błędyPól: 'fieldErrors' } as const;

/** Parametry z polskimi kluczami (bez wariantu napisowego). */
export type PoPolsku<P, M extends Tabela = typeof PARAMETRY> = ZPolskimi<Exclude<NonNullable<P>, string>, M>;

/** Zastępuje argument na pozycji `gdzie` jego wersją z angielskimi kluczami. */
export function przełóżArgument(argumenty: unknown[], gdzie: number, tabela: Tabela = PARAMETRY): unknown[] {
  if (argumenty.length > gdzie) argumenty[gdzie] = przełóż(argumenty[gdzie], tabela);
  return argumenty;
}

/** Pola wyniku `safeParse`, `safeEncode` i `safeDecode` obok angielskich. */
export const POLA_WYNIKU = { sukces: 'success', dane: 'data', błąd: 'error' } as const;

export function zPolamiWyniku(wynik: any): any {
  return typeof wynik?.then === 'function' ? wynik.then(zPolamiWyniku) : spolszcz(wynik, POLA_WYNIKU);
}

export type WynikZoda<T> = ZPolami<z.ZodSafeParseResult<T>, typeof POLA_WYNIKU>;

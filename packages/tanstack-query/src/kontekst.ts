/**
 * Funkcjom pisanym pod polskimi kluczami (`funkcjaZapytania`, `poSukcesie`…) biblioteka oddaje
 * kontekst z polskimi polami obok angielskich. Funkcje pod angielskimi kluczami zostają te same.
 */
import {
  przełóż as przełóżKlucze,
  spolszcz,
  zKluczami as zKluczamiKlucze,
  type Schemat,
  type Tabela,
  type ZPolami,
} from '@polishts/klucze';
import type { MutationFunctionContext, QueryFunctionContext, QueryKey } from '@tanstack/react-query';

/** Pola `queryFnContext` i kontekstu mutacji. */
export const KONTEKST = {
  kluczZapytania: 'queryKey',
  sygnał: 'signal',
  parametrStrony: 'pageParam',
  kierunek: 'direction',
  metadane: 'meta',
  klient: 'client',
  kluczMutacji: 'mutationKey',
} as const;

export type KontekstZapytania<K extends QueryKey = QueryKey, P = never> = ZPolami<QueryFunctionContext<K, P>, typeof KONTEKST>;
export type KontekstMutacji = ZPolami<MutationFunctionContext, typeof KONTEKST>;
export type FunkcjaZapytaniaPoPolsku<F, K extends QueryKey = QueryKey, P = never> = (kontekst: KontekstZapytania<K, P>) => F | Promise<F>;

type Funkcja = (...argumenty: any[]) => any;

const FUNKCJE = ['funkcjaZapytania', 'funkcjaStrumienia', 'funkcjaMutacji', 'przyMutacji', 'poSukcesie', 'przyBłędzie', 'poZakończeniu', 'utrwalacz'];
/** Klucze, pod którymi leżą kolejne opcje z funkcjami. */
const POJEMNIKI = ['zapytania', 'queries', 'mutacje', 'mutations', 'opcjeDomyślne', 'defaultOptions', 'nawodnij', 'hydrate', 'opcje', 'options'];

const opakowane = new WeakMap<Funkcja, Funkcja>();

/** Kontekst zawsze niesie klienta; utrwalacz dostaje go jako drugi argument, inne funkcje jako ostatni. */
function zPolskimKontekstem(funkcja: Funkcja): Funkcja {
  let opakowana = opakowane.get(funkcja);
  if (!opakowana) {
    opakowana = function (this: unknown, ...argumenty: any[]) {
      for (const argument of argumenty) if (typeof argument?.client?.getQueryCache === 'function') spolszcz(argument, KONTEKST);
      return funkcja.apply(this, argumenty);
    };
    opakowane.set(funkcja, opakowana);
  }
  return opakowana;
}

function zFunkcjami(wartość: unknown): unknown {
  if (Array.isArray(wartość)) {
    const elementy = wartość.map(zFunkcjami);
    return elementy.some((e, i) => e !== wartość[i]) ? elementy : wartość;
  }
  if (!wartość || typeof wartość !== 'object') return wartość;
  const prototyp = Object.getPrototypeOf(wartość);
  if (prototyp !== Object.prototype && prototyp !== null) return wartość;
  const obiekt = wartość as Record<string, unknown>;
  let kopia: Record<string, unknown> | undefined;
  const zamień = (klucz: string, nowa: unknown) => {
    if (nowa === obiekt[klucz]) return;
    kopia ??= { ...obiekt };
    kopia[klucz] = nowa;
  };
  for (const klucz of FUNKCJE) if (typeof obiekt[klucz] === 'function') zamień(klucz, zPolskimKontekstem(obiekt[klucz] as Funkcja));
  for (const klucz of POJEMNIKI) if (obiekt[klucz]) zamień(klucz, zFunkcjami(obiekt[klucz]));
  return kopia ?? wartość;
}

/** `przełóż` z `@polishts/klucze`, które najpierw dba o kontekst funkcji. */
export const przełóż = <T>(wartość: T, opis: Schemat | Tabela): T => przełóżKlucze(zFunkcjami(wartość) as T, opis);

export function zKluczami<F extends Funkcja>(funkcja: F, opis: Parameters<typeof zKluczamiKlucze>[1]): F {
  const argumentyZFunkcjami = (argumenty: unknown[]) => argumenty.map((a, i) => (opis.argumenty?.[i] ? zFunkcjami(a) : a));
  return new Proxy(zKluczamiKlucze(funkcja as Funkcja, opis), {
    apply: (cel, to, argumenty) => Reflect.apply(cel, to, argumentyZFunkcjami(argumenty)),
    construct: (cel, argumenty, nowy) => Reflect.construct(cel, argumentyZFunkcjami(argumenty), nowy),
  }) as F;
}

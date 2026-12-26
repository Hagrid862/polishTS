/** Pomocniki dla przeglądarki. Osobno od głównego wejścia, żeby nigdy nie ładowało ono react-dom. */
import type { ReactNode } from 'react';
import { preconnect, preinit, preinitModule, preload, preloadModule, useFormStatus } from 'react-dom';
import { createRoot, hydrateRoot, type HydrationOptions, type Root, type RootOptions } from 'react-dom/client';
import { ATRYBUTY, type Atrybuty } from '@polishts/core/atrybuty';
import { przełóż, spolszcz, zKluczami, type Przełożone, type ZPolami, type ZPolskimi } from '@polishts/klucze';

export { createPortal as utwórzPortal, flushSync as wykonajNatychmiast } from 'react-dom';
export {
  prefetchDNS as rozwiążDnsZWyprzedzeniem,
  requestFormReset as poprośOResetFormularza,
  unstable_batchedUpdates as niestabilneŁączoneAktualizacje,
  useFormState as useStanFormularzaReacta,
  browser as przeglądarka,
  version as wersjaReactDom,
} from 'react-dom';

// Zasoby z wyprzedzeniem: opcje to atrybuty HTML, więc mają te same polskie nazwy (`jako`, `integralność`).
type ZAtrybutami<O> = O | Przełożone<O, Atrybuty>;
const zAtrybutami = (funkcja: (...argumenty: any[]) => void): any => zKluczami(funkcja, { argumenty: [undefined, ATRYBUTY] });
type Opcje<F extends (...argumenty: any[]) => void> = NonNullable<Parameters<F>[1]>;

/** @tłumaczy preconnect preinit preinitModule preload preloadModule */
export const połączZWyprzedzeniem: (adres: string, opcje?: ZAtrybutami<Opcje<typeof preconnect>>) => void = zAtrybutami(preconnect);
export const zainicjujZWyprzedzeniem: (adres: string, opcje: ZAtrybutami<Opcje<typeof preinit>>) => void = zAtrybutami(preinit);
export const zainicjujModułZWyprzedzeniem: (adres: string, opcje?: ZAtrybutami<Opcje<typeof preinitModule>>) => void = zAtrybutami(preinitModule);
export const załadujZWyprzedzeniem: (adres: string, opcje: ZAtrybutami<Opcje<typeof preload>>) => void = zAtrybutami(preload);
export const załadujModułZWyprzedzeniem: (adres: string, opcje?: ZAtrybutami<Opcje<typeof preloadModule>>) => void = zAtrybutami(preloadModule);

const POLA_STATUSU_FORMULARZA = { oczekujący: 'pending', dane: 'data', metoda: 'method', akcja: 'action' } as const;
const statusy = new WeakMap<object, unknown>();

/** `useFormStatus` z polami `oczekujący`, `dane`, `metoda`, `akcja`. @tłumaczy useFormStatus */
export function useStatusFormularza(): ZPolami<ReturnType<typeof useFormStatus>, typeof POLA_STATUSU_FORMULARZA> {
  const status = useFormStatus();
  // Status bez wysyłki jest zamrożony i dostaje pośrednika; pamiętany, żeby tożsamość się nie zmieniała.
  let polski = statusy.get(status);
  if (!polski) statusy.set(status, (polski = spolszcz(status, POLA_STATUSU_FORMULARZA)));
  return polski as ZPolami<ReturnType<typeof useFormStatus>, typeof POLA_STATUSU_FORMULARZA>;
}

export const OPCJE_KORZENIA = {
  przedrostekIdentyfikatorów: 'identifierPrefix',
  stanFormularza: 'formState',
  przyPrzechwyconymBłędzie: 'onCaughtError',
  przyNieprzechwyconymBłędzie: 'onUncaughtError',
  przyNaprawialnymBłędzie: 'onRecoverableError',
} as const;

const POLA_KORZENIA = { renderuj: 'render', odmontuj: 'unmount' } as const;

/** @tłumaczy RootOptions */
export type OpcjeKorzenia = ZPolskimi<RootOptions, typeof OPCJE_KORZENIA>;
/** @tłumaczy HydrationOptions */
export type OpcjeNawodnienia = ZPolskimi<HydrationOptions, typeof OPCJE_KORZENIA>;
/** Korzeń z `react-dom/client`, z metodami `renderuj` i `odmontuj`. @tłumaczy Root */
export type Korzeń = ZPolami<Root, typeof POLA_KORZENIA>;

/** `createRoot`. @tłumaczy createRoot */
export function utwórzKorzeń(kontener: Parameters<typeof createRoot>[0], opcje?: OpcjeKorzenia): Korzeń {
  return spolszcz(createRoot(kontener, przełóż(opcje, OPCJE_KORZENIA)), POLA_KORZENIA) as Korzeń;
}

const korzenie = new WeakMap<Element, Korzeń>();

function znajdź(kontener: Element | string): Element {
  if (typeof document === 'undefined') throw new Error('renderuj i nawodnij działają tylko w przeglądarce; na serwerze użyj react-dom/server');
  const element = typeof kontener === 'string' ? document.querySelector(kontener) : kontener;
  if (!element) throw new Error(`Nie znaleziono elementu: ${String(kontener)}`);
  return element;
}

/** Renderuje do elementu albo selektora CSS. Ponowne wywołanie dla tego samego elementu używa istniejącego korzenia. */
export function renderuj(węzeł: ReactNode, kontener: Element | string = '#root', opcje?: OpcjeKorzenia): Korzeń {
  const element = znajdź(kontener);
  let korzeń = korzenie.get(element);
  if (!korzeń) korzenie.set(element, (korzeń = utwórzKorzeń(element, opcje)));
  korzeń.render(węzeł);
  return korzeń;
}

/** @tłumaczy hydrateRoot */
/** `hydrateRoot` dla kodu HTML wyrenderowanego na serwerze. */
export function nawodnij(węzeł: ReactNode, kontener: Element | string = '#root', opcje?: OpcjeNawodnienia): Korzeń {
  const element = znajdź(kontener);
  const korzeń = spolszcz(hydrateRoot(element, węzeł, przełóż(opcje, OPCJE_KORZENIA)), POLA_KORZENIA) as Korzeń;
  korzenie.set(element, korzeń);
  return korzeń;
}

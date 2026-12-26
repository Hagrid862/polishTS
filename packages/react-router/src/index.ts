/**
 * react-router z polskimi nazwami. Aliasy w tym pliku to eksporty react-routera; komponenty, hooki
 * i funkcje z opcjami są w `komponenty.ts`, `funkcje.ts` i `trasy.ts`, gdzie tłumaczą polskie
 * nazwy i wołają bibliotekę.
 */

// Hooki.
export {
  useActionData as useDaneAkcji,
  useLoaderData as useDaneŁadowarki,
  useNavigationType as useRodzajNawigacji,
  useOutlet as useWylot,
  useOutletContext as useKontekstWylotu,
  useParams as useParametry,
  useRouteLoaderData as useDaneŁadowarkiTrasy,
} from 'react-router';

// Funkcje.
export {
  createSearchParams as utwórzParametryZapytania,
  data as daneZOdpowiedzią,
  generatePath as wygenerujŚcieżkę,
  redirect as przekieruj,
  replace as zastąpPrzekierowaniem,
} from 'react-router';

export type {
  ActionFunction as FunkcjaAkcji,
  ActionFunctionArgs as ArgumentyAkcji,
  LoaderFunction as FunkcjaŁadowarki,
  LoaderFunctionArgs as ArgumentyŁadowarki,
  Location as Lokalizacja,
  NavigateFunction as FunkcjaNawigacji,
  RouteObject as ObiektTrasy,
} from 'react-router';
export * from './reszta.js';
export * from './niebezpieczne.js';
export * from './trasy.js';
export * from './komponenty.js';
export * from './funkcje.js';
export type * from './typy-pl.js';

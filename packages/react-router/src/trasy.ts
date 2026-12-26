/** Obiekty tras z polskimi kluczami: `{ ścieżka, element, ładowarka, dzieci }`. Angielskie też działają. */
import {
  createBrowserRouter,
  createHashRouter,
  createMemoryRouter,
  createRoutesStub,
  createStaticHandler,
  createStaticRouter,
  useRoutes,
  type NavigateFunction,
  type RouteObject,
} from 'react-router';
import { createElement, type ComponentProps, type FunctionComponent } from 'react';
import { przełóż, spolszcz, zKluczami, type Schemat, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import {
  OPCJE_NAWIGACJI,
  OPCJE_ODPYTANIA,
  OPCJE_TRASOWNIKA,
  OPCJE_WYSYŁANIA,
  POLA_KONTEKSTU_STATYCZNEGO,
  POLA_LOKALIZACJI,
  POLA_STANU,
  POLA_STATYCZNEJ_OBSŁUGI,
  POLA_TRASOWNIKA,
  ŚCIEŻKA,
} from './klucze.js';

export const KLUCZE_TRASY = {
  ścieżka: 'path',
  komponent: 'Component',
  ładowarka: 'loader',
  akcja: 'action',
  dzieci: 'children',
  elementBłędu: 'errorElement',
  granicaBłędu: 'ErrorBoundary',
  indeks: 'index',
  leniwie: 'lazy',
  identyfikator: 'id',
  uchwyt: 'handle',
  czyOdświeżyć: 'shouldRevalidate',
  elementŁadowania: 'hydrateFallbackElement',
  komponentŁadowania: 'HydrateFallback',
  uwzględniajWielkośćLiter: 'caseSensitive',
  pośredniki: 'middleware',
  maGranicęBłędu: 'hasErrorBoundary',
} as const;

type Klucze = typeof KLUCZE_TRASY;

/** `RouteObject` z kluczami po angielsku albo po polsku. */
export type ObiektTrasyPl = Omit<RouteObject, 'children' | 'index'> & {
  [N in keyof Klucze as Klucze[N] extends 'children' | 'index' ? never : N]?: Klucze[N] extends keyof RouteObject ? RouteObject[Klucze[N]] : never;
} & {
  index?: boolean;
  indeks?: boolean;
  children?: ObiektTrasyPl[];
  dzieci?: ObiektTrasyPl[];
};

const SCHEMAT_TRASY: { klucze: Klucze; wewnątrz: Record<string, Schemat> } = { klucze: KLUCZE_TRASY, wewnątrz: {} };
SCHEMAT_TRASY.wewnątrz['children'] = SCHEMAT_TRASY;

/** Zamienia polskie klucze na angielskie, także w trasach zagnieżdżonych. */
export function naTrasy(trasy: ObiektTrasyPl[]): RouteObject[] {
  return przełóż(trasy, SCHEMAT_TRASY) as unknown as RouteObject[];
}

/* Obiekt trasownika. */

type Trasownik = ReturnType<typeof createBrowserRouter>;
type OpcjeRuchu = ZPolskimi<NonNullable<Parameters<Trasownik['navigate']>[1]>, typeof RUCH>;

const RUCH = {
  ...OPCJE_WYSYŁANIA,
  ...OPCJE_NAWIGACJI,
  ...({ metodaFormularza: 'formMethod', daneFormularza: 'formData', kodowanieFormularza: 'formEncType' } as const),
};

/** Stan trasownika z polami `lokalizacja`, `nawigacja`, `daneŁadowarek`, `daneAkcji`, `błędy`. */
export type StanTrasownikaPl = ZPolami<Trasownik['state'], {
  daneŁadowarek: 'loaderData';
  daneAkcji: 'actionData';
  błędy: 'errors';
  dopasowania: 'matches';
  lokalizacja: 'location';
  nawigacja: 'navigation';
  pobieracze: 'fetchers';
  blokady: 'blockers';
  akcjaHistorii: 'historyAction';
}> & {
  readonly lokalizacja: ZPolami<Trasownik['state']['location'], typeof POLA_LOKALIZACJI>;
  readonly nawigacja: ZPolami<Trasownik['state']['navigation'], { stan: 'state'; lokalizacja: 'location'; daneFormularza: 'formData' }> & {
    readonly lokalizacja: ZPolami<Trasownik['state']['location'], typeof POLA_LOKALIZACJI> | undefined;
  };
};

export type TrasownikPl = ZPolami<Trasownik, typeof POLA_TRASOWNIKA> & {
  readonly stan: StanTrasownikaPl;
  nawiguj: NavigateFunction & Trasownik['navigate'] & ((cel: string, opcje?: OpcjeRuchu) => Promise<void>);
  pobierzZasób: Trasownik['fetch'];
};

function spolszczTrasownik(trasownik: Trasownik): TrasownikPl {
  const cel = trasownik as any;
  cel.navigate = zKluczami(cel.navigate, { argumenty: [ŚCIEŻKA, RUCH] });
  cel.fetch = zKluczami(cel.fetch, { argumenty: [undefined, undefined, undefined, RUCH] });
  Object.defineProperty(cel, 'stan', { configurable: true, get: () => spolszcz(cel.state, POLA_STANU) });
  return spolszcz(cel, { ...POLA_TRASOWNIKA, ...({ nawiguj: 'navigate', pobierzZasób: 'fetch' } as const) }) as TrasownikPl;
}

type Opcje<O> = ZPolskimi<O, typeof OPCJE_TRASOWNIKA.klucze> & {
  ścieżkaBazowa?: string;
  daneNawodnienia?: unknown;
  początkoweWpisy?: unknown;
  początkowyIndeks?: number;
  [klucz: string]: unknown;
};
type OpcjeTrasownika<F extends (...argumenty: any[]) => unknown> = NonNullable<Parameters<F>[1]> | Opcje<NonNullable<Parameters<F>[1]>>;

const opcjeTrasownika = <O>(opcje: unknown): O => przełóż(opcje, OPCJE_TRASOWNIKA) as O;

/** `createBrowserRouter`. @tłumaczy createBrowserRouter createHashRouter createMemoryRouter useRoutes */
export const utwórzTrasownikPrzeglądarki = (trasy: ObiektTrasyPl[], opcje?: OpcjeTrasownika<typeof createBrowserRouter>) =>
  spolszczTrasownik(createBrowserRouter(naTrasy(trasy), opcjeTrasownika(opcje)));
export const utwórzTrasownikHaszowy = (trasy: ObiektTrasyPl[], opcje?: OpcjeTrasownika<typeof createHashRouter>) =>
  spolszczTrasownik(createHashRouter(naTrasy(trasy), opcjeTrasownika(opcje)));
export const utwórzTrasownikWPamięci = (trasy: ObiektTrasyPl[], opcje?: OpcjeTrasownika<typeof createMemoryRouter>) =>
  spolszczTrasownik(createMemoryRouter(naTrasy(trasy), opcjeTrasownika(opcje)));
export const useTrasy = (trasy: ObiektTrasyPl[], lokalizacja?: Parameters<typeof useRoutes>[1]) =>
  useRoutes(naTrasy(trasy), przełóż(lokalizacja, ŚCIEŻKA));

/* Renderowanie po stronie serwera i atrapy. */

type Obsługa = ReturnType<typeof createStaticHandler>;
export type ObsługaStatycznaPl = ZPolami<Obsługa, typeof POLA_STATYCZNEJ_OBSŁUGI>;

/** `createStaticHandler`; kontekst z `odpytaj` ma też polskie pola. @tłumaczy createStaticHandler */
export function utwórzObsługęStatyczną(
  trasy: ObiektTrasyPl[],
  opcje?: OpcjeTrasownika<typeof createStaticHandler>,
): ObsługaStatycznaPl {
  const obsługa = createStaticHandler(naTrasy(trasy), opcjeTrasownika(opcje)) as any;
  const odpytaj = zKluczami(obsługa.query, { argumenty: [undefined, OPCJE_ODPYTANIA] });
  obsługa.query = async (...argumenty: unknown[]) => {
    const wynik = await odpytaj(...argumenty);
    return wynik instanceof Response ? wynik : spolszcz(wynik, POLA_KONTEKSTU_STATYCZNEGO);
  };
  return spolszcz(obsługa, POLA_STATYCZNEJ_OBSŁUGI) as ObsługaStatycznaPl;
}

/** `createStaticRouter`. @tłumaczy createStaticRouter */
export function utwórzTrasownikStatyczny(...argumenty: Parameters<typeof createStaticRouter>): TrasownikPl {
  const [trasy, kontekst, opcje] = argumenty;
  return spolszczTrasownik(createStaticRouter(trasy, kontekst, opcjeTrasownika(opcje)));
}

type Atrapa = ComponentProps<ReturnType<typeof createRoutesStub>>;

/** `createRoutesStub`. @tłumaczy createRoutesStub */
export function utwórzAtrapęTras(
  trasy: ObiektTrasyPl[],
  kontekst?: Parameters<typeof createRoutesStub>[1],
): FunctionComponent<ZPolskimi<Atrapa, typeof OPCJE_TRASOWNIKA.klucze> & { początkoweWpisy?: Atrapa['initialEntries']; początkowyIndeks?: number; daneNawodnienia?: Atrapa['hydrationData'] }> {
  const Komponent = createRoutesStub(naTrasy(trasy) as Parameters<typeof createRoutesStub>[0], kontekst);
  return (propsy) => createElement(Komponent, opcjeTrasownika<Atrapa>(propsy));
}

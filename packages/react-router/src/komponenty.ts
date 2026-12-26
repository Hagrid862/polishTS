/**
 * Komponenty react-routera z polskimi propsami, także atrybutami HTML (`do`, `klasa`,
 * `przyKliknięciu`). To cienkie opakowania, które tłumaczą propsy i przekazują `ref`. `Trasa`
 * zostaje tym samym komponentem co `Route`, bo biblioteka rozpoznaje go po tożsamości; polskie
 * propsy tras tłumaczy `Trasy`.
 */
import {
  Await,
  BrowserRouter,
  Form,
  HashRouter,
  Link,
  Links,
  MemoryRouter,
  NavLink,
  Navigate,
  Outlet,
  PrefetchPageLinks,
  Route,
  Router,
  RouterProvider,
  Routes,
  Scripts,
  ScrollRestoration,
  ServerRouter,
  StaticRouter,
  StaticRouterProvider,
  createRoutesFromChildren,
  createRoutesFromElements,
  type AwaitProps,
  type NavLinkRenderProps,
} from 'react-router';
import {
  Fragment,
  createElement,
  forwardRef,
  isValidElement,
  type CSSProperties,
  type ComponentProps,
  type FunctionComponent,
  type JSXElementConstructor,
  type ReactNode,
} from 'react';
import { ATRYBUTY, type Atrybuty } from '@polishts/core/atrybuty';
import { przełóż, spolszcz, type Tabela, type ZPolskimi } from '@polishts/klucze';
import { KLUCZE_TRASY } from './trasy.js';

export const PROPSY_ODNOŚNIKA = {
  do: 'to',
  zastąp: 'replace',
  stan: 'state',
  względem: 'relative',
  przeładujDokument: 'reloadDocument',
  bezResetuPrzewijania: 'preventScrollReset',
  przejścieWidoku: 'viewTransition',
  pobieranieZWyprzedzeniem: 'prefetch',
  odkrywanie: 'discover',
  maska: 'mask',
  domyślnieOdśwież: 'defaultShouldRevalidate',
} as const;

export const PROPSY_ODNOŚNIKA_NAWIGACYJNEGO = {
  doKońca: 'end',
  uwzględniajWielkośćLiter: 'caseSensitive',
} as const;

export const STAN_ODNOŚNIKA = { czyAktywny: 'isActive', czyOczekuje: 'isPending', czyPrzechodzi: 'isTransitioning' } as const;

export const PROPSY_FORMULARZA = {
  kluczPobieracza: 'fetcherKey',
  nawiguj: 'navigate',
  zastąp: 'replace',
  stan: 'state',
  względem: 'relative',
  przeładujDokument: 'reloadDocument',
  bezResetuPrzewijania: 'preventScrollReset',
  przejścieWidoku: 'viewTransition',
  odkrywanie: 'discover',
  domyślnieOdśwież: 'defaultShouldRevalidate',
} as const;

export const PROPSY_PRZEKIEROWANIA = { do: 'to', zastąp: 'replace', stan: 'state', względem: 'relative' } as const;

export const PROPSY_OCZEKIWANIA = { rozwiąż: 'resolve', elementBłędu: 'errorElement', dzieci: 'children' } as const;

export const PROPSY_TRASOWNIKA = {
  dzieci: 'children',
  kontekst: 'context',
  lokalizacja: 'location',
  ścieżkaBazowa: 'basename',
  okno: 'window',
  używajPrzejść: 'useTransitions',
  początkoweWpisy: 'initialEntries',
  początkowyIndeks: 'initialIndex',
  rodzajNawigacji: 'navigationType',
  nawigator: 'navigator',
  statyczny: 'static',
  trasownik: 'router',
  natychmiast: 'flushSync',
  przyBłędzie: 'onError',
  nawodnij: 'hydrate',
  pobierzKlucz: 'getKey',
  kluczMagazynu: 'storageKey',
  strona: 'page',
} as const;

function zPolskimiPropsami(Komponent: any, tabela: Tabela, przerób?: (propsy: any) => any): any {
  const Opakowanie = forwardRef((propsy: object, ref) => {
    let przełożone = przełóż(propsy, tabela) as any;
    if (przerób) przełożone = przerób(przełożone);
    return createElement(Komponent, ref ? { ...przełożone, ref } : przełożone);
  });
  Opakowanie.displayName = `Polski(${Komponent.displayName ?? Komponent.name ?? 'Komponent'})`;
  return Opakowanie;
}

type Propsy<C extends JSXElementConstructor<any>> = Omit<ComponentProps<C>, 'key'>;
/** Wymagany prop można podać po angielsku albo po polsku. */
type JednoZ<E extends string, P extends string, W> =
  | ({ [K in E]: W } & { [K in P]?: undefined })
  | ({ [K in P]: W } & { [K in E]?: undefined });

/* Odnośniki i formularze. */

type NazwyOdnośnika = Atrybuty & typeof PROPSY_ODNOŚNIKA;
type Odnośnikowe = Propsy<typeof Link>;
export type PropsyOdnośnika = Omit<ZPolskimi<Odnośnikowe, NazwyOdnośnika>, 'to' | 'do'> & JednoZ<'to', 'do', Odnośnikowe['to']>;

const ODNOŚNIK = { ...ATRYBUTY, ...PROPSY_ODNOŚNIKA };
/** `Link`: `<Odnośnik do="/" klasa="menu">`. @tłumaczy Link */
export const Odnośnik: FunctionComponent<PropsyOdnośnika> = zPolskimiPropsami(Link, ODNOŚNIK);

export type StanOdnośnika = NavLinkRenderProps & {
  readonly czyAktywny: boolean;
  readonly czyOczekuje: boolean;
  readonly czyPrzechodzi: boolean;
};
type LubFunkcja<T> = T | ((stan: StanOdnośnika) => T);
type Nawigacyjne = Propsy<typeof NavLink>;
export type PropsyOdnośnikaNawigacyjnego =
  Omit<ZPolskimi<Nawigacyjne, NazwyOdnośnika & typeof PROPSY_ODNOŚNIKA_NAWIGACYJNEGO>, 'to' | 'do' | 'className' | 'klasa' | 'style' | 'styl' | 'children' | 'dzieci'>
  & JednoZ<'to', 'do', Nawigacyjne['to']>
  & {
    className?: LubFunkcja<string | undefined>;
    klasa?: LubFunkcja<string | undefined>;
    style?: LubFunkcja<CSSProperties | undefined>;
    styl?: LubFunkcja<CSSProperties | undefined>;
    children?: LubFunkcja<ReactNode>;
    dzieci?: LubFunkcja<ReactNode>;
  };

/** Funkcje w `className`, `style` i `children` dostają też `czyAktywny`, `czyOczekuje`, `czyPrzechodzi`. */
function zPolskimStanem(propsy: any): any {
  const wynik = { ...propsy };
  for (const nazwa of ['className', 'style', 'children']) {
    const funkcja = wynik[nazwa];
    if (typeof funkcja === 'function') wynik[nazwa] = (stan: object) => funkcja(spolszcz(stan, STAN_ODNOŚNIKA));
  }
  return wynik;
}

/** `NavLink`. @tłumaczy NavLink */
export const OdnośnikNawigacyjny: FunctionComponent<PropsyOdnośnikaNawigacyjnego> =
  zPolskimiPropsami(NavLink, { ...ODNOŚNIK, ...PROPSY_ODNOŚNIKA_NAWIGACYJNEGO }, zPolskimStanem);

export type PropsyFormularza = ZPolskimi<Propsy<typeof Form>, Atrybuty & typeof PROPSY_FORMULARZA>;

const FORMULARZ = { ...ATRYBUTY, ...PROPSY_FORMULARZA };
export const opakujFormularz = (formularz: unknown): FunctionComponent<PropsyFormularza> => zPolskimiPropsami(formularz, FORMULARZ);
/** `Form`. @tłumaczy Form */
export const Formularz: FunctionComponent<PropsyFormularza> = opakujFormularz(Form);

type Przekierowujące = Propsy<typeof Navigate>;
export type PropsyPrzekierowania =
  Omit<ZPolskimi<Przekierowujące, typeof PROPSY_PRZEKIEROWANIA>, 'to' | 'do'> & JednoZ<'to', 'do', Przekierowujące['to']>;
/** `Navigate`. @tłumaczy Navigate */
export const Przekierowanie: FunctionComponent<PropsyPrzekierowania> = zPolskimiPropsami(Navigate, PROPSY_PRZEKIEROWANIA);

export type PropsyOczekiwania<R> =
  Omit<ZPolskimi<AwaitProps<R>, typeof PROPSY_OCZEKIWANIA>, 'resolve' | 'rozwiąż'> & JednoZ<'resolve', 'rozwiąż', R>;
/** `Await`. @tłumaczy Await */
export const Oczekiwanie: <R>(propsy: PropsyOczekiwania<R>) => ReactNode = zPolskimiPropsami(Await, PROPSY_OCZEKIWANIA);

/* Trasy. */

export type PropsyTrasy = ZPolskimi<ComponentProps<typeof Route>, typeof KLUCZE_TRASY>;
/** `Route`: `<Trasa ścieżka="/" element={…} />`; polskie propsy działają wewnątrz `Trasy`. */
export const Trasa: (propsy: PropsyTrasy) => ReactNode = Route;

/** Elementy `Route` z angielskimi propsami; reszta zostaje ta sama. */
function przełóżElementyTras(węzeł: ReactNode): ReactNode {
  if (Array.isArray(węzeł)) {
    const elementy = węzeł.map(przełóżElementyTras);
    return elementy.some((element, i) => element !== węzeł[i]) ? elementy : węzeł;
  }
  if (!isValidElement<any>(węzeł) || (węzeł.type !== Route && węzeł.type !== Fragment)) return węzeł;
  const propsy = przełóż(węzeł.props as Record<string, any>, KLUCZE_TRASY);
  const dzieci = przełóżElementyTras(propsy.children);
  if (propsy === węzeł.props && dzieci === propsy.children) return węzeł;
  return createElement(węzeł.type as any, {
    ...propsy,
    ...(dzieci === undefined ? {} : { children: dzieci }),
    ...(węzeł.key === null ? {} : { key: węzeł.key }),
  });
}

export type PropsyTras = ZPolskimi<ComponentProps<typeof Routes>, typeof PROPSY_TRASOWNIKA>;
/** `Routes`. @tłumaczy Routes */
export const Trasy: FunctionComponent<PropsyTras> = zPolskimiPropsami(Routes, PROPSY_TRASOWNIKA, (propsy) => ({
  ...propsy,
  children: przełóżElementyTras(propsy.children),
}));

/** `createRoutesFromChildren`. @tłumaczy createRoutesFromChildren createRoutesFromElements */
export const utwórzTrasyZDzieci: typeof createRoutesFromChildren = (dzieci, ścieżkaRodzica) =>
  createRoutesFromChildren(przełóżElementyTras(dzieci), ścieżkaRodzica);
export const utwórzTrasyZElementów: typeof createRoutesFromElements = (dzieci, ścieżkaRodzica) =>
  createRoutesFromElements(przełóżElementyTras(dzieci), ścieżkaRodzica);

export type PropsyWylotu = ZPolskimi<ComponentProps<typeof Outlet>, typeof PROPSY_TRASOWNIKA>;
/** `Outlet`: `<Wylot kontekst={…} />`. @tłumaczy Outlet */
export const Wylot: FunctionComponent<PropsyWylotu> = zPolskimiPropsami(Outlet, PROPSY_TRASOWNIKA);

/* Trasowniki. */

type Trasownikowe<C extends JSXElementConstructor<any>> = ZPolskimi<ComponentProps<C>, typeof PROPSY_TRASOWNIKA>;
type ZWymaganym<C extends JSXElementConstructor<any>, E extends keyof ComponentProps<C> & string, P extends string> =
  Omit<Trasownikowe<C>, E | P> & JednoZ<E, P, ComponentProps<C>[E]>;

const trasownikowy = (komponent: unknown): any => zPolskimiPropsami(komponent, PROPSY_TRASOWNIKA);

/** @tłumaczy BrowserRouter HashRouter MemoryRouter StaticRouter Router RouterProvider StaticRouterProvider ServerRouter */
export const TrasownikPrzeglądarki: FunctionComponent<Trasownikowe<typeof BrowserRouter>> = trasownikowy(BrowserRouter);
export const TrasownikHaszowy: FunctionComponent<Trasownikowe<typeof HashRouter>> = trasownikowy(HashRouter);
export const TrasownikWPamięci: FunctionComponent<Trasownikowe<typeof MemoryRouter>> = trasownikowy(MemoryRouter);
export const TrasownikStatyczny: FunctionComponent<ZWymaganym<typeof StaticRouter, 'location', 'lokalizacja'>> = trasownikowy(StaticRouter);
export const Trasownik: FunctionComponent<
  Omit<Trasownikowe<typeof Router>, 'location' | 'lokalizacja' | 'navigator' | 'nawigator'>
  & JednoZ<'location', 'lokalizacja', ComponentProps<typeof Router>['location']>
  & JednoZ<'navigator', 'nawigator', ComponentProps<typeof Router>['navigator']>
> = trasownikowy(Router);
export const DostawcaTrasownika: FunctionComponent<ZWymaganym<typeof RouterProvider, 'router', 'trasownik'>> = trasownikowy(RouterProvider);
export const DostawcaTrasownikaStatycznego: FunctionComponent<
  Omit<Trasownikowe<typeof StaticRouterProvider>, 'router' | 'trasownik' | 'context' | 'kontekst'>
  & JednoZ<'router', 'trasownik', ComponentProps<typeof StaticRouterProvider>['router']>
  & JednoZ<'context', 'kontekst', ComponentProps<typeof StaticRouterProvider>['context']>
> = trasownikowy(StaticRouterProvider);
export const TrasownikSerwerowy: FunctionComponent<ZWymaganym<typeof ServerRouter, 'context', 'kontekst'>> = trasownikowy(ServerRouter);

/** @tłumaczy ScrollRestoration Scripts Links PrefetchPageLinks */
export const PrzywracaniePrzewijania: FunctionComponent<ZPolskimi<ComponentProps<typeof ScrollRestoration>, Atrybuty & typeof PROPSY_TRASOWNIKA>> =
  zPolskimiPropsami(ScrollRestoration, { ...ATRYBUTY, ...PROPSY_TRASOWNIKA });
export const Skrypty: FunctionComponent<ZPolskimi<ComponentProps<typeof Scripts>, Atrybuty>> = zPolskimiPropsami(Scripts, ATRYBUTY);
export const Odnośniki: FunctionComponent<ZPolskimi<ComponentProps<typeof Links>, Atrybuty>> = zPolskimiPropsami(Links, ATRYBUTY);

type StronaZWyprzedzeniem = ComponentProps<typeof PrefetchPageLinks>;
export const OdnośnikiStronyZWyprzedzeniem: FunctionComponent<
  Omit<ZPolskimi<StronaZWyprzedzeniem, Atrybuty & typeof PROPSY_TRASOWNIKA>, 'page' | 'strona'>
  & JednoZ<'page', 'strona', StronaZWyprzedzeniem['page']>
> = zPolskimiPropsami(PrefetchPageLinks, { ...ATRYBUTY, ...PROPSY_TRASOWNIKA });

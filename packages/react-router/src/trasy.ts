/** Obiekty tras z polskimi kluczami: `{ ścieżka, element, ładowarka, dzieci }`. Angielskie też działają. */
import {
  createBrowserRouter,
  createHashRouter,
  createMemoryRouter,
  useRoutes,
  type RouteObject,
} from 'react-router';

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

/** Zamienia polskie klucze na angielskie, także w trasach zagnieżdżonych. */
export function naTrasy(trasy: ObiektTrasyPl[]): RouteObject[] {
  return trasy.map((trasa) => {
    const kopia = { ...trasa } as Record<string, unknown>;
    for (const [polski, angielski] of Object.entries(KLUCZE_TRASY)) {
      if (!(polski in kopia)) continue;
      kopia[angielski] ??= kopia[polski];
      delete kopia[polski];
    }
    if (Array.isArray(kopia['children'])) kopia['children'] = naTrasy(kopia['children'] as ObiektTrasyPl[]);
    return kopia as unknown as RouteObject;
  });
}

/** `createBrowserRouter`. @tłumaczy createBrowserRouter createHashRouter createMemoryRouter useRoutes */
export const utwórzTrasownikPrzeglądarki = (trasy: ObiektTrasyPl[], opcje?: Parameters<typeof createBrowserRouter>[1]) => createBrowserRouter(naTrasy(trasy), opcje);
export const utwórzTrasownikHaszowy = (trasy: ObiektTrasyPl[], opcje?: Parameters<typeof createHashRouter>[1]) => createHashRouter(naTrasy(trasy), opcje);
export const utwórzTrasownikWPamięci = (trasy: ObiektTrasyPl[], opcje?: Parameters<typeof createMemoryRouter>[1]) => createMemoryRouter(naTrasy(trasy), opcje);
export const useTrasy = (trasy: ObiektTrasyPl[], lokalizacja?: Parameters<typeof useRoutes>[1]) => useRoutes(naTrasy(trasy), lokalizacja);

/** react-router z polskimi nazwami. Same aliasy, więc zachowanie i typy są te z react-routera. */

// Trasowniki i komponenty.
export {
  Await as Oczekiwanie,
  BrowserRouter as TrasownikPrzeglądarki,
  Form as Formularz,
  HashRouter as TrasownikHaszowy,
  Link as Odnośnik,
  MemoryRouter as TrasownikWPamięci,
  NavLink as OdnośnikNawigacyjny,
  Navigate as Przekierowanie,
  Outlet as Wylot,
  Route as Trasa,
  RouterProvider as DostawcaTrasownika,
  Routes as Trasy,
  ScrollRestoration as PrzywracaniePrzewijania,
  StaticRouter as TrasownikStatyczny,
  createBrowserRouter as utwórzTrasownikPrzeglądarki,
  createHashRouter as utwórzTrasownikHaszowy,
  createMemoryRouter as utwórzTrasownikWPamięci,
  createRoutesFromElements as utwórzTrasyZElementów,
} from 'react-router';

// Hooki.
export {
  useActionData as useDaneAkcji,
  useBlocker as useBlokada,
  useFetcher as usePobieracz,
  useFetchers as usePobieracze,
  useHref as useAdres,
  useLoaderData as useDaneŁadowarki,
  useLocation as useLokalizacja,
  useMatch as useDopasowanie,
  useMatches as useDopasowania,
  useNavigate as useNawigacja,
  useNavigation as useStanNawigacji,
  useNavigationType as useRodzajNawigacji,
  useOutlet as useWylot,
  useOutletContext as useKontekstWylotu,
  useParams as useParametry,
  useRevalidator as useOdświeżanie,
  useRouteError as useBłądTrasy,
  useRouteLoaderData as useDaneŁadowarkiTrasy,
  useRoutes as useTrasy,
  useSearchParams as useParametryZapytania,
  useSubmit as useWysyłanie,
} from 'react-router';

// Funkcje.
export {
  createSearchParams as utwórzParametryZapytania,
  data as daneZOdpowiedzią,
  generatePath as wygenerujŚcieżkę,
  isRouteErrorResponse as czyBłądOdpowiedzi,
  matchPath as dopasujŚcieżkę,
  matchRoutes as dopasujTrasy,
  redirect as przekieruj,
  replace as zastąpPrzekierowaniem,
  resolvePath as rozwiążŚcieżkę,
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

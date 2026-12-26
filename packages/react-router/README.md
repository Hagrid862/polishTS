# @polishts/react-router

[react-router](https://reactrouter.com) 7 z polskimi nazwami. Same aliasy: zachowanie, typy i właściwości (`path`, `element`, `loader`, `to`) są te z biblioteki.

```bash
npm install @polishts/react-router react-router react react-dom
```

```tsx
importuj { DostawcaTrasownika, useParametry, utwórzTrasownikPrzeglądarki } z "@polishts/react-router";

funkcja Użytkownik() {
  stała { id } = useParametry<"id">();
  zwróć <h1>Użytkownik {id}</h1>;
}

stała trasownik = utwórzTrasownikPrzeglądarki([{ path: "/u/:id", element: <Użytkownik /> }]);

eksportuj funkcja Aplikacja() {
  zwróć <DostawcaTrasownika router={trasownik} />;
}
```

| PolishTS | react-router |
|---|---|
| `utwórzTrasownikPrzeglądarki` / `Haszowy` / `WPamięci` | `createBrowserRouter` / `createHashRouter` / `createMemoryRouter` |
| `DostawcaTrasownika` | `RouterProvider` |
| `TrasownikPrzeglądarki`, `TrasownikHaszowy`, `TrasownikWPamięci`, `TrasownikStatyczny` | `BrowserRouter`, `HashRouter`, `MemoryRouter`, `StaticRouter` |
| `Trasy`, `Trasa`, `Wylot` | `Routes`, `Route`, `Outlet` |
| `Odnośnik`, `OdnośnikNawigacyjny`, `Przekierowanie` | `Link`, `NavLink`, `Navigate` |
| `Formularz`, `Oczekiwanie`, `PrzywracaniePrzewijania` | `Form`, `Await`, `ScrollRestoration` |
| `utwórzTrasyZElementów` | `createRoutesFromElements` |
| `useNawigacja` (zwraca funkcję), `useStanNawigacji`, `useRodzajNawigacji` | `useNavigate`, `useNavigation`, `useNavigationType` |
| `useParametry`, `useParametryZapytania`, `useLokalizacja` | `useParams`, `useSearchParams`, `useLocation` |
| `useDaneŁadowarki`, `useDaneŁadowarkiTrasy`, `useDaneAkcji` | `useLoaderData`, `useRouteLoaderData`, `useActionData` |
| `useBłądTrasy`, `useBlokada`, `useOdświeżanie` | `useRouteError`, `useBlocker`, `useRevalidator` |
| `usePobieracz`, `usePobieracze`, `useWysyłanie` | `useFetcher`, `useFetchers`, `useSubmit` |
| `useDopasowanie`, `useDopasowania`, `useAdres`, `useTrasy` | `useMatch`, `useMatches`, `useHref`, `useRoutes` |
| `useWylot`, `useKontekstWylotu` | `useOutlet`, `useOutletContext` |
| `przekieruj`, `zastąpPrzekierowaniem`, `daneZOdpowiedzią` | `redirect`, `replace`, `data` |
| `wygenerujŚcieżkę`, `rozwiążŚcieżkę`, `dopasujŚcieżkę`, `dopasujTrasy` | `generatePath`, `resolvePath`, `matchPath`, `matchRoutes` |
| `utwórzParametryZapytania`, `czyBłądOdpowiedzi` | `createSearchParams`, `isRouteErrorResponse` |

Resztę (np. tryb frameworkowy) importuj wprost z `react-router`.

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

## Wewnętrzne i niestabilne API

`UNSAFE_*` mają przedrostek `NIEBEZPIECZNE_`, a `unstable_*` przedrostek `niestabilne_` (np. `NIEBEZPIECZNE_utwórzTrasownik`, `niestabilne_usePytanie`). Jak oryginały, mogą zniknąć w każdej wersji.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 296 z 296 nazw publicznego API (mierzone: `react-router`, `typy react-router`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react-router` | 132 | 0 | 132 |
| `typy react-router` | 164 | 0 | 164 |

<!-- /po-angielsku -->

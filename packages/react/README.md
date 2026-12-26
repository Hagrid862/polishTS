# @polishts/react

React 19 z polskimi nazwami oraz plugin Vite, który importuje pliki `.pltsx` i `.plts` bezpośrednio, bez folderu `pltsxGenerated`. Pod spodem to zwykły React i jego typy.

```tsx
importuj { useStan, useEfekt } z "@polishts/react";

eksportuj funkcja Licznik() {
  stała [ile, ustawIle] = useStan(0);
  useEfekt(() => { document.title = `${ile}`; }, [ile]);
  zwróć <button onClick={() => ustawIle(ile + 1)}>Kliknięcia: {ile}</button>;
}
```

## Hooki i podstawy

| PolishTS | React |
|---|---|
| `useStan`, `useReduktor` | `useState`, `useReducer` |
| `useEfekt`, `useEfektUkładu`, `useEfektWstawiania` | `useEffect`, `useLayoutEffect`, `useInsertionEffect` |
| `useZapamiętane`, `useZapamiętanaFunkcja` | `useMemo`, `useCallback` |
| `useReferencja`, `useUchwytImperatywny` | `useRef`, `useImperativeHandle` |
| `useKontekst`, `useIdentyfikator`, `useZasób` | `useContext`, `useId`, `use` |
| `usePrzejście`, `useOdroczonaWartość` | `useTransition`, `useDeferredValue` |
| `useOptymistycznyStan`, `useStanAkcji` | `useOptimistic`, `useActionState` |
| `useZewnętrznyMagazyn`, `useWartośćDebugowania` | `useSyncExternalStore`, `useDebugValue` |
| `utwórzElement`, `sklonujElement`, `czyElement`, `Dzieci` | `createElement`, `cloneElement`, `isValidElement`, `Children` |
| `utwórzKontekst`, `utwórzReferencję`, `przekażReferencję` | `createContext`, `createRef`, `forwardRef` |
| `zapamiętaj`, `leniwy`, `rozpocznijPrzejście` | `memo`, `lazy`, `startTransition` |
| `Fragment`, `TrybŚcisły`, `Zawieszenie`, `Profiler` | `Fragment`, `StrictMode`, `Suspense`, `Profiler` |
| `Komponent`, `CzystyKomponent` | `Component`, `PureComponent` |

Typy (przez `importuj typ`): `Węzeł`, `ElementReacta`, `KomponentFunkcyjny`, `WłaściwościKomponentu`, `ZDziećmi`, `Referencja`, `Kontekst`, `Wysyłka`, `ZmianaStanu`.

Hooki zaczynają się od `use`, więc reguły hooków działają. Aby `exhaustive-deps` sprawdzał też polskie nazwy, dodaj w ESLint `additionalHooks: "(useEfekt|useEfektUkładu|useZapamiętane|useZapamiętanaFunkcja)"`.

## Przeglądarka: `@polishts/react/dom`

Osobne wejście, więc główne nie ładuje `react-dom`.

```tsx
importuj { renderuj } z "@polishts/react/dom";
renderuj(<Aplikacja />, "#root"); // "#root" to wartość domyślna
```

Także: `nawodnij` (`hydrateRoot`), `utwórzKorzeń`, `utwórzPortal`, `wykonajNatychmiast` (`flushSync`), `useStatusFormularza`. `renderuj` i `nawodnij` działają tylko w przeglądarce. Na serwerze użyj `react-dom/server`.

## Vite (>= 6)

```ts
// vite.config.ts
import react from "@vitejs/plugin-react";
import { polishts, plikiReacta } from "@polishts/react/vite";

export default {
  plugins: [polishts(), react({ include: plikiReacta })],
};
```

- Importuj z rozszerzeniem: `importuj { App } z "./App.pltsx";`. W `index.html` działa `<script type="module" src="/src/main.pltsx">`.
- Fast Refresh wymaga `@vitejs/plugin-react` z `include: plikiReacta`. Bez tego plugin wypisze ostrzeżenie, a zmiany w `.pltsx` przeładują stronę.
- Sam `polishts()` wystarcza do budowania i serwera deweloperskiego (JSX w trybie `automatic`).
- Inne środowisko JSX: `polishts({ jsxImportSource: "preact" })`.
- Mapy źródeł wskazują na polski kod.

Plugin nie sprawdza typów. Do tego użyj `plts --project` i `tsc`.

## Typy dla importów `.pltsx` w TypeScript

W dowolnym pliku `.d.ts` projektu:

```ts
/// <reference types="@polishts/react/client" />
```

albo w `tsconfig.json`: `"types": ["@polishts/react/client"]`. Importy z `.pltsx` i `.plts` mają wtedy typ `any`.

Jeśli chcesz dokładne typy, włącz `"allowArbitraryExtensions": true` i obok `App.pltsx` napisz `App.d.pltsx.ts`:

```ts
import type { FC } from "react";
export declare const App: FC<{ tytuł: string }>;
```

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 299 z 301 nazw publicznego API (mierzone: `react`, `react-dom`, `react-dom/client`, `typy react`, `typy react-dom`, `typy react-dom/client`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react` | 41 | 2 | 43 |
| `react-dom` | 14 | 0 | 14 |
| `react-dom/client` | 2 | 0 | 2 |
| `typy react` | 222 | 0 | 222 |
| `typy react-dom` | 13 | 0 | 13 |
| `typy react-dom/client` | 7 | 0 | 7 |

- to samo słowo lub skrót po polsku: `Fragment`, `Profiler`
- Atrybuty JSX (`onClick`, `className`, `style`) zostają: to DOM, którego oczekuje React.
<!-- /po-angielsku -->

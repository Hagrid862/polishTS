# @polishts/react

React 19 z polskimi nazwami oraz plugin Vite, który importuje pliki `.pltsx` i `.plts` bezpośrednio, bez folderu `pltsxGenerated`. Pod spodem to zwykły React i jego typy. Atrybuty, propsy i pola można pisać po polsku; angielskie działają dalej.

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

## Atrybuty po polsku

Na elementach wbudowanych (tag małą literą, bez kropki i łącznika) kompilator zamienia polskie atrybuty na te z DOM i Reacta. Nazwy tagów zostają.

```tsx
<form klasa="f" przyWysłaniu={wyślij}>
  <label dlaPola="imie">Imię</label>
  <input id="imie" referencja={pole} wartość={imię} przyZmianie={(z) => ustawImię(z.target.value)} />
</form>
```

Tę samą tabelę (`ATRYBUTY_ELEMENTÓW`, opis w `LANGUAGE_SPEC.md` z `@polishts/core`) stosują w czasie działania `utwórzElement` i `sklonujElement`. Obiekt rozkładany przez `{...x}` musi mieć angielskie klucze. Komponenty dostają propsy tak, jak je napisano.

| Gdzie | PolishTS | React |
|---|---|---|
| `useReferencja`, `utwórzReferencję` | `.bieżąca` | `.current` |
| komponent klasowy | `właściwości`, `kontekst`, `ustawStan`, `wymuśOdświeżenie` | `props`, `context`, `setState`, `forceUpdate` |
| `Zawieszenie` | `wartośćZastępcza` | `fallback` |
| `Aktywność` | `tryb` | `mode` |
| `PrzejścieWidoku` | `animacjaWejścia`, `animacjaWyjścia`, `przyRozpoczęciuWyświetlania`… | `enter`, `exit`, `onEnter`… |
| `Profiler` | `przyRenderowaniu` | `onRender` |

`state`, metody cyklu życia i `render` w klasie zostają, bo React szuka ich po nazwie.

## Przeglądarka: `@polishts/react/dom`

Osobne wejście, więc główne nie ładuje `react-dom`.

```tsx
importuj { renderuj } z "@polishts/react/dom";
renderuj(<Aplikacja />, "#root"); // "#root" to wartość domyślna
```

Także: `nawodnij` (`hydrateRoot`), `utwórzKorzeń`, `utwórzPortal`, `wykonajNatychmiast` (`flushSync`), `useStatusFormularza` (pola `oczekujący`, `dane`, `metoda`, `akcja`). Korzeń ma metody `renderuj` i `odmontuj`, a jego opcje nazwy `przedrostekIdentyfikatorów`, `stanFormularza`, `przyPrzechwyconymBłędzie`, `przyNieprzechwyconymBłędzie`, `przyNaprawialnymBłędzie`. Opcje `załadujZWyprzedzeniem` i pokrewnych to atrybuty HTML (`jako`, `integralność`). `renderuj` i `nawodnij` działają tylko w przeglądarce. Na serwerze użyj `react-dom/server`.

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

Plugin nie sprawdza typów. Do tego użyj `plts --projekt` i `tsc`.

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

Polską nazwę ma 719 z 918 nazw publicznego API (mierzone: `react`, `react-dom`, `react-dom/client`, `typy react`, `typy react-dom`, `typy react-dom/client`, `opcje i wyniki react`, `opcje i wyniki react-dom`, `opcje i wyniki react-dom/client`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react` | 41 | 2 | 43 |
| `react-dom` | 14 | 0 | 14 |
| `react-dom/client` | 2 | 0 | 2 |
| `typy react` | 222 | 0 | 222 |
| `typy react-dom` | 13 | 0 | 13 |
| `typy react-dom/client` | 7 | 0 | 7 |
| `opcje i wyniki react` | 393 | 195 | 588 |
| `opcje i wyniki react-dom` | 16 | 2 | 18 |
| `opcje i wyniki react-dom/client` | 11 | 0 | 11 |

- to samo słowo lub skrót po polsku: `Fragment`, `Profiler`, `cx`, `cy`, `d`, `dx`, `dy`, `fr`, `fx`, `fy`, `id`, `k`, `k1`, `k2`, `k3`, `k4`, `media`, `nonce`, `operator`, `r`, `rx`, `ry`, `x`, `x1`, `x2`, `y`, `y1`, `y2`
- metody cyklu życia piszesz sam, a React szuka ich po nazwie: `UNSAFE_componentWillMount`, `UNSAFE_componentWillReceiveProps`, `UNSAFE_componentWillUpdate`, `componentDidCatch`, `componentDidMount`, `componentDidUpdate`, `componentWillMount`, `componentWillReceiveProps`, `componentWillUnmount`, `componentWillUpdate`, `getSnapshotBeforeUpdate`, `shouldComponentUpdate`
- React sam czyta i zapisuje te pola na Twoim obiekcie (`state` instancji komponentu, `status` i `reason` obietnicy w `use`): `reason`, `state`, `status`
- atrybuty standardów ARIA, SVG, XML, RDFa i mikrodanych przekazywane dosłownie: `about`, `accentHeight`, `accumulate`, `additive`, `allowReorder`, `alphabetic`, `arabicForm`, `aria-activedescendant`, `aria-atomic`, `aria-autocomplete`, `aria-braillelabel`, `aria-brailleroledescription`, `aria-busy`, `aria-checked`, `aria-colcount`, `aria-colindex`, `aria-colindextext`, `aria-colspan`, `aria-controls`, `aria-current`, `aria-describedby`, `aria-description`, `aria-details`, `aria-disabled`, `aria-dropeffect`, `aria-errormessage`, `aria-expanded`, `aria-flowto`, `aria-grabbed`, `aria-haspopup`, `aria-hidden`, `aria-invalid`, `aria-keyshortcuts`, `aria-label`, `aria-labelledby`, `aria-level`, `aria-live`, `aria-modal`, `aria-multiline`, `aria-multiselectable`, `aria-orientation`, `aria-owns`, `aria-placeholder`, `aria-posinset`, `aria-pressed`, `aria-readonly`, `aria-relevant`, `aria-required`, `aria-roledescription`, `aria-rowcount`, `aria-rowindex`, `aria-rowindextext`, `aria-rowspan`, `aria-selected`, `aria-setsize`, `aria-sort`, `aria-valuemax`, `aria-valuemin`, `aria-valuenow`, `aria-valuetext`, `ascent`, `attributeType`, `autoReverse`, `baseFrequency`, `baseProfile`, `bbox`, `begin`, `by`, `calcMode`, `capHeight`, `colorProfile`, `colorRendering`, `contentScriptType`, `contentStyleType`, `datatype`, `decelerate`, `descent`, `dur`, `enableBackground`, `externalResourcesRequired`, `filterRes`, `format`, `g1`, `g2`, `glyphName`, `glyphOrientationHorizontal`, `glyphOrientationVertical`, `glyphRef`, `hanging`, `horizAdvX`, `horizOriginX`, `ideographic`, `inlist`, `itemID`, `itemProp`, `itemRef`, `itemScope`, `itemType`, `kernelUnitLength`, `kerning`, `keyPoints`, `keySplines`, `keyTimes`, `mathematical`, `orient`, `origin`, `overlinePosition`, `overlineThickness`, `panose1`, `property`, `radius`, `renderingIntent`, `repeatCount`, `repeatDur`, `requiredFeatures`, `resource`, `restart`, `stdDeviation`, `stemh`, `stemv`, `strikethroughPosition`, `strikethroughThickness`, `string`, `typeof`, `u1`, `u2`, `underlinePosition`, `underlineThickness`, `unicode`, `unitsPerEm`, `vAlphabetic`, `vHanging`, `vIdeographic`, `vMathematical`, `vertAdvY`, `vertOriginX`, `vertOriginY`, `viewTarget`, `vocab`, `widths`, `xHeight`, `xlinkActuate`, `xlinkArcrole`, `xlinkHref`, `xlinkRole`, `xlinkShow`, `xlinkTitle`, `xlinkType`, `xmlBase`, `xmlLang`, `xmlSpace`, `xmlns`, `xmlnsXlink`, `zoomAndPan`
- Atrybuty spoza tabeli (`data-*`, `aria-*`) i klucze obiektów rozkładanych przez `{...x}` na elementy zostają po angielsku, a w klasie także `state`, `render` i metody cyklu życia: React szuka ich po nazwie.
<!-- /po-angielsku -->

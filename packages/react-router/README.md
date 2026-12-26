# @polishts/react-router

[react-router](https://reactrouter.com) 7 z polskimi nazwami. Zachowanie i typy są te z biblioteki; obiekty tras, propsy, opcje i pola wyników można pisać po polsku, a angielskie działają dalej.

```bash
npm install @polishts/react-router react-router react react-dom
```

```tsx
importuj { DostawcaTrasownika, useParametry, utwórzTrasownikPrzeglądarki } z "@polishts/react-router";

funkcja Użytkownik() {
  stała { id } = useParametry<"id">();
  zwróć <h1>Użytkownik {id}</h1>;
}

stała trasownik = utwórzTrasownikPrzeglądarki([{ ścieżka: "/u/:id", element: <Użytkownik /> }]);

eksportuj funkcja Aplikacja() {
  zwróć <DostawcaTrasownika trasownik={trasownik} />;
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

## Po polsku

```tsx
<Trasy>
  <Trasa ścieżka="sklep" element={<Wylot />}>
    <Trasa ścieżka=":nazwa" element={<Towar />} />
  </Trasa>
</Trasy>

<OdnośnikNawigacyjny do="/" doKońca klasa={({ czyAktywny }) => (czyAktywny ? "aktywny" : "")}>Start</OdnośnikNawigacyjny>
```

| Gdzie | Przykłady |
|---|---|
| obiekty tras i `Trasa` wewnątrz `Trasy` | `ścieżka`, `dzieci`, `indeks`, `komponent`, `ładowarka`, `akcja`, `elementBłędu`, `leniwie` |
| komponenty | `do`, `zastąp`, `stan`, `względem`, `klasa`, `przyKliknięciu`, `trasownik`, `początkoweWpisy` |
| `useNawigacja`, `useWysyłanie` | `zastąp`, `stan`, `metoda`, `akcja` |
| `useLokalizacja` | `.ścieżka`, `.zapytanie`, `.fragment`, `.stan`, `.klucz` |
| `usePobieracz` | `.stan`, `.dane`, `.wyślij`, `.załaduj`, `.Formularz` |
| `utwórzCiasteczko`, sesje | `maksWiek`, `tylkoHttp`, `pobierz`, `ustaw`, `zatwierdźSesję` |

Nazwy parametrów ścieżki pisz bez polskich liter (`:nazwa`, nie `:dział`), bo react-router ich nie dopasuje. Propsy komponentów tras tłumaczy `Trasy` (i `utwórzTrasyZElementów`); `Trasa` to ten sam komponent co `Route`.

Resztę (np. tryb frameworkowy) importuj wprost z `react-router`.

Uruchomienie: `pltsn plik.pltsx` z paczki `@polishts/node`.

## Wewnętrzne i niestabilne API

`UNSAFE_*` mają przedrostek `NIEBEZPIECZNE_`, a `unstable_*` przedrostek `niestabilne_` (np. `NIEBEZPIECZNE_utwórzTrasownik`, `niestabilne_usePytanie`). Jak oryginały, mogą zniknąć w każdej wersji.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 735 z 1008 nazw publicznego API (mierzone: `react-router`, `typy react-router`, `opcje i wyniki react-router`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `react-router` | 132 | 0 | 132 |
| `typy react-router` | 164 | 0 | 164 |
| `opcje i wyniki react-router` | 439 | 273 | 712 |

- to samo słowo lub skrót po polsku: `element`, `manifest`, `media`, `nonce`, `optimum`, `status`, `url`
- nazwy wbudowane, które `UNSAFE_decodeViaTurboStream` sam odczytuje z przekazanego `globalThis`: `AnimationEvent`, `Blob`, `ClipboardEvent`, `CompositionEvent`, `DataTransfer`, `Document`, `DocumentFragment`, `DragEvent`, `Element`, `Event`, `EventTarget`, `FocusEvent`, `FormData`, `HTMLAnchorElement`, `HTMLAreaElement`, `HTMLAudioElement`, `HTMLBRElement`, `HTMLBaseElement`, `HTMLBodyElement`, `HTMLButtonElement`, `HTMLCanvasElement`, `HTMLDListElement`, `HTMLDataElement`, `HTMLDataListElement`, `HTMLDetailsElement`, `HTMLDialogElement`, `HTMLDivElement`, `HTMLElement`, `HTMLEmbedElement`, `HTMLFieldSetElement`, `HTMLFormElement`, `HTMLHRElement`, `HTMLHeadElement`, `HTMLHeadingElement`, `HTMLHtmlElement`, `HTMLIFrameElement`, `HTMLImageElement`, `HTMLInputElement`, `HTMLLIElement`, `HTMLLabelElement`, `HTMLLegendElement`, `HTMLLinkElement`, `HTMLMapElement`, `HTMLMetaElement`, `HTMLMeterElement`, `HTMLModElement`, `HTMLOListElement`, `HTMLObjectElement`, `HTMLOptGroupElement`, `HTMLOptionElement`, `HTMLOutputElement`, `HTMLParagraphElement`, `HTMLParamElement`, `HTMLPreElement`, `HTMLProgressElement`, `HTMLQuoteElement`, `HTMLScriptElement`, `HTMLSelectElement`, `HTMLSlotElement`, `HTMLSourceElement`, `HTMLSpanElement`, `HTMLStyleElement`, `HTMLTableColElement`, `HTMLTableElement`, `HTMLTableRowElement`, `HTMLTableSectionElement`, `HTMLTemplateElement`, `HTMLTextAreaElement`, `HTMLTimeElement`, `HTMLTitleElement`, `HTMLTrackElement`, `HTMLUListElement`, `HTMLVideoElement`, `InputEvent`, `KeyboardEvent`, `MediaSource`, `MediaStream`, `MouseEvent`, `PointerEvent`, `React`, `SVGCircleElement`, `SVGClipPathElement`, `SVGDefsElement`, `SVGDescElement`, `SVGElement`, `SVGEllipseElement`, `SVGFEBlendElement`, `SVGFEColorMatrixElement`, `SVGFEComponentTransferElement`, `SVGFECompositeElement`, `SVGFEConvolveMatrixElement`, `SVGFEDiffuseLightingElement`, `SVGFEDisplacementMapElement`, `SVGFEDistantLightElement`, `SVGFEDropShadowElement`, `SVGFEFloodElement`, `SVGFEFuncAElement`, `SVGFEFuncBElement`, `SVGFEFuncGElement`, `SVGFEFuncRElement`, `SVGFEGaussianBlurElement`, `SVGFEImageElement`, `SVGFEMergeElement`, `SVGFEMergeNodeElement`, `SVGFEMorphologyElement`, `SVGFEOffsetElement`, `SVGFEPointLightElement`, `SVGFESpecularLightingElement`, `SVGFESpotLightElement`, `SVGFETileElement`, `SVGFETurbulenceElement`, `SVGFilterElement`, `SVGForeignObjectElement`, `SVGGElement`, `SVGImageElement`, `SVGLineElement`, `SVGLinearGradientElement`, `SVGMarkerElement`, `SVGMaskElement`, `SVGMetadataElement`, `SVGPathElement`, `SVGPatternElement`, `SVGPolygonElement`, `SVGPolylineElement`, `SVGRadialGradientElement`, `SVGRectElement`, `SVGSVGElement`, `SVGSetElement`, `SVGStopElement`, `SVGSwitchElement`, `SVGSymbolElement`, `SVGTSpanElement`, `SVGTextElement`, `SVGTextPathElement`, `SVGUseElement`, `SVGViewElement`, `SubmitEvent`, `Text`, `ToggleEvent`, `TouchEvent`, `TouchList`, `TransitionEvent`, `UIEvent`, `WebGL2RenderingContext`, `WebGLRenderingContext`, `WheelEvent`
- metody cyklu życia i `render`, których React szuka po nazwie (wewnętrzna klasa `UNSAFE_RemixErrorBoundary`): `UNSAFE_componentWillMount`, `UNSAFE_componentWillReceiveProps`, `UNSAFE_componentWillUpdate`, `componentDidCatch`, `componentDidMount`, `componentDidUpdate`, `componentWillMount`, `componentWillReceiveProps`, `componentWillUnmount`, `componentWillUpdate`, `getSnapshotBeforeUpdate`, `render`, `shouldComponentUpdate`
- pole elementu Reacta, które tworzy i czyta sam React: `props`
- funkcje i obiekty protokołu React Server Components (`react-server-dom-*`), które biblioteka czyta po nazwie: `createFromReadableStream`, `createTemporaryReferenceSet`, `decodeAction`, `decodeFormState`, `decodeReply`, `generateResponse`, `getPayload`, `loadServerAction`, `renderHTML`, `request`, `serverResponse`
- pola kompilacji serwera i serwera deweloperskiego, które tworzy wtyczka react-routera, a biblioteka czyta po nazwie: `allowedActionOrigins`, `assets`, `assetsBuildDirectory`, `getCriticalCss`, `prerender`, `processRequestError`, `publicPath`, `routeDiscovery`, `ssr`, `unstable_getCriticalCss`
- atrybuty standardów ARIA, RDFa i mikrodanych przekazywane dosłownie: `about`, `aria-activedescendant`, `aria-atomic`, `aria-autocomplete`, `aria-braillelabel`, `aria-brailleroledescription`, `aria-busy`, `aria-checked`, `aria-colcount`, `aria-colindex`, `aria-colindextext`, `aria-colspan`, `aria-controls`, `aria-current`, `aria-describedby`, `aria-description`, `aria-details`, `aria-disabled`, `aria-dropeffect`, `aria-errormessage`, `aria-expanded`, `aria-flowto`, `aria-grabbed`, `aria-haspopup`, `aria-hidden`, `aria-invalid`, `aria-keyshortcuts`, `aria-label`, `aria-labelledby`, `aria-level`, `aria-live`, `aria-modal`, `aria-multiline`, `aria-multiselectable`, `aria-orientation`, `aria-owns`, `aria-placeholder`, `aria-posinset`, `aria-pressed`, `aria-readonly`, `aria-relevant`, `aria-required`, `aria-roledescription`, `aria-rowcount`, `aria-rowindex`, `aria-rowindextext`, `aria-rowspan`, `aria-selected`, `aria-setsize`, `aria-sort`, `aria-valuemax`, `aria-valuemin`, `aria-valuenow`, `aria-valuetext`, `datatype`, `inlist`, `itemID`, `itemProp`, `itemRef`, `itemScope`, `itemType`, `property`, `resource`, `typeof`, `vocab`
- składnia wzorca ścieżki przekazywana dosłownie: `*`
- pola wewnętrznych obiektów `UNSAFE_*`, których sam nie tworzysz (historia, manifest zasobów, granica błędów): `done`, `entry`, `forceUpdate`, `getRouteInfo`, `go`, `hasRootLayout`, `history`, `hmr`, `hydrationRouteProperties`, `init`, `internal`, `isOutsideRemixApp`, `isSpaMode`, `listen`, `manifestPath`, `push`, `setState`, `sri`, `v5Compat`
- Wzorce ścieżek (`*`, `:id`) i pola wewnętrzne `UNSAFE_*` zostają po angielsku. Nazwy parametrów ścieżki pisz bez polskich liter (`:dzial`, nie `:dział`): react-router ich nie dopasuje.
<!-- /po-angielsku -->

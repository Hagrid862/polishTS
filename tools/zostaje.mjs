// Nazwy publicznego API, które zostają po angielsku, z powodem.
// Z tych list `tools/pokrycie.mjs --readme` składa sekcje w README paczek.
// Dopuszczalne są tylko poniższe powody; własny wybór nie jest powodem.

const TO_SAMO = 'to samo słowo lub skrót po polsku';
const FORMATY = 'nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…)';
const PROTOKÓŁ = 'wymaga tego protokół języka (Promise, `toJSON`)';
const NIE_MA = 'nazwy nie ma ani w czasie działania, ani w typach';

const z = (powód, nazwy) => ({ powód, nazwy: nazwy.split(/\s+/).filter(Boolean) });

export const ZOSTAJE = {
  axios: [
    z(TO_SAMO, 'adapter transport status'),
    z(PROTOKÓŁ, 'toJSON'),
    z('wymaga tego protokół języka (`Error.name`, `toString`)', 'name toString'),
    z('standardowe składowe `FormData` i formularza HTML, które axios woła lub czyta sam na przekazanym obiekcie', 'append submit'),
    z('nazwa klasy standardu WHATWG przekazywana dosłownie', 'Blob'),
  ],
  commander: [z(TO_SAMO, 'argument')],
  drizzle: [
    z(TO_SAMO, 'sql'),
    z('wymaga tego protokół języka lub biblioteka szuka tej nazwy sama (`then`; własny dziennik, koder i `SQLWrapper` implementujesz Ty, a drizzle je woła)',
      'then catch finally logQuery write mapFromDriverValue mapToDriverValue shouldOmitSQLParens'),
    z('pola i metody wewnętrzne drizzle (metadane relacji i widoków, aliasowanie, pola `protected`)',
      'alias brand build columns dbName protected replaceOriginalName schema selectedFields tableNamesMap tables tsName'),
  ],
  lodash: [
    z(TO_SAMO, 'separator'),
    z('wymaga tego protokół języka (`JSON.stringify` woła `toJSON`, konwersja na wartość woła `valueOf`)', 'toJSON valueOf'),
    z('nie istnieje w czasie działania w lodash-es (jest tylko w typach)', 'noConflict'),
  ],
  express: [z(TO_SAMO, 'host ip status limit'), z(FORMATY, 'jsonp xhr'), z('nazwa nagłówka HTTP `ETag` (standard)', 'etag')],
  nest: [
    z(TO_SAMO, 'host id separator'),
    z(PROTOKÓŁ, 'prototype'),
    z('metoda interfejsu lub klasy bazowej, którą implementujesz albo nadpisujesz, a Nest sam woła ją pod tą nazwą',
      'bindClientConnect bindClientDisconnect bindMessageHandlers buildErrorMessage closeClient create initCause initMessage initName intercept isValid serialize transformToPlain validate'),
    z('metoda chroniona: Nest sam woła ją pod tą nazwą, więc nadpisanie w podklasie musi jej użyć',
      'closeArrayGaps colorize copyDefaultValue findNestedBinaryValues flattenValidationErrors formatContext formatMessage formatPid formatTimestampDiff getColorByLogLevel getContextAndMessagesToPrint getContextAndStackAndMessagesToPrint getContextOptions getInspectOptions getJsonLogObject hasValidationRules isBinary isEnum isExpectedTypePrimitive isFalse isNumeric isPrimitive isStackFormat isTrue isUUID limitValidationErrors loadTransformer loadValidator mapChildrenToValidationErrors prependConstraintsWithParentProp printAsJson printMessages printStackTrace stringifyJsonLogObject stringifyMessage stringifyReplacer stripParentErrorValues stripProtoKeys toEmptyIfNil toNestedBinaryError toValidate transformPrimitive updateAndGetTimestampDiff validatePrimitive'),
    z('wewnętrzne pole lub metoda klasy Nest (chronione albo prywatne)',
      'constructInjectionTokenString createConfigurableModuleCls createTypeProxy defaultOptions defaultValue enumType extras factoryClassMethodKey handleError inspectOptions isDetailedOutputDisabled isTransformEnabled localInstanceRef logError matchesFileType originalContext reflector registerLocalInstanceRef response staticMethodKey stream thereAreNoFilesIn transformModuleDefinition validateFilesOrFile validateOrThrow validationOptions validationPipe validatorOptions'),
  ],
  fastify: [
    z(TO_SAMO, 'host id ip port'),
    z(PROTOKÓŁ, 'then'),
    z('nazwa składnika adresu URL (RFC 3986, pseudonagłówek `:authority`) przekazywana dosłownie', 'authority'),
    z('jest tylko w typach: obiekt odpowiedzi z `inject` nie ma tego pola', 'isLightMyRequest'),
  ],
  hono: [
    z(FORMATY, 'html json blob'),
    z('interfejs środowiska uruchomieniowego (Cloudflare Workers `ExecutionContext`): obiekt przekazywany do `fetch`/`request` tworzy i czyta platforma', 'exports passThroughOnException props waitUntil'),
    z('pole prywatne aplikacji; ustawiasz je przez `przyBłędzie`', 'errorHandler'),
    z('jest tylko w typach: Hono nie czyta go przy budowaniu odpowiedzi', 'statusText'),
  ],
  prisma: [z(`${NIE_MA} (middleware usunięty z Prismy; użyj \`rozszerz\`)`, '$use')],
  next: [
    z(TO_SAMO, 'port'),
    z('właściwości elementu i kontekstu Reacta (`KontekstHtmlSerwera.Provider`), które czyta sam React', 'children key props value'),
    z('argument konstruktora `NextFetchEvent`, który wywołuje sam Next: paczka wystawia tylko typ, więc nie ma go w czasie działania', 'context'),
  ],
  react: [
    z(TO_SAMO, 'Fragment Profiler cx cy d dx dy fr fx fy id k k1 k2 k3 k4 media nonce operator r rx ry x x1 x2 y y1 y2'),
    z('metody cyklu życia piszesz sam, a React szuka ich po nazwie', 'UNSAFE_componentWillMount UNSAFE_componentWillReceiveProps UNSAFE_componentWillUpdate componentDidCatch componentDidMount componentDidUpdate componentWillMount componentWillReceiveProps componentWillUnmount componentWillUpdate getSnapshotBeforeUpdate shouldComponentUpdate'),
    z('React sam czyta i zapisuje te pola na Twoim obiekcie (\`state\` instancji komponentu, \`status\` i \`reason\` obietnicy w \`use\`)', 'reason state status'),
    z('atrybuty standardów ARIA, SVG, XML, RDFa i mikrodanych przekazywane dosłownie', 'about accentHeight accumulate additive allowReorder alphabetic arabicForm aria-activedescendant aria-atomic aria-autocomplete aria-braillelabel aria-brailleroledescription aria-busy aria-checked aria-colcount aria-colindex aria-colindextext aria-colspan aria-controls aria-current aria-describedby aria-description aria-details aria-disabled aria-dropeffect aria-errormessage aria-expanded aria-flowto aria-grabbed aria-haspopup aria-hidden aria-invalid aria-keyshortcuts aria-label aria-labelledby aria-level aria-live aria-modal aria-multiline aria-multiselectable aria-orientation aria-owns aria-placeholder aria-posinset aria-pressed aria-readonly aria-relevant aria-required aria-roledescription aria-rowcount aria-rowindex aria-rowindextext aria-rowspan aria-selected aria-setsize aria-sort aria-valuemax aria-valuemin aria-valuenow aria-valuetext ascent attributeType autoReverse baseFrequency baseProfile bbox begin by calcMode capHeight colorProfile colorRendering contentScriptType contentStyleType datatype decelerate descent dur enableBackground externalResourcesRequired filterRes format g1 g2 glyphName glyphOrientationHorizontal glyphOrientationVertical glyphRef hanging horizAdvX horizOriginX ideographic inlist itemID itemProp itemRef itemScope itemType kernelUnitLength kerning keyPoints keySplines keyTimes mathematical orient origin overlinePosition overlineThickness panose1 property radius renderingIntent repeatCount repeatDur requiredFeatures resource restart stdDeviation stemh stemv strikethroughPosition strikethroughThickness string typeof u1 u2 underlinePosition underlineThickness unicode unitsPerEm vAlphabetic vHanging vIdeographic vMathematical vertAdvY vertOriginX vertOriginY viewTarget vocab widths xHeight xlinkActuate xlinkArcrole xlinkHref xlinkRole xlinkShow xlinkTitle xlinkType xmlBase xmlLang xmlSpace xmlns xmlnsXlink zoomAndPan'),
  ],
  'react-router': [
    z(TO_SAMO, 'element manifest media nonce optimum status url'),
    z('nazwy wbudowane, które \`UNSAFE_decodeViaTurboStream\` sam odczytuje z przekazanego \`globalThis\`', 'AnimationEvent Blob ClipboardEvent CompositionEvent DataTransfer Document DocumentFragment DragEvent Element Event EventTarget FocusEvent FormData HTMLAnchorElement HTMLAreaElement HTMLAudioElement HTMLBRElement HTMLBaseElement HTMLBodyElement HTMLButtonElement HTMLCanvasElement HTMLDListElement HTMLDataElement HTMLDataListElement HTMLDetailsElement HTMLDialogElement HTMLDivElement HTMLElement HTMLEmbedElement HTMLFieldSetElement HTMLFormElement HTMLHRElement HTMLHeadElement HTMLHeadingElement HTMLHtmlElement HTMLIFrameElement HTMLImageElement HTMLInputElement HTMLLIElement HTMLLabelElement HTMLLegendElement HTMLLinkElement HTMLMapElement HTMLMetaElement HTMLMeterElement HTMLModElement HTMLOListElement HTMLObjectElement HTMLOptGroupElement HTMLOptionElement HTMLOutputElement HTMLParagraphElement HTMLParamElement HTMLPreElement HTMLProgressElement HTMLQuoteElement HTMLScriptElement HTMLSelectElement HTMLSlotElement HTMLSourceElement HTMLSpanElement HTMLStyleElement HTMLTableColElement HTMLTableElement HTMLTableRowElement HTMLTableSectionElement HTMLTemplateElement HTMLTextAreaElement HTMLTimeElement HTMLTitleElement HTMLTrackElement HTMLUListElement HTMLVideoElement InputEvent KeyboardEvent MediaSource MediaStream MouseEvent PointerEvent React SVGCircleElement SVGClipPathElement SVGDefsElement SVGDescElement SVGElement SVGEllipseElement SVGFEBlendElement SVGFEColorMatrixElement SVGFEComponentTransferElement SVGFECompositeElement SVGFEConvolveMatrixElement SVGFEDiffuseLightingElement SVGFEDisplacementMapElement SVGFEDistantLightElement SVGFEDropShadowElement SVGFEFloodElement SVGFEFuncAElement SVGFEFuncBElement SVGFEFuncGElement SVGFEFuncRElement SVGFEGaussianBlurElement SVGFEImageElement SVGFEMergeElement SVGFEMergeNodeElement SVGFEMorphologyElement SVGFEOffsetElement SVGFEPointLightElement SVGFESpecularLightingElement SVGFESpotLightElement SVGFETileElement SVGFETurbulenceElement SVGFilterElement SVGForeignObjectElement SVGGElement SVGImageElement SVGLineElement SVGLinearGradientElement SVGMarkerElement SVGMaskElement SVGMetadataElement SVGPathElement SVGPatternElement SVGPolygonElement SVGPolylineElement SVGRadialGradientElement SVGRectElement SVGSVGElement SVGSetElement SVGStopElement SVGSwitchElement SVGSymbolElement SVGTSpanElement SVGTextElement SVGTextPathElement SVGUseElement SVGViewElement SubmitEvent Text ToggleEvent TouchEvent TouchList TransitionEvent UIEvent WebGL2RenderingContext WebGLRenderingContext WheelEvent'),
    z('metody cyklu życia i \`render\`, których React szuka po nazwie (wewnętrzna klasa \`UNSAFE_RemixErrorBoundary\`)', 'UNSAFE_componentWillMount UNSAFE_componentWillReceiveProps UNSAFE_componentWillUpdate componentDidCatch componentDidMount componentDidUpdate componentWillMount componentWillReceiveProps componentWillUnmount componentWillUpdate getSnapshotBeforeUpdate render shouldComponentUpdate'),
    z('pole elementu Reacta, które tworzy i czyta sam React', 'props'),
    z('funkcje i obiekty protokołu React Server Components (\`react-server-dom-*\`), które biblioteka czyta po nazwie', 'createFromReadableStream createTemporaryReferenceSet decodeAction decodeFormState decodeReply generateResponse getPayload loadServerAction renderHTML request serverResponse'),
    z('pola kompilacji serwera i serwera deweloperskiego, które tworzy wtyczka react-routera, a biblioteka czyta po nazwie', 'allowedActionOrigins assets assetsBuildDirectory getCriticalCss prerender processRequestError publicPath routeDiscovery ssr unstable_getCriticalCss'),
    z('atrybuty standardów ARIA, RDFa i mikrodanych przekazywane dosłownie', 'about aria-activedescendant aria-atomic aria-autocomplete aria-braillelabel aria-brailleroledescription aria-busy aria-checked aria-colcount aria-colindex aria-colindextext aria-colspan aria-controls aria-current aria-describedby aria-description aria-details aria-disabled aria-dropeffect aria-errormessage aria-expanded aria-flowto aria-grabbed aria-haspopup aria-hidden aria-invalid aria-keyshortcuts aria-label aria-labelledby aria-level aria-live aria-modal aria-multiline aria-multiselectable aria-orientation aria-owns aria-placeholder aria-posinset aria-pressed aria-readonly aria-relevant aria-required aria-roledescription aria-rowcount aria-rowindex aria-rowindextext aria-rowspan aria-selected aria-setsize aria-sort aria-valuemax aria-valuemin aria-valuenow aria-valuetext datatype inlist itemID itemProp itemRef itemScope itemType property resource typeof vocab'),
    z('składnia wzorca ścieżki przekazywana dosłownie', '*'),
    z('pola wewnętrznych obiektów \`UNSAFE_*\`, których sam nie tworzysz (historia, manifest zasobów, granica błędów)', 'done entry forceUpdate getRouteInfo go hasRootLayout history hmr hydrationRouteProperties init internal isOutsideRemixApp isSpaMode listen manifestPath push setState sri v5Compat'),
  ],
  'react-hook-form': [
    z('atrybuty standardu HTML, ARIA i RDFa, które `FormularzWysyłany` przekazuje dosłownie do `<form>`', 'about acceptCharset accessKey action aria-activedescendant aria-atomic aria-autocomplete aria-braillelabel aria-brailleroledescription aria-busy aria-checked aria-colcount aria-colindex aria-colindextext aria-colspan aria-controls aria-current aria-describedby aria-description aria-details aria-disabled aria-dropeffect aria-errormessage aria-expanded aria-flowto aria-grabbed aria-haspopup aria-hidden aria-invalid aria-keyshortcuts aria-label aria-labelledby aria-level aria-live aria-modal aria-multiline aria-multiselectable aria-orientation aria-owns aria-placeholder aria-posinset aria-pressed aria-readonly aria-relevant aria-required aria-roledescription aria-rowcount aria-rowindex aria-rowindextext aria-rowspan aria-selected aria-setsize aria-sort aria-valuemax aria-valuemin aria-valuenow aria-valuetext autoCapitalize autoComplete autoCorrect autoFocus autoSave className color content contentEditable contextMenu datatype dir draggable encType enterKeyHint exportparts hidden id inert inlist inputMode ' +
      'is itemID itemProp itemRef itemScope itemType lang method noValidate nonce part popover popoverTarget popoverTargetAction prefix property radioGroup rel resource results rev role security slot spellCheck style tabIndex target title translate typeof unselectable vocab'),
    z('tych właściwości szuka sam React (zdarzenia DOM i właściwości elementów)', 'children dangerouslySetInnerHTML defaultChecked key onAbort onAbortCapture onAnimationEnd onAnimationEndCapture onAnimationIteration onAnimationIterationCapture onAnimationStart onAnimationStartCapture onAuxClick onAuxClickCapture onBeforeInput onBeforeInputCapture onBeforeToggle onBlurCapture onCanPlay onCanPlayCapture onCanPlayThrough onCanPlayThroughCapture onChangeCapture onClick onClickCapture onCompositionEnd onCompositionEndCapture onCompositionStart onCompositionStartCapture onCompositionUpdate onCompositionUpdateCapture onContextMenu onContextMenuCapture onCopy onCopyCapture onCut onCutCapture onDoubleClick onDoubleClickCapture onDrag onDragCapture onDragEnd onDragEndCapture onDragEnter onDragEnterCapture onDragExit onDragExitCapture onDragLeave onDragLeaveCapture onDragOver onDragOverCapture onDragStart onDragStartCapture onDrop onDropCapture onDurationChange onDurationChangeCapture onEmptied onEmptiedCapture onEncrypted onEncryptedCapture onEnded onEndedCapture onErrorCapture onFocus onFocusCapture onGotPointerCapture onGotPointerCaptureCapture onInput onInputCapture onInvalid onInvalidCapture onKeyDown onKeyDownCapture onKeyPress onKeyPressCapture onKeyUp onKeyUpCapture onLoad onLoadCapture onLoadStart onLoadStartCapture onLoadedData onLoadedDataCapture onLoadedMetadata onLoadedMetadataCapture onLostPointerCapture onLostPointerCaptureCapture onMouseDown onMouseDownCapture onMouseEnter onMouseLeave onMouseMove onMouseMoveCapture onMouseOut onMouseOutCapture onMouseOver onMouseOverCapture onMouseUp onMouseUpCapture onPaste onPasteCapture onPause onPauseCapture onPlay onPlayCapture onPlaying onPlayingCapture onPointerCancel onPointerCancelCapture onPointerDown onPointerDownCapture onPointerEnter onPointerLeave onPointerMove onPointerMoveCapture onPointerOut onPointerOutCapture onPointerOver onPointerOverCapture onPointerUp onPointerUpCapture onProgress onProgressCapture onRateChange onRateChangeCapture onReset onResetCapture onScroll onScrollCapture onScrollEnd onScrollEndCapture onSeeked onSeekedCapture onSeeking onSeekingCapture onSelect onSelectCapture onStalled onStalledCapture onSubmitCapture onSuspend onSuspendCapture onTimeUpdate onTimeUpdateCapture onToggle onTouchCancel onTouchCancelCapture onTouchEnd onTouchEndCapture onTouchMove onTouchMoveCapture onTouchStart onTouchStartCapture onTransitionCancel onTransitionCancelCapture onTransitionEnd onTransitionEndCapture onTransitionRun onTransitionRunCapture onTransitionStart onTransitionStartCapture onVolumeChange onVolumeChangeCapture onWaiting onWaitingCapture onWheel onWheelCapture props ref suppressContentEditableWarning suppressHydrationWarning'),
    z('react-hook-form sam szuka tych ścieżek w nazwach pól i błędów (`root.*`, `form.*`)', 'form root'),
  ],
  'tanstack-query': [
    z(TO_SAMO, 'status'),
    z('tych właściwości szuka sam React (element JSX i `Context.Provider`)', 'children key props value'),
  ],
  'testing-library': [
    z('tych właściwości szuka sam React w elemencie przekazanym do `render`', 'children key props'),
    z('metody o tej nazwie szuka sam język przy zamianie obiektu na tekst', 'toString'),
  ],
  redis: [
    z(TO_SAMO, 'echo format json lru minimum ping'),
    z(FORMATY, 'OpenTelemetry SHA1 tDigest topK'),
    z('nazwy protokołu Redis przekazywane dosłownie (prefiksy poleceń modułów, polecenia zapisane wielkimi literami, wersja protokołu RESP)',
      'bf cf cms ft ts RESP MONITOR MULTI PSUBSCRIBE PUNSUBSCRIBE QUIT SELECT SSUBSCRIBE SUBSCRIBE SUNSUBSCRIBE UNSUBSCRIBE UNWATCH WATCH'),
  ],
  'socket-io': [
    z(TO_SAMO, 'adapter id parser'),
    z('nazwa standardu przekazywana dosłownie (CORS)', 'cors'),
    z('pola i metody prywatne lub chronione klas Socket.IO; nie są częścią publicznego API', 'attachServe eio extractFilename initEngine onconnection opts parentNamespacesFromRegExp parentNsps serve emitReserved emitUntyped run exceptRooms flags ack acks buildHandshake dispatch fns leaveAll newBroadcastOperator notifyOutgoingListeners onack ondisconnect onevent packet pid registerAckCallback'),
    z('pola pakietu protokołu Socket.IO przyjmowane przez wewnętrzne `_onpacket`', 'attachments type'),
  ],
  supertest: [
    z(TO_SAMO, 'agent status'),
    z(FORMATY, 'http2 pfx'),
    z(PROTOKÓŁ, 'then catch finally toJSON'),
    z('są tylko w typach superagenta: metod HTTP zapisanych wielkimi literami nie ma w czasie działania', 'ACL BIND CHECKOUT CONNECT COPY DELETE GET HEAD LINK LOCK M-SEARCH MERGE MKACTIVITY MKCALENDAR MKCOL MOVE NOTIFY OPTIONS PATCH POST PROPFIND PROPPATCH PURGE PUT REBIND REPORT SEARCH SOURCE SUBSCRIBE TRACE UNBIND UNLINK UNLOCK UNSUBSCRIBE'),
    z('jest tylko w typach: w Node odpowiedź nie ma tego pola (to pole przeglądarkowe)', 'xhr'),
    z('jest tylko w typach: w Node superagent pomija ten koder i zawsze koduje base64 (działa tylko w przeglądarce)', 'encoder'),
  ],
  vitest: [
    z(TO_SAMO, 'id'),
    z('metody wewnętrzne tinybench (prywatne w typach)', 'loop runTask'),
  ],
  zod: [
    z(TO_SAMO, 'element emoji format symbol'),
    z(FORMATY, 'base64 base64url cidrv4 cidrv6 cuid cuid2 e164 guid hex iban ipv4 ipv6 iso json jwt ksuid mac nanoid ulid uuid uuidv4 uuidv6 uuidv7 xid'),
    z(TO_SAMO, 'alg id minimum uri'),
    z('słowa kluczowe standardu JSON Schema, które `doSchematuJson` i `zeSchematuJson` piszą i czytają dosłownie', 'additionalItems additionalProperties allOf anyOf const contains contentEncoding contentMediaType contentSchema dependentRequired dependentSchemas deprecated else examples exclusiveMaximum exclusiveMinimum if items maxContains maxItems maxProperties maximum minContains minItems minProperties not oneOf patternProperties prefixItems propertyNames readOnly then title unevaluatedItems unevaluatedProperties uniqueItems writeOnly'),
    z('pola klasy `Error`, których szuka sam język', 'name stack'),
    z('wewnętrzne pole definicji schematu (`schemat.def`), które ustawia sam zod', 'catchValue checks defaultValue discriminator entries fn getter innerType left parts reverseTransform right'),
    z('wewnętrzne pole parsera, kompilatora albo sprawdzeń zoda (`@internal`, poza publicznym API)', 'Err alloc attach callee guard islandable issc onattach postProcessor'),
  ],
};

/** Dodatkowe punkty w sekcji README: rzeczy spoza samych nazw. */
export const UWAGI = {
  axios: ['Pola odpowiedzi i konfiguracji czytane z obiektów samego axiosa (`axios.create().defaults`, przechwytywacze) zostają takie jak w axiosie.'],
  check: ['Pola wyników (`file`, `line`, `message`, `severity`, …) i opcji (`locale`) to dane czytane przez inne narzędzia; polskie nazwy mają eksporty i składowe `PltsProject`.'],
  core: ['Pola opcji i wyników (`jsx`, `parser`, `code`, `map`, `location`) zostają: czytają je wtyczki Vite, webpacka i edytor. Słowa języka opisuje `LANGUAGE_SPEC.md`.'],
  drizzle: ['MySQL nie ma polskich tabel ani budowniczych. Klucze konfiguracji metod (`target` i `set` w `onConflictDoUpdate`, `with` i `columns` w `findMany`, opcje kolumn i transakcji) zostają po angielsku; po polsku można pisać opcje `jeden` i `wiele` w `relacje`.'],
  express: ['Nie są przetłumaczone ustawienia `app.set(...)`. Polskie klucze opcji przyjmują polskie funkcje i metody (`parsujJson`, `statyczne`, `utwórzTrasownik`, `ciasteczko`, `wyślijPlik`, `zakres`), nie ich angielskie odpowiedniki.'],
  fastify: ['Polskie klucze opcji przyjmują polskie metody (`pobierz`, `trasa`, `nasłuchuj`, `zarejestruj`, `wstrzyknij`…), nie ich angielskie odpowiedniki. Klucze schematu JSON (`body`, `querystring`, `type`, `properties`) zostają.'],
  hono: ['Opcje konstruktora i middleware oraz opcje metod `json` i `html` zostają po angielsku.'],
  jest: ['Pliki konfiguracji i opcje `jest.config` zostają po angielsku.'],
  lodash: ['Polskie opcje przyjmują polskie funkcje i metody (`odbij`, `dławij`, `skróć`, `szablon`), nie ich angielskie odpowiedniki. Obiekt `_` (domyślny eksport) nie ma polskich nazw funkcji statycznych: importuj je z `@polishts/lodash`.'],
  nest: ['Metody wymagane przez Nest (`canActivate`, `transform`, `onModuleInit`) i pola dostawców (`provide`, `useClass`) zostają. Polskie klucze opcji przyjmują polskie klasy, dekoratory i metody (`PotokWalidacji`, `Kontroler`, `włączWersjonowanie`), nie ich angielskie odpowiedniki.'],
  next: ['Eksporty, których nazw szuka Next (`GET`, `metadata`, `dynamic`, `generateStaticParams`), muszą zostać po angielsku.'],
  prisma: ['Argumenty zapytań i pola wyników (`where`, `data`, `select`, `include`, `orderBy`) zostają: to typy wygenerowane z Twojego schematu.'],
  react: ['Atrybuty spoza tabeli (`data-*`, `aria-*`) i klucze obiektów rozkładanych przez `{...x}` na elementy zostają po angielsku, a w klasie także `state`, `render` i metody cyklu życia: React szuka ich po nazwie.'],
  'react-router': ['Wzorce ścieżek (`*`, `:id`) i pola wewnętrzne `UNSAFE_*` zostają po angielsku. Nazwy parametrów ścieżki pisz bez polskich liter (`:dzial`, nie `:dział`): react-router ich nie dopasuje.'],
  'react-hook-form': ['Atrybuty HTML `FormularzWysyłany`, wynik `register` i `field` (rozkładane na `<input>`, więc `ref` zostaje) oraz pola `errors` czytane pod angielską nazwą zostają po angielsku; `błędy` mają też `komunikat` i `rodzaj`.'],
  redis: ['Polecenia zapisane wielkimi literami (`HSET`) nie są mierzone: tę samą metodę w zapisie camelCase nazywa po polsku `src/polecenia.ts`. Opcje poleceń (`EX`, `NX`, `MATCH`) i zagnieżdżone opcje gniazda (`host`, `port`) zostają po angielsku.'],
  'socket-io': ['Dane zdarzeń i opcje klienta `socket.io-client` zostają po angielsku.'],
  supertest: ['Teksty statusów HTTP i błędy sieci zostają po angielsku.'],
  'tanstack-query': ['Argumenty, które biblioteka przekazuje Twoim funkcjom (`{ queryKey, signal, pageParam }` w `funkcjaZapytania`, zdarzenia z `subskrybuj` pamięci), oraz opcje oddawane przez `pobierzDomyślneZapytania` mają angielskie pola.'],
  'testing-library': ['Role (`"button"`) i opcje zapytań `pobierzPo…` (`name`, `exact`) zostają po angielsku, tak samo opcje `sformatuj` i `użytkownik`.'],
  vitest: ['Plik `vitest.config` zostaje po angielsku. Polskie opcje przyjmują `to`, `test`, `opisz`, `zestaw`, `zmierz` i `atrapa`, nie ich angielskie odpowiedniki z `vitest`; `atrapa.moduł` przyjmuje tylko fabrykę. Polskie pola `task` dostajesz w `poZakończeniuTestu` i `przyPorażceTestu`.'],
  zod: ['Parametry po polsku (`komunikat`, `przerwij`) przyjmują `schemat.*` i polskie metody; `z.*`, angielskie metody, eksportowane funkcje sprawdzeń (`sprawdźWarunek`, `minimalnaDługość`) i `kontekst.addIssue` w `sprawdźSzczegółowo` chcą kluczy angielskich.', 'Wynik `doSchematuJson` to JSON Schema, a `meta` zapisuje w nim pola pod nazwami standardu (`title`, `examples`).'],
  zustand: ['Metody `magazyn.persist` (`rehydrate`, `setOptions`) i `magazyn.devtools.cleanup` nie są mierzone i zostają po angielsku.'],
};

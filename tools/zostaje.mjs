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
  ],
  commander: [z(TO_SAMO, 'argument')],
  core: [z(TO_SAMO, 'parser'), z(FORMATY, 'jsx')],
  drizzle: [
    z(TO_SAMO, 'sql'),
    z('wymaga tego protokół języka lub biblioteka szuka tej nazwy sama (`then`; własny dziennik, koder i `SQLWrapper` implementujesz Ty, a drizzle je woła)',
      'then catch finally logQuery write mapFromDriverValue mapToDriverValue shouldOmitSQLParens'),
    z('pola i metody wewnętrzne drizzle (metadane relacji i widoków, aliasowanie, pola `protected`)',
      'brand $brand $relationBrand $columns $MySqlViewBrand build dbName protected replaceOriginalName tableNamesMap tsName'),
    z(TO_SAMO, 'iterator'),
    z('nazwa typu danych SQL, pisana tak samo po polsku', 'cidr inet json jsonb macaddr macaddr8 uuid'),
    z(TO_SAMO, 'srid'),
    z('metody dialektów i sesji, które drizzle woła sam przy budowaniu i wykonywaniu zapytań (`sqlToQuery` ma polską nazwę `naZapytanie`)',
      'buildDeleteQuery buildFromTable buildIndex buildInsertQuery buildJoins buildLimit buildOrderBy buildRefreshMaterializedViewQuery buildRelationalQuery buildRelationalQueryWithoutLateralSubqueries buildRelationalQueryWithoutPK buildSelectQuery buildSelection buildSetOperationQuery buildSetOperations buildUpdateQuery buildUpdateSet buildWithCTE escapeName escapeParam escapeString migrate prepareTyping prepareQuery prepareOneTimeQuery getSetTransactionSQL getStartTransactionSQL'),
    z('pola prywatne i chronione budowniczych, sesji i kolumn własnych oraz konfiguracja przekazywana między konstruktorami (Ty podajesz ją funkcjami budowniczych)',
      'authToken baseBuilder cacheConfig createJoin createSetOperator customTypeParams dialect dialectConfig distinct executeMethod fieldConfig foreignKeyConfigs fullSchema getDialect intervalConfig isPartialSelect joinsNotNullableMap mapFrom mapTo mysqlConfig nestedIndex overridingSystemValue_ pgConfig queryMetadata resultKind session shouldIgnore sqlName tableName usedTables withList'),
  ],
  jest: [
    z(TO_SAMO, 'ci id json'),
    z('nazwy narzędzi używanych przez Jesta (Watchman, jest-haste-map), pisane tak samo po polsku', 'haste watchman'),
  ],
  lodash: [
    z(TO_SAMO, 'separator'),
    z('wymaga tego protokół języka (`JSON.stringify` woła `toJSON`, konwersja na wartość woła `valueOf`)', 'toJSON valueOf'),
    z('nie istnieje w czasie działania w lodash-es (jest tylko w typach)', 'noConflict runInContext'),
  ],
  express: [z(TO_SAMO, 'host ip status limit'), z(FORMATY, 'jsonp xhr'), z('nazwa nagłówka HTTP `ETag` (standard)', 'etag')],
  nest: [
    z(TO_SAMO, 'cors host id separator'),
    z(PROTOKÓŁ, 'prototype toJSON toString'),
    z('metoda interfejsu lub klasy bazowej, którą implementujesz, a Nest sam woła ją pod tą nazwą',
      'bindClientConnect bindClientDisconnect bindMessageHandlers buildErrorMessage closeClient intercept isValid'),
    z('prywatna składowa klasy Nest',
      'constructInjectionTokenString createConfigurableModuleCls createTypeProxy matchesFileType registerLocalInstanceRef response stream thereAreNoFilesIn validateFilesOrFile validateOrThrow'),
    z('wnętrze Nest: kontener wstrzykiwania, graf, skanowanie i rozruch aplikacji (`NestContainer`, `GraphInspector`, `SerializedGraph`, `ExternalContextCreator`, `MiddlewareBuilder`, `NestApplication`); wołają je same paczki Nest, nie kod aplikacji',
      'addController addDynamicMetadata addDynamicModules addExportedProviderOrModule addGlobalModule addImport addInjectable addModule addProvider applicationConfig applyOptions bindGlobalModuleToModule bindGlobalScope bindGlobalsToImports contextOptions createGuardsFn createPipesFn createServer exchangeKeysForValues flushLogsOnOverride getContextModuleKey getDynamicMetadataByToken getHttpAdapterHostRef getHttpAdapterRef getInternalCoreModuleRef getMetadata getModuleByKey getModuleCompiler getModuleTokenFactory getNodeById getParamValue getServedRoutes getUnderlyingHttpServer insertAttachedEnhancer insertClassNode insertEdge insertEnhancerMetadataCache insertEntrypoint insertEntrypointDefinition insertNode insertOrphanedEnhancer inspectInstanceWrapper inspectModules isGlobalModule metadata registerCoreModuleRef registerHttpServer registerModules registerPartial registerRequestProvider registerRouter registerRouterHooks registerWsModule removeModules replace replaceModule selectContextModule serializedGraph setHttpAdapter transformToResult'),
    z('prywatna albo chroniona składowa klasy `@nestjs/core`, której w aplikacji się nie dziedziczy',
      'activeShutdownSignals appOptions applyFunctionDecoratorIfRegistered applyInstanceDecoratorIfRegistered assertNotInPreviewMode buildModules builtModules cachedScannedPrototypes callBeforeShutdownHook callBootstrapHook callDestroyHook callInitHook callShutdownHook config container contextModule contextUtils createLazyModulesContainer deepCloneRoutes dependenciesScanner dispose dynamicModulesMetadata edges enhancersMetadataCache entrypoints externalErrorProxy filtersContextCreator find formatAddress generateUuidByEdgeDefinition getHostModuleKey getModulesToTriggerHooksOn getProtocol getTargetModuleRef globalFilters globalGuards globalInterceptors globalModules globalPipes globalPrefix globalPrefixOptions globalRequestFilters globalRequestGuards globalRequestInterceptors globalRequestPipes graph graphInspector guardsConsumer guardsContextCreator handlerMetadataStorage includeWhitelisted initializationPromise initialize injector insertClassNodes insertClassToClassEdge insertEnhancerEdge insertModuleNode insertModuleToModuleEdges instanceLinksHost instanceLoader instantiateClass interceptorsConsumer interceptorsContextCreator internalCoreModule internalProvidersStorage ioAdapter isInitialized isListening isWsModuleRegistered listenToShutdownSignals microservices microservicesModule middlewareCollection middlewareContainer middlewareModule moduleCompiler moduleOverrides modules modulesContainer modulesInBuild nodes pipesConsumer pipesContextCreator printInPreviewModeWarning registerLoggerConfiguration registerMiddleware registerModulePathMetadata resolvePerContext routeInfoPathExtractor routes routesMapper routesResolver servedRoutes setModule shouldFlushLogsOnOverride shouldInitOnPreview shutdownCleanupRef socketModule unsubscribeFromProcessSignals updateTargetModulesCache versioningOptions'),
  ],
  fastify: [
    z(TO_SAMO, 'host id ip port'),
    z(PROTOKÓŁ, 'then'),
    z('nazwa składnika adresu URL (RFC 3986, pseudonagłówek `:authority`) przekazywana dosłownie', 'authority'),
    z('jest tylko w typach: obiekt odpowiedzi z `inject` nie ma tego pola', 'isLightMyRequest'),
  ],
  hono: [
    z(TO_SAMO, 'generator NONCE'),
    z(FORMATY, 'blob'),
    z('nazwy pól i parametrów standardu JWT/JOSE przekazywane dosłownie', 'alg aud exp iat iss jwks_uri kid nbf typ'),
    z('nazwy nagłówków HTTP (i odpowiadających im opcji `secureHeaders`), przekazywane dosłownie', 'contentSecurityPolicy contentSecurityPolicyReportOnly crossOriginEmbedderPolicy crossOriginOpenerPolicy crossOriginResourcePolicy originAgentCluster permissionsPolicy referrerPolicy reportTo reportingEndpoints secFetchSite strictTransportSecurity xContentTypeOptions xDnsPrefetchControl xDownloadOptions xFrameOptions xPermittedCrossDomainPolicies xXssProtection'),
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
    z('pola kompilacji serwera i serwera deweloperskiego, które tworzy wtyczka react-routera, a biblioteka czyta po nazwie', 'assets assetsBuildDirectory getCriticalCss prerender processRequestError publicPath ssr unstable_getCriticalCss'),
    z('atrybuty standardów ARIA, RDFa i mikrodanych przekazywane dosłownie', 'about aria-activedescendant aria-atomic aria-autocomplete aria-braillelabel aria-brailleroledescription aria-busy aria-checked aria-colcount aria-colindex aria-colindextext aria-colspan aria-controls aria-current aria-describedby aria-description aria-details aria-disabled aria-dropeffect aria-errormessage aria-expanded aria-flowto aria-grabbed aria-haspopup aria-hidden aria-invalid aria-keyshortcuts aria-label aria-labelledby aria-level aria-live aria-modal aria-multiline aria-multiselectable aria-orientation aria-owns aria-placeholder aria-posinset aria-pressed aria-readonly aria-relevant aria-required aria-roledescription aria-rowcount aria-rowindex aria-rowindextext aria-rowspan aria-selected aria-setsize aria-sort aria-valuemax aria-valuemin aria-valuenow aria-valuetext datatype inlist itemID itemProp itemRef itemScope itemType property resource typeof vocab'),
    z('składnia wzorca ścieżki przekazywana dosłownie', '*'),
    z('pola wewnętrznych obiektów \`UNSAFE_*\`, których sam nie tworzysz (historia, manifest zasobów, granica błędów)', 'done entry forceUpdate getRouteInfo go hasRootLayout history hmr hydrationRouteProperties init internal isOutsideRemixApp isSpaMode listen manifestPath push setState sri v5Compat'),
  ],
  'react-hook-form': [
    z(TO_SAMO, 'id nonce'),
    z('atrybuty standardów ARIA, RDFa i mikrodanych, które `FormularzWysyłany` przekazuje dosłownie do `<form>`', 'about aria-activedescendant aria-atomic aria-autocomplete aria-braillelabel aria-brailleroledescription aria-busy aria-checked aria-colcount aria-colindex aria-colindextext aria-colspan aria-controls aria-current aria-describedby aria-description aria-details aria-disabled aria-dropeffect aria-errormessage aria-expanded aria-flowto aria-grabbed aria-haspopup aria-hidden aria-invalid aria-keyshortcuts aria-label aria-labelledby aria-level aria-live aria-modal aria-multiline aria-multiselectable aria-orientation aria-owns aria-placeholder aria-posinset aria-pressed aria-readonly aria-relevant aria-required aria-roledescription aria-rowcount aria-rowindex aria-rowindextext aria-rowspan aria-selected aria-setsize aria-sort aria-valuemax aria-valuemin aria-valuenow aria-valuetext datatype inlist itemID itemProp itemRef itemScope itemType property resource typeof vocab'),
    z('pole elementu Reacta, które tworzy i czyta sam React', 'props'),
    z('react-hook-form sam szuka tej ścieżki w nazwach pól i błędów (`root.*`)', 'root'),
    z('pola typów `File` i `FileList` przepisanych w react-hook-form; to obiekty przeglądarki, więc polskie nazwy dają im globalne typy `@polishts/wbudowane`', 'item lastModified length'),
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
    z(TO_SAMO, 'echo format json lru minimum ping host port tls ca limit LIMIT EPSILON SEPARATOR BETA'),
    z('nazwy parametrów algorytmów (HNSW `M`, `EF`; `K` najbliższych sąsiadów) przekazywane dosłownie', 'EF M K'),
    z(FORMATY, 'OpenTelemetry tDigest topK'),
    z('nazwy protokołu Redis przekazywane dosłownie (prefiksy poleceń modułów i `LOLWUT`, którego node-redis nie zapisuje w camelCase)',
      'bf cf cms ft ts LOLWUT'),
  ],
  'socket-io': [
    z(TO_SAMO, 'adapter agent ca host id parser port uri'),
    z(FORMATY, 'Fetch NodeWebSocket NodeXHR WebSocket WebTransport XHR pfx'),
    z('nazwa standardu przekazywana dosłownie (CORS)', 'cors'),
    z('prywatna składowa klas Socket.IO po stronie serwera',
      'attachServe eio extractFilename initEngine onconnection parentNamespacesFromRegExp parentNsps serve run exceptRooms flags ack acks buildHandshake dispatch fns leaveAll newBroadcastOperator notifyOutgoingListeners onack ondisconnect onevent pid registerAckCallback'),
    z('prywatna składowa klas `socket.io-client`',
      'addEventListeners backoff cleanup clearTimeoutFn decoder emitBuffered emitEvent ids maybeReconnectOnOpen nsps onclose onconnect ondata ondecoded onerror onopen onpacket onping onreconnect pollXhr skipReconnect subEvents subs'),
    z('metoda dekodera własnego parsera, którą Socket.IO woła pod tą nazwą (`Socket.destroy` jest prywatna)', 'destroy'),
    z('pola pakietu przyjmowane przez wewnętrzne `_packet` i `_onpacket`', 'attachments options type'),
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
    z(TO_SAMO, 'id alias api css'),
    z('metody wewnętrzne tinybench (prywatne w typach)', 'loop runTask'),
  ],
  zod: [
    z(TO_SAMO, 'element emoji format symbol'),
    z(FORMATY, 'base64 base64url cidrv4 cidrv6 cuid cuid2 e164 guid hex iban ipv4 ipv6 iso json jwt ksuid mac nanoid ulid uuid uuidv4 uuidv6 uuidv7 xid'),
    z(TO_SAMO, 'alg id minimum uri'),
    z('słowa kluczowe standardu JSON Schema, które `doSchematuJson` i `zeSchematuJson` piszą i czytają dosłownie', '$anchor $comment $defs $dynamicAnchor $dynamicRef $id $ref $schema $vocabulary additionalItems additionalProperties allOf anyOf const contains contentEncoding contentMediaType contentSchema dependentRequired dependentSchemas deprecated else examples exclusiveMaximum exclusiveMinimum if items maxContains maxItems maxProperties maximum minContains minItems minProperties not oneOf patternProperties prefixItems propertyNames readOnly then title unevaluatedItems unevaluatedProperties uniqueItems writeOnly'),
    z('pola klasy `Error`, których szuka sam język', 'name stack'),
    z('wewnętrzne pole definicji schematu (`schemat.def`), które ustawia sam zod', 'catchValue checks defaultValue discriminator entries fn getter innerType left parts reverseTransform right'),
    z('metody interfejsu `$ZodMemoizer`, które zod sam wywołuje na zapamiętywaczu', 'alloc attach guard'),
    z('wewnętrzne pole parametrów parsera, sprawdzeń (`_zod`) albo konfiguracji (`@internal`), które czyta sam zod', 'Err callee issc onattach postProcessor'),
  ],
  // Pola słowników i wyników (`Kształt.pole`, `Kształt.*` to wszystkie pola) z lib.dom, lib.es i @types/node.
  wbudowane: [
    z('pola zapisu JSON ze standardów WebAuthn, JWK i Web Push, czytane i przekazywane dosłownie', 'AuthenticationExtensionsClientInputsJSON.* AuthenticationExtensionsLargeBlobInputsJSON.* AuthenticationExtensionsPRFInputsJSON.* AuthenticationExtensionsPRFValuesJSON.* PublicKeyCredentialCreationOptionsJSON.* PublicKeyCredentialDescriptorJSON.* PublicKeyCredentialRequestOptionsJSON.* PublicKeyCredentialUserEntityJSON.* PushSubscriptionJSON.* JsonWebKey.* RsaOtherPrimesInfo.*'),
    z('nazwy z konfiguracji GYP, którą zbudowano Node.js', 'NodeJS.ProcessConfig.*'),
    z('kontekst dekoratora to zwykły obiekt tworzony przy każdym użyciu, bez własnego prototypu, więc nie ma gdzie dodać polskich nazw (poza `Object.prototype`)', 'ClassAccessorDecoratorContext.* ClassAccessorDecoratorResult.* ClassAccessorDecoratorTarget.* ClassDecoratorContext.* ClassFieldDecoratorContext.* ClassGetterDecoratorContext.* ClassMethodDecoratorContext.* ClassSetterDecoratorContext.*'),
    z('te pola silnik sam odczytuje po nazwie z obiektu użytkownika (protokół języka: `await`, nasłuch, `concat`, operacje na zbiorach)', 'PromiseLike.* EventListenerObject.* ArrayLike.* ConcatArray.* ReadonlySetLike.*'),
    z('nazwy ze składni i obiekty tworzone przez składnię języka (opcje `import()`, `import.meta`, `arguments`), bez własnego prototypu', 'ImportCallOptions.* ImportMeta.* IArguments.*'),
    z('interfejsy istniejące tylko w typach: nie ma obiektów, które miałyby te pola', 'Intl.DateTimeFormatPartTypesRegistry.* Intl.NumberFormatOptionsCurrencyDisplayRegistry.* Intl.NumberFormatOptionsSignDisplayRegistry.* Intl.NumberFormatOptionsStyleRegistry.* Intl.NumberFormatOptionsUseGroupingRegistry.* Intl.NumberFormatPartTypeRegistry.* ArrayBufferTypes.* WeakKeyTypes.* WebAssembly.ValueTypeMap.*'),
    z('`require` i `require.resolve` istnieją tylko w CommonJS, osobno w każdym module', 'NodeJS.RequireResolve.* NodeJS.RequireResolveOptions.*'),
  ],
};

/** Dodatkowe punkty w sekcji README: rzeczy spoza samych nazw. */
export const UWAGI = {
  axios: ['Polskie pola mają obiekty z polskiego klienta (`domyślne`, konfiguracja w `przechwytywacze`, odpowiedzi i błędy), nie zwykła instancja z `axios.create()`.'],
  check: ['Polskie pola wyników (`plik`, `komunikat`, `wiersz`…) są niewyliczalne: `JSON.stringify` i rozkładanie `{...}` widzą tylko angielskie, które czyta rozszerzenie VS Code. Wartości (`\'error\'`, `\'polish-keyword\'`) zostają.'],
  core: ['Opcje i `polishts.config.json` przyjmują też polskie klucze (`nazwaPliku`, `dołącz`, `wyklucz`, `katalogWyjściowy`), a wyniki i błędy mają polskie pola (`kod`, `mapa`, `położenie`). Są niewyliczalne, więc JSON mapy źródeł się nie zmienia. Słowa języka opisuje `LANGUAGE_SPEC.md`.'],
  drizzle: ['Polskie klucze konfiguracji i opcji kolumn przyjmują polskie funkcje i metody (`tekst`, `przyKonflikciePopraw`, `znajdźWiele`, `transakcja`), nie ich angielskie odpowiedniki. Wartości (`\'cascade\'`, `\'immediate\'`) i nazwy z bazy zostają. Klasy, funkcje i typy z modułów `sqlite-core`, `pg-core` i `mysql-core` mają polskie nazwy w tych samych modułach.'],
  express: ['Polskie nazwy ustawień przyjmują `ustaw`, `pobierz`, `włącz` i `wyłącz`, nie `app.set` ani obiekt `ustawienia`. Polskie klucze opcji przyjmują polskie funkcje i metody (`parsujJson`, `statyczne`, `utwórzTrasownik`, `ciasteczko`, `wyślijPlik`, `zakres`), nie ich angielskie odpowiedniki.'],
  fastify: ['Polskie klucze opcji przyjmują polskie metody (`pobierz`, `trasa`, `nasłuchuj`, `zarejestruj`, `wstrzyknij`…), nie ich angielskie odpowiedniki. Klucze schematu JSON (`body`, `querystring`, `type`, `properties`) zostają.'],
  hono: ['`c.json` i `c.html` są ustawiane w konstruktorze `Context`, więc ich opcji nie da się przełożyć: po polsku przyjmują je `c.jakoJson` i `c.jakoHtml`. Opcje konstruktora przyjmuje `utwórzAplikację` (nie `new Hono()`), a opcje oprogramowania pośredniego funkcje z `@polishts/hono/middleware` (nie z `hono/*`). Dyrektywy CSP i Permissions-Policy w `bezpieczneNagłówki` to nazwy standardu.'],
  jest: ['Polskie klucze konfiguracji daje `zdefiniujKonfigurację` z `@polishts/jest/konfiguracja`; w obiekcie przekazanym wprost do Jesta klucze są angielskie. Zagnieżdżone opcje innych narzędzi (`testEnvironmentOptions`, `transform`, `snapshotFormat`, `haste`) zostają po angielsku.'],
  lodash: ['Polskie opcje przyjmują polskie funkcje i metody (`odbij`, `dławij`, `skróć`, `szablon`), nie ich angielskie odpowiedniki. Polskie nazwy na obiekcie `_` z typami daje `import _ from \'@polishts/lodash\'`; `_` z lodash-es i z `@polishts/lodash` to ten sam obiekt. Pakiet `lodash` (CommonJS) to inny obiekt i polskich nazw nie ma.'],
  nest: ['Metody wymagane przez Nest (`canActivate`, `transform`, `onModuleInit`) i pola dostawców (`provide`, `useClass`) zostają. Polskie klucze opcji przyjmują polskie klasy, dekoratory i metody (`PotokWalidacji`, `Kontroler`, `włączWersjonowanie`), nie ich angielskie odpowiedniki. Metody klas Nest mają też polskie nazwy (`formatujKomunikat`, `czyWalidować`); w TypeScript nadpisanie metody chronionej pod polską nazwą musi być publiczne.', 'Klasy `@nestjs/core` to te same klasy pod polską nazwą (`OdwołanieModułu`, `Reflektor`, `FabrykaNest`). Poza pomiarem zostają m.in. `InstanceWrapper` (wynik `pobierzDostawców`), zagnieżdżone opcje `cors` i opcje transportów mikrousług.'],
  next: ['Eksporty, których nazw szuka Next (`GET`, `metadata`, `dynamic`, `generateStaticParams`), muszą zostać po angielsku.'],
  prisma: ['Nazwy modeli i pól pochodzą z Twojego schematu. Surowe zapytania (`findRaw`, `aggregateRaw`, `$runCommandRaw`) przyjmują klucze bazy danych, więc te zostają.'],
  react: ['Atrybuty spoza tabeli (`data-*`, `aria-*`) i klucze obiektów rozkładanych przez `{...x}` na elementy zostają po angielsku, a w klasie także `state`, `render` i metody cyklu życia: React szuka ich po nazwie.'],
  'react-router': ['Wzorce ścieżek (`*`, `:id`) i pola wewnętrzne `UNSAFE_*` zostają po angielsku. Nazwy parametrów ścieżki pisz bez polskich liter (`:dzial`, nie `:dział`): react-router ich nie dopasuje.'],
  'react-hook-form': ['Wynik `zarejestruj` rozkłada się na `<input>`, więc jego klucze (`onChange`, `name`, `ref`) zostają angielskie. `pole` kontrolera i `błędy` mają polskie nazwy obok angielskich, ale `ref` zostaje: tej nazwy szuka React.'],
  redis: ['Polecenia zapisane wielkimi literami (`HSET`) nie są mierzone: tę samą metodę w zapisie camelCase nazywa po polsku `src/polecenia.ts`. Polskie klucze opcji przyjmują polskie nazwy poleceń (`ustaw`, `przejrzyj`), nie `set` i `scan`. Wartości (`\'EX\'`, `\'NX\'`) i pola odpowiedzi modułów zostają.'],
  'socket-io': ['Dane zdarzeń i klucze wewnątrz `cors` i `ciasteczko` zostają po angielsku. Polskie nazwy klienta daje `@polishts/socket-io/klient` (`połącz`, `Zarządca`); `io()` z `socket.io-client` chce kluczy angielskich. Nadpisanie metody chronionej pod polską nazwą (`przyPakiecie`, `emitujZastrzeżone`) jest w TypeScript publiczne.'],
  supertest: ['Teksty statusów HTTP i błędy sieci zostają po angielsku.'],
  'tanstack-query': ['Kontekst z polskimi polami (`kluczZapytania`, `sygnał`, `parametrStrony`) dostają funkcje podane pod polskim kluczem; pod `queryFn` i `onSuccess` kontekst jest jak w oryginale.'],
  'testing-library': ['Role (`"button"`) to nazwy ze standardu ARIA. Surowe `zapytania`, `pobierzZapytaniaElementu` i `budujZapytania` mają nazwy i opcje jak w oryginale.'],
  vitest: ['Polskie klucze pliku `vitest.config` daje `zdefiniujKonfigurację` z `@polishts/vitest/konfiguracja`; opcje samego Vite (`plugins`, `resolve`) i zagnieżdżone opcje poza `pokrycie`, `fikcyjneTimery`, `kolejność` i `projekty` zostają po angielsku. Polskie opcje przyjmują `to`, `test`, `opisz`, `zestaw`, `zmierz` i `atrapa`, nie ich angielskie odpowiedniki z `vitest`; `atrapa.moduł` przyjmuje tylko fabrykę. Polskie pola `task` dostajesz w `poZakończeniuTestu` i `przyPorażceTestu`.'],
  zod: ['Parametry po polsku (`komunikat`, `przerwij`) przyjmują `schemat.*`, polskie metody i polskie funkcje; `z.*` i angielskie metody chcą kluczy angielskich.', 'Wynik `doSchematuJson` to JSON Schema, a `meta` zapisuje w nim pola pod nazwami standardu (`title`, `examples`).'],
  zustand: ['Polskie metody `magazyn.persist` i `magazyn.devtools` są tylko w magazynach z `utwórzMagazyn` i `utwórzMagazynBezReacta`; licznik ich nie mierzy.'],
};

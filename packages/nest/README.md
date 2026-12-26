# @polishts/nest

NestJS z polskimi nazwami. Pod spodem to zwykły Nest, więc działa każdy moduł, strażnik i potok.

```ts
importuj { Moduł, Kontroler, Wstrzykiwalny, Pobierz, Dodaj, Treść, uruchom } z "@polishts/nest";

@Wstrzykiwalny()
klasa OsobyUsługa {
  lista: ciąg[] = [];
}

@Kontroler("osoby")
klasa OsobyKontroler {
  konstruktor(prywatny modyfikator usługa: OsobyUsługa) {}

  @Pobierz()
  wszystkie() {
    zwróć ten.usługa.lista;
  }

  @Dodaj()
  nowaOsoba(@Treść() dane: { imie: ciąg }) {
    ten.usługa.lista.push(dane.imie);
    zwróć ten.usługa.lista;
  }
}

@Moduł({ kontrolery: [OsobyKontroler], dostawcy: [OsobyUsługa] })
klasa GłównyModuł {}

oczekuj uruchom(GłównyModuł, 3000);
```

## Instalacja

```sh
npm install @polishts/nest @nestjs/common @nestjs/core @nestjs/platform-express reflect-metadata rxjs typescript
```

## Uruchomienie i budowanie

```sh
pltsnest serwer.plts             # uruchamia bez budowania
pltsnest buduj src dist          # kompiluje .plts do .js
node --enable-source-maps dist/serwer.js
```

Można też użyć `node --import @polishts/nest/register serwer.plts`.

Nie używaj do aplikacji Nest polecenia `pltsn` ani `@polishts/node/register`: korzystają z esbuild, który nie zapisuje metadanych dekoratorów, więc wstrzykiwanie zależności nie działa.

## Nazwy

| PolishTS | Nest |
|---|---|
| `Moduł`, `Kontroler`, `Wstrzykiwalny`, `Wstrzyknij`, `Globalny`, `Opcjonalny` | `Module`, `Controller`, `Injectable`, `Inject`, `Global`, `Optional` |
| `odwołanieWprzód` | `forwardRef` |
| `importy`, `kontrolery`, `dostawcy`, `eksporty` | `imports`, `controllers`, `providers`, `exports` |
| `Pobierz`, `Dodaj`, `Zastąp`, `Popraw`, `Skasuj`, `Wszystkie` | `Get`, `Post`, `Put`, `Patch`, `Delete`, `All` |
| `Treść`, `Parametr`, `Zapytanie`, `Nagłówki`, `Żądanie`, `Odpowiedź` | `Body`, `Param`, `Query`, `Headers`, `Req`, `Res` |
| `KodHttp`, `UstawNagłówek`, `Przekieruj`, `Status` | `HttpCode`, `Header`, `Redirect`, `HttpStatus` |
| `UżyjStrażników`, `UżyjPotoków`, `UżyjFiltrów`, `UżyjPrzechwytywaczy`, `Przechwyć` | `UseGuards`, `UsePipes`, `UseFilters`, `UseInterceptors`, `Catch` |
| `ParsujLiczbęCałkowitą`, `ParsujLiczbę`, `ParsujLogiczną`, `ParsujUUID`, `WartośćDomyślna`, `PotokWalidacji` | `ParseIntPipe`, `ParseFloatPipe`, `ParseBoolPipe`, `ParseUUIDPipe`, `DefaultValuePipe`, `ValidationPipe` |
| `WyjątekHttp`, `BłędneŻądanie`, `BrakUwierzytelnienia`, `BrakDostępu`, `NieZnaleziono` | `HttpException`, 400, 401, 403, 404 |
| `NiedozwolonaMetoda`, `Konflikt`, `NieprzetwarzalnaTreść`, `BłądSerwera`, `UsługaNiedostępna` | 405, 409, 422, 500, 503 |
| `Potok`, `Strażnik`, `FiltrWyjątków`, `Przechwytywacz`, `Pośrednik` | `PipeTransform`, `CanActivate`, `ExceptionFilter`, `NestInterceptor`, `NestMiddleware` |
| `PrzyStarcieModułu`, `PrzyZamknięciuModułu`, `Dziennik` | `OnModuleInit`, `OnModuleDestroy`, `Logger` |
| `utwórzAplikację`, `uruchom` | `NestFactory.create` (+ `listen`) |
| `nasłuchuj`, `zamknij`, `znajdź`, `adres` | `listen`, `close`, `get`, `getUrl` |
| `ustawPrefiks`, `użyjGlobalnychPotoków`, `włączCors` | `setGlobalPrefix`, `useGlobalPipes`, `enableCors` |

Nazwy metod narzucane przez Nest (`canActivate`, `transform`, `onModuleInit` itd.) oraz pola dostawców (`provide`, `useClass`) zostają angielskie.

Metody i pola klas Nest, także chronione, mają polskie nazwy. W podklasie nadpisujesz je po polsku, a Nest je wywołuje; `nadklasa` (`super`) z polską nazwą daje oryginalne działanie:

```ts
klasa DziennikFirmy rozszerza DziennikKonsolowy {
  formatujPid(pid: number): string {
    zwróć `[firma] ${nadklasa.formatujPid(pid)}`;
  }
}
```

W TypeScript takie nadpisanie jest publiczne (`protected` w podklasie zgłosi błąd typów).

## Opcje po polsku

| Gdzie | Klucze |
|---|---|
| wyjątki (`NieZnaleziono`, `WyjątekHttp`…) | `przyczyna`, `opis` |
| `PotokWalidacji` | `przekształć`, `białaLista`, `zabrońSpozaBiałejListy`, `fabrykaWyjątków`, `kodStatusuBłędu`, `opcjePrzekształcania`, `grupy` i pozostałe |
| `Parsuj*` | `kodStatusuBłędu`, `fabrykaWyjątków`, `opcjonalny`, `elementy`, `separator` |
| `ParsujPlik`, `WalidatorRozmiaruPliku`, `WalidatorTypuPliku` | `plikWymagany`, `walidatory`, `maksRozmiar`, `typPliku`, `komunikatBłędu` |
| `Kontroler`, `Wstrzykiwalny` | `ścieżka`, `wersja`, `zasięg`, `trwały` |
| `DziennikKonsolowy`, `Dziennik` | `poziomyDziennika`, `sygnaturaCzasowa`, `przedrostek`, `jakoJson`, `kolory`, `kontekst` i pozostałe |
| `utwórzAplikację`, `FabrykaNest.utwórz*` | `dziennik`, `przerwijPrzyBłędzie`, `buforujDzienniki`, `parserTreści`, `surowaTreść`, `opcjeHttps`, `instrumentacja` i pozostałe |
| `włączWersjonowanie` | `rodzaj`, `domyślnaWersja`, `nagłówek`, `klucz`, `wyodrębniacz`, `przedrostek` |
| `ustawPrefiks`, `znajdź`, `rozwiąż` | `wyklucz`, `ścisły`, `każdy` |
| `importy` z modułem dynamicznym | `moduł`, `globalny`, `importy`, `kontrolery`, `dostawcy`, `eksporty` |

`Dziennik` ma metody `wypisz`, `błąd`, `ostrzeż`, `debuguj`, `szczegółowo` i `krytyczny`, a `pobierzAdapterHttp()` zwraca adapter z metodami `pobierz`, `dodaj`, `użyj`, `zamknij` itd.

## `@nestjs/core`

Klasy są te same (`Reflektor === Reflector`), więc wstrzykuje się je pod dowolną nazwą.

| PolishTS | Nest |
|---|---|
| `FabrykaNest.utwórz`, `.utwórzKontekstAplikacji`, `.utwórzMikrousługę` | `NestFactory.create`, `.createApplicationContext`, `.createMicroservice` |
| `OdwołanieModułu`: `znajdź`, `rozwiąż`, `utwórz`, `zbadaj` | `ModuleRef`: `get`, `resolve`, `create`, `introspect` |
| `Reflektor`: `pobierz`, `pobierzWszystkieZNadpisaniem`, `utwórzDekorator` | `Reflector`: `get`, `getAllAndOverride`, `createDecorator` |
| `GospodarzAdapteraHttp.adapterHttp.odpowiedz` | `HttpAdapterHost.httpAdapter.reply` |
| `LeniwyŁadowaczModułów.załaduj`, `ModułRoutera.zarejestruj`, `UsługaOdkrywania` | `LazyModuleLoader.load`, `RouterModule.register`, `DiscoveryService` |
| `STRAŻNIK_APLIKACJI`, `POTOK_APLIKACJI`, `FILTR_APLIKACJI`, `PRZECHWYTYWACZ_APLIKACJI` | `APP_GUARD`, `APP_PIPE`, `APP_FILTER`, `APP_INTERCEPTOR` |
| `KontekstWykonania`: `przełączNaHttp().pobierzŻądanie()`, `pobierzObsługę`, `pobierzKlasę` | `ExecutionContext`: `switchToHttp().getRequest()`, `getHandler`, `getClass` |
| `ObsługaWywołania.obsłuż` | `CallHandler.handle` |
| `BazowyFiltrWyjątków.przechwyć` | `BaseExceptionFilter.catch` |

## Ograniczenia

- Tylko pliki `.plts` (ESM). Importy względne muszą mieć rozszerzenie `.plts`.
- Kompilacja jest plik po pliku. Interfejsy i typy importowane z innego pliku oznaczaj przez `typ` (`importuj { typ NowaOsoba } z "./osoby.plts"`), inaczej Node zgłosi brak eksportu.
- Klasa wstrzykiwana w konstruktorze musi być zadeklarowana wcześniej niż klasa, która jej używa (w tym samym pliku). Przy cyklach użyj `@Wstrzyknij(odwołanieWprzód(() => Inna))`.
- Kompilacja nie sprawdza typów.
- `buduj` kompiluje tylko `.plts` i nie kopiuje innych plików. Projekt potrzebuje `"type": "module"` w `package.json`.
- `PotokWalidacji` wymaga dodatkowo `class-validator` i `class-transformer`.
- Aby sprawdzić typy w `tsc`, włącz `experimentalDecorators` i `emitDecoratorMetadata`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 702 z 894 nazw publicznego API (mierzone: `@nestjs/common`, `INestApplication`, `@nestjs/core`, `NestFactory (obiekt)`, `ContextIdFactory (obiekt)`, `Reflector (obiekt)`, `RouterModule (obiekt)`, `DiscoveryService (obiekt)`, `kontekst wywołania`, `typy @nestjs/common`, `typy @nestjs/core`, `opcje i wyniki @nestjs/common`, `opcje i wyniki @nestjs/core`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@nestjs/common` | 112 | 0 | 112 |
| `INestApplication` | 25 | 0 | 25 |
| `@nestjs/core` | 31 | 0 | 31 |
| `NestFactory (obiekt)` | 3 | 0 | 3 |
| `ContextIdFactory (obiekt)` | 3 | 0 | 3 |
| `Reflector (obiekt)` | 1 | 0 | 1 |
| `RouterModule (obiekt)` | 1 | 0 | 1 |
| `DiscoveryService (obiekt)` | 1 | 0 | 1 |
| `kontekst wywołania` | 16 | 0 | 16 |
| `typy @nestjs/common` | 83 | 0 | 83 |
| `typy @nestjs/core` | 18 | 0 | 18 |
| `opcje i wyniki @nestjs/common` | 256 | 21 | 277 |
| `opcje i wyniki @nestjs/core` | 152 | 171 | 323 |

- to samo słowo lub skrót po polsku: `cors`, `host`, `id`, `separator`
- wymaga tego protokół języka (Promise, `toJSON`): `prototype`, `toJSON`, `toString`
- metoda interfejsu lub klasy bazowej, którą implementujesz, a Nest sam woła ją pod tą nazwą: `bindClientConnect`, `bindClientDisconnect`, `bindMessageHandlers`, `buildErrorMessage`, `closeClient`, `intercept`, `isValid`
- prywatna składowa klasy Nest: `constructInjectionTokenString`, `createConfigurableModuleCls`, `createTypeProxy`, `matchesFileType`, `registerLocalInstanceRef`, `response`, `stream`, `thereAreNoFilesIn`, `validateFilesOrFile`, `validateOrThrow`
- wnętrze Nest: kontener wstrzykiwania, graf, skanowanie i rozruch aplikacji (`NestContainer`, `GraphInspector`, `SerializedGraph`, `ExternalContextCreator`, `MiddlewareBuilder`, `NestApplication`); wołają je same paczki Nest, nie kod aplikacji: `addController`, `addDynamicMetadata`, `addDynamicModules`, `addExportedProviderOrModule`, `addGlobalModule`, `addImport`, `addInjectable`, `addModule`, `addProvider`, `applicationConfig`, `applyOptions`, `bindGlobalModuleToModule`, `bindGlobalScope`, `bindGlobalsToImports`, `contextOptions`, `createGuardsFn`, `createPipesFn`, `createServer`, `exchangeKeysForValues`, `flushLogsOnOverride`, `getContextModuleKey`, `getDynamicMetadataByToken`, `getHttpAdapterHostRef`, `getHttpAdapterRef`, `getInternalCoreModuleRef`, `getMetadata`, `getModuleByKey`, `getModuleCompiler`, `getModuleTokenFactory`, `getNodeById`, `getParamValue`, `getServedRoutes`, `getUnderlyingHttpServer`, `insertAttachedEnhancer`, `insertClassNode`, `insertEdge`, `insertEnhancerMetadataCache`, `insertEntrypoint`, `insertEntrypointDefinition`, `insertNode`, `insertOrphanedEnhancer`, `inspectInstanceWrapper`, `inspectModules`, `isGlobalModule`, `metadata`, `registerCoreModuleRef`, `registerHttpServer`, `registerModules`, `registerPartial`, `registerRequestProvider`, `registerRouter`, `registerRouterHooks`, `registerWsModule`, `removeModules`, `replace`, `replaceModule`, `selectContextModule`, `serializedGraph`, `setHttpAdapter`, `transformToResult`
- prywatna albo chroniona składowa klasy `@nestjs/core`, której w aplikacji się nie dziedziczy: `activeShutdownSignals`, `appOptions`, `applyFunctionDecoratorIfRegistered`, `applyInstanceDecoratorIfRegistered`, `assertNotInPreviewMode`, `buildModules`, `builtModules`, `cachedScannedPrototypes`, `callBeforeShutdownHook`, `callBootstrapHook`, `callDestroyHook`, `callInitHook`, `callShutdownHook`, `config`, `container`, `contextModule`, `contextUtils`, `createLazyModulesContainer`, `deepCloneRoutes`, `dependenciesScanner`, `dispose`, `dynamicModulesMetadata`, `edges`, `enhancersMetadataCache`, `entrypoints`, `externalErrorProxy`, `filtersContextCreator`, `find`, `formatAddress`, `generateUuidByEdgeDefinition`, `getHostModuleKey`, `getModulesToTriggerHooksOn`, `getProtocol`, `getTargetModuleRef`, `globalFilters`, `globalGuards`, `globalInterceptors`, `globalModules`, `globalPipes`, `globalPrefix`, `globalPrefixOptions`, `globalRequestFilters`, `globalRequestGuards`, `globalRequestInterceptors`, `globalRequestPipes`, `graph`, `graphInspector`, `guardsConsumer`, `guardsContextCreator`, `handlerMetadataStorage`, `includeWhitelisted`, `initializationPromise`, `initialize`, `injector`, `insertClassNodes`, `insertClassToClassEdge`, `insertEnhancerEdge`, `insertModuleNode`, `insertModuleToModuleEdges`, `instanceLinksHost`, `instanceLoader`, `instantiateClass`, `interceptorsConsumer`, `interceptorsContextCreator`, `internalCoreModule`, `internalProvidersStorage`, `ioAdapter`, `isInitialized`, `isListening`, `isWsModuleRegistered`, `listenToShutdownSignals`, `microservices`, `microservicesModule`, `middlewareCollection`, `middlewareContainer`, `middlewareModule`, `moduleCompiler`, `moduleOverrides`, `modules`, `modulesContainer`, `modulesInBuild`, `nodes`, `pipesConsumer`, `pipesContextCreator`, `printInPreviewModeWarning`, `registerLoggerConfiguration`, `registerMiddleware`, `registerModulePathMetadata`, `resolvePerContext`, `routeInfoPathExtractor`, `routes`, `routesMapper`, `routesResolver`, `servedRoutes`, `setModule`, `shouldFlushLogsOnOverride`, `shouldInitOnPreview`, `shutdownCleanupRef`, `socketModule`, `unsubscribeFromProcessSignals`, `updateTargetModulesCache`, `versioningOptions`
- Metody wymagane przez Nest (`canActivate`, `transform`, `onModuleInit`) i pola dostawców (`provide`, `useClass`) zostają. Polskie klucze opcji przyjmują polskie klasy, dekoratory i metody (`PotokWalidacji`, `Kontroler`, `włączWersjonowanie`), nie ich angielskie odpowiedniki. Metody klas Nest mają też polskie nazwy (`formatujKomunikat`, `czyWalidować`); w TypeScript nadpisanie metody chronionej pod polską nazwą musi być publiczne.
- Klasy `@nestjs/core` to te same klasy pod polską nazwą (`OdwołanieModułu`, `Reflektor`, `FabrykaNest`). Poza pomiarem zostają m.in. `InstanceWrapper` (wynik `pobierzDostawców`), zagnieżdżone opcje `cors` i opcje transportów mikrousług.
<!-- /po-angielsku -->

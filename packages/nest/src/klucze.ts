/** Tabele polskich kluczy opcji NestJS: `{ polska: 'angielska' }`. */

export const WYJĄTEK = { przyczyna: 'cause', opis: 'description' } as const;

/** `ValidationPipeOptions` razem z opcjami `class-validator`. */
export const WALIDACJA = {
  przekształć: 'transform',
  wyłączKomunikatyBłędów: 'disableErrorMessages',
  opcjePrzekształcania: 'transformOptions',
  kodStatusuBłędu: 'errorHttpStatusCode',
  fabrykaWyjątków: 'exceptionFactory',
  walidujWłasneDekoratory: 'validateCustomDecorators',
  oczekiwanyTyp: 'expectedType',
  pakietWalidatora: 'validatorPackage',
  pakietPrzekształcający: 'transformerPackage',
  maksLiczbaKomunikatów: 'maxErrorMessagesLength',
  włączKomunikatyDebugowania: 'enableDebugMessages',
  pomińNieokreślone: 'skipUndefinedProperties',
  pomińNull: 'skipNullProperties',
  pomińBrakujące: 'skipMissingProperties',
  białaLista: 'whitelist',
  zabrońSpozaBiałejListy: 'forbidNonWhitelisted',
  zabrońNieznanychWartości: 'forbidUnknownValues',
  grupy: 'groups',
  zawsze: 'always',
  ścisłeGrupy: 'strictGroups',
  odrzućDomyślneKomunikaty: 'dismissDefaultMessages',
  błądWalidacji: 'validationError',
  zatrzymajPrzyPierwszymBłędzie: 'stopAtFirstError',
} as const;

/** Opcje `class-transformer`. */
export const PRZEKSZTAŁCANIE = {
  strategia: 'strategy',
  wykluczNadmiarowe: 'excludeExtraneousValues',
  grupy: 'groups',
  wersja: 'version',
  wykluczPrzedrostki: 'excludePrefixes',
  ignorujDekoratory: 'ignoreDecorators',
  mapyDocelowe: 'targetMaps',
  włączSprawdzanieCykli: 'enableCircularCheck',
  włączNiejawnąKonwersję: 'enableImplicitConversion',
  udostępniajWartościDomyślne: 'exposeDefaultValues',
  udostępniajNieustawione: 'exposeUnsetFields',
} as const;

/** `SerializeOptions` i `ClassSerializerInterceptor`: dodatkowo typ i pakiet. */
export const SERIALIZACJA = { typ: 'type', pakietPrzekształcający: 'transformerPackage' } as const;

/** Potoki `Parse*Pipe`. */
export const PARSOWANIE = {
  kodStatusuBłędu: 'errorHttpStatusCode',
  fabrykaWyjątków: 'exceptionFactory',
  opcjonalny: 'optional',
  wersja: 'version',
} as const;

export const TABLICA = { elementy: 'items', opcjonalny: 'optional' } as const;

export const PLIK = {
  kodStatusuBłędu: 'errorHttpStatusCode',
  fabrykaWyjątków: 'exceptionFactory',
  plikWymagany: 'fileIsRequired',
  walidatory: 'validators',
} as const;

export const ROZMIAR_PLIKU = { maksRozmiar: 'maxSize', komunikat: 'message', komunikatBłędu: 'errorMessage' } as const;

export const TYP_PLIKU = {
  typPliku: 'fileType',
  komunikatBłędu: 'errorMessage',
  pomińSygnaturęPliku: 'skipMagicNumbersValidation',
  wróćDoTypuMime: 'fallbackToMimetype',
  nadpiszTypMIME: 'overrideMimeType',
} as const;

export const KONSOLA = {
  poziomyDziennika: 'logLevels',
  sygnaturaCzasowa: 'timestamp',
  przedrostek: 'prefix',
  jakoJson: 'json',
  kolory: 'colors',
  kontekst: 'context',
  wymuśKonsolę: 'forceConsole',
  zwarty: 'compact',
  maksDługośćTablicy: 'maxArrayLength',
  maksDługośćCiągu: 'maxStringLength',
  posortowane: 'sorted',
  głębia: 'depth',
  pokażUkryte: 'showHidden',
  długośćŁamania: 'breakLength',
} as const;

export const DZIENNIK = { sygnaturaCzasowa: 'timestamp' } as const;

export const BUDOWNICZY = {
  tokenWstrzykiwaniaOpcji: 'optionsInjectionToken',
  nazwaModułu: 'moduleName',
  zawszeTymczasowy: 'alwaysTransient',
} as const;

export const STRUMIEŃ = { typ: 'type', dyspozycja: 'disposition', długość: 'length' } as const;

export const KONTROLER = { ścieżka: 'path', zasięg: 'scope', trwały: 'durable', wersja: 'version' } as const;
export const WSTRZYKIWALNY = { zasięg: 'scope', trwały: 'durable' } as const;
export const PARAMETR_ODPOWIEDZI = { przepuść: 'passthrough' } as const;
export const OPCJE_SSE = { metoda: 'method', maksDługośćOczekujących: 'maxPendingDataLength' } as const;
export const MAPOWANIE = { ścieżka: 'path', metoda: 'method' } as const;

export const WERSJONOWANIE = {
  rodzaj: 'type',
  domyślnaWersja: 'defaultVersion',
  nagłówek: 'header',
  przedrostek: 'prefix',
  klucz: 'key',
  wyodrębniacz: 'extractor',
} as const;

export const PRZEDROSTEK_GLOBALNY = { wyklucz: 'exclude' } as const;
export const HAKI_ZAMKNIĘCIA = { zakończProcesem: 'useProcessExit' } as const;
export const MIKROUSŁUGA = { dziedziczKonfigurację: 'inheritAppConfig', odłóżInicjalizację: 'deferInitialization' } as const;
export const KONTEKST = { przerwijPrzyBłędzie: 'abortOnError', ścisły: 'strict', każdy: 'each' } as const;
/** `NestApplicationOptions` i opcje kontekstu aplikacji oraz mikrousługi. */
export const OPCJE_APLIKACJI = {
  przerwijPrzyBłędzie: 'abortOnError',
  dziennik: 'logger',
  buforujDzienniki: 'bufferLogs',
  opróżniajDziennikiAutomatycznie: 'autoFlushLogs',
  podgląd: 'preview',
  migawka: 'snapshot',
  algorytmIdModułu: 'moduleIdGeneratorAlgorithm',
  instrumentacja: 'instrument',
  parserTreści: 'bodyParser',
  opcjeHttps: 'httpsOptions',
  surowaTreść: 'rawBody',
  wymuśZamknięciePołączeń: 'forceCloseConnections',
} as const;
export const INSTRUMENTACJA = { dekoratorInstancji: 'instanceDecorator' } as const;
export const OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ = { klucze: OPCJE_APLIKACJI, wewnątrz: { instrument: { klucze: INSTRUMENTACJA } } } as const;

export const MODUŁ_DYNAMICZNY = {
  moduł: 'module',
  globalny: 'global',
  importy: 'imports',
  kontrolery: 'controllers',
  dostawcy: 'providers',
  eksporty: 'exports',
} as const;

/** Metody adaptera HTTP (`pobierzAdapterHttp()`). */
export const ADAPTER = {
  pobierz: 'get',
  dodaj: 'post',
  zastąp: 'put',
  popraw: 'patch',
  skasuj: 'delete',
  wszystkie: 'all',
  użyj: 'use',
  pobierzNagłówki: 'head',
  opcje: 'options',
  przenieśZasób: 'move',
  kopiuj: 'copy',
  zablokuj: 'lock',
  odblokuj: 'unlock',
  utwórzKolekcję: 'mkcol',
  pobierzWłaściwości: 'propfind',
  poprawWłaściwości: 'proppatch',
  wyszukaj: 'search',
  zapytaj: 'query',
  nasłuchuj: 'listen',
  zamknij: 'close',
  zakończ: 'end',
  ustawStatus: 'status',
  przekieruj: 'redirect',
  renderuj: 'render',
  odpowiedz: 'reply',
  ustawNagłówek: 'setHeader',
  czyNagłówkiWysłane: 'isHeadersSent',
  ustawObsługęBłędów: 'setErrorHandler',
  ustawObsługęNieznalezionych: 'setNotFoundHandler',
  pobierzInstancję: 'getInstance',
  pobierzTyp: 'getType',
  pobierzAdresŻądania: 'getRequestUrl',
  pobierzMetodęŻądania: 'getRequestMethod',
  pobierzHostaŻądania: 'getRequestHostname',
  ustawSilnikWidoków: 'setViewEngine',
  ustawKatalogWidoków: 'setBaseViewsDir',
  użyjPlikówStatycznych: 'useStaticAssets',
  użyjParseraTreści: 'useBodyParser',
  zarejestrujPośrednikParsowania: 'registerParserMiddleware',
  utwórzFabrykęPośredników: 'createMiddlewareFactory',
  zastosujFiltrWersji: 'applyVersionFilter',
  pobierzOpcjeDopasowaniaTras: 'getRouteMatchingOptions',
  zainicjujSerwerHttp: 'initHttpServer',
  normalizujŚcieżkę: 'normalizePath',
  zainicjuj: 'init',
  włączCors: 'enableCors',
  pobierzNagłówek: 'getHeader',
  dopiszNagłówek: 'appendHeader',
  ustawSerwerHttp: 'setHttpServer',
  ustawInstancję: 'setInstance',
  ustawPrzyWywołaniuTrasy: 'setOnRouteTriggered',
  pobierzPrzyWywołaniuTrasy: 'getOnRouteTriggered',
  ustawHakŻądania: 'setOnRequestHook',
  ustawHakOdpowiedzi: 'setOnResponseHook',
} as const;

export const MIKROUSŁUGA_METODY = { na: 'on', rozpakuj: 'unwrap' } as const;

/** Opcje `Reflector.createDecorator`. */
export const DEKORATOR_METADANYCH = { klucz: 'key', przekształć: 'transform' } as const;
/** Filtry `DiscoveryService`. */
export const ODKRYWANIE = { uwzględnij: 'include', kluczMetadanych: 'metadataKey' } as const;
/** `RouteTree` z `RouterModule.register`; `children` ma ten sam kształt. */
export const DRZEWO_TRAS = { ścieżka: 'path', moduł: 'module', dzieci: 'children' } as const;

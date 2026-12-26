// Nazwy publicznego API, które celowo zostają po angielsku, z powodem.
// Z tych list `tools/pokrycie.mjs --readme` składa sekcje w README paczek.

const TO_SAMO = 'to samo słowo lub skrót po polsku';
const FORMATY = 'nazwy formatów i standardów (email, UUID, IPv4, JSON…)';
const PROTOKÓŁ = 'wymaga tego protokół języka (Promise, `toJSON`)';
const WEWNĘTRZNE = 'wewnętrzne elementy biblioteki, nie do użytku w aplikacji';
const NIESTABILNE = 'wewnętrzne lub eksperymentalne API (`UNSAFE_*`, `unstable_*`, `experimental_*`), może zniknąć w każdej wersji';

const z = (powód, nazwy) => ({ powód, nazwy: nazwy.split(/\s+/).filter(Boolean) });

export const ZOSTAJE = {
  'testing-library': [z('typ z deklaracji, którego nie ma w czasie działania', 'computeHeadingLevel')],
  axios: [z(TO_SAMO, 'adapter transport status'), z(PROTOKÓŁ, 'toJSON')],
  commander: [z(TO_SAMO, 'argument')],
  drizzle: [
    z(TO_SAMO, 'sql'),
    z(WEWNĘTRZNE, `ViewBaseConfig aliasedRelation bindIfParam createTableRelationsHelpers entityKind extractTablesRelationalConfig getOperators getOrderByOperators
      hasOwnEntityKind haveSameKeys isDriverValueEncoder mapColumnsInAliasedSQLToAlias mapColumnsInSQLToAlias mapRelationalRow noopDecoder noopEncoder noopMapper
      normalizeRelation textDecoder`),
  ],
  express: [z(TO_SAMO, 'host ip status'), z(FORMATY, 'jsonp xhr')],
  fastify: [z(TO_SAMO, 'host id ip port'), z(PROTOKÓŁ, 'then')],
  hono: [z(FORMATY, 'html json blob')],
  prisma: [z('przestarzały middleware, usunięty w nowszej Prismie; użyj `rozszerz`', '$use')],
  react: [z(TO_SAMO, 'Fragment Profiler')],
  'react-router': [
    z(NIESTABILNE, `UNSAFE_AwaitContextProvider UNSAFE_DataRouterContext UNSAFE_DataRouterStateContext UNSAFE_DataWithResponseInit UNSAFE_ErrorResponseImpl UNSAFE_FetchersContext
      UNSAFE_FrameworkContext UNSAFE_LocationContext UNSAFE_NavigationContext UNSAFE_RSCDefaultRootErrorBoundary UNSAFE_RemixErrorBoundary UNSAFE_RouteContext UNSAFE_ServerMode
      UNSAFE_SingleFetchRedirectSymbol UNSAFE_ViewTransitionContext UNSAFE_WithComponentProps UNSAFE_WithErrorBoundaryProps UNSAFE_WithHydrateFallbackProps UNSAFE_createBrowserHistory
      UNSAFE_createClientRoutes UNSAFE_createClientRoutesWithHMRRevalidationOptOut UNSAFE_createHashHistory UNSAFE_createMemoryHistory UNSAFE_createRouter UNSAFE_decodeViaTurboStream
      UNSAFE_getHydrationData UNSAFE_getPatchRoutesOnNavigationFunction UNSAFE_getTurboStreamSingleFetchDataStrategy UNSAFE_hydrationRouteProperties UNSAFE_invariant
      UNSAFE_mapRouteProperties UNSAFE_shouldHydrateRouteLoader UNSAFE_useFogOFWarDiscovery UNSAFE_useScrollRestoration UNSAFE_withComponentProps UNSAFE_withErrorBoundaryProps
      UNSAFE_withHydrateFallbackProps unstable_HistoryRouter unstable_RSCStaticRouter unstable_getRequest unstable_matchRSCServerRequest unstable_routeRSCServerRequest
      unstable_setDevServerHooks unstable_usePrompt unstable_useRoute unstable_useRouterState`),
  ],
  redis: [z('stałe protokołu Redis i OpenTelemetry, przekazywane serwerowi dosłownie', `CHANNELS CLIENT_KILL_FILTERS CLUSTER_SLOT_STATES COMMAND_LIST_FILTER_BY FAILOVER_MODES
    FT_AGGREGATE_GROUP_BY_REDUCERS FT_AGGREGATE_STEPS GEO_REPLY_WITH OpenTelemetry REDISEARCH_LANGUAGE REDIS_FLUSH_MODES RESP_TYPES SCHEMA_FIELD_TYPE SCHEMA_TEXT_FIELD_PHONETIC
    SCHEMA_VECTOR_FIELD_ALGORITHM TIME_SERIES_AGGREGATION_TYPE TIME_SERIES_BUCKET_TIMESTAMP TIME_SERIES_DUPLICATE_POLICIES TIME_SERIES_ENCODING TIME_SERIES_REDUCERS`)],
  'socket-io': [z(TO_SAMO, 'adapter id')],
  supertest: [z(WEWNĘTRZNE, 'agent app req res'), z(PROTOKÓŁ, 'then catch finally toJSON'), z(TO_SAMO, 'http2 pfx')],
  'tanstack-query': [z(WEWNĘTRZNE, 'dataTagErrorSymbol dataTagSymbol'), z(NIESTABILNE, 'experimental_streamedQuery')],
  jest: [z('skróty Jest dla `it.only` i `it.skip`; użyj `test.tylko` i `test.pomiń`', 'fdescribe fit xdescribe xit xtest')],
  vitest: [
    z('styl asercji Chai (łańcuchy `to.be.a…`); w PolishTS używaj dopasowań `będzie`, `równy`, `zawiera`…', `Arguments NaN Throw a above all an and approximately arguments at be been below but
      change changes closeTo contain containSubset contains decrease decreases deep does empty eq eql eqls equal equals exist extensible false finite frozen greaterThan
      greaterThanOrEqual gt gte has have haveOwnProperty haveOwnPropertyDescriptor include includes increase increases instanceOf instanceof is itself key keys least length
      lengthOf lessThan lessThanOrEqual lt lte match matches members most nested null of ok oneOf ordered own ownProperty ownPropertyDescriptor property respondTo respondsTo
      same satisfies satisfy sealed string that throw throws to true undefined which with within`),
    z('przestarzałe lub zdublowane nazwy z czasów Jest; mają polski odpowiednik pod nazwą podstawową', 'lastCalledWith lastReturnedWith matchSnapshot nthCalledWith nthReturnedWith toBeCalled toBeCalledTimes toBeCalledWith toReturn toReturnTimes toReturnWith toThrowError'),
    z('cała biblioteka Chai, przekazywana dalej', 'chai'),
    z('klasy z deklaracji benchmarków, nieobecne w czasie działania', 'BenchFactory BenchTask'),
  ],
  zod: [
    z(FORMATY, 'base64 base64url cidrv4 cidrv6 cuid cuid2 e164 email emoji guid hex iban ipv4 ipv6 iso json jwt ksuid mac nanoid symbol ulid uuid uuidv4 uuidv6 uuidv7 xid'),
    z('właściwości, które zod ustawia na każdej instancji (metody aliasów ich nie obejmują)', 'def description type format isFinite isInt maxValue minValue element shape maxDate minDate'),
  ],
};

/** Dodatkowe punkty w sekcji README: rzeczy spoza samych nazw. */
export const UWAGI = {
  axios: ['Pola odpowiedzi i konfiguracji czytane z obiektów samego axiosa (`axios.create().defaults`, przechwytywacze) zostają takie jak w axiosie.'],
  check: ['Pola wyników (`file`, `line`, `message`, `severity`, …) i opcji (`locale`) to dane czytane przez inne narzędzia; polskie nazwy mają eksporty i składowe `PltsProject`.'],
  core: ['Pola opcji i wyników (`jsx`, `parser`, `code`, `map`, `location`) zostają: czytają je wtyczki Vite, webpacka i edytor. Słowa języka opisuje `LANGUAGE_SPEC.md`.'],
  drizzle: ['Metody budowniczych (`src/metody.ts`) nie są mierzone; MySQL nie ma polskich tabel. Klucze konfiguracji (`with`, `target`, `set`) zostają.'],
  express: ['Nie są przetłumaczone ustawienia `app.set(...)` ani opcje `express.json()`, `urlencoded()` i `static()`.'],
  fastify: ['Klucze definicji trasy i schematu JSON (`method`, `url`, `schema`, `handler`) zostają.'],
  hono: ['Opcje konstruktora i middleware zostają po angielsku.'],
  jest: ['Pliki konfiguracji i opcje `jest.config` zostają po angielsku.'],
  lodash: ['Opcje funkcji (`leading`, `trailing`, `maxWait`) oraz metody łańcucha i obiektu `_` nie są przetłumaczone ani mierzone.'],
  nest: ['Metody wymagane przez Nest (`canActivate`, `transform`, `onModuleInit`) i pola dostawców (`provide`, `useClass`) zostają.'],
  next: ['Eksporty, których nazw szuka Next (`GET`, `metadata`, `dynamic`, `generateStaticParams`), muszą zostać po angielsku.'],
  prisma: ['Argumenty zapytań i pola wyników (`where`, `data`, `select`, `include`, `orderBy`) zostają: to typy wygenerowane z Twojego schematu.'],
  react: ['Atrybuty JSX (`onClick`, `className`, `style`) zostają: to DOM, którego oczekuje React.'],
  'react-hook-form': ['Właściwości `Kontroler` i `useKontroler` (`control`, `name`, `rules`) oraz reguły walidacji (`required`, `pattern`) zostają po angielsku.'],
  redis: ['Przetłumaczona jest tylko część poleceń Redis (tabela w `src/index.ts`); pozostałe i ich opcje (`EX`, `NX`) wywołujesz po angielsku. Polecenia nie są mierzone.'],
  'socket-io': ['Dane zdarzeń i opcje klienta `socket.io-client` zostają po angielsku.'],
  supertest: ['Teksty statusów HTTP i błędy sieci zostają po angielsku.'],
  'tanstack-query': ['Polskie klucze opcji i wyników mają `useZapytanie` i `useMutacja`; `useInfiniteQuery`, `useQueries` i `QueryClient` przyjmują opcje po angielsku.'],
  'testing-library': ['Role i opcje zapytań (`"button"`, `name`, `exact`) zostają: pochodzą z ARIA i DOM.'],
  vitest: ['Opcje testów i plik `vitest.config` zostają po angielsku.'],
  zod: ['Parametry schematów (`message`, `error`) i pola `ZodError.issues` zostają po angielsku; same komunikaty są polskie.'],
  zustand: ['Opcje middleware (`name`, `storage`, `partialize`) zostają po angielsku.'],
};

// Publiczne API, które każda paczka-nakładka ma nazwać po polsku.
// `eksporty`: wartości eksportowane przez moduł; `typ`: składowe (metody i pola) typu z modułu.

// `wyrażenie`: składowe typu wyrażenia, np. wyniku `expect(x)`.

// `plik`: wejście paczki (bez `.ts`), do którego `generuj-typy.mjs` dopisuje typy tego modułu.

/** @typedef {{ plik?: string, id: string, moduł: string, typ?: string, wyrażenie?: string, pomiń?: RegExp, tylkoFunkcje?: boolean, typy?: boolean, globalne?: 'typy'|'wartości'|'składowe', szczegóły?: boolean, tylkoSkładowe?: boolean }} Powierzchnia */

const e = (moduł, dodatkowe = {}) => ({ id: moduł, moduł, ...dodatkowe });
const t = (moduł, typ, dodatkowe = {}) => ({ id: typ, moduł, typ, ...dodatkowe });

/** Metody budowniczych drizzle. */
function budowniczowieDrizzle() {
  const wspólne = 'SQLiteSelectBuilder SQLiteSelectBase SQLiteInsertBuilder SQLiteInsertBase SQLiteUpdateBuilder SQLiteUpdateBase SQLiteDeleteBase BaseSQLiteDatabase SQLiteTransaction SQLitePreparedQuery SQLiteColumnBuilder QueryBuilder IndexBuilder IndexBuilderOn ForeignKeyBuilder UniqueConstraintBuilder UniqueOnConstraintBuilder ViewBuilder ManualViewBuilder';
  const pg = 'PgSelectBuilder PgSelectBase PgInsertBuilder PgInsertBase PgUpdateBuilder PgUpdateBase PgDeleteBase PgDatabase PgTransaction PgPreparedQuery PgColumnBuilder PgTimestampBuilder PgUUIDBuilder PgIntegerBuilder PgRefreshMaterializedView QueryBuilder IndexBuilder IndexBuilderOn ForeignKeyBuilder UniqueConstraintBuilder UniqueOnConstraintBuilder ViewBuilder ManualViewBuilder MaterializedViewBuilder ManualMaterializedViewBuilder';
  const grupa = (moduł, typy) => typy.split(' ').map((typ) => ({ id: `${moduł.split('/')[1]} ${typ}`, moduł, typ, tylkoSkładowe: true }));
  const mysql = 'MySqlSelectBuilder MySqlSelectBase MySqlInsertBuilder MySqlInsertBase MySqlUpdateBuilder MySqlUpdateBase MySqlDeleteBase MySqlDatabase MySqlTransaction MySqlPreparedQuery MySqlColumnBuilder MySqlColumnBuilderWithAutoIncrement MySqlTimestampBuilder MySqlDateTimeBuilder QueryBuilder IndexBuilder IndexBuilderOn ForeignKeyBuilder UniqueConstraintBuilder UniqueOnConstraintBuilder ViewBuilder ManualViewBuilder';
  return [...grupa('drizzle-orm/sqlite-core', wspólne), ...grupa('drizzle-orm/pg-core', pg), ...grupa('drizzle-orm/mysql-core', mysql)];
}

/** Polecenia Redis wielkimi literami; `LOLWUT` nie ma zapisu camelCase, więc jest liczone. */
const POLECENIA_REDIS = /^(?!LOLWUT$)[A-Z0-9_-]+$/;

/** @type {Record<string, Powierzchnia[]>} */
export const POWIERZCHNIE = {
  axios: [e('axios'), t('axios', 'AxiosInstance'), t('axios', 'AxiosRequestConfig'), t('axios', 'AxiosResponse'), t('axios', 'AxiosError')],
  check: [
    { id: '@polishts/check', moduł: '@polishts/check', własna: true, polskie: 'ustawJęzykDiagnostyki' },
    { id: 'PltsProject', moduł: '@polishts/check', typ: 'PltsProject', własna: true, polskie: 'katalog plikKonfiguracji' },
    { id: 'Mapping', moduł: '@polishts/check', typ: 'Mapping', własna: true },
    { id: 'flagi pltsc', lista: '--help --project --watch --locale --noEmit', tabele: ['FLAGI'] },
  ],
  commander: [e('commander'), t('commander', 'Command'), t('commander', 'Option'), t('commander', 'Argument')],
  'date-fns': [e('date-fns'), t('date-fns', 'Duration')],
  core: [
    { id: '@polishts/core', moduł: '@polishts/core', własna: true, polskie: 'przetłumaczBłąd przetłumaczKomunikat ATRYBUTY czyElementWbudowany Atrybuty AdapterParsera' },
    // `--tsx` to nazwa formatu, więc brzmi tak samo po polsku.
    { id: 'flagi plts', lista: '--help --out --print --project --watch --stdin', tabele: ['FLAGI'] },
  ],
  'create-polishts': [{ id: 'flagi create-polishts', lista: '--help --local', tabele: ['FLAGI'] }],
  drizzle: [e('drizzle-orm'), ...budowniczowieDrizzle(),
    // Funkcje, klasy i typy z modułów dialektów; każdy dialekt ma polskie nazwy w swoim wejściu.
    e('drizzle-orm/sqlite-core', { plik: 'sqlite' }), e('drizzle-orm/pg-core', { plik: 'pg' }), e('drizzle-orm/mysql-core', { plik: 'mysql' }),
  ],
  express: [e('express'), t('express', 'Application'), t('express', 'Request'), t('express', 'Response'), t('express', 'Router')],
  fastify: [t('fastify', 'FastifyInstance'), t('fastify', 'FastifyRequest'), t('fastify', 'FastifyReply')],
  hono: [
    t('hono', 'Hono'), t('hono', 'Context'), t('hono', 'HonoRequest'),
    ...['basic-auth', 'bearer-auth', 'body-limit', 'cache', 'combine', 'compress', 'context-storage', 'cors', 'csrf', 'etag', 'ip-restriction', 'jwk', 'jwt', 'language',
      'logger', 'method-not-allowed', 'method-override', 'powered-by', 'pretty-json', 'request-id', 'secure-headers', 'timeout', 'timing', 'trailing-slash'].map((m) => e(`hono/${m}`)),
  ],
  jest: [
    { id: 'expect()', moduł: '@jest/globals', wyrażenie: "expect('a')" },
    { id: 'jest.fn()', moduł: '@jest/globals', wyrażenie: 'jest.fn()' },
    { id: 'jest', moduł: '@jest/globals', wyrażenie: 'jest' },
    e('@jest/globals'),
    t('jest', 'Config', { tylkoSkładowe: true }),
  ],
  lodash: [e('lodash-es'), { id: 'łańcuch', moduł: 'lodash-es', wyrażenie: 'chain([1])' }, { id: 'obiekt _', moduł: 'lodash', typ: 'LoDashStatic', tylkoSkładowe: true }],
  // Składowe klas `@nestjs/core` liczy powierzchnia `opcje i wyniki`; statyczne metody i `NestFactory` mają własne.
  nest: [e('@nestjs/common'), t('@nestjs/common', 'INestApplication'), e('@nestjs/core'),
    ...'NestFactory ContextIdFactory Reflector RouterModule DiscoveryService'.split(' ')
      .map((nazwa) => ({ id: `${nazwa} (obiekt)`, moduł: '@nestjs/core', wyrażenie: nazwa })),
    // Konteksty i `CallHandler` to interfejsy z `@nestjs/common`, których nie widać wśród eksportów wartości.
    { id: 'kontekst wywołania', lista: 'switchToHttp switchToRpc switchToWs getArgs getArgByIndex getType getClass getHandler getRequest getResponse getNext getData getContext getClient getPattern handle' },
  ],
  next: [e('next/navigation'), e('next/server')],
  prisma: [
    { id: 'Operation', moduł: '@prisma/client/runtime/library', typ: 'Operation', literały: true },
    // Lista z dokumentacji: typy klienta powstają dopiero po `prisma generate`.
    { id: 'PrismaClient', lista: '$connect $disconnect $transaction $on $extends $use $queryRawTyped' },
    { id: 'błędy', lista: 'PrismaClientKnownRequestError PrismaClientUnknownRequestError PrismaClientRustPanicError PrismaClientInitializationError PrismaClientValidationError', tabele: ['adnotacja'] },
    // Też z dokumentacji: typy argumentów powstają ze schematu.
    { id: 'argumenty zapytań', lista: 'where data select include omit orderBy take skip cursor distinct create update by having _count _sum _avg _min _max _all _relevance skipDuplicates relationLoadStrategy AND OR NOT equals in notIn lt lte gt gte contains startsWith endsWith mode not search path string_contains string_starts_with string_ends_with array_contains array_starts_with array_ends_with some every none is isNot has hasEvery hasSome isEmpty set increment decrement multiply divide push createMany connect connectOrCreate disconnect delete deleteMany updateMany upsert sort nulls fields' },
    { id: 'opcje i pola klienta', lista: 'count maxWait timeout isolationLevel query params duration target timestamp message code meta clientVersion errorCode' },
  ],
  react: [e('react'), e('react-dom'), e('react-dom/client')],
  'react-hook-form': [e('react-hook-form'), t('react-hook-form', 'UseFormReturn'), t('react-hook-form', 'UseFieldArrayReturn'), t('react-hook-form', 'FormState')],
  'react-router': [e('react-router')],
  // Klient z poleceniami, transakcja i moduły. Zapis wielkimi literami (`HSET`) to nazwa z protokołu
  // Redis; ta sama metoda w camelCase jest mierzona.
  redis: [
    e('redis'),
    ...['', '.multi()', '.json', '.ft', '.ts', '.bf', '.cf', '.cms', '.topK', '.tDigest'].map((dalej) => (
      { id: dalej ? `redis createClient()${dalej}` : 'klient redis', moduł: 'redis', wyrażenie: `createClient()${dalej}`, pomiń: POLECENIA_REDIS }
    )),
    // Klucze obiektów opcji poleceń (z typów node-redis) i opcje gniazda.
    { id: 'opcje poleceń', lista: 'ABSTTL ADDSCORES AGGREGATE AGGREGATION ALGORITHM ALIGN ALPHA ANY APPLY AS AUTH BCAST BETA BLOCK BLOCK_SIZE BUCKETSIZE BUCKETTIMESTAMP BY CAPACITY CAS CASESENSITIVE CH CHUNK_SIZE CLAIM COMBINE COMPRESSION CONSTANT CONSTRUCTION_WINDOW_SIZE COORD_SYSTEM COPY COUNT CPU DB DD DIALECT DIM DIRECTION DISTANCE DISTANCE_METRIC DUPLICATE_POLICY DURATION EF EF_CONSTRUCTION EF_RUNTIME EMPTY ENCODING ENTRIESADDED ENTRIESREAD EPSILON ERROR EX EXAT EXPANDER EXPANSION FIELDS FILTER FILTER-EF FILTERBY FILTER_BY_TS FILTER_BY_VALUE FORCE FRAGS FREQ FUZZY GET GRAPH_MAX_DEGREE GROUPBY GT HIGHLIGHT ID IDLE IDLETIME IDMP IDMPAUTO IDMP_DURATION IDMP_MAXSIZE IGNORE INCR INDEXEMPTY INDEXMISSING INFIELDS INITIAL_CAP INKEYS INORDER K KEEPTTL LABELS LANGUAGE LANGUAGE_FIELD LASTID LATEST LEN LIBRARYNAME LIMIT LIMITED LOAD LT M MATCH MAX MAXDELETEDID MAXIDLE MAXITERATIONS MAXLEN MAXTEXTFIELDS METRICS MINMATCHLEN MKSTREAM NET NOACK NOCREATE NOFIELDS NOFREQS NOHL NOINDEX NOLOOP NONSCALING NOOFFSETS NOSORT NOSTEM NOSTOPWORDS NOTHREAD NX ON ON_DUPLICATE OPTIN OPTOUT OVERRIDE PARAMS PAYLOAD PERSIST PHONETIC PREFIX PX PXAT QUANT RADIUS RANK REDIRECT REDUCE REPLACE RETENTION RETRYCOUNT RETURN REV SAMPLE SAMPLES SCHEDULE SCORE SCORER SCORE_FIELD SEARCH SEARCH_WINDOW_SIZE SELECTED_LABELS SEPARATOR SETATTR SETNAME SKIPINITIALSCAN SLOP SLOTS SORT SORTABLE SORTBY STEPS STOPWORDS STOREDIST SUMMARIZE TAGS TEMPORARY TERMS TIME TIMEOUT TIMESTAMP TRAINING_THRESHOLD TRIM TRUTH TYPE UNCOMPRESSED VERBATIM VSIM WEIGHT WINDOW WITHSUFFIXTRIE XX YIELD_SCORE_AS address arguments behavior close comparison condition consumer count cursor decay depth dictionary direction encoding end expiration expression field fields filter from height id identifier iid increment incrementBy index item key keys label latitude limit localAddress longitude matchValue max maxAge maxTimeDiff maxValDiff member method min mode name offset open operation password path pid policy properties property protover quantile query radius range sampleSize score size skipMe slots start stop strategy strategyModifier threshold timeBucket timestamp type unit username value vector weight width' },
    { id: 'opcje gniazda', lista: 'host port path connectTimeout socketTimeout noDelay keepAlive keepAliveInitialDelay reconnectStrategy tls ca cert key passphrase rejectUnauthorized servername' },
  ],
  'socket-io': [t('socket.io', 'Server'), t('socket.io', 'Namespace'), t('socket.io', 'Socket'), t('socket.io', 'BroadcastOperator'),
    e('socket.io-client'), t('socket.io-client', 'Socket', { id: 'klient Socket' }), t('socket.io-client', 'Manager', { id: 'klient Manager' })],
  supertest: [t('supertest', 'Test')],
  'tanstack-query': [e('@tanstack/react-query'), t('@tanstack/react-query', 'QueryClient')],
  'testing-library': [e('@testing-library/react')],
  vitest: [t('vitest', 'Assertion'), t('vitest', 'MockInstance'), t('vitest', 'VitestUtils'), e('vitest'), t('vitest/node', 'InlineConfig', { tylkoSkładowe: true })],
  // `schemat.*` to przestrzeń nazw: polska nazwa budowniczego stoi w niej, nie w eksportach.
  zod: [{ ...e('zod'), tabele: ['schemat'] }, t('zod', 'ZodType'), t('zod', 'ZodString'), t('zod', 'ZodNumber'), t('zod', 'ZodArray'), t('zod', 'ZodObject'), t('zod', 'ZodDate')],
  zustand: [e('zustand'), e('zustand/middleware'), t('zustand', 'StoreApi')],
  // Wszystko globalne z lib.es, lib.dom i @types/node (patrz tools/lib-globalne.mjs).
  wbudowane: [
    { id: 'globalne typy', globalne: 'typy' },
    { id: 'globalne zmienne', globalne: 'wartości' },
    { id: 'składowe obiektów', globalne: 'składowe' },
    { id: 'nazwy zdarzeń DOM', zdarzenia: true, tabele: ['ZDARZENIA_DOM'] },
    { id: 'pola słowników i wyników', kształty: true },
    // Klasy modułów `node:tty` i `node:net` (m.in. `process.stdout`), których nie ma wśród nazw globalnych.
    { id: 'klasy tty i net', lista: 'isRaw setRawMode isTTY clearLine clearScreenDown cursorTo moveCursor getColorDepth hasColors getWindowSize columns rows destroySoon write connect setEncoding pause resetAndDestroy resume setTimeout setNoDelay setKeepAlive getTypeOfService setTypeOfService address unref ref autoSelectFamilyAttemptedAddresses bufferSize bytesRead bytesWritten connecting pending destroyed localAddress localPort localFamily readyState remoteAddress remoteFamily remotePort timeout end listen close getConnections maxConnections connections listening' },
  ],
};

/** Tabele, których paczka używa w czasie działania, a które leżą poza jej `src` (ścieżki od `packages/`). */
export const DODATKOWE_ŹRÓDŁA = {
  react: ['core/src/atrybuty.ts'],
  'react-router': ['core/src/atrybuty.ts'],
  'react-hook-form': ['core/src/atrybuty.ts'],
};

// Każdy mierzony moduł ma też po polsku nazwać swoje typy.
for (const powierzchnie of Object.values(POWIERZCHNIE)) {
  for (const moduł of new Set(powierzchnie.flatMap((p) => (p.tylkoSkładowe ? [] : p.moduł ?? [])))) {
    const własna = powierzchnie.find((p) => p.moduł === moduł && p.własna);
    const { plik } = powierzchnie.find((p) => p.moduł === moduł && p.plik) ?? {};
    powierzchnie.push({ id: `typy ${moduł}`, moduł, typy: true, plik, ...(własna ? { własna: true, polskie: własna.polskie } : {}) });
  }
}

// Poza nazwami eksportów: klucze opcji, pola wyników i metody zwracanych obiektów.
const BEZ_SZCZEGÓŁÓW = new Set(['create-polishts', 'wbudowane']);
for (const [paczka, powierzchnie] of Object.entries(POWIERZCHNIE)) {
  if (BEZ_SZCZEGÓŁÓW.has(paczka)) continue;
  for (const moduł of new Set(powierzchnie.flatMap((p) => (p.tylkoSkładowe ? [] : p.moduł ?? [])))) {
    const własna = powierzchnie.find((p) => p.moduł === moduł && p.własna);
    powierzchnie.push({ id: `opcje i wyniki ${moduł}`, moduł, szczegóły: true, ...(własna ? { własna: true } : {}), ...(paczka === 'redis' ? { pomiń: POLECENIA_REDIS } : {}) });
  }
}

/** Paczki, w których nie ma czego mierzyć tym narzędziem, z powodem. */
export const BEZ_POWIERZCHNI = {
  node: 'własne API, od początku po polsku',
  klucze: 'mechanizm kluczy dla innych paczek, własne API po polsku',
  vscode: 'rozszerzenie VS Code bez API dla kodu użytkownika',
};

// Publiczne API, które każda paczka-nakładka ma nazwać po polsku.
// `eksporty`: wartości eksportowane przez moduł; `typ`: składowe (metody i pola) typu z modułu.

// `wyrażenie`: składowe typu wyrażenia, np. wyniku `expect(x)`.

/** @typedef {{ id: string, moduł: string, typ?: string, wyrażenie?: string, pomiń?: RegExp, tylkoFunkcje?: boolean, typy?: boolean, globalne?: 'typy'|'wartości'|'składowe', szczegóły?: boolean, tylkoSkładowe?: boolean }} Powierzchnia */

const e = (moduł, dodatkowe = {}) => ({ id: moduł, moduł, ...dodatkowe });
const t = (moduł, typ, dodatkowe = {}) => ({ id: typ, moduł, typ, ...dodatkowe });

/** Metody budowniczych drizzle; same ich moduły (typy, opcje) nie są mierzone. */
function budowniczowieDrizzle() {
  const wspólne = 'SQLiteSelectBuilder SQLiteSelectBase SQLiteInsertBuilder SQLiteInsertBase SQLiteUpdateBuilder SQLiteUpdateBase SQLiteDeleteBase BaseSQLiteDatabase SQLiteTransaction SQLitePreparedQuery SQLiteColumnBuilder QueryBuilder IndexBuilder IndexBuilderOn ForeignKeyBuilder UniqueConstraintBuilder UniqueOnConstraintBuilder ViewBuilder ManualViewBuilder';
  const pg = 'PgSelectBuilder PgSelectBase PgInsertBuilder PgInsertBase PgUpdateBuilder PgUpdateBase PgDeleteBase PgDatabase PgTransaction PgPreparedQuery PgColumnBuilder PgTimestampBuilder PgUUIDBuilder PgIntegerBuilder PgRefreshMaterializedView QueryBuilder IndexBuilder IndexBuilderOn ForeignKeyBuilder UniqueConstraintBuilder UniqueOnConstraintBuilder ViewBuilder ManualViewBuilder MaterializedViewBuilder ManualMaterializedViewBuilder';
  const grupa = (moduł, typy) => typy.split(' ').map((typ) => ({ id: `${moduł.split('/')[1]} ${typ}`, moduł, typ, tylkoSkładowe: true }));
  return [...grupa('drizzle-orm/sqlite-core', wspólne), ...grupa('drizzle-orm/pg-core', pg)];
}

/** @type {Record<string, Powierzchnia[]>} */
export const POWIERZCHNIE = {
  axios: [e('axios'), t('axios', 'AxiosInstance'), t('axios', 'AxiosRequestConfig'), t('axios', 'AxiosResponse'), t('axios', 'AxiosError')],
  check: [
    { id: '@polishts/check', moduł: '@polishts/check', własna: true, polskie: 'ustawJęzykDiagnostyki' },
    { id: 'PltsProject', moduł: '@polishts/check', typ: 'PltsProject', własna: true, polskie: 'katalog plikKonfiguracji' },
    { id: 'flagi pltsc', lista: '--help --project --watch --locale --noEmit', tabele: ['FLAGI'] },
  ],
  commander: [e('commander'), t('commander', 'Command'), t('commander', 'Option'), t('commander', 'Argument')],
  'date-fns': [e('date-fns'), t('date-fns', 'Duration')],
  core: [
    { id: '@polishts/core', moduł: '@polishts/core', własna: true, polskie: 'przetłumaczBłąd przetłumaczKomunikat ATRYBUTY czyElementWbudowany Atrybuty' },
    // `--tsx` to nazwa formatu, więc brzmi tak samo po polsku.
    { id: 'flagi plts', lista: '--help --out --print --project --watch --stdin', tabele: ['FLAGI'] },
  ],
  'create-polishts': [{ id: 'flagi create-polishts', lista: '--help --local', tabele: ['FLAGI'] }],
  drizzle: [e('drizzle-orm', { tylkoFunkcje: true }), ...budowniczowieDrizzle()],
  express: [e('express'), t('express', 'Application'), t('express', 'Request'), t('express', 'Response'), t('express', 'Router')],
  fastify: [t('fastify', 'FastifyInstance'), t('fastify', 'FastifyRequest'), t('fastify', 'FastifyReply')],
  hono: [t('hono', 'Hono'), t('hono', 'Context'), t('hono', 'HonoRequest')],
  jest: [
    { id: 'expect()', moduł: '@jest/globals', wyrażenie: "expect('a')" },
    { id: 'jest.fn()', moduł: '@jest/globals', wyrażenie: 'jest.fn()' },
    { id: 'jest', moduł: '@jest/globals', wyrażenie: 'jest' },
    e('@jest/globals'),
  ],
  lodash: [e('lodash-es'), { id: 'łańcuch', moduł: 'lodash-es', wyrażenie: 'chain([1])' }],
  nest: [e('@nestjs/common'), t('@nestjs/common', 'INestApplication')],
  next: [e('next/navigation'), e('next/server')],
  prisma: [
    { id: 'Operation', moduł: '@prisma/client/runtime/library', typ: 'Operation', literały: true },
    // Lista z dokumentacji: typy klienta powstają dopiero po `prisma generate`.
    { id: 'PrismaClient', lista: '$connect $disconnect $transaction $on $extends $use $queryRawTyped' },
    { id: 'błędy', lista: 'PrismaClientKnownRequestError PrismaClientUnknownRequestError PrismaClientRustPanicError PrismaClientInitializationError PrismaClientValidationError', tabele: ['adnotacja'] },
  ],
  react: [e('react'), e('react-dom'), e('react-dom/client')],
  'react-hook-form': [e('react-hook-form'), t('react-hook-form', 'UseFormReturn'), t('react-hook-form', 'UseFieldArrayReturn'), t('react-hook-form', 'FormState')],
  'react-router': [e('react-router')],
  // Klient z poleceniami, transakcja i moduły. Zapis wielkimi literami (`HSET`) to nazwa z protokołu
  // Redis; ta sama metoda w camelCase jest mierzona.
  redis: [
    e('redis'),
    ...['', '.multi()', '.json', '.ft', '.ts', '.bf', '.cf', '.cms', '.topK', '.tDigest'].map((dalej) => (
      { id: dalej ? `redis createClient()${dalej}` : 'klient redis', moduł: 'redis', wyrażenie: `createClient()${dalej}`, pomiń: /^[A-Z0-9_-]+$/ }
    )),
  ],
  'socket-io': [t('socket.io', 'Server'), t('socket.io', 'Namespace'), t('socket.io', 'Socket'), t('socket.io', 'BroadcastOperator')],
  supertest: [t('supertest', 'Test')],
  'tanstack-query': [e('@tanstack/react-query'), t('@tanstack/react-query', 'QueryClient')],
  'testing-library': [e('@testing-library/react')],
  vitest: [t('vitest', 'Assertion'), t('vitest', 'MockInstance'), t('vitest', 'VitestUtils'), e('vitest')],
  // `schemat.*` to przestrzeń nazw: polska nazwa budowniczego stoi w niej, nie w eksportach.
  zod: [{ ...e('zod'), tabele: ['schemat'] }, t('zod', 'ZodType'), t('zod', 'ZodString'), t('zod', 'ZodNumber'), t('zod', 'ZodArray'), t('zod', 'ZodObject'), t('zod', 'ZodDate')],
  zustand: [e('zustand'), e('zustand/middleware'), t('zustand', 'StoreApi')],
  // Wszystko globalne z lib.es, lib.dom i @types/node (patrz tools/lib-globalne.mjs).
  wbudowane: [
    { id: 'globalne typy', globalne: 'typy' },
    { id: 'globalne zmienne', globalne: 'wartości' },
    { id: 'składowe obiektów', globalne: 'składowe' },
  ],
};

/** Tabele, których paczka używa w czasie działania, a które leżą poza jej `src` (ścieżki od `packages/`). */
export const DODATKOWE_ŹRÓDŁA = {
  react: ['core/src/atrybuty.ts'],
  'react-router': ['core/src/atrybuty.ts'],
};

// Każdy mierzony moduł ma też po polsku nazwać swoje typy.
for (const powierzchnie of Object.values(POWIERZCHNIE)) {
  for (const moduł of new Set(powierzchnie.flatMap((p) => (p.tylkoSkładowe ? [] : p.moduł ?? [])))) {
    const własna = powierzchnie.find((p) => p.moduł === moduł && p.własna);
    powierzchnie.push({ id: `typy ${moduł}`, moduł, typy: true, ...(własna ? { własna: true, polskie: własna.polskie } : {}) });
  }
}

// Poza nazwami eksportów: klucze opcji, pola wyników i metody zwracanych obiektów.
const BEZ_SZCZEGÓŁÓW = new Set(['core', 'check', 'create-polishts', 'wbudowane']);
for (const [paczka, powierzchnie] of Object.entries(POWIERZCHNIE)) {
  if (BEZ_SZCZEGÓŁÓW.has(paczka)) continue;
  for (const moduł of new Set(powierzchnie.flatMap((p) => (p.tylkoSkładowe ? [] : p.moduł ?? [])))) {
    powierzchnie.push({ id: `opcje i wyniki ${moduł}`, moduł, szczegóły: true });
  }
}

/** Paczki, w których nie ma czego mierzyć tym narzędziem, z powodem. */
export const BEZ_POWIERZCHNI = {
  node: 'własne API, od początku po polsku',
  klucze: 'mechanizm kluczy dla innych paczek, własne API po polsku',
  vscode: 'rozszerzenie VS Code bez API dla kodu użytkownika',
};

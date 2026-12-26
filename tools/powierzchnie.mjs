// Publiczne API, które każda paczka-nakładka ma nazwać po polsku.
// `eksporty`: wartości eksportowane przez moduł; `typ`: składowe (metody i pola) typu z modułu.

// `wyrażenie`: składowe typu wyrażenia, np. wyniku `expect(x)`.

/** @typedef {{ id: string, moduł: string, typ?: string, wyrażenie?: string, pomiń?: RegExp, tylkoFunkcje?: boolean, typy?: boolean, globalne?: 'typy'|'wartości'|'składowe', szczegóły?: boolean }} Powierzchnia */

const e = (moduł, dodatkowe = {}) => ({ id: moduł, moduł, ...dodatkowe });
const t = (moduł, typ, dodatkowe = {}) => ({ id: typ, moduł, typ, ...dodatkowe });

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
    { id: '@polishts/core', moduł: '@polishts/core', własna: true, polskie: 'przetłumaczBłąd przetłumaczKomunikat' },
    // `--tsx` to nazwa formatu, więc brzmi tak samo po polsku.
    { id: 'flagi plts', lista: '--help --out --print --project --watch --stdin', tabele: ['FLAGI'] },
  ],
  'create-polishts': [{ id: 'flagi create-polishts', lista: '--help --local', tabele: ['FLAGI'] }],
  drizzle: [e('drizzle-orm', { tylkoFunkcje: true })],
  express: [e('express'), t('express', 'Application'), t('express', 'Request'), t('express', 'Response'), t('express', 'Router')],
  fastify: [t('fastify', 'FastifyInstance'), t('fastify', 'FastifyRequest'), t('fastify', 'FastifyReply')],
  hono: [t('hono', 'Hono'), t('hono', 'Context'), t('hono', 'HonoRequest')],
  jest: [
    { id: 'expect()', moduł: '@jest/globals', wyrażenie: "expect('a')" },
    { id: 'jest.fn()', moduł: '@jest/globals', wyrażenie: 'jest.fn()' },
    { id: 'jest', moduł: '@jest/globals', wyrażenie: 'jest' },
    e('@jest/globals'),
  ],
  lodash: [e('lodash-es')],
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
  redis: [e('redis')],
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

// Każdy mierzony moduł ma też po polsku nazwać swoje typy.
for (const powierzchnie of Object.values(POWIERZCHNIE)) {
  for (const moduł of new Set(powierzchnie.flatMap((p) => p.moduł ?? []))) {
    const własna = powierzchnie.some((p) => p.moduł === moduł && p.własna);
    powierzchnie.push({ id: `typy ${moduł}`, moduł, typy: true, ...(własna ? { własna } : {}) });
  }
}

// Poza nazwami eksportów: klucze opcji, pola wyników i metody zwracanych obiektów.
const BEZ_SZCZEGÓŁÓW = new Set(['core', 'check', 'create-polishts', 'wbudowane']);
for (const [paczka, powierzchnie] of Object.entries(POWIERZCHNIE)) {
  if (BEZ_SZCZEGÓŁÓW.has(paczka)) continue;
  for (const moduł of new Set(powierzchnie.flatMap((p) => p.moduł ?? []))) {
    powierzchnie.push({ id: `opcje i wyniki ${moduł}`, moduł, szczegóły: true });
  }
}

/** Paczki, w których nie ma czego mierzyć tym narzędziem, z powodem. */
export const BEZ_POWIERZCHNI = {
  node: 'własne API, od początku po polsku',
  klucze: 'mechanizm kluczy dla innych paczek, własne API po polsku',
  vscode: 'rozszerzenie VS Code bez API dla kodu użytkownika',
};

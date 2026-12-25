// Publiczne API, które każda paczka-nakładka ma nazwać po polsku.
// `eksporty`: wartości eksportowane przez moduł; `typ`: składowe (metody i pola) typu z modułu.

// `wyrażenie`: składowe typu wyrażenia, np. wyniku `expect(x)`.

/** @typedef {{ id: string, moduł: string, typ?: string, wyrażenie?: string, pomiń?: RegExp, tylkoFunkcje?: boolean }} Powierzchnia */

const e = (moduł, dodatkowe = {}) => ({ id: moduł, moduł, ...dodatkowe });
const t = (moduł, typ, dodatkowe = {}) => ({ id: typ, moduł, typ, ...dodatkowe });

/** @type {Record<string, Powierzchnia[]>} */
export const POWIERZCHNIE = {
  axios: [e('axios'), t('axios', 'AxiosInstance'), t('axios', 'AxiosRequestConfig'), t('axios', 'AxiosResponse'), t('axios', 'AxiosError')],
  commander: [e('commander'), t('commander', 'Command'), t('commander', 'Option'), t('commander', 'Argument')],
  'date-fns': [e('date-fns'), t('date-fns', 'Duration')],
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
  react: [e('react'), e('react-dom'), e('react-dom/client')],
  'react-hook-form': [e('react-hook-form'), t('react-hook-form', 'UseFormReturn'), t('react-hook-form', 'UseFieldArrayReturn'), t('react-hook-form', 'FormState')],
  'react-router': [e('react-router')],
  redis: [e('redis')],
  'socket-io': [t('socket.io', 'Server'), t('socket.io', 'Namespace'), t('socket.io', 'Socket'), t('socket.io', 'BroadcastOperator')],
  supertest: [t('supertest', 'Test')],
  'tanstack-query': [e('@tanstack/react-query'), t('@tanstack/react-query', 'QueryClient')],
  'testing-library': [e('@testing-library/react')],
  vitest: [t('vitest', 'Assertion'), t('vitest', 'MockInstance'), t('vitest', 'VitestUtils'), e('vitest')],
  zod: [e('zod'), t('zod', 'ZodType'), t('zod', 'ZodString'), t('zod', 'ZodNumber'), t('zod', 'ZodArray'), t('zod', 'ZodObject'), t('zod', 'ZodDate')],
  zustand: [e('zustand'), e('zustand/middleware'), t('zustand', 'StoreApi')],
};

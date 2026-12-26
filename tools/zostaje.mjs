// Nazwy publicznego API, które zostają po angielsku, z powodem.
// Z tych list `tools/pokrycie.mjs --readme` składa sekcje w README paczek.
// Dopuszczalne są tylko poniższe powody; własny wybór nie jest powodem.

const TO_SAMO = 'to samo słowo lub skrót po polsku';
const FORMATY = 'nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…)';
const PROTOKÓŁ = 'wymaga tego protokół języka (Promise, `toJSON`)';
const NIE_MA = 'nazwy nie ma ani w czasie działania, ani w typach';

const z = (powód, nazwy) => ({ powód, nazwy: nazwy.split(/\s+/).filter(Boolean) });

export const ZOSTAJE = {
  axios: [z(TO_SAMO, 'adapter transport status'), z(PROTOKÓŁ, 'toJSON')],
  commander: [z(TO_SAMO, 'argument')],
  drizzle: [z(TO_SAMO, 'sql')],
  express: [z(TO_SAMO, 'host ip status'), z(FORMATY, 'jsonp xhr')],
  fastify: [z(TO_SAMO, 'host id ip port'), z(PROTOKÓŁ, 'then')],
  hono: [z(FORMATY, 'html json blob')],
  prisma: [z(`${NIE_MA} (middleware usunięty z Prismy; użyj \`rozszerz\`)`, '$use')],
  react: [z(TO_SAMO, 'Fragment Profiler')],
  redis: [z(FORMATY, 'OpenTelemetry')],
  'socket-io': [z(TO_SAMO, 'adapter id')],
  supertest: [z(TO_SAMO, 'agent'), z(FORMATY, 'http2 pfx'), z(PROTOKÓŁ, 'then catch finally toJSON')],
  zod: [
    z(TO_SAMO, 'element emoji format symbol'),
    z(FORMATY, 'base64 base64url cidrv4 cidrv6 cuid cuid2 e164 guid hex iban ipv4 ipv6 iso json jwt ksuid mac nanoid ulid uuid uuidv4 uuidv6 uuidv7 xid'),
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

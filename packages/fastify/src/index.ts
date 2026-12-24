/** Fastify z polskimi nazwami. Pod spodem zwykły Fastify: te same typy, schematy i wtyczki. */
import fastify, {
  type ContextConfigDefault,
  type FastifyBaseLogger,
  type FastifyInstance,
  type FastifySchema,
  type FastifyTypeProvider,
  type FastifyTypeProviderDefault,
  type RawReplyDefaultExpression,
  type RawRequestDefaultExpression,
  type RawServerBase,
  type RawServerDefault,
  type RouteGenericInterface,
} from 'fastify';
import type {
  FastifyReplyType,
  FastifyRequestType,
  ResolveFastifyReplyType,
  ResolveFastifyRequestType,
} from 'fastify/types/type-provider.js';

declare module 'fastify' {
  interface FastifyInstance<
    RawServer extends RawServerBase = RawServerDefault,
    RawRequest extends RawRequestDefaultExpression<RawServer> = RawRequestDefaultExpression<RawServer>,
    RawReply extends RawReplyDefaultExpression<RawServer> = RawReplyDefaultExpression<RawServer>,
    Logger extends FastifyBaseLogger = FastifyBaseLogger,
    TypeProvider extends FastifyTypeProvider = FastifyTypeProviderDefault,
  > {
    /** GET */
    pobierz: this['get'];
    /** POST */
    dodaj: this['post'];
    /** PUT */
    zastąp: this['put'];
    /** PATCH */
    popraw: this['patch'];
    /** DELETE */
    skasuj: this['delete'];
    wszystkie: this['all'];
    trasa: this['route'];
    zarejestruj: this['register'];
    nasłuchuj: this['listen'];
    zamknij: this['close'];
    gotowy: this['ready'];
    wstrzyknij: this['inject'];
    dodajHak: this['addHook'];
    dodajSchemat: this['addSchema'];
    ozdób: this['decorate'];
    ozdóbŻądanie: this['decorateRequest'];
    ozdóbOdpowiedź: this['decorateReply'];
    ustawObsługęBłędów: this['setErrorHandler'];
    ustawObsługęNieznalezionych: this['setNotFoundHandler'];
    readonly dziennik: this['log'];
  }

  interface FastifyRequest<
    RouteGeneric extends RouteGenericInterface = RouteGenericInterface,
    RawServer extends RawServerBase = RawServerDefault,
    RawRequest extends RawRequestDefaultExpression<RawServer> = RawRequestDefaultExpression<RawServer>,
    SchemaCompiler extends FastifySchema = FastifySchema,
    TypeProvider extends FastifyTypeProvider = FastifyTypeProviderDefault,
    ContextConfig = ContextConfigDefault,
    Logger extends FastifyBaseLogger = FastifyBaseLogger,
    RequestType extends FastifyRequestType = ResolveFastifyRequestType<TypeProvider, SchemaCompiler, RouteGeneric>,
  > {
    readonly treść: this['body'];
    readonly parametry: this['params'];
    readonly zapytanie: this['query'];
    readonly nagłówki: this['headers'];
    readonly metoda: this['method'];
    /** Ścieżka razem z zapytaniem, jak `request.url`. */
    readonly adres: this['url'];
    readonly dziennik: this['log'];
  }

  interface FastifyReply<
    RouteGeneric extends RouteGenericInterface = RouteGenericInterface,
    RawServer extends RawServerBase = RawServerDefault,
    RawRequest extends RawRequestDefaultExpression<RawServer> = RawRequestDefaultExpression<RawServer>,
    RawReply extends RawReplyDefaultExpression<RawServer> = RawReplyDefaultExpression<RawServer>,
    ContextConfig = ContextConfigDefault,
    SchemaCompiler extends FastifySchema = FastifySchema,
    TypeProvider extends FastifyTypeProvider = FastifyTypeProviderDefault,
    ReplyType extends FastifyReplyType = ResolveFastifyReplyType<TypeProvider, SchemaCompiler, RouteGeneric>,
  > {
    wyślij: this['send'];
    kod: this['code'];
    ustawNagłówek: this['header'];
    ustawNagłówki: this['headers'];
    pobierzNagłówek: this['getHeader'];
    maNagłówek: this['hasHeader'];
    skasujNagłówek: this['removeHeader'];
    przekieruj: this['redirect'];
    serializuj: this['serialize'];
    nieZnaleziono: this['callNotFound'];
    readonly wysłano: this['sent'];
  }
}

const SERWER = {
  pobierz: 'get',
  dodaj: 'post',
  zastąp: 'put',
  popraw: 'patch',
  skasuj: 'delete',
  wszystkie: 'all',
  trasa: 'route',
  zarejestruj: 'register',
  nasłuchuj: 'listen',
  zamknij: 'close',
  gotowy: 'ready',
  wstrzyknij: 'inject',
  dodajHak: 'addHook',
  dodajSchemat: 'addSchema',
  ozdób: 'decorate',
  ozdóbŻądanie: 'decorateRequest',
  ozdóbOdpowiedź: 'decorateReply',
  ustawObsługęBłędów: 'setErrorHandler',
  ustawObsługęNieznalezionych: 'setNotFoundHandler',
  dziennik: 'log',
} as const;

const ŻĄDANIE = {
  treść: 'body',
  parametry: 'params',
  zapytanie: 'query',
  nagłówki: 'headers',
  metoda: 'method',
  adres: 'url',
  dziennik: 'log',
} as const;

const ODPOWIEDŹ_METODY = {
  wyślij: 'send',
  kod: 'code',
  ustawNagłówek: 'header',
  ustawNagłówki: 'headers',
  pobierzNagłówek: 'getHeader',
  maNagłówek: 'hasHeader',
  skasujNagłówek: 'removeHeader',
  przekieruj: 'redirect',
  serializuj: 'serialize',
  nieZnaleziono: 'callNotFound',
} as const;

const ODPOWIEDŹ_POLA = { wysłano: 'sent' } as const;

/**
 * Dodaje polskie nazwy do instancji. Instancje potomne (wtyczki) dziedziczą po niej, więc też je mają.
 * Wywołaj przed rejestracją wtyczek; `utwórzSerwer` robi to sam.
 */
export function spolszczSerwer<T>(serwer: T): T {
  const s = serwer as any;
  for (const [polska, angielska] of Object.entries(SERWER)) {
    Object.defineProperty(s, polska, {
      // `this` to instancja, na której czytamy (np. potomna we wtyczce).
      get() {
        return this[angielska];
      },
      configurable: true,
    });
  }
  for (const [polska, angielska] of Object.entries(ŻĄDANIE)) {
    s.decorateRequest(polska, {
      getter(this: any) {
        return this[angielska];
      },
    });
  }
  for (const [polska, angielska] of Object.entries(ODPOWIEDŹ_METODY)) {
    s.decorateReply(polska, function (this: any, ...argumenty: unknown[]) {
      return this[angielska](...argumenty);
    });
  }
  for (const [polska, angielska] of Object.entries(ODPOWIEDŹ_POLA)) {
    s.decorateReply(polska, {
      getter(this: any) {
        return this[angielska];
      },
    });
  }
  return serwer;
}

/** `fastify(opcje)` z polskimi nazwami; przyjmuje te same opcje i typy. */
export const utwórzSerwer: typeof fastify = ((opcje?: any) => spolszczSerwer(fastify(opcje))) as typeof fastify;

export type Serwer = FastifyInstance;
export type {
  FastifyRequest as Żądanie,
  FastifyReply as Odpowiedź,
  FastifyPluginAsync as Wtyczka,
  FastifyPluginCallback as WtyczkaZwrotna,
  FastifyPluginOptions as OpcjeWtyczki,
  FastifyServerOptions as OpcjeSerwera,
  RouteShorthandOptions as OpcjeTrasy,
} from 'fastify';

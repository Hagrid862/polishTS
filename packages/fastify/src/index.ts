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
import type { FastifyServerOptions } from 'fastify';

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
    dodajHak: ((nazwa: keyof typeof HAKI, hak: (...argumenty: any[]) => any) => this) & this['addHook'];
    dodajSchemat: this['addSchema'];
    ozdób: this['decorate'];
    ozdóbŻądanie: this['decorateRequest'];
    ozdóbOdpowiedź: this['decorateReply'];
    ustawObsługęBłędów: this['setErrorHandler'];
    ustawObsługęNieznalezionych: this['setNotFoundHandler'];
    readonly dziennik: this['log'];
    dodajStrategięOgraniczeń: this['addConstraintStrategy'];
    dodajParserTypuTreści: this['addContentTypeParser'];
    dodajMetodęHttp: this['addHttpMethod'];
    adresy: this['addresses'];
    po: this['after'];
    fabrykaDziennikówPotomnych: this['childLoggerFactory'];
    kopiuj: this['copy'];
    domyślnyParserTekstu: this['defaultTextParser'];
    obsługaBłędów: this['errorHandler'];
    znajdźTrasę: this['findRoute'];
    pobierzDekorator: this['getDecorator'];
    pobierzDomyślnyParserJson: this['getDefaultJsonParser'];
    pobierzSchemat: this['getSchema'];
    pobierzSchematy: this['getSchemas'];
    maStrategięOgraniczeń: this['hasConstraintStrategy'];
    maParserTypuTreści: this['hasContentTypeParser'];
    maDekorator: this['hasDecorator'];
    maWtyczkę: this['hasPlugin'];
    maDekoratorOdpowiedzi: this['hasReplyDecorator'];
    maDekoratorŻądania: this['hasRequestDecorator'];
    maTrasę: this['hasRoute'];
    pobierzNagłówki: this['head'];
    konfiguracjaPoczątkowa: this['initialConfig'];
    adresNasłuchiwania: this['listeningOrigin'];
    zablokuj: this['lock'];
    utwórzKalendarz: this['mkcalendar'];
    utwórzKolekcję: this['mkcol'];
    przenieśZasób: this['move'];
    opcje: this['options'];
    nazwaWtyczki: this['pluginName'];
    przedrostek: this['prefix'];
    wypiszWtyczki: this['printPlugins'];
    wypiszTrasy: this['printRoutes'];
    pobierzWłaściwości: this['propfind'];
    poprawWłaściwości: this['proppatch'];
    skasujWszystkieParsery: this['removeAllContentTypeParsers'];
    skasujParserTypuTreści: this['removeContentTypeParser'];
    raportuj: this['report'];
    trasowanie: this['routing'];
    wyszukaj: this['search'];
    kompilatorSerializacji: this['serializerCompiler'];
    serwerHttp: this['server'];
    ustawFabrykęDziennikówPotomnych: this['setChildLoggerFactory'];
    ustawGeneratorIdentyfikatorów: this['setGenReqId'];
    ustawSerializacjęOdpowiedzi: this['setReplySerializer'];
    ustawKontrolerSchematów: this['setSchemaController'];
    ustawFormatowanieBłędówSchematu: this['setSchemaErrorFormatter'];
    ustawKompilatorSerializacji: this['setSerializerCompiler'];
    ustawKompilatorWalidacji: this['setValidatorCompiler'];
    obsługiwaneMetody: this['supportedMethods'];
    śledź: this['trace'];
    odblokuj: this['unlock'];
    kompilatorWalidacji: this['validatorCompiler'];
    wersja: this['version'];
    zDostawcąTypów: this['withTypeProvider'];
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
    skompilujSchematWalidacji: this['compileValidationSchema'];
    pobierzDekorator: this['getDecorator'];
    pobierzFunkcjęWalidacji: this['getValidationFunction'];
    nazwaHosta: this['hostname'];
    adresyIp: this['ips'];
    czy404: this['is404'];
    typNośnika: this['mediaType'];
    pierwotnyAdres: this['originalUrl'];
    protokół: this['protocol'];
    surowe: this['raw'];
    żądanieNode: this['req'];
    opcjeTrasy: this['routeOptions'];
    serwerHttp: this['server'];
    ustawDekorator: this['setDecorator'];
    sygnał: this['signal'];
    gniazdo: this['socket'];
    walidujWejście: this['validateInput'];
    błądWalidacji: this['validationError'];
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
    skompilujSchematSerializacji: this['compileSerializationSchema'];
    pobierzDekorator: this['getDecorator'];
    pobierzNagłówki: this['getHeaders'];
    pobierzFunkcjęSerializacji: this['getSerializationFunction'];
    maNagłówekKońcowy: this['hasTrailer'];
    przejmij: this['hijack'];
    skasujNagłówekKońcowy: this['removeTrailer'];
    serializujWejście: this['serializeInput'];
    ustawSerializator: this['serializer'];
    ustawStatus: this['status'];
    ustawNagłówekKońcowy: this['trailer'];
    ustawTyp: this['type'];
    wyślijWczesneWskazówki: this['writeEarlyHints'];
    czasTrwania: this['elapsedTime'];
    surowe: this['raw'];
    żądanie: this['request'];
    opcjeTrasy: this['routeOptions'];
    serwerHttp: this['server'];
    kodStatusu: this['statusCode'];
  }
}

/** Polskie nazwy haków cyklu życia dla `dodajHak`. */
const HAKI = {
  przyŻądaniu: 'onRequest',
  przedParsowaniem: 'preParsing',
  przedWalidacją: 'preValidation',
  przedObsługą: 'preHandler',
  przedSerializacją: 'preSerialization',
  przyBłędzie: 'onError',
  przyWysyłaniu: 'onSend',
  poOdpowiedzi: 'onResponse',
  poLimicieCzasu: 'onTimeout',
  poPrzerwaniuŻądania: 'onRequestAbort',
  przyGotowości: 'onReady',
  przyNasłuchiwaniu: 'onListen',
  przedZamknięciem: 'preClose',
  przyZamknięciu: 'onClose',
  przyTrasie: 'onRoute',
  przyRejestracji: 'onRegister',
} as const;

/** Klucze opcji `utwórzSerwer`. */
const OPCJE = {
  dziennik: 'logger',
  ufajPośrednikom: 'trustProxy',
  limitTreści: 'bodyLimit',
  limitCzasuPołączenia: 'connectionTimeout',
  limitCzasuŻądania: 'requestTimeout',
  ignorujUkośnikNaKońcu: 'ignoreTrailingSlash',
  rozróżniajWielkośćLiter: 'caseSensitive',
} as const;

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
  dodajStrategięOgraniczeń: 'addConstraintStrategy',
  dodajParserTypuTreści: 'addContentTypeParser',
  dodajMetodęHttp: 'addHttpMethod',
  adresy: 'addresses',
  po: 'after',
  fabrykaDziennikówPotomnych: 'childLoggerFactory',
  kopiuj: 'copy',
  domyślnyParserTekstu: 'defaultTextParser',
  obsługaBłędów: 'errorHandler',
  znajdźTrasę: 'findRoute',
  pobierzDekorator: 'getDecorator',
  pobierzDomyślnyParserJson: 'getDefaultJsonParser',
  pobierzSchemat: 'getSchema',
  pobierzSchematy: 'getSchemas',
  maStrategięOgraniczeń: 'hasConstraintStrategy',
  maParserTypuTreści: 'hasContentTypeParser',
  maDekorator: 'hasDecorator',
  maWtyczkę: 'hasPlugin',
  maDekoratorOdpowiedzi: 'hasReplyDecorator',
  maDekoratorŻądania: 'hasRequestDecorator',
  maTrasę: 'hasRoute',
  pobierzNagłówki: 'head',
  konfiguracjaPoczątkowa: 'initialConfig',
  adresNasłuchiwania: 'listeningOrigin',
  zablokuj: 'lock',
  utwórzKalendarz: 'mkcalendar',
  utwórzKolekcję: 'mkcol',
  przenieśZasób: 'move',
  opcje: 'options',
  nazwaWtyczki: 'pluginName',
  przedrostek: 'prefix',
  wypiszWtyczki: 'printPlugins',
  wypiszTrasy: 'printRoutes',
  pobierzWłaściwości: 'propfind',
  poprawWłaściwości: 'proppatch',
  skasujWszystkieParsery: 'removeAllContentTypeParsers',
  skasujParserTypuTreści: 'removeContentTypeParser',
  raportuj: 'report',
  trasowanie: 'routing',
  wyszukaj: 'search',
  kompilatorSerializacji: 'serializerCompiler',
  serwerHttp: 'server',
  ustawFabrykęDziennikówPotomnych: 'setChildLoggerFactory',
  ustawGeneratorIdentyfikatorów: 'setGenReqId',
  ustawSerializacjęOdpowiedzi: 'setReplySerializer',
  ustawKontrolerSchematów: 'setSchemaController',
  ustawFormatowanieBłędówSchematu: 'setSchemaErrorFormatter',
  ustawKompilatorSerializacji: 'setSerializerCompiler',
  ustawKompilatorWalidacji: 'setValidatorCompiler',
  obsługiwaneMetody: 'supportedMethods',
  śledź: 'trace',
  odblokuj: 'unlock',
  kompilatorWalidacji: 'validatorCompiler',
  wersja: 'version',
  zDostawcąTypów: 'withTypeProvider',
} as const;

const ŻĄDANIE = {
  treść: 'body',
  parametry: 'params',
  zapytanie: 'query',
  nagłówki: 'headers',
  metoda: 'method',
  adres: 'url',
  dziennik: 'log',
  skompilujSchematWalidacji: 'compileValidationSchema',
  pobierzDekorator: 'getDecorator',
  pobierzFunkcjęWalidacji: 'getValidationFunction',
  nazwaHosta: 'hostname',
  adresyIp: 'ips',
  czy404: 'is404',
  typNośnika: 'mediaType',
  pierwotnyAdres: 'originalUrl',
  protokół: 'protocol',
  surowe: 'raw',
  żądanieNode: 'req',
  opcjeTrasy: 'routeOptions',
  serwerHttp: 'server',
  ustawDekorator: 'setDecorator',
  sygnał: 'signal',
  gniazdo: 'socket',
  walidujWejście: 'validateInput',
  błądWalidacji: 'validationError',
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
  skompilujSchematSerializacji: 'compileSerializationSchema',
  pobierzDekorator: 'getDecorator',
  pobierzNagłówki: 'getHeaders',
  pobierzFunkcjęSerializacji: 'getSerializationFunction',
  maNagłówekKońcowy: 'hasTrailer',
  przejmij: 'hijack',
  skasujNagłówekKońcowy: 'removeTrailer',
  serializujWejście: 'serializeInput',
  ustawSerializator: 'serializer',
  ustawStatus: 'status',
  ustawNagłówekKońcowy: 'trailer',
  ustawTyp: 'type',
  wyślijWczesneWskazówki: 'writeEarlyHints',
} as const;

const ODPOWIEDŹ_POLA = {
  wysłano: 'sent',
  czasTrwania: 'elapsedTime',
  surowe: 'raw',
  żądanie: 'request',
  opcjeTrasy: 'routeOptions',
  serwerHttp: 'server',
  kodStatusu: 'statusCode',
} as const;

/**
 * Dodaje polskie nazwy do instancji. Instancje potomne (wtyczki) dziedziczą po niej, więc też je mają.
 * Wywołaj przed rejestracją wtyczek; `utwórzSerwer` robi to sam.
 */
export function spolszczSerwer<T>(serwer: T): T {
  const s = serwer as any;
  for (const [polska, angielska] of Object.entries(SERWER)) {
    if (polska === 'dodajHak') continue;
    Object.defineProperty(s, polska, {
      // `this` to instancja, na której czytamy (np. potomna we wtyczce).
      get() {
        return this[angielska];
      },
      configurable: true,
    });
  }
  // Na prototypie `this` to instancja, na której dodajemy hak (np. potomna we wtyczce).
  s.decorate('dodajHak', function (this: any, nazwa: string, ...reszta: unknown[]) {
    return this.addHook(Object.hasOwn(HAKI, nazwa) ? HAKI[nazwa as keyof typeof HAKI] : nazwa, ...reszta);
  });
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

interface BłądSchematu {
  instancePath?: string;
  keyword: string;
  params: Record<string, any>;
  message?: string;
}

const MIEJSCA: Record<string, string> = { body: 'treść', querystring: 'zapytanie', params: 'parametry', headers: 'nagłówki' };

/** Najczęstsze słowa kluczowe JSON Schema; reszta zachowuje tekst z Ajv. */
const REGUŁY: Record<string, (p: Record<string, any>) => string> = {
  required: (p) => `brakuje wymaganej właściwości '${p['missingProperty']}'`,
  type: (p) => `musi być typu ${p['type']}`,
  enum: (p) => `musi być jedną z wartości: ${(p['allowedValues'] as unknown[]).join(', ')}`,
  const: (p) => `musi być równe ${JSON.stringify(p['allowedValue'])}`,
  additionalProperties: (p) => `ma niedozwoloną właściwość '${p['additionalProperty']}'`,
  minLength: (p) => `nie może być krótsze niż ${p['limit']} znaków`,
  maxLength: (p) => `nie może być dłuższe niż ${p['limit']} znaków`,
  minItems: (p) => `musi mieć co najmniej ${p['limit']} elementów`,
  maxItems: (p) => `może mieć najwyżej ${p['limit']} elementów`,
  minimum: (p) => `musi być ${p['comparison']} ${p['limit']}`,
  maximum: (p) => `musi być ${p['comparison']} ${p['limit']}`,
  exclusiveMinimum: (p) => `musi być ${p['comparison']} ${p['limit']}`,
  exclusiveMaximum: (p) => `musi być ${p['comparison']} ${p['limit']}`,
  pattern: (p) => `musi pasować do wzorca "${p['pattern']}"`,
  format: (p) => `musi mieć format "${p['format']}"`,
};

/** Komunikat błędu walidacji schematu po polsku (opcja `schemaErrorFormatter`). */
export function formatujBłądSchematu(błędy: BłądSchematu[], miejsce: string): Error {
  const opisy = błędy.map((b) => `${MIEJSCA[miejsce] ?? miejsce}${b.instancePath ?? ''} ${REGUŁY[b.keyword]?.(b.params) ?? b.message ?? b.keyword}`);
  return new Error(opisy.join(', '));
}

/** Tłumaczy domyślną odpowiedź 404; własna obsługa (`ustawObsługęNieznalezionych`) ją zastępuje. */
function polskie404(serwer: FastifyInstance): void {
  serwer.addHook('preSerialization', async (_żądanie, odpowiedź, treść) => {
    const trasa = odpowiedź.statusCode === 404 && /^Route (\S+?):(.*) not found$/.exec(String((treść as any)?.message));
    return trasa ? { ...(treść as object), message: `Nie znaleziono trasy ${trasa[1]}:${trasa[2]}`, error: 'Nie znaleziono' } : treść;
  });
}

type OpcjeZPolskimiKluczami = FastifyServerOptions & {
  [N in keyof typeof OPCJE]?: (typeof OPCJE)[N] extends keyof FastifyServerOptions ? FastifyServerOptions[(typeof OPCJE)[N]] : unknown;
};

/** `fastify(opcje)` z polskimi nazwami i komunikatami; przyjmuje te same opcje i typy. */
export const utwórzSerwer = ((opcje?: any) => {
  const angielskie: Record<string, unknown> = { schemaErrorFormatter: formatujBłądSchematu, ...opcje };
  for (const [polska, angielska] of Object.entries(OPCJE)) {
    if (!(polska in angielskie)) continue;
    angielskie[angielska] ??= angielskie[polska];
    delete angielskie[polska];
  }
  const serwer = fastify(angielskie);
  polskie404(serwer as unknown as FastifyInstance);
  return spolszczSerwer(serwer);
}) as typeof fastify & ((opcje: OpcjeZPolskimiKluczami) => FastifyInstance);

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
export type * from './typy-pl.js';

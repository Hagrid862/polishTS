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
import { przełóż, type ZPolami } from '@polishts/klucze';
import {
  OPCJE_DZIENNIKA,
  Z_OPCJAMI,
  type WYNIK_TRASY,
  spolszczDziennik,
  wstrzyknij,
  type DziennikPolski,
  type OdpowiedźWstrzyknięta,
  type OpcjeDziennikaPotomnego,
  type OpcjeNasłuchiwania,
  type OpcjeRejestracji,
  type OpcjeWstrzyknięcia,
  type PolskaTrasaDoSzukania,
  type TrasaPełna,
  type TrasaSkrótem,
} from './klucze.js';

/** Wynik `znajdźTrasę`: obok angielskich pól `obsługa`, `parametry` i `parametryZapytania`. */
type ZnalezionaTrasa<T> = T extends object ? ZPolami<T, typeof WYNIK_TRASY> : T;

declare module 'fastify' {
  interface FastifyInstance<
    RawServer extends RawServerBase = RawServerDefault,
    RawRequest extends RawRequestDefaultExpression<RawServer> = RawRequestDefaultExpression<RawServer>,
    RawReply extends RawReplyDefaultExpression<RawServer> = RawReplyDefaultExpression<RawServer>,
    Logger extends FastifyBaseLogger = FastifyBaseLogger,
    TypeProvider extends FastifyTypeProvider = FastifyTypeProviderDefault,
  > {
    /** GET */
    pobierz: this['get'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    /** POST */
    dodaj: this['post'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    /** PUT */
    zastąp: this['put'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    /** PATCH */
    popraw: this['patch'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    /** DELETE */
    skasuj: this['delete'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    wszystkie: this['all'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    trasa: this['route'] & TrasaPełna<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    zarejestruj: this['register'] & (<Opcje extends Record<string, unknown>>(wtyczka: Parameters<this['register']>[0], opcje?: Opcje & OpcjeRejestracji) => ReturnType<this['register']>);
    nasłuchuj: this['listen'] & {
      (opcje: OpcjeNasłuchiwania): Promise<string>;
      (opcje: OpcjeNasłuchiwania, zwrotnie: (błąd: Error | null, adres: string) => void): void;
    };
    zamknij: this['close'];
    gotowy: this['ready'];
    wstrzyknij: {
      (opcje: OpcjeWstrzyknięcia | string): Promise<OdpowiedźWstrzyknięta>;
      (opcje: OpcjeWstrzyknięcia | string, zwrotnie: (błąd: Error | undefined, odpowiedź: OdpowiedźWstrzyknięta | undefined) => void): void;
    } & this['inject'];
    dodajHak: ((nazwa: keyof typeof HAKI, hak: (...argumenty: any[]) => any) => this) & this['addHook'];
    dodajSchemat: this['addSchema'];
    ozdób: this['decorate'];
    ozdóbŻądanie: this['decorateRequest'];
    ozdóbOdpowiedź: this['decorateReply'];
    ustawObsługęBłędów: this['setErrorHandler'];
    ustawObsługęNieznalezionych: this['setNotFoundHandler'];
    readonly dziennik: DziennikPolski<this['log']>;
    dodajStrategięOgraniczeń: this['addConstraintStrategy'] & ((strategia: {
      nazwa: string;
      magazyn: () => { get(wartość: any): any; set(wartość: any, magazyn: any): void };
      wyprowadźOgraniczenie(żądanie: any, kontekst?: any): unknown;
      waliduj?(wartość: unknown): void;
      musiPasowaćPoWyprowadzeniu?: boolean;
    }) => void);
    dodajParserTypuTreści: this['addContentTypeParser'] & ((
      typTreści: string | string[] | RegExp,
      opcje: { parsujJako?: 'string' | 'buffer'; limitTreści?: number },
      parser: (żądanie: FastifyRequest, treść: any, gotowe: (błąd: Error | null, treść?: unknown) => void) => unknown,
    ) => void);
    dodajMetodęHttp: this['addHttpMethod'] & ((metoda: string, opcje?: { maTreść?: boolean; zastąpIstniejącą?: boolean }) => ReturnType<this['addHttpMethod']>);
    adresy: this['addresses'];
    po: this['after'];
    fabrykaDziennikówPotomnych: this['childLoggerFactory'] & ((dziennik: Logger, powiązania: Record<string, unknown>, opcje: OpcjeDziennikaPotomnego, żądanie: RawRequest) => DziennikPolski<Logger>);
    kopiuj: this['copy'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    domyślnyParserTekstu: this['defaultTextParser'];
    obsługaBłędów: this['errorHandler'];
    znajdźTrasę: this['findRoute'] & ((trasa: PolskaTrasaDoSzukania) => ZnalezionaTrasa<ReturnType<this['findRoute']>>);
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
    maTrasę: this['hasRoute'] & ((trasa: PolskaTrasaDoSzukania) => boolean);
    pobierzNagłówki: this['head'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    konfiguracjaPoczątkowa: this['initialConfig'];
    adresNasłuchiwania: this['listeningOrigin'];
    zablokuj: this['lock'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    utwórzKalendarz: this['mkcalendar'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    utwórzKolekcję: this['mkcol'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    przenieśZasób: this['move'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    opcje: this['options'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    nazwaWtyczki: this['pluginName'];
    przedrostek: this['prefix'];
    wypiszWtyczki: this['printPlugins'];
    wypiszTrasy: this['printRoutes'] & ((opcje: { wspólnePrzedrostki?: boolean; dołączHaki?: boolean; dołączMetadane?: boolean | string[]; metoda?: string }) => string);
    pobierzWłaściwości: this['propfind'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    poprawWłaściwości: this['proppatch'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    skasujWszystkieParsery: this['removeAllContentTypeParsers'];
    skasujParserTypuTreści: this['removeContentTypeParser'];
    raportuj: this['report'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    trasowanie: this['routing'];
    wyszukaj: this['search'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    kompilatorSerializacji: this['serializerCompiler'];
    serwerHttp: this['server'];
    ustawFabrykęDziennikówPotomnych: this['setChildLoggerFactory'];
    ustawGeneratorIdentyfikatorów: this['setGenReqId'];
    ustawSerializacjęOdpowiedzi: this['setReplySerializer'];
    ustawKontrolerSchematów: this['setSchemaController'] & ((kontroler: {
      zasobnik?: Parameters<FastifyInstance['setSchemaController']>[0]['bucket'];
      fabrykaKompilatorów?: Parameters<FastifyInstance['setSchemaController']>[0]['compilersFactory'];
    }) => ReturnType<this['setSchemaController']>);
    ustawFormatowanieBłędówSchematu: this['setSchemaErrorFormatter'];
    ustawKompilatorSerializacji: this['setSerializerCompiler'];
    ustawKompilatorWalidacji: this['setValidatorCompiler'];
    obsługiwaneMetody: this['supportedMethods'];
    śledź: this['trace'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
    odblokuj: this['unlock'] & TrasaSkrótem<RawServer, RawRequest, RawReply, TypeProvider, Logger>;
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
    readonly dziennik: DziennikPolski<this['log']>;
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
  formatowanieBłędówSchematu: 'schemaErrorFormatter',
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
    if (polska === 'dodajHak' || polska === 'wstrzyknij' || polska in Z_OPCJAMI) continue;
    Object.defineProperty(s, polska, {
      // `this` to instancja, na której czytamy (np. potomna we wtyczce).
      get() {
        if (polska === 'dziennik') return spolszczDziennik(this.log);
        if (polska !== 'fabrykaDziennikówPotomnych') return this[angielska];
        const fabryka = this.childLoggerFactory;
        return (dziennik: unknown, powiązania: unknown, opcje: unknown, żądanie: unknown) =>
          spolszczDziennik(fabryka.call(this, dziennik, powiązania, przełóż(opcje, OPCJE_DZIENNIKA), żądanie));
      },
      configurable: true,
    });
  }
  // Te przyjmują opcje także po polsku. `this` to instancja, na której je wołamy.
  for (const [polska, [angielska, przełożenie, wynik]] of Object.entries(Z_OPCJAMI)) {
    s.decorate(polska, function (this: any, ...argumenty: unknown[]) {
      const oddane = this[angielska](...przełożenie(argumenty));
      return wynik ? wynik(oddane) : oddane;
    });
  }
  s.decorate('wstrzyknij', wstrzyknij);
  // Na prototypie `this` to instancja, na której dodajemy hak (np. potomna we wtyczce).
  s.decorate('dodajHak', function (this: any, nazwa: string, ...reszta: unknown[]) {
    return this.addHook(Object.hasOwn(HAKI, nazwa) ? HAKI[nazwa as keyof typeof HAKI] : nazwa, ...reszta);
  });
  for (const [polska, angielska] of Object.entries(ŻĄDANIE)) {
    s.decorateRequest(polska, {
      getter(this: any) {
        return polska === 'dziennik' ? spolszczDziennik(this.log) : this[angielska];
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

type OpcjeZPolskimiKluczami = Omit<FastifyServerOptions, 'logger'> & {
  [N in Exclude<keyof typeof OPCJE, 'dziennik'>]?: (typeof OPCJE)[N] extends keyof FastifyServerOptions ? FastifyServerOptions[(typeof OPCJE)[N]] : unknown;
} & {
  logger?: FastifyServerOptions['logger'] | OpcjeDziennikaPotomnego;
  dziennik?: FastifyServerOptions['logger'] | OpcjeDziennikaPotomnego;
};

/** `fastify(opcje)` z polskimi nazwami i komunikatami; przyjmuje te same opcje i typy. */
export const utwórzSerwer = ((opcje?: any) => {
  const angielskie = przełóż(opcje, { klucze: OPCJE, wewnątrz: { logger: { klucze: OPCJE_DZIENNIKA } } });
  const serwer = fastify({ schemaErrorFormatter: formatujBłądSchematu, ...angielskie });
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
export type {
  DziennikPolski,
  OdpowiedźWstrzyknięta,
  OpcjeDziennikaPotomnego,
  OpcjeNasłuchiwania,
  OpcjeRejestracji,
  OpcjeWstrzyknięcia,
  PolskaTrasaDoSzukania,
  PolskieOpcjeTrasy,
  TrasaPełna,
  TrasaSkrótem,
} from './klucze.js';
export type * from './typy-pl.js';

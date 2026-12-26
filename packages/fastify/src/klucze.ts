/** Polskie klucze opcji i pola wyników Fastify. Angielskie nadal działają. */
import type {
  ContextConfigDefault,
  FastifyBaseLogger,
  FastifyContextConfig,
  FastifyInstance,
  FastifyListenOptions,
  FastifySchema,
  FastifyTypeProvider,
  HTTPMethods,
  InjectOptions,
  LightMyRequestResponse,
  LogLevel,
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerBase,
  RouteGenericInterface,
  RouteHandlerMethod,
  RouteShorthandOptions,
} from 'fastify';
import { przełóż, spolszcz, type ZPolami, type ZPolskimi } from '@polishts/klucze';

/** Haki, które można podać w opcjach jednej trasy. */
const HAKI_TRASY = {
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
} as const;

/** Opcje `trasa`, `pobierz`, `dodaj` itd. Klucze schematu JSON (`body`, `querystring`…) zostają. */
export const TRASA = {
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
  metoda: 'method',
  adres: 'url',
  schemat: 'schema',
  obsługa: 'handler',
  dołączWalidację: 'attachValidation',
  udostępnijHead: 'exposeHeadRoute',
  limitTreści: 'bodyLimit',
  limitCzasuObsługi: 'handlerTimeout',
  poziomDziennika: 'logLevel',
  serializatoryDziennika: 'logSerializers',
  konfiguracja: 'config',
  ograniczenia: 'constraints',
  ukośnikPrzedrostka: 'prefixTrailingSlash',
  formatowanieBłędówSchematu: 'schemaErrorFormatter',
  kompilatorWalidacji: 'validatorCompiler',
  kompilatorSerializacji: 'serializerCompiler',
  obsługaBłędów: 'errorHandler',
  fabrykaDziennikówPotomnych: 'childLoggerFactory',
} as const;

export const NASŁUCHIWANIE = {
  kolejkaPołączeń: 'backlog',
  wyłączność: 'exclusive',
  tylkoIpv6: 'ipv6Only',
  tekstNasłuchiwania: 'listenTextResolver',
  ścieżka: 'path',
  czytelneDlaWszystkich: 'readableAll',
  zapisywalneDlaWszystkich: 'writableAll',
  sygnał: 'signal',
} as const;

export const REJESTRACJA = {
  przedrostek: 'prefix',
  poziomDziennika: 'logLevel',
  serializatoryDziennika: 'logSerializers',
} as const;

export const WSTRZYKNIĘCIE = {
  metoda: 'method',
  adres: 'url',
  ścieżka: 'path',
  nagłówki: 'headers',
  zapytanie: 'query',
  treść: 'body',
  ładunek: 'payload',
  ładunekJakoStrumień: 'payloadAsStream',
  ciasteczka: 'cookies',
  adresZdalny: 'remoteAddress',
  symuluj: 'simulate',
  waliduj: 'validate',
  automatycznyStart: 'autoStart',
  serwerHttp: 'server',
  sygnał: 'signal',
  KlasaŻądania: 'Request',
} as const;

const WYNIK_WSTRZYKNIĘCIA = {
  kodStatusu: 'statusCode',
  komunikatStatusu: 'statusMessage',
  nagłówki: 'headers',
  ładunek: 'payload',
  surowyŁadunek: 'rawPayload',
  treść: 'body',
  nagłówkiKońcowe: 'trailers',
  ciasteczka: 'cookies',
  odczytajJSON: 'json',
  strumień: 'stream',
  surowe: 'raw',
} as const;

export const PARSER_TREŚCI = { parsujJako: 'parseAs', limitTreści: 'bodyLimit' } as const;
export const METODA_HTTP = { maTreść: 'hasBody', zastąpIstniejącą: 'overrideExisting' } as const;
export const WYPISYWANIE_TRAS = {
  wspólnePrzedrostki: 'commonPrefix',
  dołączHaki: 'includeHooks',
  dołączMetadane: 'includeMeta',
  metoda: 'method',
} as const;
export const KONTROLER_SCHEMATÓW = { zasobnik: 'bucket', fabrykaKompilatorów: 'compilersFactory' } as const;
export const STRATEGIA_OGRANICZEŃ = {
  nazwa: 'name',
  magazyn: 'storage',
  waliduj: 'validate',
  wyprowadźOgraniczenie: 'deriveConstraint',
  musiPasowaćPoWyprowadzeniu: 'mustMatchWhenDerived',
} as const;
const DEKORATOR = { pobieracz: 'getter', ustawiacz: 'setter' } as const;

/** Opcje dziennika (pino) i dziennika potomnego. */
export const OPCJE_DZIENNIKA = {
  poziom: 'level',
  serializatory: 'serializers',
  formatery: 'formatters',
  ukrywane: 'redact',
  przedrostekKomunikatu: 'msgPrefix',
  własnePoziomy: 'customLevels',
} as const;

const DZIENNIK = {
  informacja: 'info',
  ostrzeż: 'warn',
  błąd: 'error',
  debuguj: 'debug',
  krytyczny: 'fatal',
  śledź: 'trace',
  cichy: 'silent',
  poziom: 'level',
} as const;

export interface OpcjeDziennikaPotomnego {
  poziom?: LogLevel;
  serializatory?: Record<string, (wartość: any) => any>;
  formatery?: Record<string, (...argumenty: any[]) => unknown>;
  ukrywane?: string[] | { paths: string[]; censor?: unknown; remove?: boolean };
  przedrostekKomunikatu?: string;
  własnePoziomy?: Record<string, number>;
}

type MetodyDziennika<L> = { readonly [N in Exclude<keyof typeof DZIENNIK, 'poziom'>]: (typeof DZIENNIK)[N] extends keyof L ? L[(typeof DZIENNIK)[N]] : never };

/** Dziennik z polskimi nazwami metod. */
export type DziennikPolski<L> = L & MetodyDziennika<L> & {
  poziom: string;
  potomny(powiązania: Record<string, unknown>, opcje?: OpcjeDziennikaPotomnego): DziennikPolski<L>;
};

/** @tłumaczy child */
export function spolszczDziennik<L>(dziennik: L): L {
  if (!dziennik || typeof dziennik !== 'object') return dziennik;
  const polski = spolszcz(dziennik, DZIENNIK) as any;
  // Dzieci pino dziedziczą po rodzicu, więc metoda jest dodawana raz.
  if (!('potomny' in polski) && Object.isExtensible(polski)) {
    Object.defineProperty(polski, 'potomny', {
      configurable: true,
      value(this: any, powiązania: unknown, opcje?: unknown) {
        return spolszczDziennik(this.child(powiązania, przełóż(opcje, OPCJE_DZIENNIKA)));
      },
    });
  }
  return polski as L;
}

export type OdpowiedźWstrzyknięta = ZPolami<LightMyRequestResponse, typeof WYNIK_WSTRZYKNIĘCIA>;
export type OpcjeWstrzyknięcia = ZPolskimi<InjectOptions, typeof WSTRZYKNIĘCIE> & { adres?: InjectOptions['url']; KlasaŻądania?: object };
export type OpcjeNasłuchiwania = ZPolskimi<FastifyListenOptions, typeof NASŁUCHIWANIE>;

/** @tłumaczy RegisterOptions */
export interface OpcjeRejestracji {
  przedrostek?: string;
  poziomDziennika?: LogLevel;
  serializatoryDziennika?: Record<string, (wartość: any) => any>;
  [klucz: string]: unknown;
}

type Opcje<
  S extends RawServerBase, Q extends RawRequestDefaultExpression<S>, R extends RawReplyDefaultExpression<S>,
  G extends RouteGenericInterface, K, C extends FastifySchema, T extends FastifyTypeProvider, L extends FastifyBaseLogger,
> = RouteShorthandOptions<S, Q, R, G, K, C, T, L>;

type Obsługa<
  S extends RawServerBase, Q extends RawRequestDefaultExpression<S>, R extends RawReplyDefaultExpression<S>,
  G extends RouteGenericInterface, K, C extends FastifySchema, T extends FastifyTypeProvider, L extends FastifyBaseLogger,
> = RouteHandlerMethod<S, Q, R, G, K, C, T, L>;

/** Polskie klucze opcji trasy. */
export type PolskieOpcjeTrasy<
  S extends RawServerBase, Q extends RawRequestDefaultExpression<S>, R extends RawReplyDefaultExpression<S>,
  G extends RouteGenericInterface, K, C extends FastifySchema, T extends FastifyTypeProvider, L extends FastifyBaseLogger,
> = {
  [N in keyof typeof HAKI_TRASY]?: Opcje<S, Q, R, G, K, C, T, L>[(typeof HAKI_TRASY)[N]];
} & {
  schemat?: C;
  obsługa?: Obsługa<S, Q, R, G, K, C, T, L>;
  dołączWalidację?: boolean;
  udostępnijHead?: boolean;
  limitTreści?: number;
  limitCzasuObsługi?: number;
  poziomDziennika?: LogLevel;
  serializatoryDziennika?: Record<string, (wartość: any) => any>;
  konfiguracja?: FastifyContextConfig & K;
  ograniczenia?: Opcje<S, Q, R, G, K, C, T, L>['constraints'];
  ukośnikPrzedrostka?: 'slash' | 'no-slash' | 'both';
  formatowanieBłędówSchematu?: Opcje<S, Q, R, G, K, C, T, L>['schemaErrorFormatter'];
  kompilatorWalidacji?: Opcje<S, Q, R, G, K, C, T, L>['validatorCompiler'];
  kompilatorSerializacji?: Opcje<S, Q, R, G, K, C, T, L>['serializerCompiler'];
  obsługaBłędów?: Opcje<S, Q, R, G, K, C, T, L>['errorHandler'];
  fabrykaDziennikówPotomnych?: Opcje<S, Q, R, G, K, C, T, L>['childLoggerFactory'];
};

/** `pobierz(ścieżka, { schemat }, obsługa)` i pozostałe skróty z polskimi kluczami. */
export interface TrasaSkrótem<
  S extends RawServerBase, Q extends RawRequestDefaultExpression<S>, R extends RawReplyDefaultExpression<S>,
  T extends FastifyTypeProvider, L extends FastifyBaseLogger,
> {
  <G extends RouteGenericInterface = RouteGenericInterface, K = ContextConfigDefault, const C extends FastifySchema = FastifySchema>(
    ścieżka: string,
    opcje: Opcje<S, Q, R, G, K, C, T, L> & PolskieOpcjeTrasy<S, Q, R, G, K, C, T, L>,
    obsługa: Obsługa<S, Q, R, G, K, C, T, L>,
  ): FastifyInstance<S, Q, R, L, T>;
  <G extends RouteGenericInterface = RouteGenericInterface, K = ContextConfigDefault, const C extends FastifySchema = FastifySchema>(
    ścieżka: string,
    opcje: Opcje<S, Q, R, G, K, C, T, L> & PolskieOpcjeTrasy<S, Q, R, G, K, C, T, L> & { obsługa: Obsługa<S, Q, R, G, K, C, T, L> },
  ): FastifyInstance<S, Q, R, L, T>;
}

/** `trasa({ metoda, adres, obsługa })`. */
export interface TrasaPełna<
  S extends RawServerBase, Q extends RawRequestDefaultExpression<S>, R extends RawReplyDefaultExpression<S>,
  T extends FastifyTypeProvider, L extends FastifyBaseLogger,
> {
  <G extends RouteGenericInterface = RouteGenericInterface, K = ContextConfigDefault, const C extends FastifySchema = FastifySchema>(
    opcje: Opcje<S, Q, R, G, K, C, T, L> & PolskieOpcjeTrasy<S, Q, R, G, K, C, T, L> & {
      metoda: HTTPMethods | HTTPMethods[];
      adres: string;
      obsługa: Obsługa<S, Q, R, G, K, C, T, L>;
    },
  ): FastifyInstance<S, Q, R, L, T>;
}

export interface PolskaTrasaDoSzukania {
  metoda: HTTPMethods;
  adres: string;
  ograniczenia?: Record<string, unknown>;
}

/** Metody instancji, które przyjmują opcje po polsku: polska nazwa → [angielska, przełożenie argumentów]. */
type Przełożenie = (argumenty: unknown[]) => unknown[];

const każdy = (tabela: Record<string, string>): Przełożenie => (argumenty) => argumenty.map((a) => przełóż(a, tabela));
const pod = (numer: number, tabela: Record<string, string>): Przełożenie => (argumenty) =>
  argumenty.map((a, i) => (i === numer ? przełóż(a, tabela) : a));

const trasy = Object.fromEntries(
  Object.entries({
    pobierz: 'get',
    dodaj: 'post',
    zastąp: 'put',
    popraw: 'patch',
    skasuj: 'delete',
    wszystkie: 'all',
    trasa: 'route',
    pobierzNagłówki: 'head',
    opcje: 'options',
    śledź: 'trace',
    kopiuj: 'copy',
    zablokuj: 'lock',
    utwórzKalendarz: 'mkcalendar',
    utwórzKolekcję: 'mkcol',
    przenieśZasób: 'move',
    pobierzWłaściwości: 'propfind',
    poprawWłaściwości: 'proppatch',
    raportuj: 'report',
    wyszukaj: 'search',
    odblokuj: 'unlock',
  }).map(([polska, angielska]) => [polska, [angielska, każdy(TRASA)] as const]),
);

const dekorator: Przełożenie = (argumenty) =>
  argumenty.map((a: any, i) => (i === 1 && (typeof a?.pobieracz === 'function' || typeof a?.ustawiacz === 'function') ? przełóż(a, DEKORATOR) : a));

/** Pola trasy oddanej przez `findRoute`. */
export const WYNIK_TRASY = { obsługa: 'handler', parametry: 'params', parametryZapytania: 'searchParams' } as const;

export const Z_OPCJAMI: Record<string, readonly [string, Przełożenie, ((wynik: any) => unknown)?]> = {
  ...trasy,
  nasłuchuj: ['listen', pod(0, NASŁUCHIWANIE)],
  zarejestruj: ['register', pod(1, REJESTRACJA)],
  dodajParserTypuTreści: ['addContentTypeParser', pod(1, PARSER_TREŚCI)],
  dodajMetodęHttp: ['addHttpMethod', pod(1, METODA_HTTP)],
  wypiszTrasy: ['printRoutes', pod(0, WYPISYWANIE_TRAS)],
  ustawKontrolerSchematów: ['setSchemaController', pod(0, KONTROLER_SCHEMATÓW)],
  dodajStrategięOgraniczeń: ['addConstraintStrategy', pod(0, STRATEGIA_OGRANICZEŃ)],
  maTrasę: ['hasRoute', pod(0, TRASA)],
  znajdźTrasę: ['findRoute', pod(0, TRASA), (trasa) => trasa && spolszcz(trasa, WYNIK_TRASY)],
  ozdób: ['decorate', dekorator],
  ozdóbŻądanie: ['decorateRequest', dekorator],
  ozdóbOdpowiedź: ['decorateReply', dekorator],
};

/** `inject` z polskimi kluczami opcji i polami odpowiedzi. */
export function wstrzyknij(this: any, opcje?: unknown, zwrotnie?: (błąd: unknown, odpowiedź?: unknown) => void): unknown {
  if (opcje === undefined) return this.inject();
  const angielskie = przełóż(opcje, WSTRZYKNIĘCIE);
  const polska = (odpowiedź: unknown) => spolszcz(odpowiedź, WYNIK_WSTRZYKNIĘCIA);
  if (zwrotnie) return this.inject(angielskie, (błąd: unknown, odpowiedź: unknown) => zwrotnie(błąd, polska(odpowiedź)));
  return this.inject(angielskie).then(polska);
}


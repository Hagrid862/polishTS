/**
 * Polskie nazwy publicznych części `@nestjs/core`. Klasy są te same (wstrzykiwanie i `instanceof`
 * działają pod obiema nazwami), a polskie metody stoją na ich prototypach.
 */
import { Scope, type ArgumentsHost, type CallHandler, type ExecutionContext, type HttpServer, type INestApplicationContext, type INestMicroservice, type Type } from '@nestjs/common';
import {
  AbstractHttpAdapter,
  ApplicationConfig,
  BaseExceptionFilter,
  ContextIdFactory,
  DiscoveryService,
  HttpAdapterHost,
  LazyModuleLoader,
  MetadataScanner,
  ModuleRef,
  ModulesContainer,
  NestApplicationContext,
  NestFactory,
  Reflector,
  RouterModule,
  type ContextId,
  type DiscoveryOptions,
  type Routes,
} from '@nestjs/core';
// Kontekstów i `CallHandler` Nest nie eksportuje, a trzeba dodać metody do tych, które tworzy.
import { ExecutionContextHost } from '@nestjs/core/helpers/execution-context-host.js';
import { InterceptorsConsumer } from '@nestjs/core/interceptors/interceptors-consumer.js';
import type { Observable } from 'rxjs';
import { przełóż, spolszcz, type Schemat, type ZPolskimi } from '@polishts/klucze';
import { mostek, pola } from './chronione.js';
import { metody } from './opcje.js';
import {
  ADAPTER,
  DEKORATOR_METADANYCH,
  DRZEWO_TRAS,
  KONTEKST,
  MIKROUSŁUGA_METODY,
  ODKRYWANIE,
  OPCJE_APLIKACJI,
  OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ,
} from './klucze.js';

export {
  APP_FILTER as FILTR_APLIKACJI,
  APP_GUARD as STRAŻNIK_APLIKACJI,
  APP_INTERCEPTOR as PRZECHWYTYWACZ_APLIKACJI,
  APP_PIPE as POTOK_APLIKACJI,
  AbstractHttpAdapter as AbstrakcyjnyAdapterHttp,
  ApplicationConfig as KonfiguracjaAplikacji,
  BaseExceptionFilter as BazowyFiltrWyjątków,
  ContextIdFactory as FabrykaIdKontekstu,
  DiscoveryModule as ModułOdkrywania,
  DiscoveryService as UsługaOdkrywania,
  ExternalContextCreator as TwórcaZewnętrznegoKontekstu,
  GraphInspector as InspektorGrafu,
  HttpAdapterHost as GospodarzAdapteraHttp,
  INQUIRER as PYTAJĄCY,
  InitializeOnPreviewAllowlist as ListaInicjalizowanychWPodglądzie,
  LazyModuleLoader as LeniwyŁadowaczModułów,
  MetadataScanner as SkanerMetadanych,
  MiddlewareBuilder as BudowniczyPośredników,
  ModuleRef as OdwołanieModułu,
  ModulesContainer as KontenerModułów,
  NestApplication as AplikacjaNest,
  NestApplicationContext as KontekstAplikacjiNest,
  NestContainer as KontenerNest,
  NestFactory as FabrykaNest,
  PartialGraphHost as GospodarzCzęściowegoGrafu,
  REQUEST as BIEŻĄCE_ŻĄDANIE,
  Reflector as Reflektor,
  RouterModule as ModułRoutera,
  SerializedGraph as SerializowanyGraf,
  createContextId as utwórzIdKontekstu,
  repl as powłoka,
} from '@nestjs/core';

/* ------------------------------------------------------------------ konteksty */

/** Metody `ArgumentsHost`: polskie przełączniki dają obiekt z polskimi metodami. */
export interface MetodyGospodarza {
  pobierzArgumenty<T extends unknown[] = any[]>(): T;
  pobierzArgumentWgIndeksu<T = any>(indeks: number): T;
  pobierzTyp<T extends string = 'http' | 'ws' | 'rpc'>(): T;
  przełączNaHttp(): ReturnType<ArgumentsHost['switchToHttp']> & {
    pobierzŻądanie<T = any>(): T;
    pobierzOdpowiedź<T = any>(): T;
    pobierzDalej<T = any>(): T;
  };
  przełączNaRpc(): ReturnType<ArgumentsHost['switchToRpc']> & {
    pobierzDane<T = any>(): T;
    pobierzKontekst<T = any>(): T;
  };
  przełączNaWs(): ReturnType<ArgumentsHost['switchToWs']> & {
    pobierzDane<T = any>(): T;
    pobierzKlienta<T = any>(): T;
    pobierzWzorzec(): string;
  };
}

/** @tłumaczy ArgumentsHost */
export interface GospodarzArgumentów extends ArgumentsHost, MetodyGospodarza {}

/** @tłumaczy ExecutionContext */
export interface KontekstWykonania extends ExecutionContext, MetodyGospodarza {
  pobierzKlasę<T = any>(): Type<T>;
  pobierzObsługę(): Function;
}

/** @tłumaczy CallHandler */
export interface ObsługaWywołania<T = any> extends CallHandler<T> {
  obsłuż(): Observable<T>;
}

/** @tłumaczy switchToHttp switchToRpc switchToWs */
const PRZEŁĄCZNIKI = {
  przełączNaHttp: ['switchToHttp', { pobierzŻądanie: 'getRequest', pobierzOdpowiedź: 'getResponse', pobierzDalej: 'getNext' }],
  przełączNaRpc: ['switchToRpc', { pobierzDane: 'getData', pobierzKontekst: 'getContext' }],
  przełączNaWs: ['switchToWs', { pobierzDane: 'getData', pobierzKlienta: 'getClient', pobierzWzorzec: 'getPattern' }],
} as const;

metody(ExecutionContextHost.prototype, {
  pobierzArgumenty: 'getArgs',
  pobierzArgumentWgIndeksu: 'getArgByIndex',
  pobierzTyp: 'getType',
  pobierzKlasę: 'getClass',
  pobierzObsługę: 'getHandler',
});
for (const [polska, [angielska, tabela]] of Object.entries(PRZEŁĄCZNIKI)) {
  Object.defineProperty(ExecutionContextHost.prototype, polska, {
    configurable: true,
    writable: true,
    value(this: any) {
      return spolszcz(this[angielska](), tabela);
    },
  });
}

// `CallHandler` to literał tworzony wewnątrz `InterceptorsConsumer`, więc polską nazwę dostaje po drodze.
const WYWOŁANIE = { obsłuż: 'handle' } as const;
const przechwyć = (InterceptorsConsumer.prototype as any).intercept as (...argumenty: any[]) => unknown;
(InterceptorsConsumer.prototype as any).intercept = function (this: unknown, przechwytywacze: any[], ...reszta: unknown[]) {
  const opakowane = przechwytywacze?.map((p) => ({ intercept: (kontekst: unknown, dalej: unknown) => p.intercept(kontekst, spolszcz(dalej, WYWOŁANIE)) }));
  return przechwyć.call(this, opakowane, ...reszta);
};

/* ------------------------------------------------------------------ klasy */

type Klucz<T> = Type<T> | Function | string | symbol;
type OpcjeSzukania = ZPolskimi<{ strict?: boolean; each?: boolean }, typeof KONTEKST>;

/** Metoda, której argumenty (lub wynik) trzeba przełożyć. */
function zPrzełożeniem(
  prototyp: object,
  polska: string,
  angielska: string,
  argumenty: readonly (Readonly<Record<string, string>> | Schemat | undefined)[],
  wynik?: Readonly<Record<string, string>>,
): void {
  Object.defineProperty(prototyp, polska, {
    configurable: true,
    writable: true,
    value(this: any, ...podane: unknown[]) {
      const zwrot = this[angielska](...podane.map((a, i) => (argumenty[i] ? przełóż(a, argumenty[i]!) : a)));
      return wynik ? spolszcz(zwrot, wynik) : zwrot;
    },
  });
}

declare module '@nestjs/core' {
  interface ModuleRef {
    znajdź<T = any, W = T>(klucz: Klucz<T>, opcje?: ZPolskimi<{ strict?: boolean; each?: false }, typeof KONTEKST>): W;
    znajdź<T = any, W = T>(klucz: Klucz<T>, opcje: OpcjeSzukania): W | W[];
    rozwiąż<T = any, W = T>(klucz: Klucz<T>, idKontekstu?: { id: number }, opcje?: OpcjeSzukania): Promise<W>;
    utwórz<T = any>(typ: Type<T>, idKontekstu?: ContextId): Promise<T>;
    zbadaj<T = any>(klucz: Type<T> | string | symbol): { scope: Scope; readonly zasięg: Scope };
    zarejestrujŻądanieWgKontekstu<T = any>(żądanie: T, idKontekstu: ContextId): void;
  }
  interface Reflector {
    pobierz: this['get'];
    pobierzWszystkie: this['getAll'];
    pobierzWszystkieIPołącz: this['getAllAndMerge'];
    pobierzWszystkieZNadpisaniem: this['getAllAndOverride'];
  }
  namespace Reflector {
    function utwórzDekorator<P, W = P>(
      opcje?: ZPolskimi<{ key?: string; transform?: (wartość: P) => W }, typeof DEKORATOR_METADANYCH>,
    ): ReturnType<typeof Reflector.createDecorator<P, W>> & { readonly KLUCZ: string };
  }
  interface HttpAdapterHost<T> {
    adapterHttp: T;
    readonly nasłuch$: Observable<void>;
    readonly inicjalizacja$: Observable<void>;
    nasłuchuje: boolean;
  }
  interface LazyModuleLoader {
    załaduj(
      ładowarka: Parameters<LazyModuleLoader['load']>[0],
      opcje?: ZPolskimi<NonNullable<Parameters<LazyModuleLoader['load']>[1]>, typeof OPCJE_APLIKACJI>,
    ): Promise<ModuleRef>;
  }
  interface DiscoveryService {
    pobierzDostawców(opcje?: OpcjeOdkrywania, moduły?: Parameters<DiscoveryService['getProviders']>[1]): ReturnType<DiscoveryService['getProviders']>;
    pobierzKontrolery(opcje?: OpcjeOdkrywania, moduły?: Parameters<DiscoveryService['getControllers']>[1]): ReturnType<DiscoveryService['getControllers']>;
    pobierzMetadaneWgDekoratora: this['getMetadataByDecorator'];
  }
  namespace DiscoveryService {
    function utwórzDekorator<T>(): ReturnType<typeof DiscoveryService.createDecorator<T>> & { readonly KLUCZ: string };
  }
  interface MetadataScanner {
    pobierzNazwyWszystkichMetod: this['getAllMethodNames'];
    pobierzNazwyPrzefiltrowanychMetod: this['getAllFilteredMethodNames'];
    przeskanujPrototyp: this['scanFromPrototype'];
  }
  interface BaseExceptionFilter<T> {
    przechwyć(wyjątek: T, gospodarz: ArgumentsHost): void;
    obsłużNieznanyBłąd(wyjątek: T, gospodarz: ArgumentsHost, referencjaAplikacji: AbstractHttpAdapter | HttpServer): void;
    czyObiektWyjątku(błąd: any): błąd is Error;
    czyBłądHttp(błąd: any): błąd is { statusCode: number; message: string; expose?: boolean };
    pobierzKomunikatBłęduHttp(błąd: { statusCode: number; message: string; expose?: boolean }): string;
    /** Chronione pola Nest, czytelne w podklasie pod polską nazwą. */
    readonly referencjaAplikacji?: HttpServer;
    readonly gospodarzAdapteraHttp?: HttpAdapterHost;
  }
  interface ModulesContainer {
    readonly idAplikacji: string;
    wyczyść(): void;
    pobierzWgId: this['getById'];
    pobierzRejestrCelówRpc: this['getRpcTargetRegistry'];
    dodajCelRpc: this['addRpcTarget'];
  }
  namespace ContextIdFactory {
    function utwórz(): ContextId & IdKontekstuPolskie;
    function pobierzWgŻądania<T extends Record<any, any> = any>(żądanie: T, właściwości?: string[]): ContextId & IdKontekstuPolskie;
    function zastosuj(strategia: Parameters<typeof ContextIdFactory.apply>[0]): void;
  }
  namespace RouterModule {
    function zarejestruj(trasy: DrzewoTrasPolskie[] | Routes): ReturnType<typeof RouterModule.register>;
  }
  interface AbstractHttpAdapter<TServer, TRequest, TResponse> {
    użyj: this['use'];
    pobierz: this['get'];
    dodaj: this['post'];
    zastąp: this['put'];
    popraw: this['patch'];
    skasuj: this['delete'];
    wszystkie: this['all'];
    pobierzNagłówki: this['head'];
    opcje: this['options'];
    przenieśZasób: this['move'];
    kopiuj: this['copy'];
    zablokuj: this['lock'];
    odblokuj: this['unlock'];
    utwórzKolekcję: this['mkcol'];
    pobierzWłaściwości: this['propfind'];
    poprawWłaściwości: this['proppatch'];
    wyszukaj: this['search'];
    zapytaj: this['query'];
    nasłuchuj: this['listen'];
    zamknij: this['close'];
    zakończ: this['end'];
    ustawStatus: this['status'];
    przekieruj: this['redirect'];
    renderuj: this['render'];
    odpowiedz: this['reply'];
    ustawNagłówek: this['setHeader'];
    pobierzNagłówek: this['getHeader'];
    dopiszNagłówek: this['appendHeader'];
    czyNagłówkiWysłane: this['isHeadersSent'];
    ustawObsługęBłędów: this['setErrorHandler'];
    ustawObsługęNieznalezionych: this['setNotFoundHandler'];
    pobierzSerwerHttp: this['getHttpServer'];
    ustawSerwerHttp: this['setHttpServer'];
    pobierzInstancję: this['getInstance'];
    ustawInstancję: this['setInstance'];
    pobierzTyp: this['getType'];
    pobierzAdresŻądania: this['getRequestUrl'];
    pobierzMetodęŻądania: this['getRequestMethod'];
    pobierzHostaŻądania: this['getRequestHostname'];
    ustawSilnikWidoków: this['setViewEngine'];
    użyjPlikówStatycznych: this['useStaticAssets'];
    zarejestrujPośrednikParsowania: this['registerParserMiddleware'];
    utwórzFabrykęPośredników: this['createMiddlewareFactory'];
    zastosujFiltrWersji: this['applyVersionFilter'];
    zainicjujSerwerHttp: this['initHttpServer'];
    normalizujŚcieżkę: this['normalizePath'];
    zainicjuj: this['init'];
    włączCors: this['enableCors'];
    ustawPrzyWywołaniuTrasy: this['setOnRouteTriggered'];
    pobierzPrzyWywołaniuTrasy: this['getOnRouteTriggered'];
    ustawHakŻądania: this['setOnRequestHook'];
    ustawHakOdpowiedzi: this['setOnResponseHook'];
    /** Chronione pola Nest, czytelne w podklasie pod polską nazwą. */
    readonly instancja: any;
    readonly serwerHttp: TServer;
    przyWywołaniuTrasy: ReturnType<this['getOnRouteTriggered']>;
  }
  interface ApplicationConfig {
    ustawPrefiks: this['setGlobalPrefix'];
    pobierzPrefiks: this['getGlobalPrefix'];
    ustawOpcjePrefiksu: this['setGlobalPrefixOptions'];
    pobierzOpcjePrefiksu: this['getGlobalPrefixOptions'];
    ustawAdapterIo: this['setIoAdapter'];
    pobierzAdapterIo: this['getIoAdapter'];
    dodajGlobalnyPotok: this['addGlobalPipe'];
    użyjGlobalnychPotoków: this['useGlobalPipes'];
    pobierzGlobalnePotoki: this['getGlobalPipes'];
    dodajGlobalnyFiltr: this['addGlobalFilter'];
    użyjGlobalnychFiltrów: this['useGlobalFilters'];
    pobierzGlobalneFiltry: this['getGlobalFilters'];
    dodajGlobalnyPrzechwytywacz: this['addGlobalInterceptor'];
    użyjGlobalnychPrzechwytywaczy: this['useGlobalInterceptors'];
    pobierzGlobalnePrzechwytywacze: this['getGlobalInterceptors'];
    dodajGlobalnegoStrażnika: this['addGlobalGuard'];
    użyjGlobalnychStrażników: this['useGlobalGuards'];
    pobierzGlobalnychStrażników: this['getGlobalGuards'];
    dodajGlobalnyPotokŻądania: this['addGlobalRequestPipe'];
    pobierzGlobalnePotokiŻądania: this['getGlobalRequestPipes'];
    dodajGlobalnyFiltrŻądania: this['addGlobalRequestFilter'];
    pobierzGlobalneFiltryŻądania: this['getGlobalRequestFilters'];
    dodajGlobalnyPrzechwytywaczŻądania: this['addGlobalRequestInterceptor'];
    pobierzGlobalnePrzechwytywaczeŻądania: this['getGlobalRequestInterceptors'];
    dodajGlobalnegoStrażnikaŻądania: this['addGlobalRequestGuard'];
    pobierzGlobalnychStrażnikówŻądania: this['getGlobalRequestGuards'];
    włączWersjonowanie: this['enableVersioning'];
    pobierzWersjonowanie: this['getVersioning'];
  }
}

type OpcjeOdkrywania = DiscoveryOptions | ZPolskimi<{ include?: Function[]; metadataKey?: string }, typeof ODKRYWANIE>;

export interface DrzewoTrasPolskie {
  ścieżka?: string;
  path?: string;
  moduł?: Type<unknown>;
  module?: Type<unknown>;
  dzieci?: (DrzewoTrasPolskie | Type<unknown>)[];
  children?: (DrzewoTrasPolskie | Type<unknown>)[];
}

interface IdKontekstuPolskie {
  readonly ładunek?: unknown;
  pobierzRodzica?: ContextId['getParent'];
}

metody(AbstractHttpAdapter.prototype, ADAPTER);
pola(AbstractHttpAdapter, { instancja: 'instance', serwerHttp: 'httpServer', przyWywołaniuTrasy: 'onRouteTriggered' });

metody(ApplicationConfig.prototype, {
  ustawPrefiks: 'setGlobalPrefix',
  pobierzPrefiks: 'getGlobalPrefix',
  ustawOpcjePrefiksu: 'setGlobalPrefixOptions',
  pobierzOpcjePrefiksu: 'getGlobalPrefixOptions',
  ustawAdapterIo: 'setIoAdapter',
  pobierzAdapterIo: 'getIoAdapter',
  dodajGlobalnyPotok: 'addGlobalPipe',
  użyjGlobalnychPotoków: 'useGlobalPipes',
  pobierzGlobalnePotoki: 'getGlobalPipes',
  dodajGlobalnyFiltr: 'addGlobalFilter',
  użyjGlobalnychFiltrów: 'useGlobalFilters',
  pobierzGlobalneFiltry: 'getGlobalFilters',
  dodajGlobalnyPrzechwytywacz: 'addGlobalInterceptor',
  użyjGlobalnychPrzechwytywaczy: 'useGlobalInterceptors',
  pobierzGlobalnePrzechwytywacze: 'getGlobalInterceptors',
  dodajGlobalnegoStrażnika: 'addGlobalGuard',
  użyjGlobalnychStrażników: 'useGlobalGuards',
  pobierzGlobalnychStrażników: 'getGlobalGuards',
  dodajGlobalnyPotokŻądania: 'addGlobalRequestPipe',
  pobierzGlobalnePotokiŻądania: 'getGlobalRequestPipes',
  dodajGlobalnyFiltrŻądania: 'addGlobalRequestFilter',
  pobierzGlobalneFiltryŻądania: 'getGlobalRequestFilters',
  dodajGlobalnyPrzechwytywaczŻądania: 'addGlobalRequestInterceptor',
  pobierzGlobalnePrzechwytywaczeŻądania: 'getGlobalRequestInterceptors',
  dodajGlobalnegoStrażnikaŻądania: 'addGlobalRequestGuard',
  pobierzGlobalnychStrażnikówŻądania: 'getGlobalRequestGuards',
  włączWersjonowanie: 'enableVersioning',
  pobierzWersjonowanie: 'getVersioning',
});

// Nest woła `catch` filtra, więc potrzebny jest mostek: nadpisane `przechwyć` też zostanie wywołane.
mostek(BaseExceptionFilter, {
  przechwyć: 'catch',
  obsłużNieznanyBłąd: 'handleUnknownError',
  czyObiektWyjątku: 'isExceptionObject',
  czyBłądHttp: 'isHttpError',
  pobierzKomunikatBłęduHttp: 'getHttpErrorMessage',
});
pola(BaseExceptionFilter, { referencjaAplikacji: 'applicationRef', gospodarzAdapteraHttp: 'httpAdapterHost' });

pola(HttpAdapterHost, { adapterHttp: 'httpAdapter', nasłuch$: 'listen$', inicjalizacja$: 'init$', nasłuchuje: 'listening' });

/** @tłumaczy introspect load getProviders getControllers createDecorator getByRequest createMicroservice createApplicationContext */
zPrzełożeniem(ModuleRef.prototype, 'znajdź', 'get', [undefined, KONTEKST]);
zPrzełożeniem(ModuleRef.prototype, 'rozwiąż', 'resolve', [undefined, undefined, KONTEKST]);
zPrzełożeniem(ModuleRef.prototype, 'zbadaj', 'introspect', [], { zasięg: 'scope' });
metody(ModuleRef.prototype, { utwórz: 'create', zarejestrujŻądanieWgKontekstu: 'registerRequestByContextId' });

metody(Reflector.prototype, {
  pobierz: 'get',
  pobierzWszystkie: 'getAll',
  pobierzWszystkieIPołącz: 'getAllAndMerge',
  pobierzWszystkieZNadpisaniem: 'getAllAndOverride',
});

zPrzełożeniem(LazyModuleLoader.prototype, 'załaduj', 'load', [undefined, OPCJE_APLIKACJI]);

zPrzełożeniem(DiscoveryService.prototype, 'pobierzDostawców', 'getProviders', [ODKRYWANIE]);
zPrzełożeniem(DiscoveryService.prototype, 'pobierzKontrolery', 'getControllers', [ODKRYWANIE]);
metody(DiscoveryService.prototype, { pobierzMetadaneWgDekoratora: 'getMetadataByDecorator', pobierzModuły: 'getModules' });

metody(MetadataScanner.prototype, {
  pobierzNazwyWszystkichMetod: 'getAllMethodNames',
  pobierzNazwyPrzefiltrowanychMetod: 'getAllFilteredMethodNames',
  przeskanujPrototyp: 'scanFromPrototype',
});

metody(ModulesContainer.prototype, { wyczyść: 'clear', pobierzWgId: 'getById', pobierzRejestrCelówRpc: 'getRpcTargetRegistry', dodajCelRpc: 'addRpcTarget' });
pola(ModulesContainer, { idAplikacji: 'applicationId' });

/* ------------------------------------------------------------------ metody statyczne */

/** Dekorator z `createDecorator` ma też `KLUCZ` obok `KEY`. */
const zKluczem = <D extends { KEY: string }>(dekorator: D): D => Object.defineProperty(dekorator, 'KLUCZ', { configurable: true, value: dekorator.KEY });

Object.assign(Reflector, { utwórzDekorator: (opcje?: object) => zKluczem(Reflector.createDecorator(przełóż(opcje, DEKORATOR_METADANYCH) as never)) });
Object.assign(DiscoveryService, { utwórzDekorator: () => zKluczem(DiscoveryService.createDecorator()) });

const ID_KONTEKSTU = { ładunek: 'payload', pobierzRodzica: 'getParent' } as const;
Object.assign(ContextIdFactory, {
  utwórz: () => spolszcz(ContextIdFactory.create(), ID_KONTEKSTU),
  pobierzWgŻądania: (żądanie: Record<string, unknown>, właściwości?: string[]) => spolszcz(ContextIdFactory.getByRequest(żądanie, właściwości), ID_KONTEKSTU),
  zastosuj: (strategia: Parameters<typeof ContextIdFactory.apply>[0]) => ContextIdFactory.apply(strategia),
});

const DRZEWO: Schemat = { klucze: DRZEWO_TRAS, wewnątrz: {} };
(DRZEWO.wewnątrz as Record<string, Schemat>).children = DRZEWO;
Object.assign(RouterModule, { zarejestruj: (trasy: unknown) => RouterModule.register(przełóż(trasy, DRZEWO) as Routes) });

/* ------------------------------------------------------------------ fabryka i kontekst aplikacji */

/** Polskie metody kontekstu aplikacji (`createApplicationContext`, mikrousługa, aplikacja). */
export interface MetodyKontekstu {
  znajdź<T = unknown>(klucz: Klucz<T>, opcje?: OpcjeSzukania): T;
  rozwiąż<T = any>(klucz: Klucz<T>, idKontekstu?: { id: number }, opcje?: OpcjeSzukania): Promise<T>;
  wybierz(moduł: Parameters<INestApplicationContext['select']>[0]): INestApplicationContext & MetodyKontekstu;
  zamknij(): Promise<void>;
  zainicjuj(): Promise<unknown>;
  użyjDziennika: INestApplicationContext['useLogger'];
  opróżnijDzienniki: INestApplicationContext['flushLogs'];
  włączHakiZamknięcia: INestApplicationContext['enableShutdownHooks'];
}

const kontekst = NestApplicationContext.prototype;
zPrzełożeniem(kontekst, 'znajdź', 'get', [undefined, KONTEKST]);
zPrzełożeniem(kontekst, 'rozwiąż', 'resolve', [undefined, undefined, KONTEKST]);
metody(kontekst, {
  wybierz: 'select',
  zamknij: 'close',
  zainicjuj: 'init',
  użyjDziennika: 'useLogger',
  opróżnijDzienniki: 'flushLogs',
  włączHakiZamknięcia: 'enableShutdownHooks',
  zarejestrujŻądanieWgKontekstu: 'registerRequestByContextId',
});

export type OpcjeKontekstuAplikacji = ZPolskimi<NonNullable<Parameters<typeof NestFactory.createApplicationContext>[1]>, typeof OPCJE_APLIKACJI>;

export interface MetodyMikrousługi extends MetodyKontekstu {
  nasłuchuj(): Promise<unknown>;
  na: (zdarzenie: string, obsługa: (...argumenty: any[]) => void) => void;
  rozpakuj<T>(): T;
  użyjAdapteraWebSocket: INestMicroservice['useWebSocketAdapter'];
  użyjGlobalnychFiltrów: INestMicroservice['useGlobalFilters'];
  użyjGlobalnychPotoków: INestMicroservice['useGlobalPipes'];
  użyjGlobalnychPrzechwytywaczy: INestMicroservice['useGlobalInterceptors'];
  użyjGlobalnychStrażników: INestMicroservice['useGlobalGuards'];
}

const MIKROUSŁUGA_Z_APLIKACJI = {
  ...MIKROUSŁUGA_METODY,
  nasłuchuj: 'listen',
  użyjAdapteraWebSocket: 'useWebSocketAdapter',
  użyjGlobalnychFiltrów: 'useGlobalFilters',
  użyjGlobalnychPotoków: 'useGlobalPipes',
  użyjGlobalnychPrzechwytywaczy: 'useGlobalInterceptors',
  użyjGlobalnychStrażników: 'useGlobalGuards',
} as const;

declare module '@nestjs/core/nest-factory.js' {
  interface NestFactoryStatic {
    utwórzMikrousługę<T extends object>(
      moduł: Type<unknown>,
      opcje?: T,
    ): Promise<INestMicroservice & MetodyMikrousługi>;
    utwórzKontekstAplikacji(moduł: Type<unknown>, opcje?: OpcjeKontekstuAplikacji): Promise<INestApplicationContext & MetodyKontekstu>;
  }
}

const fabryka = Object.getPrototypeOf(NestFactory) as object;
Object.assign(fabryka, {
  utwórzMikrousługę: async (moduł: Type<unknown>, opcje?: object) =>
    spolszcz(await NestFactory.createMicroservice(moduł, przełóż(opcje, OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ)), MIKROUSŁUGA_Z_APLIKACJI),
  utwórzKontekstAplikacji: (moduł: Type<unknown>, opcje?: object) =>
    NestFactory.createApplicationContext(moduł, przełóż(opcje, OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ)),
});

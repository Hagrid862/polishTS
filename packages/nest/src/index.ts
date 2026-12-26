/** Polskie nazwy najczęściej używanych części NestJS. Pod spodem pozostaje zwykły Nest. */
import 'reflect-metadata';
import {
  Module,
  type DynamicModule,
  type HttpServer,
  type INestApplication,
  type INestMicroservice,
  type ModuleMetadata,
  type NestApplicationOptions,
  type NestHybridApplicationOptions,
  type Type,
  type VersioningOptions,
} from '@nestjs/common';
import { NestFactory, type AbstractHttpAdapter } from '@nestjs/core';
import { przełóż, spolszcz, type Przełożone, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import {
  ADAPTER,
  HAKI_ZAMKNIĘCIA,
  KONTEKST,
  MIKROUSŁUGA,
  MIKROUSŁUGA_METODY,
  MODUŁ_DYNAMICZNY,
  OPCJE_APLIKACJI,
  OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ,
  PRZEDROSTEK_GLOBALNY,
  WERSJONOWANIE,
} from './klucze.js';

export {
  // Klasy i wstrzykiwanie
  Inject as Wstrzyknij,
  Global as Globalny,
  Optional as Opcjonalny,
  forwardRef as odwołanieWprzód,
  // Metody HTTP
  Get as Pobierz,
  Post as Dodaj,
  Put as Zastąp,
  Patch as Popraw,
  Delete as Skasuj,
  All as Wszystkie,
  // Parametry żądania
  Body as Treść,
  Param as Parametr,
  Query as Zapytanie,
  Headers as Nagłówki,
  Req as Żądanie,
  // Odpowiedź
  HttpCode as KodHttp,
  Header as UstawNagłówek,
  Redirect as Przekieruj,
  HttpStatus as Status,
  // Potoki, strażnicy, filtry, przechwytywacze
  UseGuards as UżyjStrażników,
  UsePipes as UżyjPotoków,
  UseFilters as UżyjFiltrów,
  UseInterceptors as UżyjPrzechwytywaczy,
  Catch as Przechwyć,
  DefaultValuePipe as WartośćDomyślna,
  // Wyjątki
  HttpException as WyjątekHttp,
  BadRequestException as BłędneŻądanie,
  UnauthorizedException as BrakUwierzytelnienia,
  ForbiddenException as BrakDostępu,
  NotFoundException as NieZnaleziono,
  MethodNotAllowedException as NiedozwolonaMetoda,
  ConflictException as Konflikt,
  UnprocessableEntityException as NieprzetwarzalnaTreść,
  InternalServerErrorException as BłądSerwera,
  ServiceUnavailableException as UsługaNiedostępna,
} from '@nestjs/common';
export type {
  PipeTransform as Potok,
  CanActivate as Strażnik,
  ExceptionFilter as FiltrWyjątków,
  NestInterceptor as Przechwytywacz,
  NestMiddleware as Pośrednik,
  OnModuleInit as PrzyStarcieModułu,
  OnModuleDestroy as PrzyZamknięciuModułu,
} from '@nestjs/common';

export * from './opcje.js';
// Po `opcje.js`: mostki owijają metody już z przełożonymi opcjami.
import './chronione.js';

/** `DynamicModule`, także z polskimi kluczami. */
export type ModułDynamicznyPolski = Przełożone<DynamicModule, typeof MODUŁ_DYNAMICZNY>;

export interface OpisModułu extends ModuleMetadata {
  importy?: (NonNullable<ModuleMetadata['imports']>[number] | ModułDynamicznyPolski | Promise<ModułDynamicznyPolski>)[];
  kontrolery?: ModuleMetadata['controllers'];
  dostawcy?: ModuleMetadata['providers'];
  eksporty?: ModuleMetadata['exports'];
}

const KLUCZE = { importy: 'imports', kontrolery: 'controllers', dostawcy: 'providers', eksporty: 'exports' } as const;

/** Moduł dynamiczny (np. z `forRoot`) może mieć polskie klucze. */
const dynamiczny = (moduł: unknown): unknown => (moduł instanceof Promise ? moduł.then(dynamiczny) : przełóż(moduł, MODUŁ_DYNAMICZNY));

/** `@Module`, który przyjmuje także polskie klucze. */
export function Moduł(opis: OpisModułu): ClassDecorator {
  const metadane = przełóż(opis, KLUCZE) as ModuleMetadata;
  return Module(metadane.imports ? { ...metadane, imports: metadane.imports.map(dynamiczny) as ModuleMetadata['imports'] & {} } : metadane);
}

/** Pozostałe metody INestApplication: polska nazwa → angielska. */
const APLIKACJA = {
  podłączMikrousługę: 'connectMicroservice',
  włączHakiZamknięcia: 'enableShutdownHooks',
  włączWersjonowanie: 'enableVersioning',
  opróżnijDzienniki: 'flushLogs',
  pobierzAdapterHttp: 'getHttpAdapter',
  pobierzSerwerHttp: 'getHttpServer',
  pobierzMikrousługi: 'getMicroservices',
  zainicjuj: 'init',
  zarejestrujŻądanieWgKontekstu: 'registerRequestByContextId',
  rozwiąż: 'resolve',
  wybierz: 'select',
  uruchomWszystkieMikrousługi: 'startAllMicroservices',
  użyj: 'use',
  użyjGlobalnychFiltrów: 'useGlobalFilters',
  użyjGlobalnychStrażników: 'useGlobalGuards',
  użyjGlobalnychPrzechwytywaczy: 'useGlobalInterceptors',
  użyjDziennika: 'useLogger',
  użyjAdapteraWebSocket: 'useWebSocketAdapter',
} as const;

/** Przełożenie argumentów metod, które przyjmują opcje. */
const OPCJE_METOD: Partial<Record<keyof typeof APLIKACJA, readonly (Record<string, string> | undefined)[]>> = {
  włączWersjonowanie: [WERSJONOWANIE],
  włączHakiZamknięcia: [undefined, HAKI_ZAMKNIĘCIA],
  podłączMikrousługę: [undefined, MIKROUSŁUGA],
  wybierz: [MODUŁ_DYNAMICZNY, KONTEKST],
  // `contextId` z samym `id` wraca jako ten sam obiekt.
  rozwiąż: [undefined, KONTEKST, KONTEKST],
};

/** Metody, których wynik też ma polskie nazwy. */
const WYNIKI_METOD: Partial<Record<keyof typeof APLIKACJA, Record<string, string>>> = {
  pobierzAdapterHttp: ADAPTER,
  podłączMikrousługę: MIKROUSŁUGA_METODY,
};

type OpcjeKontekstu = ZPolskimi<{ strict?: boolean; each?: boolean }, typeof KONTEKST>;
type Klucz<T> = Type<T> | string | symbol;

/** Metody, których opcje lub wynik mają polskie nazwy. */
interface ZPrzełożeniem {
  włączWersjonowanie(opcje?: VersioningOptions | Przełożone<VersioningOptions, typeof WERSJONOWANIE>): INestApplication;
  włączHakiZamknięcia(
    sygnały?: Parameters<INestApplication['enableShutdownHooks']>[0],
    opcje?: ZPolskimi<NonNullable<Parameters<INestApplication['enableShutdownHooks']>[1]>, typeof HAKI_ZAMKNIĘCIA>,
  ): INestApplication;
  podłączMikrousługę<T extends object = any>(
    opcje: T,
    hybrydowe?: ZPolskimi<NestHybridApplicationOptions, typeof MIKROUSŁUGA>,
  ): INestMicroservice & ZPolami<INestMicroservice, typeof MIKROUSŁUGA_METODY>;
  pobierzAdapterHttp(): HttpServer & ZPolami<Required<HttpServer>, typeof ADAPTER>;
  wybierz(
    moduł: Parameters<INestApplication['select']>[0] | ModułDynamicznyPolski,
    opcje?: ZPolskimi<{ abortOnError?: boolean }, typeof KONTEKST>,
  ): ReturnType<INestApplication['select']>;
  rozwiąż<T = any>(klucz: Klucz<T>, kontekst?: { id: number }, opcje?: OpcjeKontekstu): Promise<T>;
}

type Pozostałe = { [N in Exclude<keyof typeof APLIKACJA, keyof ZPrzełożeniem>]: INestApplication[(typeof APLIKACJA)[N]] } & ZPrzełożeniem;

export type OpcjeAplikacji = ZPolskimi<NestApplicationOptions, typeof OPCJE_APLIKACJI> & {
  instrumentacja?: { dekoratorInstancji: (instancja: unknown) => unknown };
};

export type Aplikacja = INestApplication & Pozostałe & {
  nasłuchuj(port: number | string, host?: string): Promise<unknown>;
  zamknij(): Promise<void>;
  znajdź<T = unknown>(klucz: Type<T> | string | symbol, opcje?: OpcjeKontekstu): T;
  adres(): Promise<string>;
  ustawPrefiks(prefiks: string, opcje?: ZPolskimi<NonNullable<Parameters<INestApplication['setGlobalPrefix']>[1]>, typeof PRZEDROSTEK_GLOBALNY>): void;
  użyjGlobalnychPotoków(...potoki: Parameters<INestApplication['useGlobalPipes']>): void;
  włączCors(...opcje: Parameters<INestApplication['enableCors']>): void;
};

/** @tłumaczy listen */
export async function utwórzAplikację(moduł: Type<unknown>, opcje: OpcjeAplikacji = {}): Promise<Aplikacja> {
  return spolszczAplikację(await NestFactory.create(moduł, przełóż(opcje, OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ) as NestApplicationOptions));
}

function spolszczAplikację(utworzona: INestApplication): Aplikacja {
  const aplikacja = utworzona as unknown as Aplikacja;
  const metody: Omit<Aplikacja, keyof INestApplication | keyof Pozostałe> = {
    nasłuchuj: (port: number | string, host?: string) => (host ? aplikacja.listen(port, host) : aplikacja.listen(port)),
    zamknij: () => aplikacja.close(),
    znajdź: <T>(klucz: Type<T> | string | symbol, opcje?: OpcjeKontekstu): T =>
      aplikacja.get(klucz, przełóż(opcje, KONTEKST) as { strict?: boolean }) as T,
    adres: () => aplikacja.getUrl(),
    ustawPrefiks: (prefiks: string, opcje?: object) => void aplikacja.setGlobalPrefix(prefiks, przełóż(opcje, PRZEDROSTEK_GLOBALNY)),
    użyjGlobalnychPotoków: (...potoki: Parameters<INestApplication['useGlobalPipes']>) => void aplikacja.useGlobalPipes(...potoki),
    włączCors: (...argumenty: Parameters<INestApplication['enableCors']>) => aplikacja.enableCors(...argumenty),
  };
  // Nest zwraca pośrednika, który odrzuca zwykłe przypisanie nowych właściwości, więc je definiujemy.
  for (const [nazwa, value] of Object.entries(metody)) Object.defineProperty(aplikacja, nazwa, { value, configurable: true, writable: true });
  for (const [polska, angielska] of Object.entries(APLIKACJA) as [keyof typeof APLIKACJA, string][]) {
    const tabele = OPCJE_METOD[polska];
    const wynik = WYNIKI_METOD[polska];
    const value = (...argumenty: unknown[]) => {
      const zwrot = (aplikacja as any)[angielska](...argumenty.map((a, i) => (tabele?.[i] ? przełóż(a, tabele[i]!) : a)));
      return wynik ? spolszcz(zwrot, wynik) : zwrot;
    };
    Object.defineProperty(aplikacja, polska, { value, configurable: true, writable: true });
  }
  return aplikacja;
}

declare module '@nestjs/core/nest-factory.js' {
  interface NestFactoryStatic {
    /** `NestFactory.create` z polskimi opcjami i polskimi metodami aplikacji. */
    utwórz(moduł: Type<unknown>, opcje?: OpcjeAplikacji): Promise<Aplikacja>;
    utwórz(moduł: Type<unknown>, adapter: AbstractHttpAdapter, opcje?: OpcjeAplikacji): Promise<Aplikacja>;
  }
}

Object.defineProperty(Object.getPrototypeOf(NestFactory) as object, 'utwórz', {
  configurable: true,
  writable: true,
  value: async (moduł: Type<unknown>, ...reszta: unknown[]) =>
    spolszczAplikację(await (NestFactory.create as (...argumenty: unknown[]) => Promise<INestApplication>)(
      moduł,
      ...reszta.map((a) => przełóż(a, OPCJE_APLIKACJI_Z_INSTRUMENTACJĄ)),
    )),
});

/** Tworzy aplikację i zaczyna nasłuchiwać. */
export async function uruchom(moduł: Type<unknown>, port: number | string = 3000, opcje?: OpcjeAplikacji): Promise<Aplikacja> {
  const aplikacja = await utwórzAplikację(moduł, opcje);
  await aplikacja.nasłuchuj(port);
  return aplikacja;
}
export * from './reszta.js';
export * from './rdzen.js';
export type * from './typy-pl.js';

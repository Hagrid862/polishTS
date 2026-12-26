/** Polish names for the everyday parts of NestJS. Everything underneath stays ordinary Nest. */
import 'reflect-metadata';
import { Module, type INestApplication, type ModuleMetadata, type NestApplicationOptions, type Type } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

export {
  // Classes and injection
  Controller as Kontroler,
  Injectable as Wstrzykiwalny,
  Inject as Wstrzyknij,
  Global as Globalny,
  Optional as Opcjonalny,
  forwardRef as odwołanieWprzód,
  // HTTP methods
  Get as Pobierz,
  Post as Dodaj,
  Put as Zastąp,
  Patch as Popraw,
  Delete as Skasuj,
  All as Wszystkie,
  // Request parameters
  Body as Treść,
  Param as Parametr,
  Query as Zapytanie,
  Headers as Nagłówki,
  Req as Żądanie,
  Res as Odpowiedź,
  // Response
  HttpCode as KodHttp,
  Header as UstawNagłówek,
  Redirect as Przekieruj,
  HttpStatus as Status,
  // Pipes, guards, filters, interceptors
  UseGuards as UżyjStrażników,
  UsePipes as UżyjPotoków,
  UseFilters as UżyjFiltrów,
  UseInterceptors as UżyjPrzechwytywaczy,
  Catch as Przechwyć,
  ParseIntPipe as ParsujLiczbęCałkowitą,
  ParseFloatPipe as ParsujLiczbę,
  ParseBoolPipe as ParsujLogiczną,
  ParseUUIDPipe as ParsujUUID,
  DefaultValuePipe as WartośćDomyślna,
  ValidationPipe as PotokWalidacji,
  // Exceptions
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
  Logger as Dziennik,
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

export interface OpisModułu extends ModuleMetadata {
  importy?: ModuleMetadata['imports'];
  kontrolery?: ModuleMetadata['controllers'];
  dostawcy?: ModuleMetadata['providers'];
  eksporty?: ModuleMetadata['exports'];
}

const KLUCZE = { importy: 'imports', kontrolery: 'controllers', dostawcy: 'providers', eksporty: 'exports' } as const;

/** `@Module` that also accepts Polish keys. */
export function Moduł(opis: OpisModułu): ClassDecorator {
  const metadane = Object.fromEntries(
    Object.entries(opis).map(([klucz, wartość]) => [KLUCZE[klucz as keyof typeof KLUCZE] ?? klucz, wartość]),
  );
  return Module(metadane as ModuleMetadata);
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

type Pozostałe = { [N in keyof typeof APLIKACJA]: INestApplication[(typeof APLIKACJA)[N]] };

export type Aplikacja = INestApplication & Pozostałe & {
  nasłuchuj(port: number | string, host?: string): Promise<unknown>;
  zamknij(): Promise<void>;
  znajdź<T = unknown>(klucz: Type<T> | string | symbol): T;
  adres(): Promise<string>;
  ustawPrefiks(prefiks: string): void;
  użyjGlobalnychPotoków(...potoki: Parameters<INestApplication['useGlobalPipes']>): void;
  włączCors(...opcje: Parameters<INestApplication['enableCors']>): void;
};

/** @tłumaczy listen */
export async function utwórzAplikację(moduł: Type<unknown>, opcje: NestApplicationOptions = {}): Promise<Aplikacja> {
  const aplikacja = (await NestFactory.create(moduł, opcje)) as Aplikacja;
  const metody: Omit<Aplikacja, keyof INestApplication | keyof Pozostałe> = {
    nasłuchuj: (port: number | string, host?: string) => (host ? aplikacja.listen(port, host) : aplikacja.listen(port)),
    zamknij: () => aplikacja.close(),
    znajdź: <T>(klucz: Type<T> | string | symbol): T => aplikacja.get(klucz) as T,
    adres: () => aplikacja.getUrl(),
    ustawPrefiks: (prefiks: string) => void aplikacja.setGlobalPrefix(prefiks),
    użyjGlobalnychPotoków: (...potoki: Parameters<INestApplication['useGlobalPipes']>) => void aplikacja.useGlobalPipes(...potoki),
    włączCors: (...argumenty: Parameters<INestApplication['enableCors']>) => aplikacja.enableCors(...argumenty),
  };
  // Nest returns a proxy that rejects plain assignment of new properties, so define them instead.
  for (const [nazwa, value] of Object.entries(metody)) Object.defineProperty(aplikacja, nazwa, { value, configurable: true, writable: true });
  for (const [polska, angielska] of Object.entries(APLIKACJA)) {
    const value = (...argumenty: unknown[]) => (aplikacja as any)[angielska](...argumenty);
    Object.defineProperty(aplikacja, polska, { value, configurable: true, writable: true });
  }
  return aplikacja;
}

/** Creates the application and starts listening. */
export async function uruchom(moduł: Type<unknown>, port: number | string = 3000, opcje?: NestApplicationOptions): Promise<Aplikacja> {
  const aplikacja = await utwórzAplikację(moduł, opcje);
  await aplikacja.nasłuchuj(port);
  return aplikacja;
}
export * from './reszta.js';
export type * from './typy-pl.js';

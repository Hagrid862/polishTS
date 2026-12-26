/**
 * Części NestJS, które przyjmują opcje także po polsku, oraz polskie nazwy metod ich obiektów.
 * Klasy są podklasami oryginałów (dziedziczą metadane wstrzykiwania), dekoratory to te same funkcje
 * z przełożonymi argumentami. Wyjątki i `Dziennik` pozostają tymi samymi klasami co w Nest.
 */
import {
  ClassSerializerInterceptor,
  ConfigurableModuleBuilder,
  ConsoleLogger,
  Controller,
  FileTypeValidator,
  HttpException,
  Injectable,
  Logger,
  MaxFileSizeValidator,
  ParseArrayPipe,
  ParseBoolPipe,
  ParseDatePipe,
  ParseEnumPipe,
  ParseFilePipe,
  ParseFilePipeBuilder,
  ParseFloatPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  RequestMapping,
  Res,
  Response,
  SerializeOptions,
  SetMetadata,
  Sse,
  StreamableFile,
  ValidationPipe,
  type ClassSerializerInterceptorOptions,
  type ConfigurableModuleBuilderOptions,
  type ConsoleLoggerOptions,
  type ControllerOptions,
  type CustomDecorator,
  type FileTypeValidatorOptions,
  type MaxFileSizeValidatorOptions,
  type ParseArrayPipeOptions,
  type ParseBoolPipeOptions,
  type ParseDatePipeOptions,
  type ParseEnumPipeOptions,
  type ParseFileOptions,
  type ParseFloatPipeOptions,
  type ParseIntPipeOptions,
  type ParseUUIDPipeOptions,
  type ValidationPipeOptions,
} from '@nestjs/common';
import type { Readable } from 'node:stream';
import { przełóż, spolszcz, zKluczami, type ZPolskimi } from '@polishts/klucze';
import {
  BUDOWNICZY,
  DZIENNIK,
  KONSOLA,
  KONTROLER,
  MAPOWANIE,
  PARAMETR_ODPOWIEDZI,
  PARSOWANIE,
  PLIK,
  PRZEKSZTAŁCANIE,
  ROZMIAR_PLIKU,
  SERIALIZACJA,
  STRUMIEŃ,
  TABLICA,
  TYP_PLIKU,
  WALIDACJA,
  WSTRZYKIWALNY,
  WYJĄTEK,
  ZDARZENIA_SERWERA,
} from './klucze.js';

declare module '@nestjs/common' {
  interface HttpExceptionOptions {
    przyczyna?: unknown;
    opis?: string;
  }
  interface HttpException {
    readonly przyczyna: unknown;
    pobierzOdpowiedź: this['getResponse'];
    pobierzStatus: this['getStatus'];
  }
  interface ConsoleLogger {
    wypisz: this['log'];
    błąd: this['error'];
    ostrzeż: this['warn'];
    debuguj: this['debug'];
    szczegółowo: this['verbose'];
    krytyczny: this['fatal'];
    ustawPoziomyDziennika: this['setLogLevels'];
    ustawKontekst: this['setContext'];
    zresetujKontekst: this['resetContext'];
    czyPoziomWłączony: this['isLevelEnabled'];
  }
  interface Logger {
    wypisz: this['log'];
    błąd: this['error'];
    ostrzeż: this['warn'];
    debuguj: this['debug'];
    szczegółowo: this['verbose'];
    krytyczny: this['fatal'];
    readonly lokalnaInstancja: this['localInstance'];
  }
  interface StreamableFile {
    readonly opcje: OpcjeStrumienia;
    pobierzStrumień: this['getStream'];
    pobierzNagłówki(): ReturnType<this['getHeaders']> & { readonly typ: string; readonly dyspozycja: string | string[] | undefined; readonly długość: number | undefined };
    readonly obsługaBłędów: this['errorHandler'];
    readonly dziennikBłędów: this['errorLogger'];
    ustawObsługęBłędów: this['setErrorHandler'];
    ustawDziennikBłędów: this['setErrorLogger'];
  }
  interface ValidationPipe {
    utwórzFabrykęWyjątków: this['createExceptionFactory'];
  }
  interface ParseFilePipe {
    pobierzWalidatory: this['getValidators'];
  }
  interface ParseFilePipeBuilder {
    dodajWalidatorRozmiaru(opcje: OpcjeWalidatoraRozmiaru): this;
    dodajWalidatorTypu(opcje: OpcjeWalidatoraTypu): this;
    dodajWalidator: this['addValidator'];
    zbuduj(opcje?: Omit<OpcjeParsowaniaPlikuPolskie, 'validators' | 'walidatory'>): ParseFilePipe;
  }
  interface ConfigurableModuleBuilder<ModuleOptions, StaticMethodKey extends string, FactoryClassMethodKey extends string, ExtraModuleDefinitionOptions> {
    ustawDodatki: this['setExtras'];
    ustawNazwęMetodyKlasy: this['setClassMethodName'];
    ustawNazwęMetodyFabryki: this['setFactoryMethodName'];
    zbuduj: this['build'];
  }
}

/** Polskie metody na prototypie; wołają angielskie na tym samym obiekcie, więc nadpisania działają. */
function metody(prototyp: object, tabela: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      writable: true,
      value(this: any, ...argumenty: unknown[]) {
        return this[angielska](...argumenty);
      },
    });
  }
}

function gettery(prototyp: object, tabela: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      get(this: any) {
        return this[angielska];
      },
    });
  }
}

const DZIENNIKI = {
  wypisz: 'log',
  błąd: 'error',
  ostrzeż: 'warn',
  debuguj: 'debug',
  szczegółowo: 'verbose',
  krytyczny: 'fatal',
} as const;

metody(ConsoleLogger.prototype, DZIENNIKI);
metody(ConsoleLogger.prototype, {
  ustawPoziomyDziennika: 'setLogLevels',
  ustawKontekst: 'setContext',
  zresetujKontekst: 'resetContext',
  czyPoziomWłączony: 'isLevelEnabled',
});
metody(Logger.prototype, DZIENNIKI);
gettery(Logger.prototype, { lokalnaInstancja: 'localInstance' });
// Metody statyczne (`Dziennik.wypisz`).
metody(Logger, DZIENNIKI);

// Opcje `new Dziennik(kontekst, { sygnaturaCzasowa })` czyta dopiero prywatna metoda.
const prototypDziennika = Logger.prototype as any;
const lokalna = prototypDziennika.registerLocalInstanceRef;
prototypDziennika.registerLocalInstanceRef = function (this: any) {
  this.options = przełóż(this.options, DZIENNIK);
  return lokalna.call(this);
};

// Wszystkie wyjątki Nest przechodzą przez te dwa miejsca, więc klasy i `instanceof` zostają bez zmian.
const wyodrębnij = HttpException.extractDescriptionAndOptionsFrom;
HttpException.extractDescriptionAndOptionsFrom = function (opisLubOpcje) {
  return wyodrębnij.call(this, przełóż(opisLubOpcje, WYJĄTEK));
};
const przyczyna = HttpException.prototype.initCause;
HttpException.prototype.initCause = function () {
  const wyjątek = this as any;
  wyjątek.options = przełóż(wyjątek.options, WYJĄTEK);
  przyczyna.call(this);
};
gettery(HttpException.prototype, { przyczyna: 'cause' });
metody(HttpException.prototype, { pobierzOdpowiedź: 'getResponse', pobierzStatus: 'getStatus' });

metody(StreamableFile.prototype, {
  pobierzStrumień: 'getStream',
  ustawObsługęBłędów: 'setErrorHandler',
  ustawDziennikBłędów: 'setErrorLogger',
});
gettery(StreamableFile.prototype, { obsługaBłędów: 'errorHandler', dziennikBłędów: 'errorLogger' });
Object.defineProperty(StreamableFile.prototype, 'opcje', {
  configurable: true,
  get(this: any) {
    return spolszcz(this.options, STRUMIEŃ);
  },
});
Object.defineProperty(StreamableFile.prototype, 'pobierzNagłówki', {
  configurable: true,
  writable: true,
  value(this: StreamableFile) {
    return spolszcz(this.getHeaders(), STRUMIEŃ);
  },
});

metody(ValidationPipe.prototype, { utwórzFabrykęWyjątków: 'createExceptionFactory' });
metody(Logger, { pobierzSygnaturęCzasową: 'getTimestamp' });
/** @tłumaczy addMaxSizeValidator addFileTypeValidator getHeaders */
metody(ParseFilePipe.prototype, { pobierzWalidatory: 'getValidators' });
metody(ParseFilePipeBuilder.prototype, { dodajWalidator: 'addValidator' });
for (const [polska, angielska, tabela] of [
  ['dodajWalidatorRozmiaru', 'addMaxSizeValidator', ROZMIAR_PLIKU],
  ['dodajWalidatorTypu', 'addFileTypeValidator', TYP_PLIKU],
  ['zbuduj', 'build', PLIK],
] as const) {
  Object.defineProperty(ParseFilePipeBuilder.prototype, polska, {
    configurable: true,
    writable: true,
    value(this: any, opcje?: unknown) {
      return this[angielska](przełóż(opcje, tabela));
    },
  });
}
metody(ConfigurableModuleBuilder.prototype, {
  ustawDodatki: 'setExtras',
  ustawNazwęMetodyKlasy: 'setClassMethodName',
  ustawNazwęMetodyFabryki: 'setFactoryMethodName',
  zbuduj: 'build',
});

type OpcjePrzekształcania = ZPolskimi<NonNullable<ValidationPipeOptions['transformOptions']>, typeof PRZEKSZTAŁCANIE>;
export type OpcjeWalidacji = Omit<ZPolskimi<ValidationPipeOptions, typeof WALIDACJA>, 'transformOptions' | 'opcjePrzekształcania'> & {
  transformOptions?: OpcjePrzekształcania;
  opcjePrzekształcania?: OpcjePrzekształcania;
};
export type OpcjeSerializacjiKlas = ZPolskimi<ZPolskimi<NonNullable<Parameters<typeof SerializeOptions>[0]>, typeof PRZEKSZTAŁCANIE>, typeof SERIALIZACJA>;
export type OpcjePrzechwytywaczaKlas = ZPolskimi<ZPolskimi<ClassSerializerInterceptorOptions, typeof PRZEKSZTAŁCANIE>, typeof SERIALIZACJA>;
export type OpcjeParsowaniaLiczby = ZPolskimi<ParseIntPipeOptions, typeof PARSOWANIE>;
export type OpcjeParsowaniaUłamka = ZPolskimi<ParseFloatPipeOptions, typeof PARSOWANIE>;
export type OpcjeParsowaniaLogicznej = ZPolskimi<ParseBoolPipeOptions, typeof PARSOWANIE>;
export type OpcjeParsowaniaUuid = ZPolskimi<ParseUUIDPipeOptions, typeof PARSOWANIE>;
export type OpcjeParsowaniaDaty = ZPolskimi<ParseDatePipeOptions, typeof PARSOWANIE>;
export type OpcjeParsowaniaWyliczenia = ZPolskimi<ParseEnumPipeOptions, typeof PARSOWANIE>;
export type OpcjeParsowaniaTablicyPolskie = Omit<OpcjeWalidacji, 'transform' | 'przekształć' | 'validateCustomDecorators' | 'walidujWłasneDekoratory' | 'exceptionFactory' | 'fabrykaWyjątków'>
  & ZPolskimi<Pick<ParseArrayPipeOptions, 'items' | 'separator' | 'optional' | 'exceptionFactory'>, typeof TABLICA & typeof PARSOWANIE>;
export type OpcjeParsowaniaPlikuPolskie = ZPolskimi<ParseFileOptions, typeof PLIK>;
export type OpcjeWalidatoraRozmiaru = MaxFileSizeValidatorOptions | (Omit<MaxFileSizeValidatorOptions, 'maxSize'> & ZPolskimi<Partial<MaxFileSizeValidatorOptions>, typeof ROZMIAR_PLIKU> & { maksRozmiar: number });
export type OpcjeWalidatoraTypu = FileTypeValidatorOptions | (Omit<FileTypeValidatorOptions, 'fileType'> & ZPolskimi<Partial<FileTypeValidatorOptions>, typeof TYP_PLIKU> & { typPliku: string | RegExp });
export type OpcjeDziennikaPl = ZPolskimi<ConsoleLoggerOptions, typeof KONSOLA>;
export type OpcjeBudowniczego = ZPolskimi<ConfigurableModuleBuilderOptions, typeof BUDOWNICZY>;
export type OpcjeStrumienia = ZPolskimi<NonNullable<ConstructorParameters<typeof StreamableFile>[1]>, typeof STRUMIEŃ>;
export type OpcjeKontroleraPolskie = ZPolskimi<ControllerOptions & { version?: string | string[] | symbol }, typeof KONTROLER>;

const angielskaWalidacja = (opcje: unknown): any => przełóż(opcje as object, { klucze: WALIDACJA, wewnątrz: { transformOptions: { klucze: PRZEKSZTAŁCANIE } } });

/** `ValidationPipe`. @tłumaczy ValidationPipe */
export class PotokWalidacji extends ValidationPipe {
  constructor(opcje?: OpcjeWalidacji) {
    super(angielskaWalidacja(opcje));
  }
}

/** `ParseIntPipe`. @tłumaczy ParseIntPipe */
export class ParsujLiczbęCałkowitą extends ParseIntPipe {
  constructor(opcje?: OpcjeParsowaniaLiczby) {
    super(przełóż(opcje, PARSOWANIE));
  }
}

/** `ParseFloatPipe`. @tłumaczy ParseFloatPipe */
export class ParsujLiczbę extends ParseFloatPipe {
  constructor(opcje?: OpcjeParsowaniaUłamka) {
    super(przełóż(opcje, PARSOWANIE));
  }
}

/** `ParseBoolPipe`. @tłumaczy ParseBoolPipe */
export class ParsujLogiczną extends ParseBoolPipe {
  constructor(opcje?: OpcjeParsowaniaLogicznej) {
    super(przełóż(opcje, PARSOWANIE));
  }
}

/** `ParseUUIDPipe`. @tłumaczy ParseUUIDPipe */
export class ParsujUUID extends ParseUUIDPipe {
  constructor(opcje?: OpcjeParsowaniaUuid) {
    super(przełóż(opcje, PARSOWANIE));
  }
}

/** `ParseDatePipe`. @tłumaczy ParseDatePipe */
export class ParsujDatę extends ParseDatePipe {
  constructor(opcje?: OpcjeParsowaniaDaty) {
    super(przełóż(opcje, PARSOWANIE));
  }
}

/** `ParseEnumPipe`. @tłumaczy ParseEnumPipe */
export class ParsujWyliczenie<T = any> extends ParseEnumPipe<T> {
  constructor(wyliczenie: T, opcje?: OpcjeParsowaniaWyliczenia) {
    super(wyliczenie, przełóż(opcje, PARSOWANIE));
  }
}

/** `ParseArrayPipe`. @tłumaczy ParseArrayPipe */
export class ParsujTablicę extends ParseArrayPipe {
  constructor(opcje?: OpcjeParsowaniaTablicyPolskie) {
    super(przełóż(angielskaWalidacja(opcje), TABLICA));
  }
}

/** `ParseFilePipe`. @tłumaczy ParseFilePipe */
export class ParsujPlik extends ParseFilePipe {
  constructor(opcje?: OpcjeParsowaniaPlikuPolskie) {
    super(przełóż(opcje, PLIK));
  }
}

/** `MaxFileSizeValidator`. @tłumaczy MaxFileSizeValidator */
export class WalidatorRozmiaruPliku extends MaxFileSizeValidator {
  constructor(opcje: OpcjeWalidatoraRozmiaru) {
    super(przełóż(opcje, ROZMIAR_PLIKU) as MaxFileSizeValidatorOptions);
  }
}

/** `FileTypeValidator`. @tłumaczy FileTypeValidator */
export class WalidatorTypuPliku extends FileTypeValidator {
  constructor(opcje: OpcjeWalidatoraTypu) {
    super(przełóż(opcje, TYP_PLIKU) as FileTypeValidatorOptions);
  }
}

/** `ClassSerializerInterceptor`. @tłumaczy ClassSerializerInterceptor */
export class PrzechwytywaczSerializacji extends ClassSerializerInterceptor {
  constructor(reflektor: any, opcje?: OpcjePrzechwytywaczaKlas) {
    super(reflektor, przełóż(przełóż(opcje, PRZEKSZTAŁCANIE), SERIALIZACJA));
  }
}

type ArgumentyDziennika = [] | [kontekst: string, opcje?: OpcjeDziennikaPl] | [opcje: OpcjeDziennikaPl];

/** `ConsoleLogger`. @tłumaczy ConsoleLogger */
export class DziennikKonsolowy extends ConsoleLogger {
  constructor(...argumenty: ArgumentyDziennika) {
    super(...(argumenty.map((a) => przełóż(a, KONSOLA)) as [string, ConsoleLoggerOptions]));
  }
}

/** `StreamableFile`. @tłumaczy StreamableFile */
export class PlikStrumieniowy extends StreamableFile {
  constructor(źródło: Uint8Array | Readable, opcje?: OpcjeStrumienia) {
    super(źródło as Readable, przełóż(opcje, STRUMIEŃ));
  }
}

/** `ConfigurableModuleBuilder`. @tłumaczy ConfigurableModuleBuilder */
export class BudowniczyKonfigurowalnegoModułu<Opcje> extends ConfigurableModuleBuilder<Opcje> {
  constructor(opcje?: OpcjeBudowniczego) {
    super(przełóż(opcje, BUDOWNICZY));
  }
}

type Statyczne = {
  wypisz: typeof Logger.log;
  błąd: typeof Logger.error;
  ostrzeż: typeof Logger.warn;
  debuguj: typeof Logger.debug;
  szczegółowo: typeof Logger.verbose;
  krytyczny: typeof Logger.fatal;
  pobierzSygnaturęCzasową: typeof Logger.getTimestamp;
};

/** `Logger`; to ta sama klasa. @tłumaczy Logger */
export const Dziennik = Logger as typeof Logger & Statyczne & {
  new (kontekst: string, opcje?: ZPolskimi<{ timestamp?: boolean }, typeof DZIENNIK>): Logger;
};
export type Dziennik = Logger;

/** `@Controller`. @tłumaczy Controller */
export const Kontroler = zKluczami(Controller, { argumenty: [KONTROLER] }) as (prefiksLubOpcje?: string | string[] | OpcjeKontroleraPolskie) => ClassDecorator;

/** `@Injectable`. @tłumaczy Injectable */
export const Wstrzykiwalny = zKluczami(Injectable, { argumenty: [WSTRZYKIWALNY] }) as (
  opcje?: ZPolskimi<NonNullable<Parameters<typeof Injectable>[0]>, typeof WSTRZYKIWALNY>,
) => ClassDecorator;

type ParametrOdpowiedzi = (opcje?: { przepuść?: boolean; passthrough?: boolean }) => ParameterDecorator;

/** `@Res`. @tłumaczy Res */
export const Odpowiedź = zKluczami(Res, { argumenty: [PARAMETR_ODPOWIEDZI] }) as ParametrOdpowiedzi;
/** `@Response`. @tłumaczy Response */
export const OdpowiedźHttp = zKluczami(Response, { argumenty: [PARAMETR_ODPOWIEDZI] }) as ParametrOdpowiedzi;

/** `@Sse`. @tłumaczy Sse */
export const ZdarzeniaSerwera = zKluczami(Sse, { argumenty: [undefined, ZDARZENIA_SERWERA] }) as (
  ścieżka?: string,
  opcje?: ZPolskimi<NonNullable<Parameters<typeof Sse>[1]>, typeof ZDARZENIA_SERWERA>,
) => MethodDecorator;

/** `@RequestMapping`. @tłumaczy RequestMapping */
export const MapowanieŻądań = zKluczami(RequestMapping, { argumenty: [MAPOWANIE] }) as (
  opis?: ZPolskimi<NonNullable<Parameters<typeof RequestMapping>[0]>, typeof MAPOWANIE>,
) => MethodDecorator;

type ZKluczem<D, K> = D & { readonly KLUCZ: K };

/** `@SetMetadata`; dekorator ma też pole `KLUCZ`. @tłumaczy SetMetadata */
export function UstawMetadane<K = string, V = any>(klucz: K, wartość: V): ZKluczem<CustomDecorator<K>, K> {
  return spolszcz(SetMetadata(klucz, wartość), { KLUCZ: 'KEY' }) as ZKluczem<CustomDecorator<K>, K>;
}

/** `@SerializeOptions`. @tłumaczy SerializeOptions */
export function OpcjeSerializacji(opcje: OpcjeSerializacjiKlas): ZKluczem<CustomDecorator, string | symbol> {
  return spolszcz(SerializeOptions(przełóż(przełóż(opcje, PRZEKSZTAŁCANIE), SERIALIZACJA)), { KLUCZ: 'KEY' }) as never;
}

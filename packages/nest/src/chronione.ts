/**
 * Polskie nazwy metod i pól klas Nest, także chronionych: tych, które wywołujesz lub nadpisujesz
 * w podklasie. Nest woła metody pod angielskimi nazwami, więc angielska metoda sprawdza, czy
 * podklasa nadpisała polską, i wtedy ją wywołuje. `super.polska()` daje oryginał Nest.
 */
import {
  ClassSerializerInterceptor,
  ConfigurableModuleBuilder,
  ConsoleLogger,
  DefaultValuePipe,
  FileTypeValidator,
  HttpException,
  Logger,
  MaxFileSizeValidator,
  ParseArrayPipe,
  ParseBoolPipe,
  ParseEnumPipe,
  ParseFilePipe,
  ParseFilePipeBuilder,
  ParseFloatPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  StreamableFile,
  ValidationPipe,
  type ConfigurableModuleBuilderOptions,
} from '@nestjs/common';

type A<F> = F extends (...argumenty: infer Arg) => unknown ? Arg : never;
type W<F> = F extends (...argumenty: any[]) => infer Wynik ? Wynik : never;

declare module '@nestjs/common' {
  interface ConsoleLogger {
    wypisz(komunikat: any, ...parametry: any[]): void;
    błąd(komunikat: any, ...parametry: any[]): void;
    ostrzeż(komunikat: any, ...parametry: any[]): void;
    debuguj(komunikat: any, ...parametry: any[]): void;
    szczegółowo(komunikat: any, ...parametry: any[]): void;
    krytyczny(komunikat: any, ...parametry: any[]): void;
    ustawPoziomyDziennika(...argumenty: A<ConsoleLogger['setLogLevels']>): void;
    ustawKontekst(kontekst: string): void;
    zresetujKontekst(): void;
    czyPoziomWłączony(...argumenty: A<ConsoleLogger['isLevelEnabled']>): boolean;
    pobierzSygnaturęCzasową(): string;
    wypiszKomunikaty(...argumenty: A<ConsoleLogger['printMessages']>): void;
    wypiszJakoJson(...argumenty: A<ConsoleLogger['printAsJson']>): void;
    pobierzObiektDziennikaJson(...argumenty: A<ConsoleLogger['getJsonLogObject']>): W<ConsoleLogger['getJsonLogObject']>;
    formatujPid(pid: number): string;
    formatujKontekst(kontekst: string): string;
    formatujKomunikat(...argumenty: A<ConsoleLogger['formatMessage']>): string;
    komunikatNaTekst(...argumenty: A<ConsoleLogger['stringifyMessage']>): any;
    pokoloruj(...argumenty: A<ConsoleLogger['colorize']>): string;
    wypiszŚladStosu(ślad: string): void;
    zaktualizujIPobierzRóżnicęCzasu(): string;
    formatujRóżnicęCzasu(różnica: number): string;
    pobierzOpcjePodglądu(): W<ConsoleLogger['getInspectOptions']>;
    obiektDziennikaNaTekst(obiekt: Record<string, unknown>): string;
    funkcjaZamieniającaJson(klucz: string, wartość: unknown): unknown;
    pobierzKontekstIKomunikatyDoWypisania(argumenty: unknown[]): W<ConsoleLogger['getContextAndMessagesToPrint']>;
    pobierzKontekstStosIKomunikatyDoWypisania(argumenty: unknown[]): W<ConsoleLogger['getContextAndStackAndMessagesToPrint']>;
    czyFormatStosu(ślad: unknown): boolean;
    pobierzKolorPoziomu(...argumenty: A<ConsoleLogger['getColorByLogLevel']>): (tekst: string) => string;
    opcje: ConsoleLogger['options'];
    kontekst?: string;
    pierwotnyKontekst?: string;
    opcjePodglądu: ConsoleLogger['inspectOptions'];
  }
  interface Logger {
    wypisz(komunikat: any, ...parametry: any[]): void;
    błąd(komunikat: any, ...parametry: any[]): void;
    ostrzeż(komunikat: any, ...parametry: any[]): void;
    debuguj(komunikat: any, ...parametry: any[]): void;
    szczegółowo(komunikat: any, ...parametry: any[]): void;
    krytyczny(komunikat: any, ...parametry: any[]): void;
    readonly lokalnaInstancja: Logger['localInstance'];
    zapisanaLokalnaInstancja: Logger['localInstanceRef'];
    opcje: Logger['options'];
    kontekst?: string;
  }
  interface HttpException {
    pobierzOdpowiedź(): string | object;
    pobierzStatus(): number;
    zainicjujPrzyczynę(): void;
    zainicjujKomunikat(): void;
    zainicjujNazwę(): void;
  }
  interface StreamableFile {
    pobierzStrumień(): W<StreamableFile['getStream']>;
    ustawObsługęBłędów(...argumenty: A<StreamableFile['setErrorHandler']>): StreamableFile;
    ustawDziennikBłędów(...argumenty: A<StreamableFile['setErrorLogger']>): StreamableFile;
    obsłużBłąd: StreamableFile['handleError'];
    wypiszBłąd: StreamableFile['logError'];
    dziennik: Logger;
  }
  interface ValidationPipe {
    utwórzFabrykęWyjątków(): W<ValidationPipe['createExceptionFactory']>;
    wczytajPakietWalidatora(...argumenty: A<ValidationPipe['loadValidator']>): W<ValidationPipe['loadValidator']>;
    wczytajPakietPrzekształcający(...argumenty: A<ValidationPipe['loadTransformer']>): W<ValidationPipe['loadTransformer']>;
    ograniczBłędyWalidacji(...argumenty: A<ValidationPipe['limitValidationErrors']>): W<ValidationPipe['limitValidationErrors']>;
    oczyśćBłędyZWartościNadrzędnych(...argumenty: A<ValidationPipe['stripParentErrorValues']>): void;
    czyWalidować(...argumenty: A<ValidationPipe['toValidate']>): boolean;
    przekształćWartośćProstą(...argumenty: A<ValidationPipe['transformPrimitive']>): any;
    pusteGdyBrak(wartość: unknown, metatyp: object): any;
    oczyśćKluczePrototypu(wartość: any): void;
    zamknijLukiTablicy(wartość: unknown): void;
    czyWartośćProsta(wartość: unknown): boolean;
    czyBinarna(wartość: unknown): boolean;
    waliduj(...argumenty: A<ValidationPipe['validate']>): W<ValidationPipe['validate']>;
    znajdźZagnieżdżoneWartościBinarne(...argumenty: A<ValidationPipe['findNestedBinaryValues']>): W<ValidationPipe['findNestedBinaryValues']>;
    naBłądZagnieżdżonejWartościBinarnej(...argumenty: A<ValidationPipe['toNestedBinaryError']>): W<ValidationPipe['toNestedBinaryError']>;
    maRegułyWalidacji(...argumenty: A<ValidationPipe['hasValidationRules']>): Promise<boolean>;
    spłaszczBłędyWalidacji(...argumenty: A<ValidationPipe['flattenValidationErrors']>): string[];
    mapujDzieciNaBłędyWalidacji(...argumenty: A<ValidationPipe['mapChildrenToValidationErrors']>): W<ValidationPipe['mapChildrenToValidationErrors']>;
    poprzedźOgraniczeniaPolemNadrzędnym(...argumenty: A<ValidationPipe['prependConstraintsWithParentProp']>): W<ValidationPipe['prependConstraintsWithParentProp']>;
    czyPrzekształcanie: boolean;
    czyKomunikatyWyłączone?: boolean;
    opcjeWalidatora: ValidationPipe['validatorOptions'];
    opcjePrzekształcania: ValidationPipe['transformOptions'];
    kodStatusuBłędu: ValidationPipe['errorHttpStatusCode'];
    oczekiwanyTyp: ValidationPipe['expectedType'];
    fabrykaWyjątków: ValidationPipe['exceptionFactory'];
    walidujWłasneDekoratory: boolean;
    maksLiczbaKomunikatów: number;
  }
  interface ClassSerializerInterceptor {
    serializuj(...argumenty: A<ClassSerializerInterceptor['serialize']>): W<ClassSerializerInterceptor['serialize']>;
    przekształćNaZwykły(...argumenty: A<ClassSerializerInterceptor['transformToPlain']>): W<ClassSerializerInterceptor['transformToPlain']>;
    pobierzOpcjeKontekstu(...argumenty: A<ClassSerializerInterceptor['getContextOptions']>): W<ClassSerializerInterceptor['getContextOptions']>;
    reflektor: any;
    domyślneOpcje: ClassSerializerInterceptor['defaultOptions'];
  }
  interface ParseArrayPipe {
    czyOczekiwanyTypProsty(): boolean;
    walidujWartośćProstą(wartość: any, indeks?: number): any;
    czyLiczbowa(wartość: unknown): boolean;
    opcje: ParseArrayPipe['options'];
    potokWalidacji: ValidationPipe;
    fabrykaWyjątków: ParseArrayPipe['exceptionFactory'];
  }
  interface ParseIntPipe {
    czyLiczbowa(wartość: string): boolean;
    opcje: ParseIntPipe['options'];
    fabrykaWyjątków: ParseIntPipe['exceptionFactory'];
  }
  interface ParseFloatPipe {
    czyLiczbowa(wartość: string): boolean;
    opcje: ParseFloatPipe['options'];
    fabrykaWyjątków: ParseFloatPipe['exceptionFactory'];
  }
  interface ParseBoolPipe {
    czyPrawda(wartość: string | boolean): boolean;
    czyFałsz(wartość: string | boolean): boolean;
    opcje: ParseBoolPipe['options'];
    fabrykaWyjątków: ParseBoolPipe['exceptionFactory'];
  }
  interface ParseUUIDPipe {
    czyUUID(wartość: unknown, wersja?: string): any;
    opcje: ParseUUIDPipe['options'];
    fabrykaWyjątków: ParseUUIDPipe['exceptionFactory'];
  }
  interface ParseEnumPipe<T> {
    czyWyliczenie(wartość: T): boolean;
    typWyliczenia: T;
    opcje: ParseEnumPipe<T>['options'];
    fabrykaWyjątków: ParseEnumPipe<T>['exceptionFactory'];
  }
  interface DefaultValuePipe<T, R> {
    skopiujWartośćDomyślną<V>(wartość: V, kopie?: Map<unknown, unknown>): V;
    wartośćDomyślna: R;
  }
  interface ParseFilePipe {
    pobierzWalidatory(): W<ParseFilePipe['getValidators']>;
    waliduj(plik: any): Promise<any>;
    fabrykaWyjątków: ParseFilePipe['exceptionFactory'];
  }
  interface ParseFilePipeBuilder {
    dodajWalidator(...argumenty: A<ParseFilePipeBuilder['addValidator']>): ParseFilePipeBuilder;
  }
  interface MaxFileSizeValidator {
    opcjeWalidacji: MaxFileSizeValidator['validationOptions'];
  }
  interface FileTypeValidator {
    opcjeWalidacji: FileTypeValidator['validationOptions'];
  }
  interface ConfigurableModuleBuilder<ModuleOptions, StaticMethodKey extends string, FactoryClassMethodKey extends string, ExtraModuleDefinitionOptions> {
    ustawDodatki: this['setExtras'];
    ustawNazwęMetodyKlasy: this['setClassMethodName'];
    ustawNazwęMetodyFabryki: this['setFactoryMethodName'];
    zbuduj: this['build'];
    opcje: ConfigurableModuleBuilderOptions;
    nazwaMetodyStatycznej: StaticMethodKey;
    nazwaMetodyFabryki: FactoryClassMethodKey;
    dodatki: ExtraModuleDefinitionOptions;
    przekształćDefinicjęModułu: ConfigurableModuleBuilder<ModuleOptions, StaticMethodKey, FactoryClassMethodKey, ExtraModuleDefinitionOptions>['transformModuleDefinition'];
    dziennik: Logger;
  }
}

/**
 * Polskie nazwy metod. Angielska metoda na prototypie woła polską, gdy podklasa ją nadpisała;
 * polska woła angielską, gdy podklasa nadpisała tylko ją. Licznik zapobiega pętli, gdy
 * nadpisane są obie.
 */
export function mostek(klasa: { prototype: object }, tabela: Readonly<Record<string, string>>): void {
  const prototyp = klasa.prototype as any;
  for (const [polska, angielska] of Object.entries(tabela)) {
    const oryginał = prototyp[angielska] as (...argumenty: unknown[]) => unknown;
    const liczniki = new WeakMap<object, number>();
    const zmień = (cel: object, o: number) => liczniki.set(cel, (liczniki.get(cel) ?? 0) + o);
    function polskaMetoda(this: any, ...argumenty: unknown[]) {
      const nadpisana = this[angielska];
      return nadpisana !== angielskaMetoda && !liczniki.get(this) ? nadpisana.apply(this, argumenty) : oryginał.apply(this, argumenty);
    }
    function angielskaMetoda(this: any, ...argumenty: unknown[]) {
      const nadpisana = this[polska];
      if (nadpisana === polskaMetoda || typeof nadpisana !== 'function') return oryginał.apply(this, argumenty);
      zmień(this, 1);
      let wynik: any;
      try {
        wynik = nadpisana.apply(this, argumenty);
      } catch (błąd) {
        zmień(this, -1);
        throw błąd;
      }
      if (typeof wynik?.then === 'function') return wynik.finally(() => zmień(this, -1));
      zmień(this, -1);
      return wynik;
    }
    Object.defineProperty(prototyp, polska, { configurable: true, writable: true, value: polskaMetoda });
    Object.defineProperty(prototyp, angielska, { configurable: true, writable: true, value: angielskaMetoda });
  }
}

/** Polskie nazwy pól: odczyt i zapis trafiają w to samo pole. */
export function pola(klasa: { prototype: object }, tabela: Readonly<Record<string, string>>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(klasa.prototype, polska, {
      configurable: true,
      get(this: any) {
        return this[angielska];
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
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

mostek(ConsoleLogger, DZIENNIKI);
mostek(ConsoleLogger, {
  ustawPoziomyDziennika: 'setLogLevels',
  ustawKontekst: 'setContext',
  zresetujKontekst: 'resetContext',
  czyPoziomWłączony: 'isLevelEnabled',
  pobierzSygnaturęCzasową: 'getTimestamp',
  wypiszKomunikaty: 'printMessages',
  wypiszJakoJson: 'printAsJson',
  pobierzObiektDziennikaJson: 'getJsonLogObject',
  formatujPid: 'formatPid',
  formatujKontekst: 'formatContext',
  formatujKomunikat: 'formatMessage',
  komunikatNaTekst: 'stringifyMessage',
  pokoloruj: 'colorize',
  wypiszŚladStosu: 'printStackTrace',
  zaktualizujIPobierzRóżnicęCzasu: 'updateAndGetTimestampDiff',
  formatujRóżnicęCzasu: 'formatTimestampDiff',
  pobierzOpcjePodglądu: 'getInspectOptions',
  obiektDziennikaNaTekst: 'stringifyJsonLogObject',
  funkcjaZamieniającaJson: 'stringifyReplacer',
  pobierzKontekstIKomunikatyDoWypisania: 'getContextAndMessagesToPrint',
  pobierzKontekstStosIKomunikatyDoWypisania: 'getContextAndStackAndMessagesToPrint',
  czyFormatStosu: 'isStackFormat',
  pobierzKolorPoziomu: 'getColorByLogLevel',
});
pola(ConsoleLogger, { opcje: 'options', kontekst: 'context', pierwotnyKontekst: 'originalContext', opcjePodglądu: 'inspectOptions' });

mostek(Logger, DZIENNIKI);
pola(Logger, { lokalnaInstancja: 'localInstance', zapisanaLokalnaInstancja: 'localInstanceRef', opcje: 'options', kontekst: 'context' });

mostek(HttpException, {
  pobierzOdpowiedź: 'getResponse',
  pobierzStatus: 'getStatus',
  zainicjujPrzyczynę: 'initCause',
  zainicjujKomunikat: 'initMessage',
  zainicjujNazwę: 'initName',
});

mostek(StreamableFile, { pobierzStrumień: 'getStream', ustawObsługęBłędów: 'setErrorHandler', ustawDziennikBłędów: 'setErrorLogger' });
pola(StreamableFile, { obsłużBłąd: 'handleError', wypiszBłąd: 'logError', dziennik: 'logger' });

mostek(ValidationPipe, {
  utwórzFabrykęWyjątków: 'createExceptionFactory',
  wczytajPakietWalidatora: 'loadValidator',
  wczytajPakietPrzekształcający: 'loadTransformer',
  ograniczBłędyWalidacji: 'limitValidationErrors',
  oczyśćBłędyZWartościNadrzędnych: 'stripParentErrorValues',
  czyWalidować: 'toValidate',
  przekształćWartośćProstą: 'transformPrimitive',
  pusteGdyBrak: 'toEmptyIfNil',
  oczyśćKluczePrototypu: 'stripProtoKeys',
  zamknijLukiTablicy: 'closeArrayGaps',
  czyWartośćProsta: 'isPrimitive',
  czyBinarna: 'isBinary',
  waliduj: 'validate',
  znajdźZagnieżdżoneWartościBinarne: 'findNestedBinaryValues',
  naBłądZagnieżdżonejWartościBinarnej: 'toNestedBinaryError',
  maRegułyWalidacji: 'hasValidationRules',
  spłaszczBłędyWalidacji: 'flattenValidationErrors',
  mapujDzieciNaBłędyWalidacji: 'mapChildrenToValidationErrors',
  poprzedźOgraniczeniaPolemNadrzędnym: 'prependConstraintsWithParentProp',
});
pola(ValidationPipe, {
  czyPrzekształcanie: 'isTransformEnabled',
  czyKomunikatyWyłączone: 'isDetailedOutputDisabled',
  opcjeWalidatora: 'validatorOptions',
  opcjePrzekształcania: 'transformOptions',
  kodStatusuBłędu: 'errorHttpStatusCode',
  oczekiwanyTyp: 'expectedType',
  fabrykaWyjątków: 'exceptionFactory',
  walidujWłasneDekoratory: 'validateCustomDecorators',
  maksLiczbaKomunikatów: 'maxErrorMessagesLength',
});

mostek(ClassSerializerInterceptor, { serializuj: 'serialize', przekształćNaZwykły: 'transformToPlain', pobierzOpcjeKontekstu: 'getContextOptions' });
pola(ClassSerializerInterceptor, { reflektor: 'reflector', domyślneOpcje: 'defaultOptions' });

const OPCJE_I_FABRYKA = { opcje: 'options', fabrykaWyjątków: 'exceptionFactory' } as const;

mostek(ParseArrayPipe, { czyOczekiwanyTypProsty: 'isExpectedTypePrimitive', walidujWartośćProstą: 'validatePrimitive', czyLiczbowa: 'isNumeric' });
pola(ParseArrayPipe, { potokWalidacji: 'validationPipe' });
pola(ParseArrayPipe, OPCJE_I_FABRYKA);
mostek(ParseIntPipe, { czyLiczbowa: 'isNumeric' });
pola(ParseIntPipe, OPCJE_I_FABRYKA);
mostek(ParseFloatPipe, { czyLiczbowa: 'isNumeric' });
pola(ParseFloatPipe, OPCJE_I_FABRYKA);
mostek(ParseBoolPipe, { czyPrawda: 'isTrue', czyFałsz: 'isFalse' });
pola(ParseBoolPipe, OPCJE_I_FABRYKA);
mostek(ParseUUIDPipe, { czyUUID: 'isUUID' });
pola(ParseUUIDPipe, OPCJE_I_FABRYKA);
mostek(ParseEnumPipe, { czyWyliczenie: 'isEnum' });
pola(ParseEnumPipe, { typWyliczenia: 'enumType' });
pola(ParseEnumPipe, OPCJE_I_FABRYKA);
mostek(DefaultValuePipe, { skopiujWartośćDomyślną: 'copyDefaultValue' });
pola(DefaultValuePipe, { wartośćDomyślna: 'defaultValue' });

mostek(ParseFilePipe, { pobierzWalidatory: 'getValidators', waliduj: 'validate' });
pola(ParseFilePipe, { fabrykaWyjątków: 'exceptionFactory' });
mostek(ParseFilePipeBuilder, { dodajWalidator: 'addValidator' });
pola(MaxFileSizeValidator, { opcjeWalidacji: 'validationOptions' });
pola(FileTypeValidator, { opcjeWalidacji: 'validationOptions' });

mostek(ConfigurableModuleBuilder, {
  ustawDodatki: 'setExtras',
  ustawNazwęMetodyKlasy: 'setClassMethodName',
  ustawNazwęMetodyFabryki: 'setFactoryMethodName',
  zbuduj: 'build',
});
pola(ConfigurableModuleBuilder, {
  opcje: 'options',
  nazwaMetodyStatycznej: 'staticMethodKey',
  nazwaMetodyFabryki: 'factoryClassMethodKey',
  dodatki: 'extras',
  przekształćDefinicjęModułu: 'transformModuleDefinition',
  dziennik: 'logger',
});

// Plik generowany przez tools/generuj-wbudowane.mjs — nie edytuj ręcznie.
/// <reference types="node" preserve="true" />

declare global {
type TablicaTypowana<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = NodeJS.TypedArray<TArrayBuffer>;
type NiewspółdzielonaTablicaUint8 = NodeJS.NonSharedUint8Array;
type NiewspółdzielonaTablicaUint8Przycięta = NodeJS.NonSharedUint8ClampedArray;
type NiewspółdzielonaTablicaUint16 = NodeJS.NonSharedUint16Array;
type NiewspółdzielonaTablicaUint32 = NodeJS.NonSharedUint32Array;
type NiewspółdzielonaTablicaInt8 = NodeJS.NonSharedInt8Array;
type NiewspółdzielonaTablicaInt16 = NodeJS.NonSharedInt16Array;
type NiewspółdzielonaTablicaInt32 = NodeJS.NonSharedInt32Array;
type NiewspółdzielonaTablicaBigUint64 = NodeJS.NonSharedBigUint64Array;
type NiewspółdzielonaTablicaBigInt64 = NodeJS.NonSharedBigInt64Array;
type NiewspółdzielonaTablicaFloat16 = NodeJS.NonSharedFloat16Array;
type NiewspółdzielonaTablicaFloat32 = NodeJS.NonSharedFloat32Array;
type NiewspółdzielonaTablicaFloat64 = NodeJS.NonSharedFloat64Array;
type NiewspółdzielonyWidokDanych = NodeJS.NonSharedDataView;
type NiewspółdzielonaTablicaTypowana = NodeJS.NonSharedTypedArray;
type NiewspółdzielonyWidokBuforaTablicy = NodeJS.NonSharedArrayBufferView;
type KonstruktorBufora = BufferConstructor;
type NiewspółdzielonyBufor = NonSharedBuffer;
type DopuszczalnyBuforWspółdzielony = AllowSharedBuffer;
type MiejsceWywołania = NodeJS.CallSite;
type WyjątekSystemowy = NodeJS.ErrnoException;
type StrumieńOdczytuIZapisu = NodeJS.ReadWriteStream;
type ZLicznikiemReferencji = NodeJS.RefCounted;
type Słownik<T> = NodeJS.Dict<T>;
type SłownikTylkoDoOdczytu<T> = NodeJS.ReadOnlyDict<T>;
type CzęścioweOpcje<T> = NodeJS.PartialOptions<T>;
type FunkcjaOdśmiecania = NodeJS.GCFunction;
type OpcjeOdśmiecania = NodeJS.GCOptions;
type UstawieniaGniazdaSieciowego = WebSocketInit;
type KodowanieBufora = BufferEncoding;
type OpcjeKonstruktoraKonsoli = console.ConsoleConstructorOptions;
type KonstruktorKonsoli = console.ConsoleConstructor;
type FunkcjaWymagania = NodeJS.Require;
type RozszerzeniaWymagania = NodeJS.RequireExtensions;
type OpcjeRozwiązywaniaWymagania = NodeJS.RequireResolveOptions;
type RozwiązywanieWymagania = NodeJS.RequireResolve;
type ModułNode = NodeModule;
type FunkcjaWymaganiaNode = NodeRequire;
type Natychmiastowe = NodeJS.Immediate;
type Czasomierz = NodeJS.Timer;
type LimitCzasu = NodeJS.Timeout;
type UstawieniaWzorcaURL = URLPatternInit;
type WynikWzorcaURL = URLPatternResult;
type WzorzecURL = URLPattern;
type StrumieńOdczytu = NodeJS.ReadStream;
type StrumieńZapisu = NodeJS.WriteStream;
type FunkcjaZużyciaPamięci = NodeJS.MemoryUsageFn;
type ZużyciePamięci = NodeJS.MemoryUsage;
type ZużycieProcesora = NodeJS.CpuUsage;
type WydanieProcesu = NodeJS.ProcessRelease;
type FunkcjonalnościProcesu = NodeJS.ProcessFeatures;
type WersjeProcesu = NodeJS.ProcessVersions;
type Platforma = NodeJS.Platform;
type Architektura = NodeJS.Architecture;
type Sygnały = NodeJS.Signals;
type PochodzenieNieprzechwyconegoWyjątku = NodeJS.UncaughtExceptionOrigin;
type TypWielokrotnegoRozstrzygnięcia = NodeJS.MultipleResolveType;
type SłuchaczPrzedWyjściem = NodeJS.BeforeExitListener;
type SłuchaczRozłączenia = NodeJS.DisconnectListener;
type SłuchaczWyjścia = NodeJS.ExitListener;
type SłuchaczObsłużeniaOdrzucenia = NodeJS.RejectionHandledListener;
type SłuchaczNieprzechwyconegoWyjątku = NodeJS.UncaughtExceptionListener;
type SłuchaczNieobsłużonegoOdrzucenia = NodeJS.UnhandledRejectionListener;
type SłuchaczOstrzeżeń = NodeJS.WarningListener;
type SłuchaczWiadomości = NodeJS.MessageListener;
type SłuchaczSygnałów = NodeJS.SignalsListener;
type SłuchaczWielokrotnegoRozstrzygnięcia = NodeJS.MultipleResolveListener;
type SłuchaczRobotnika = NodeJS.WorkerListener;
type Gniazdo = NodeJS.Socket;
type ŚrodowiskoProcesu = NodeJS.ProcessEnv;
type CzasWysokiejRozdzielczości = NodeJS.HRTime;
type UprawnienieProcesu = NodeJS.ProcessPermission;
type RaportProcesu = NodeJS.ProcessReport;
type ZużycieZasobów = NodeJS.ResourceUsage;
type OpcjeEmitowaniaOstrzeżenia = NodeJS.EmitWarningOptions;
type KonfiguracjaProcesu = NodeJS.ProcessConfig;
type Proces = NodeJS.Process;
var wszystkieDopasowania: typeof global;
var proces: typeof process;
// @tłumaczy gc
var odśmieć: {
    (minor?: boolean): void;
    (options: (NodeJS.GCOptions | polskie.We_NodeJS_GCOptions) & { execution: "async" }): Promise<void>;
    (options: (NodeJS.GCOptions | polskie.We_NodeJS_GCOptions)): void;
  } & typeof gc;
var ustawNatychmiastowe: typeof setImmediate;
var wyczyśćNatychmiastowe: typeof clearImmediate;
// @tłumaczy URLPattern
var WzorzecURL: {
    new(input: string | (import("url").URLPatternInit | polskie.We_URLPatternInit), baseURL: string, options?: import("url").URLPatternOptions): import("url").URLPattern;
    new(input?: string | (import("url").URLPatternInit | polskie.We_URLPatternInit), options?: import("url").URLPatternOptions): import("url").URLPattern;
  } & typeof URLPattern;
interface ErrorConstructor {
  przechwyćŚladStosu: ErrorConstructor['captureStackTrace'];
  // @tłumaczy prepareStackTrace
  przygotujŚladStosu(err: Error, stackTraces: (NodeJS.CallSite | polskie.We_NodeJS_CallSite)[]): any;
  limitŚladuStosu: ErrorConstructor['stackTraceLimit'];
}
interface Console {
  // @tłumaczy Console
  Konsola: {
    new(stdout: NodeJS.WritableStream, stderr?: NodeJS.WritableStream, ignoreErrors?: boolean): Console;
    new(options: (console.ConsoleConstructorOptions | polskie.We_console_ConsoleConstructorOptions)): Console;
  } & Console['Console'];
  profiluj: Console['profile'];
  zakończProfilowanie: Console['profileEnd'];
}
interface Buffer<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  zapiszBigInt64BE: Buffer<TArrayBuffer>['writeBigInt64BE'];
  zapiszBigInt64LE: Buffer<TArrayBuffer>['writeBigInt64LE'];
  zapiszBigUInt64BE: Buffer<TArrayBuffer>['writeBigUInt64BE'];
  zapiszBigUint64BE: Buffer<TArrayBuffer>['writeBigUint64BE'];
  zapiszBigUInt64LE: Buffer<TArrayBuffer>['writeBigUInt64LE'];
  zapiszBigUint64LE: Buffer<TArrayBuffer>['writeBigUint64LE'];
  zapiszUIntLE: Buffer<TArrayBuffer>['writeUIntLE'];
  zapiszUintLE: Buffer<TArrayBuffer>['writeUintLE'];
  zapiszUIntBE: Buffer<TArrayBuffer>['writeUIntBE'];
  zapiszUintBE: Buffer<TArrayBuffer>['writeUintBE'];
  zapiszIntLE: Buffer<TArrayBuffer>['writeIntLE'];
  zapiszIntBE: Buffer<TArrayBuffer>['writeIntBE'];
  odczytajBigUInt64BE: Buffer<TArrayBuffer>['readBigUInt64BE'];
  odczytajBigUint64BE: Buffer<TArrayBuffer>['readBigUint64BE'];
  odczytajBigUInt64LE: Buffer<TArrayBuffer>['readBigUInt64LE'];
  odczytajBigUint64LE: Buffer<TArrayBuffer>['readBigUint64LE'];
  odczytajBigInt64BE: Buffer<TArrayBuffer>['readBigInt64BE'];
  odczytajBigInt64LE: Buffer<TArrayBuffer>['readBigInt64LE'];
  odczytajUIntLE: Buffer<TArrayBuffer>['readUIntLE'];
  odczytajUintLE: Buffer<TArrayBuffer>['readUintLE'];
  odczytajUIntBE: Buffer<TArrayBuffer>['readUIntBE'];
  odczytajUintBE: Buffer<TArrayBuffer>['readUintBE'];
  odczytajIntLE: Buffer<TArrayBuffer>['readIntLE'];
  odczytajIntBE: Buffer<TArrayBuffer>['readIntBE'];
  odczytajUInt8: Buffer<TArrayBuffer>['readUInt8'];
  odczytajUint8: Buffer<TArrayBuffer>['readUint8'];
  odczytajUInt16LE: Buffer<TArrayBuffer>['readUInt16LE'];
  odczytajUint16LE: Buffer<TArrayBuffer>['readUint16LE'];
  odczytajUInt16BE: Buffer<TArrayBuffer>['readUInt16BE'];
  odczytajUint16BE: Buffer<TArrayBuffer>['readUint16BE'];
  odczytajUInt32LE: Buffer<TArrayBuffer>['readUInt32LE'];
  odczytajUint32LE: Buffer<TArrayBuffer>['readUint32LE'];
  odczytajUInt32BE: Buffer<TArrayBuffer>['readUInt32BE'];
  odczytajUint32BE: Buffer<TArrayBuffer>['readUint32BE'];
  odczytajInt8: Buffer<TArrayBuffer>['readInt8'];
  odczytajInt16LE: Buffer<TArrayBuffer>['readInt16LE'];
  odczytajInt16BE: Buffer<TArrayBuffer>['readInt16BE'];
  odczytajInt32LE: Buffer<TArrayBuffer>['readInt32LE'];
  odczytajInt32BE: Buffer<TArrayBuffer>['readInt32BE'];
  odczytajFloatLE: Buffer<TArrayBuffer>['readFloatLE'];
  odczytajFloatBE: Buffer<TArrayBuffer>['readFloatBE'];
  odczytajDoubleLE: Buffer<TArrayBuffer>['readDoubleLE'];
  odczytajDoubleBE: Buffer<TArrayBuffer>['readDoubleBE'];
  odwróć: Buffer<TArrayBuffer>['reverse'];
  zapiszUInt8: Buffer<TArrayBuffer>['writeUInt8'];
  zapiszUint8: Buffer<TArrayBuffer>['writeUint8'];
  zapiszUInt16LE: Buffer<TArrayBuffer>['writeUInt16LE'];
  zapiszUint16LE: Buffer<TArrayBuffer>['writeUint16LE'];
  zapiszUInt16BE: Buffer<TArrayBuffer>['writeUInt16BE'];
  zapiszUint16BE: Buffer<TArrayBuffer>['writeUint16BE'];
  zapiszUInt32LE: Buffer<TArrayBuffer>['writeUInt32LE'];
  zapiszUint32LE: Buffer<TArrayBuffer>['writeUint32LE'];
  zapiszUInt32BE: Buffer<TArrayBuffer>['writeUInt32BE'];
  zapiszUint32BE: Buffer<TArrayBuffer>['writeUint32BE'];
  zapiszInt8: Buffer<TArrayBuffer>['writeInt8'];
  zapiszInt16LE: Buffer<TArrayBuffer>['writeInt16LE'];
  zapiszInt16BE: Buffer<TArrayBuffer>['writeInt16BE'];
  zapiszInt32LE: Buffer<TArrayBuffer>['writeInt32LE'];
  zapiszInt32BE: Buffer<TArrayBuffer>['writeInt32BE'];
  zapiszFloatLE: Buffer<TArrayBuffer>['writeFloatLE'];
  zapiszFloatBE: Buffer<TArrayBuffer>['writeFloatBE'];
  zapiszDoubleLE: Buffer<TArrayBuffer>['writeDoubleLE'];
  zapiszDoubleBE: Buffer<TArrayBuffer>['writeDoubleBE'];
}
namespace NodeJS {
interface Module {
  dzieci: Module['children'];
  eksporty: Module['exports'];
  nazwaPliku: Module['filename'];
  czyWstępneŁadowanie: Module['isPreloading'];
  załadowany: Module['loaded'];
  nadrzędny: Module['parent'];
  ścieżkaPliku: Module['path'];
  ścieżkiPlików: Module['paths'];
  załadujModuł: Module['require'];
}
interface Require {
  pamięćPodręczna: Require['cache'];
  // @tłumaczy extensions
  rozszerzenia: NodeJS.RequireExtensions;
  głównyModuł: Require['main'];
  spełniona: Require['resolve'];
}
interface Process {
  standardoweWyjście: Process['stdout'];
  standardoweWyjścieBłędów: Process['stderr'];
  standardoweWejście: Process['stdin'];
  argumentyWierszaPoleceń: Process['argv'];
  argument0: Process['argv0'];
  argumentyUruchomieniowe: Process['execArgv'];
  ścieżkaProgramu: Process['execPath'];
  przerwij: Process['abort'];
  zmieńKatalog: Process['chdir'];
  katalogRoboczy: Process['cwd'];
  portDebugowania: Process['debugPort'];
  załadujBibliotekęDynamiczną: Process['dlopen'];
  // @tłumaczy emitWarning
  wyemitujOstrzeżenie(warning: string | Error, ctor?: Function): void;
  wyemitujOstrzeżenie(warning: string | Error, type?: string, ctor?: Function): void;
  wyemitujOstrzeżenie(warning: string | Error, type?: string, code?: string, ctor?: Function): void;
  wyemitujOstrzeżenie(warning: string | Error, options?: (NodeJS.EmitWarningOptions | polskie.We_NodeJS_EmitWarningOptions)): void;
  zmienneŚrodowiskowe: Process['env'];
  wyjdź: Process['exit'];
  kodWyjścia: Process['exitCode'];
  finalizacja: Process['finalization'];
  pobierzInformacjeOAktywnychZasobach: Process['getActiveResourcesInfo'];
  pobierzWbudowanyModuł: Process['getBuiltinModule'];
  pobierzIdGrupy: Process['getgid'];
  ustawIdGrupy: Process['setgid'];
  pobierzIdUżytkownika: Process['getuid'];
  ustawIdUżytkownika: Process['setuid'];
  pobierzEfektywneIdUżytkownika: Process['geteuid'];
  ustawEfektywneIdUżytkownika: Process['seteuid'];
  pobierzEfektywneIdGrupy: Process['getegid'];
  ustawEfektywneIdGrupy: Process['setegid'];
  pobierzGrupy: Process['getgroups'];
  ustawGrupy: Process['setgroups'];
  zainicjujGrupy: Process['initgroups'];
  ustawZwrotnąPrzechwytywaniaNieobsłużonychWyjątków: Process['setUncaughtExceptionCaptureCallback'];
  maZwrotnąPrzechwytywaniaNieobsłużonychWyjątków: Process['hasUncaughtExceptionCaptureCallback'];
  readonly mapyŹródełWłączone: Process['sourceMapsEnabled'];
  włączMapyŹródeł: Process['setSourceMapsEnabled'];
  readonly wersja: Process['version'];
  // @tłumaczy versions
  readonly wersje: (NodeJS.ProcessVersions & polskie.Wy_NodeJS_ProcessVersions);
  readonly konfiguracja: Process['config'];
  zabij: Process['kill'];
  załadujPlikŚrodowiska: Process['loadEnvFile'];
  readonly idProcesu: Process['pid'];
  readonly idProcesuNadrzędnego: Process['ppid'];
  // @tłumaczy threadCpuUsage
  użycieProcesoraPrzezWątek(previousValue?: (NodeJS.CpuUsage | polskie.We_NodeJS_CpuUsage)): (NodeJS.CpuUsage & polskie.Wy_NodeJS_CpuUsage);
  tytuł: Process['title'];
  readonly architektura: Process['arch'];
  readonly platforma: Process['platform'];
  modułGłówny: Process['mainModule'];
  // @tłumaczy memoryUsage
  użyciePamięci: {
    (): (NodeJS.MemoryUsage & polskie.Wy_NodeJS_MemoryUsage);
  } & NodeJS.Process['memoryUsage'];
  ograniczonaPamięć: Process['constrainedMemory'];
  dostępnaPamięć: Process['availableMemory'];
  // @tłumaczy cpuUsage
  użycieProcesora(previousValue?: (NodeJS.CpuUsage | polskie.We_NodeJS_CpuUsage)): (NodeJS.CpuUsage & polskie.Wy_NodeJS_CpuUsage);
  następnyTakt: Process['nextTick'];
  bezOstrzeżeńOPrzestarzałości: Process['noDeprecation'];
  // @tłumaczy permission
  uprawnienie: (NodeJS.ProcessPermission & polskie.Wy_NodeJS_ProcessPermission);
  // @tłumaczy release
  readonly wydanie: (NodeJS.ProcessRelease & polskie.Wy_NodeJS_ProcessRelease);
  // @tłumaczy features
  readonly funkcje: (NodeJS.ProcessFeatures & polskie.Wy_NodeJS_ProcessFeatures);
  śledźOstrzeżeniaProcesu: Process['traceProcessWarnings'];
  maskaTworzeniaPlików: Process['umask'];
  czasDziałania: Process['uptime'];
  // @tłumaczy hrtime
  czasWysokiejRozdzielczości: NodeJS.HRTime;
  kanał: Process['channel'];
  nadaj: Process['send'];
  rozłącz: Process['disconnect'];
  podłączony: Process['connected'];
  dozwoloneFlagiŚrodowiskaNode: Process['allowedNodeEnvironmentFlags'];
  // @tłumaczy report
  raport: (NodeJS.ProcessReport & polskie.Wy_NodeJS_ProcessReport);
  // @tłumaczy resourceUsage
  użycieZasobów(): (NodeJS.ResourceUsage & polskie.Wy_NodeJS_ResourceUsage);
  rzucajPrzyPrzestarzałości: Process['throwDeprecation'];
  śledźPrzestarzałości: Process['traceDeprecation'];
  podtrzymajProces: Process['ref'];
  niePodtrzymujProcesu: Process['unref'];
  zastąpProces: Process['execve'];
  dodajNasłuch: Process['addListener'];
  emituj: Process['emit'];
  na: Process['on'];
  raz: Process['once'];
  dodajNaPoczątek: Process['prependListener'];
  razNaPoczątek: Process['prependOnceListener'];
  nasłuchy: Process['listeners'];
}
}
namespace polskie {
interface We_NodeJS_CallSite {
  pobierzNumerKolumny(): number | null;
  pobierzNumerKolumnyOtaczającej(): number | null;
  pobierzNumerWierszaOtaczającego(): number | null;
  pobierzPochodzenieEval(): string | undefined;
  pobierzNazwęPliku(): string | null;
  pobierzFunkcję(): Function | undefined;
  pobierzNazwęFunkcji(): string | null;
  pobierzNumerWiersza(): number | null;
  pobierzNazwęMetody(): string | null;
  pobierzPozycję(): number;
  pobierzIndeksObietnicy(): number | null;
  pobierzSkrótSkryptu(): string;
  pobierzNazwęSkryptuLubURLŹródła(): string | null;
  pobierzThis(): unknown;
  pobierzNazwęTypu(): string | null;
  czyAsynchroniczna(): boolean;
  czyKonstruktor(): boolean;
  czyEval(): boolean;
  czyNatywna(): boolean;
  czyPromiseAll(): boolean;
  czyNajwyższegoPoziomu(): boolean;
}
interface We_console_ConsoleConstructorOptions {
  standardoweWyjście: console.ConsoleConstructorOptions['stdout'];
  standardoweWyjścieBłędów?: console.ConsoleConstructorOptions['stderr'];
  ignorujBłędy?: console.ConsoleConstructorOptions['ignoreErrors'];
  trybKolorów?: console.ConsoleConstructorOptions['colorMode'];
  opcjeInspekcji?: console.ConsoleConstructorOptions['inspectOptions'];
  wcięcieGrupy?: console.ConsoleConstructorOptions['groupIndentation'];
}
interface We_NodeJS_EmitWarningOptions {
  typ?: NodeJS.EmitWarningOptions['type'];
  kod?: NodeJS.EmitWarningOptions['code'];
  konstruktorŚladu?: NodeJS.EmitWarningOptions['ctor'];
  szczegół?: NodeJS.EmitWarningOptions['detail'];
}
interface We_NodeJS_CpuUsage {
  czasUżytkownika: NodeJS.CpuUsage['user'];
  czasSystemowy: NodeJS.CpuUsage['system'];
}
interface Wy_NodeJS_CpuUsage {
  readonly czasUżytkownika: NodeJS.CpuUsage['user'];
  readonly czasSystemowy: NodeJS.CpuUsage['system'];
}
interface Wy_NodeJS_ResourceUsage {
  readonly odczytyZSystemuPlików: NodeJS.ResourceUsage['fsRead'];
  readonly zapisyDoSystemuPlików: NodeJS.ResourceUsage['fsWrite'];
  readonly wymuszonePrzełączeniaKontekstu: NodeJS.ResourceUsage['involuntaryContextSwitches'];
  readonly odebraneIPC: NodeJS.ResourceUsage['ipcReceived'];
  readonly wysłaneIPC: NodeJS.ResourceUsage['ipcSent'];
  readonly poważneBłędyStron: NodeJS.ResourceUsage['majorPageFault'];
  readonly maksRSS: NodeJS.ResourceUsage['maxRSS'];
  readonly drobneBłędyStron: NodeJS.ResourceUsage['minorPageFault'];
  readonly rozmiarPamięciWspółdzielonej: NodeJS.ResourceUsage['sharedMemorySize'];
  readonly liczbaSygnałów: NodeJS.ResourceUsage['signalsCount'];
  readonly liczbaWymianZPamięci: NodeJS.ResourceUsage['swappedOut'];
  readonly systemowyCzasProcesora: NodeJS.ResourceUsage['systemCPUTime'];
  readonly rozmiarNiewspółdzielonychDanych: NodeJS.ResourceUsage['unsharedDataSize'];
  readonly rozmiarNiewspółdzielonegoStosu: NodeJS.ResourceUsage['unsharedStackSize'];
  readonly czasProcesoraUżytkownika: NodeJS.ResourceUsage['userCPUTime'];
  readonly dobrowolnePrzełączeniaKontekstu: NodeJS.ResourceUsage['voluntaryContextSwitches'];
}
interface Wy_NodeJS_ProcessVersions {
  readonly moduły: NodeJS.ProcessVersions['modules'];
  [klucz: string]: any;
}
interface Wy_NodeJS_MemoryUsage {
  readonly rozmiarSterty: NodeJS.MemoryUsage['heapTotal'];
  readonly użytaSterta: NodeJS.MemoryUsage['heapUsed'];
  readonly pamięćZewnętrzna: NodeJS.MemoryUsage['external'];
  readonly buforyTablic: NodeJS.MemoryUsage['arrayBuffers'];
}
interface Wy_NodeJS_ProcessPermission {
  ma(scope: string, reference?: string): boolean;
}
interface Wy_NodeJS_ProcessRelease {
  readonly nazwa: NodeJS.ProcessRelease['name'];
  readonly urlŹródeł?: NodeJS.ProcessRelease['sourceUrl'];
  readonly urlNagłówków?: NodeJS.ProcessRelease['headersUrl'];
  readonly urlBiblioteki?: NodeJS.ProcessRelease['libUrl'];
  readonly wydanieLTS?: NodeJS.ProcessRelease['lts'];
}
interface Wy_NodeJS_ProcessFeatures {
  readonly wbudowaneModułyWPamięciPodręcznej: NodeJS.ProcessFeatures['cached_builtins'];
  readonly diagnozuj: NodeJS.ProcessFeatures['debug'];
  readonly inspektor: NodeJS.ProcessFeatures['inspector'];
  readonly ładowanieModułówPrzezRequire: NodeJS.ProcessFeatures['require_module'];
}
interface Wy_NodeJS_ProcessReport {
  readonly zwarty: NodeJS.ProcessReport['compact'];
  readonly katalog: NodeJS.ProcessReport['directory'];
  readonly nazwaPliku: NodeJS.ProcessReport['filename'];
  pobierzRaport(err?: Error): object;
  readonly raportujPrzyBłędzieKrytycznym: NodeJS.ProcessReport['reportOnFatalError'];
  readonly raportujPrzySygnale: NodeJS.ProcessReport['reportOnSignal'];
  readonly raportujPrzyNieobsłużonymWyjątku: NodeJS.ProcessReport['reportOnUncaughtException'];
  readonly pomińŚrodowisko: NodeJS.ProcessReport['excludeEnv'];
  readonly sygnał: NodeJS.ProcessReport['signal'];
  zapiszRaport(fileName?: string, err?: Error): string;
  zapiszRaport(err?: Error): string;
}
interface We_URLPatternInit {
  protokół?: URLPatternInit['protocol'];
  użytkownik?: URLPatternInit['username'];
  hasło?: URLPatternInit['password'];
  nazwaGospodarza?: URLPatternInit['hostname'];
  port?: URLPatternInit['port'];
  ścieżka?: URLPatternInit['pathname'];
  zapytanie?: URLPatternInit['search'];
  fragment?: URLPatternInit['hash'];
  adresBazowy?: URLPatternInit['baseURL'];
}
interface Wy_URLPatternInit {
  readonly protokół?: URLPatternInit['protocol'];
  readonly użytkownik?: URLPatternInit['username'];
  readonly hasło?: URLPatternInit['password'];
  readonly nazwaGospodarza?: URLPatternInit['hostname'];
  readonly ścieżka?: URLPatternInit['pathname'];
  readonly zapytanie?: URLPatternInit['search'];
  readonly fragment?: URLPatternInit['hash'];
  readonly adresBazowy?: URLPatternInit['baseURL'];
}
interface Wy_URLPatternResult {
  readonly wejścia: (string | (import("url").URLPatternInit & polskie.Wy_URLPatternInit))[];
  readonly protokół: URLPatternResult['protocol'];
  readonly użytkownik: URLPatternResult['username'];
  readonly hasło: URLPatternResult['password'];
  readonly nazwaGospodarza: URLPatternResult['hostname'];
  readonly ścieżka: URLPatternResult['pathname'];
  readonly zapytanie: URLPatternResult['search'];
  readonly fragment: URLPatternResult['hash'];
}
interface We_WebSocketInit {
  
}
interface We_NodeJS_GCOptions {
  wykonanie?: NodeJS.GCOptions['execution'];
  odmiana?: NodeJS.GCOptions['flavor'];
  typ?: NodeJS.GCOptions['type'];
  nazwaPliku?: NodeJS.GCOptions['filename'];
}
}
}

export {};

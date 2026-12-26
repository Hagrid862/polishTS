// Plik generowany przez tools/generuj-wbudowane.mjs — nie edytuj ręcznie.
import type { Globalne, Kształty, Składowa } from './opcje.js';

/** Kształt → [polska:angielska …, pole:kształt …, metody]. */
export const KSZTAŁTY: Kształty = {
  "NodeJS.CallSite": ["pobierzNumerKolumny:getColumnNumber pobierzNumerKolumnyOtaczającej:getEnclosingColumnNumber pobierzNumerWierszaOtaczającego:getEnclosingLineNumber pobierzPochodzenieEval:getEvalOrigin pobierzNazwęPliku:getFileName pobierzFunkcję:getFunction pobierzNazwęFunkcji:getFunctionName pobierzNumerWiersza:getLineNumber pobierzNazwęMetody:getMethodName pobierzPozycję:getPosition pobierzIndeksObietnicy:getPromiseIndex pobierzSkrótSkryptu:getScriptHash pobierzNazwęSkryptuLubURLŹródła:getScriptNameOrSourceURL pobierzThis:getThis pobierzNazwęTypu:getTypeName czyAsynchroniczna:isAsync czyKonstruktor:isConstructor czyEval:isEval czyNatywna:isNative czyPromiseAll:isPromiseAll czyNajwyższegoPoziomu:isToplevel"],
  "console.ConsoleConstructorOptions": ["standardoweWyjście:stdout standardoweWyjścieBłędów:stderr ignorujBłędy:ignoreErrors trybKolorów:colorMode opcjeInspekcji:inspectOptions wcięcieGrupy:groupIndentation"],
  "NodeJS.RequireExtensions": [""],
  "NodeJS.EmitWarningOptions": ["typ:type kod:code konstruktorŚladu:ctor szczegół:detail"],
  "NodeJS.ProcessVersions": ["moduły:modules"],
  "NodeJS.CpuUsage": ["czasUżytkownika:user czasSystemowy:system"],
  "NodeJS.MemoryUsage": ["rozmiarSterty:heapTotal użytaSterta:heapUsed pamięćZewnętrzna:external buforyTablic:arrayBuffers"],
  "NodeJS.ProcessPermission": ["ma:has"],
  "NodeJS.ProcessRelease": ["nazwa:name urlŹródeł:sourceUrl urlNagłówków:headersUrl urlBiblioteki:libUrl wydanieLTS:lts"],
  "NodeJS.ProcessFeatures": ["wbudowaneModułyWPamięciPodręcznej:cached_builtins diagnozuj:debug inspektor:inspector ładowanieModułówPrzezRequire:require_module"],
  "NodeJS.HRTime": [""],
  "NodeJS.ProcessReport": ["zwarty:compact katalog:directory nazwaPliku:filename pobierzRaport:getReport raportujPrzyBłędzieKrytycznym:reportOnFatalError raportujPrzySygnale:reportOnSignal raportujPrzyNieobsłużonymWyjątku:reportOnUncaughtException pomińŚrodowisko:excludeEnv sygnał:signal zapiszRaport:writeReport"],
  "NodeJS.ResourceUsage": ["odczytyZSystemuPlików:fsRead zapisyDoSystemuPlików:fsWrite wymuszonePrzełączeniaKontekstu:involuntaryContextSwitches odebraneIPC:ipcReceived wysłaneIPC:ipcSent poważneBłędyStron:majorPageFault maksRSS:maxRSS drobneBłędyStron:minorPageFault rozmiarPamięciWspółdzielonej:sharedMemorySize liczbaSygnałów:signalsCount liczbaWymianZPamięci:swappedOut systemowyCzasProcesora:systemCPUTime rozmiarNiewspółdzielonychDanych:unsharedDataSize rozmiarNiewspółdzielonegoStosu:unsharedStackSize czasProcesoraUżytkownika:userCPUTime dobrowolnePrzełączeniaKontekstu:voluntaryContextSwitches"],
  "Intl.NumberFormatOptions": ["dopasowanieUstawieńRegionalnych:localeMatcher styl:style waluta:currency zapisWaluty:currencyDisplay grupowanie:useGrouping minCyfryCałkowite:minimumIntegerDigits minCyfryUłamka:minimumFractionDigits maksCyfryUłamka:maximumFractionDigits minCyfryZnaczące:minimumSignificantDigits maksCyfryZnaczące:maximumSignificantDigits systemLiczbowy:numberingSystem zapisSkrócony:compactDisplay notacja:notation zapisZnaku:signDisplay jednostka:unit zapisJednostki:unitDisplay znakWaluty:currencySign priorytetZaokrąglania:roundingPriority krokZaokrąglania:roundingIncrement trybZaokrąglania:roundingMode zapisZerKońcowych:trailingZeroDisplay"],
  "URLPatternInit": ["protokół:protocol użytkownik:username hasło:password nazwaGospodarza:hostname ścieżka:pathname zapytanie:search fragment:hash adresBazowy:baseURL"],
  "URLPatternResult": ["wejścia:inputs protokół:protocol użytkownik:username hasło:password nazwaGospodarza:hostname ścieżka:pathname zapytanie:search fragment:hash","inputs:URLPatternInit"],
  "NodeJS.GCOptions": ["wykonanie:execution odmiana:flavor typ:type nazwaPliku:filename"],
};

/** [cel, polska, angielska, rodzaj, argumenty, wynik] */
export const SKŁADOWE_OPCJI: [string, string, string, ...Składowa][] = [
  ["Error","przygotujŚladStosu","prepareStackTrace","m",";NodeJS.CallSite",""],
  ["console","Konsola","Console","k","console.ConsoleConstructorOptions",""],
  ["require","rozszerzenia","extensions","w","","NodeJS.RequireExtensions"],
  ["process","wyemitujOstrzeżenie","emitWarning","m",";NodeJS.EmitWarningOptions",""],
  ["process","wersje","versions","w","","NodeJS.ProcessVersions"],
  ["process","użycieProcesoraPrzezWątek","threadCpuUsage","m","NodeJS.CpuUsage","NodeJS.CpuUsage"],
  ["process","użyciePamięci","memoryUsage","k","","NodeJS.MemoryUsage"],
  ["process","użycieProcesora","cpuUsage","m","NodeJS.CpuUsage","NodeJS.CpuUsage"],
  ["process","uprawnienie","permission","w","","NodeJS.ProcessPermission"],
  ["process","wydanie","release","w","","NodeJS.ProcessRelease"],
  ["process","funkcje","features","w","","NodeJS.ProcessFeatures"],
  ["process","czasWysokiejRozdzielczości","hrtime","w","","NodeJS.HRTime"],
  ["process","raport","report","w","","NodeJS.ProcessReport"],
  ["process","użycieZasobów","resourceUsage","m","","NodeJS.ResourceUsage"],
];

/** Opakowania dla ręcznych tabel: `Interfejs.angielska`. */
export const RĘCZNE_OPCJE: Record<string, Składowa> = {
  "Buffer.toLocaleString": ["m",";Intl.NumberFormatOptions",""],
  "URLPattern.exec": ["m","URLPatternInit","URLPatternResult"],
  "URLPattern.test": ["m","URLPatternInit",""],
};

export const GLOBALNE_OPCJE: Record<string, Globalne> = {
  "gc": ["NodeJS.GCOptions",""],
  "URLPattern": ["URLPatternInit",""],
};

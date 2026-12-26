/**
 * Polska nazwa → nazwa wbudowana. `generuj.ts` zamienia te tabele w deklaracje
 * typów; `zostaje` wymienia to, co celowo zostaje po angielsku.
 */
import type { Aliasy } from './instalacja.js';

export interface Tabela {
  /** Interfejs TypeScriptu, do którego trafiają członkowie, razem z parametrami typu. */
  typ: string;
  obiekt: () => object | undefined;
  /** Uzupełnia tylko niektóre składowe (najczęściej typy), więc nie obejmuje całego obiektu. */
  częściowa?: boolean;
  aliasy: Aliasy;
  /** Nazwy oznaczane w deklaracji jako `readonly`. */
  stałe?: string[];
  /** Typy członków, których biblioteka tej wersji TypeScriptu jeszcze nie deklaruje. */
  typy?: Record<string, string>;
  /** Nazwy, które w interfejsie są opcjonalne. */
  opcjonalne?: string[];
  /** Bliźniak interfejsu tylko do odczytu i nazwy, które by go modyfikowały. */
  tylkoOdczyt?: { typ: string; bez: string[] };
}

const globalny = (nazwa: string): any => (globalThis as any)[nazwa];
const prototyp = (nazwa: string): any => globalny(nazwa)?.prototype;

const obiektowe: Aliasy = { naCiąg: 'toString', naCiągLokalny: 'toLocaleString' };
const zWartością: Aliasy = { ...obiektowe, wartość: 'valueOf' };

export const TABELE: Record<string, Tabela> = {
  tablica: {
    typ: 'Array<T>',
    obiekt: () => Array.prototype,
    aliasy: {
      ...obiektowe,
      długość: 'length', naPozycji: 'at', złącz: 'concat', kopiujWewnątrz: 'copyWithin', wypełnij: 'fill',
      znajdź: 'find', znajdźIndeks: 'findIndex', znajdźOstatni: 'findLast', znajdźOstatniIndeks: 'findLastIndex',
      ostatniIndeks: 'lastIndexOf', indeks: 'indexOf', zdejmij: 'pop', dodaj: 'push', odwróć: 'reverse',
      zdejmijPierwszy: 'shift', dodajNaPoczątek: 'unshift', wytnij: 'slice', sortuj: 'sort', zmodyfikuj: 'splice',
      zawiera: 'includes', połącz: 'join', klucze: 'keys', pary: 'entries', wartości: 'values', dlaKażdego: 'forEach',
      filtruj: 'filter', spłaszcz: 'flat', mapujISpłaszcz: 'flatMap', mapuj: 'map', każdy: 'every', któryś: 'some',
      zredukuj: 'reduce', zredukujOdPrawej: 'reduceRight', odwrócona: 'toReversed', posortowana: 'toSorted',
      zmodyfikowana: 'toSpliced', zZamienionym: 'with',
    },
    tylkoOdczyt: { typ: 'ReadonlyArray<T>', bez: ['copyWithin', 'fill', 'pop', 'push', 'reverse', 'shift', 'unshift', 'sort', 'splice'] },
  },
  szablon: {
    typ: 'TemplateStringsArray', częściowa: true, stałe: ['surowe'],
    obiekt: () => Array.prototype,
    aliasy: { surowe: 'raw' },
  },
  widokBufora: {
    typ: 'ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike>', częściowa: true, stałe: ['bufor', 'długośćBajtów', 'przesunięcieBajtów'],
    typy: { bufor: 'TArrayBuffer', długośćBajtów: 'number', przesunięcieBajtów: 'number' },
    obiekt: () => undefined,
    aliasy: { bufor: 'buffer', długośćBajtów: 'byteLength', przesunięcieBajtów: 'byteOffset' },
  },
  funkcjaGeneratora: {
    typ: 'GeneratorFunction', częściowa: true, stałe: ['nazwa', 'długość', 'prototyp'],
    typy: { nazwa: 'string', długość: 'number', prototyp: 'Generator' },
    obiekt: () => Object.getPrototypeOf(function* () {}) as object,
    aliasy: { nazwa: 'name', długość: 'length', prototyp: 'prototype' },
  },
  funkcjaGeneratoraAsynchronicznego: {
    typ: 'AsyncGeneratorFunction', częściowa: true, stałe: ['nazwa', 'długość', 'prototyp'],
    typy: { nazwa: 'string', długość: 'number', prototyp: 'AsyncGenerator' },
    obiekt: () => Object.getPrototypeOf(async function* () {}) as object,
    aliasy: { nazwa: 'name', długość: 'length', prototyp: 'prototype' },
  },
  tablicaStatyczna: {
    typ: 'ArrayConstructor',
    obiekt: () => Array,
    aliasy: { jestTablicą: 'isArray', z: 'from', zAsynchroniczne: 'fromAsync', zElementów: 'of' },
  },
  ciąg: {
    typ: 'String',
    stałe: ['długość'],
    obiekt: () => String.prototype,
    aliasy: {
      ...zWartością,
      długość: 'length', naPozycji: 'at', znak: 'charAt', kodZnaku: 'charCodeAt', punktKodowy: 'codePointAt',
      złącz: 'concat', kończySięNa: 'endsWith', zaczynaSięOd: 'startsWith', zawiera: 'includes', indeks: 'indexOf',
      ostatniIndeks: 'lastIndexOf', jestPoprawny: 'isWellFormed', naPoprawny: 'toWellFormed', porównaj: 'localeCompare',
      dopasuj: 'match', dopasujWszystkie: 'matchAll', znormalizuj: 'normalize', dopełnijKoniec: 'padEnd',
      dopełnijPoczątek: 'padStart', powtórz: 'repeat', zastąp: 'replace', zastąpWszystkie: 'replaceAll',
      szukaj: 'search', wytnij: 'slice', podziel: 'split', podciąg: 'substring', przytnij: 'trim',
      przytnijPoczątek: 'trimStart', przytnijKoniec: 'trimEnd', naMałeLokalnie: 'toLocaleLowerCase',
      naWielkieLokalnie: 'toLocaleUpperCase', naMałe: 'toLowerCase', naWielkie: 'toUpperCase',
    },
  },
  ciągStatyczny: {
    typ: 'StringConstructor',
    obiekt: () => String,
    aliasy: { zKodówZnaków: 'fromCharCode', zPunktówKodowych: 'fromCodePoint', surowy: 'raw' },
  },
  liczba: {
    typ: 'Number',
    obiekt: () => Number.prototype,
    aliasy: { ...zWartością, wykładniczo: 'toExponential', zMiejscami: 'toFixed', zPrecyzją: 'toPrecision' },
  },
  liczbaStatyczna: {
    typ: 'NumberConstructor',
    obiekt: () => Number,
    aliasy: {
      jestSkończona: 'isFinite', jestCałkowita: 'isInteger', jestNieLiczbą: 'isNaN', jestBezpiecznąCałkowitą: 'isSafeInteger',
      parsujUłamek: 'parseFloat', parsujCałkowitą: 'parseInt', NAJWIĘKSZA: 'MAX_VALUE', NAJMNIEJSZA_DODATNIA: 'MIN_VALUE',
      NIESKOŃCZONOŚĆ: 'POSITIVE_INFINITY', MINUS_NIESKOŃCZONOŚĆ: 'NEGATIVE_INFINITY',
      NAJWIĘKSZA_BEZPIECZNA: 'MAX_SAFE_INTEGER', NAJMNIEJSZA_BEZPIECZNA: 'MIN_SAFE_INTEGER', EPSYLON: 'EPSILON',
    },
  },
  logiczna: { typ: 'Boolean', obiekt: () => Boolean.prototype, aliasy: { naCiąg: 'toString', wartość: 'valueOf' } },
  dużaLiczba: {
    typ: 'BigInt',
    obiekt: () => prototyp('BigInt'),
    aliasy: { ...zWartością },
  },
  symbol: { typ: 'Symbol', stałe: ['opis'], obiekt: () => Symbol.prototype, aliasy: { ...zWartością, opis: 'description' } },
  obiekt: {
    typ: 'ObjectConstructor',
    obiekt: () => Object,
    aliasy: {
      przypisz: 'assign', utwórz: 'create', zdefiniujWłaściwość: 'defineProperty', zdefiniujWłaściwości: 'defineProperties',
      pary: 'entries', zamroź: 'freeze', zPar: 'fromEntries', opisWłaściwości: 'getOwnPropertyDescriptor',
      opisyWłaściwości: 'getOwnPropertyDescriptors', nazwyWłasnych: 'getOwnPropertyNames',
      symboleWłasnych: 'getOwnPropertySymbols', prototyp: 'getPrototypeOf', ustawPrototyp: 'setPrototypeOf',
      grupuj: 'groupBy', maWłasną: 'hasOwn', takiSam: 'is', jestRozszerzalny: 'isExtensible',
      jestZamrożony: 'isFrozen', jestZapieczętowany: 'isSealed', klucze: 'keys',
      zablokujRozszerzanie: 'preventExtensions', zapieczętuj: 'seal', wartości: 'values',
    },
  },
  matematyka: {
    typ: 'Math',
    obiekt: () => Math,
    aliasy: {
      wartośćBezwzględna: 'abs', arcusCosinus: 'acos', areaCosinusHiperboliczny: 'acosh', arcusSinus: 'asin',
      areaSinusHiperboliczny: 'asinh', arcusTangens: 'atan', areaTangensHiperboliczny: 'atanh', arcusTangens2: 'atan2',
      pierwiastekSześcienny: 'cbrt', sufit: 'ceil', zeraWiodące32: 'clz32', cosinus: 'cos', cosinusHiperboliczny: 'cosh',
      eksponenta: 'exp', eksponentaMinus1: 'expm1', podłoga: 'floor', zaokrąglij32: 'fround', zaokrąglij16: 'f16round',
      przeciwprostokątna: 'hypot', pomnóż32: 'imul', logarytm: 'log', logarytm1p: 'log1p', logarytm10: 'log10',
      logarytm2: 'log2', maksimum: 'max', minimum: 'min', potęga: 'pow', losowa: 'random', zaokrąglij: 'round',
      znak: 'sign', sinus: 'sin', sinusHiperboliczny: 'sinh', pierwiastek: 'sqrt', tangens: 'tan',
      tangensHiperboliczny: 'tanh', obetnij: 'trunc',
    },
  },
  json: { typ: 'JSON', obiekt: () => JSON, aliasy: { parsuj: 'parse', naCiąg: 'stringify' } },
  obietnica: {
    typ: 'Promise<T>',
    obiekt: () => Promise.prototype,
    aliasy: { następnie: 'then', przechwyć: 'catch', naKoniec: 'finally' },
  },
  obietnicaStatyczna: {
    typ: 'PromiseConstructor',
    obiekt: () => Promise,
    aliasy: {
      wszystkie: 'all', wszystkieZakończone: 'allSettled', którakolwiek: 'any', wyścig: 'race', spełniona: 'resolve',
      odrzucona: 'reject', zRozstrzygaczami: 'withResolvers', spróbujWywołać: 'try',
    },
  },
  mapa: {
    typ: 'Map<K, V>',
    stałe: ['rozmiar'],
    obiekt: () => Map.prototype,
    aliasy: {
      pobierz: 'get', ustaw: 'set', ma: 'has', skasuj: 'delete', wyczyść: 'clear', dlaKażdego: 'forEach',
      klucze: 'keys', wartości: 'values', pary: 'entries', rozmiar: 'size',
    },
    tylkoOdczyt: { typ: 'ReadonlyMap<K, V>', bez: ['set', 'delete', 'clear'] },
  },
  mapaStatyczna: { typ: 'MapConstructor', obiekt: () => Map, aliasy: { grupuj: 'groupBy' } },
  zbiór: {
    typ: 'Set<T>',
    stałe: ['rozmiar'],
    obiekt: () => Set.prototype,
    aliasy: {
      dodaj: 'add', ma: 'has', skasuj: 'delete', wyczyść: 'clear', dlaKażdego: 'forEach', klucze: 'keys',
      wartości: 'values', pary: 'entries', rozmiar: 'size', różnica: 'difference', przecięcie: 'intersection',
      suma: 'union', różnicaSymetryczna: 'symmetricDifference', jestPodzbiorem: 'isSubsetOf',
      jestNadzbiorem: 'isSupersetOf', jestRozłączny: 'isDisjointFrom',
    },
    tylkoOdczyt: { typ: 'ReadonlySet<T>', bez: ['add', 'delete', 'clear'] },
  },
  słabaMapa: {
    typ: 'WeakMap<K, V>',
    obiekt: () => WeakMap.prototype,
    aliasy: { pobierz: 'get', ustaw: 'set', ma: 'has', skasuj: 'delete' },
  },
  słabyZbiór: { typ: 'WeakSet<T>', obiekt: () => WeakSet.prototype, aliasy: { dodaj: 'add', ma: 'has', skasuj: 'delete' } },
  data: {
    typ: 'Date',
    obiekt: () => Date.prototype,
    aliasy: {
      ...zWartością,
      pobierzDzień: 'getDate', pobierzDzieńTygodnia: 'getDay', pobierzRok: 'getFullYear', pobierzGodzinę: 'getHours',
      pobierzMilisekundy: 'getMilliseconds', pobierzMinuty: 'getMinutes', pobierzMiesiąc: 'getMonth',
      pobierzSekundy: 'getSeconds', pobierzCzas: 'getTime', pobierzPrzesunięcieStrefy: 'getTimezoneOffset',
      pobierzDzieńUTC: 'getUTCDate', pobierzDzieńTygodniaUTC: 'getUTCDay', pobierzRokUTC: 'getUTCFullYear',
      pobierzGodzinęUTC: 'getUTCHours', pobierzMilisekundyUTC: 'getUTCMilliseconds', pobierzMinutyUTC: 'getUTCMinutes',
      pobierzMiesiącUTC: 'getUTCMonth', pobierzSekundyUTC: 'getUTCSeconds', ustawDzień: 'setDate',
      ustawRok: 'setFullYear', ustawGodzinę: 'setHours', ustawMilisekundy: 'setMilliseconds', ustawMinuty: 'setMinutes',
      ustawMiesiąc: 'setMonth', ustawSekundy: 'setSeconds', ustawCzas: 'setTime', ustawDzieńUTC: 'setUTCDate',
      ustawRokUTC: 'setUTCFullYear', ustawGodzinęUTC: 'setUTCHours', ustawMilisekundyUTC: 'setUTCMilliseconds',
      ustawMinutyUTC: 'setUTCMinutes', ustawMiesiącUTC: 'setUTCMonth', ustawSekundyUTC: 'setUTCSeconds',
      naCiągDaty: 'toDateString', naCiągCzasu: 'toTimeString', naISO: 'toISOString', naUTC: 'toUTCString',
      naJSON: 'toJSON', naDatęLokalną: 'toLocaleDateString', naCzasLokalny: 'toLocaleTimeString',
    },
  },
  dataStatyczna: { typ: 'DateConstructor', obiekt: () => Date, aliasy: { teraz: 'now', parsuj: 'parse' } },
  wyrażenie: {
    typ: 'RegExp',
    stałe: ['źródło', 'flagi', 'wszystkieDopasowania', 'bezWielkościLiter', 'wieloliniowe', 'kropkaŁapieWszystko', 'lepkie', 'unikod', 'zbioryUnikodu', 'zIndeksami'],
    obiekt: () => RegExp.prototype,
    aliasy: {
      naCiąg: 'toString', wykonaj: 'exec', testuj: 'test', źródło: 'source', flagi: 'flags', wszystkieDopasowania: 'global',
      bezWielkościLiter: 'ignoreCase', wieloliniowe: 'multiline', kropkaŁapieWszystko: 'dotAll', lepkie: 'sticky',
      unikod: 'unicode', zbioryUnikodu: 'unicodeSets', zIndeksami: 'hasIndices',
    },
  },
  wyrażenieStatyczne: {
    typ: 'RegExpConstructor',
    obiekt: () => RegExp,
    aliasy: { ucieknij: 'escape' },
    typy: { ucieknij: '(tekst: string) => string' },
  },
  błąd: {
    typ: 'Error',
    obiekt: () => Error.prototype,
    aliasy: { naCiąg: 'toString', nazwa: 'name', komunikat: 'message', stos: 'stack', przyczyna: 'cause' },
  },
  błądStatyczny: { typ: 'ErrorConstructor', obiekt: () => Error, aliasy: { jestBłędem: 'isError' } },
  funkcja: {
    typ: 'CallableFunction',
    obiekt: () => Function.prototype,
    aliasy: { wywołaj: 'call', zastosuj: 'apply', powiąż: 'bind' },
  },
  generator: {
    typ: 'Generator<T, TReturn, TNext>',
    obiekt: () => Object.getPrototypeOf(function* () {}).prototype,
    aliasy: { dalej: 'next', zakończ: 'return', rzuć: 'throw' },
  },
  konsola: {
    typ: 'Console',
    obiekt: () => console,
    aliasy: {
      wypisz: 'log', informuj: 'info', diagnozuj: 'debug', ostrzeż: 'warn', błąd: 'error', obejrzyj: 'dir',
      czas: 'time', koniecCzasu: 'timeEnd', wypiszCzas: 'timeLog', ślad: 'trace', zapewnij: 'assert', wyczyść: 'clear',
      licz: 'count', zresetujLicznik: 'countReset', grupa: 'group', zwiniętaGrupa: 'groupCollapsed',
      koniecGrupy: 'groupEnd', tabela: 'table',
    },
  },
  adresUrl: {
    typ: 'URL',
    obiekt: () => prototyp('URL'),
    aliasy: {
      naCiąg: 'toString', naJSON: 'toJSON', adres: 'href', pochodzenie: 'origin', protokół: 'protocol',
      użytkownik: 'username', hasło: 'password', gospodarz: 'host', nazwaGospodarza: 'hostname', ścieżka: 'pathname',
      zapytanie: 'search', parametry: 'searchParams', fragment: 'hash',
    },
  },
  parametryAdresu: {
    typ: 'URLSearchParams',
    obiekt: () => prototyp('URLSearchParams'),
    aliasy: {
      naCiąg: 'toString', rozmiar: 'size', dopisz: 'append', skasuj: 'delete', pobierz: 'get', pobierzWszystkie: 'getAll',
      ma: 'has', ustaw: 'set', sortuj: 'sort', pary: 'entries', dlaKażdego: 'forEach', klucze: 'keys', wartości: 'values',
    },
  },
  przerywacz: {
    typ: 'AbortController',
    obiekt: () => prototyp('AbortController'),
    aliasy: { sygnał: 'signal', przerwij: 'abort' },
  },
  sygnałPrzerwania: {
    typ: 'AbortSignal',
    obiekt: () => prototyp('AbortSignal'),
    aliasy: { przerwany: 'aborted', powód: 'reason', rzućJeśliPrzerwany: 'throwIfAborted', gdyPrzerwano: 'onabort' },
  },
};

/** Członkowie zostający po angielsku w poszczególnych tabelach, z powodem. */
export const ZOSTAJE: Record<string, Record<string, string>> = {
  ciąg: {
    'anchor big blink bold fontcolor fontsize fixed italics link small strike sub sup': 'przestarzałe metody HTML',
    'substr trimLeft trimRight': 'przestarzałe',
  },
  liczbaStatyczna: { NaN: 'nazwa wartości' },
  matematyka: { 'E LN10 LN2 LOG10E LOG2E PI SQRT1_2 SQRT2': 'symbole matematyczne' },
  json: { 'rawJSON isRawJSON': 'niskopoziomowa obsługa surowego JSON' },
  data: { 'toGMTString getYear setYear': 'przestarzałe' },
  dataStatyczna: { UTC: 'skrót nazwy czasu' },
  wyrażenie: { compile: 'przestarzałe' },
  adresUrl: { port: 'to samo słowo po polsku' },
  wyrażenieStatyczne: { 'input $_ lastMatch $& lastParen $+ leftContext $` rightContext $\' $1 $2 $3 $4 $5 $6 $7 $8 $9': 'przestarzałe właściwości globalne' },
  błądStatyczny: { 'captureStackTrace stackTraceLimit prepareStackTrace': 'rozszerzenia silnika V8' },
  funkcja: { toString: 'zwraca kod źródłowy; rzadko wołane wprost' },
  konsola: {
    '_stdoutErrorHandler _stderrErrorHandler _ignoreErrors _times _stdout _stderr': 'wnętrze Node.js',
    'Console dirxml profile profileEnd timeStamp context createTask': 'narzędzia debuggera',
  },
  sygnałPrzerwania: {},
};

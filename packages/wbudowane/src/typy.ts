// Plik generowany przez generuj.ts — nie edytuj ręcznie.
/// <reference lib="esnext" preserve="true" />

import type { ZPolami } from '@polishts/klucze';

declare global {
    interface Array<T> {
      naCiąg: Array<T>['toString'];
      // @tłumaczy toLocaleString
      naCiągLokalny(): string;
      naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions) & (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      długość: Array<T>['length'];
      naPozycji: Array<T>['at'];
      złącz: Array<T>['concat'];
      kopiujWewnątrz: Array<T>['copyWithin'];
      wypełnij: Array<T>['fill'];
      znajdź: Array<T>['find'];
      znajdźIndeks: Array<T>['findIndex'];
      znajdźOstatni: Array<T>['findLast'];
      znajdźOstatniIndeks: Array<T>['findLastIndex'];
      ostatniIndeks: Array<T>['lastIndexOf'];
      indeks: Array<T>['indexOf'];
      zdejmij: Array<T>['pop'];
      dodaj: Array<T>['push'];
      odwróć: Array<T>['reverse'];
      zdejmijPierwszy: Array<T>['shift'];
      dodajNaPoczątek: Array<T>['unshift'];
      wytnij: Array<T>['slice'];
      sortuj: Array<T>['sort'];
      zmodyfikuj: Array<T>['splice'];
      zawiera: Array<T>['includes'];
      połącz: Array<T>['join'];
      klucze: Array<T>['keys'];
      pary: Array<T>['entries'];
      wartości: Array<T>['values'];
      dlaKażdego: Array<T>['forEach'];
      filtruj: Array<T>['filter'];
      spłaszcz: Array<T>['flat'];
      mapujISpłaszcz: Array<T>['flatMap'];
      mapuj: Array<T>['map'];
      każdy: Array<T>['every'];
      któryś: Array<T>['some'];
      zredukuj: Array<T>['reduce'];
      zredukujOdPrawej: Array<T>['reduceRight'];
      odwrócona: Array<T>['toReversed'];
      posortowana: Array<T>['toSorted'];
      zmodyfikowana: Array<T>['toSpliced'];
      zZamienionym: Array<T>['with'];
    }

    interface ReadonlyArray<T> {
      naCiąg: ReadonlyArray<T>['toString'];
      // @tłumaczy toLocaleString
      naCiągLokalny(): string;
      naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions) & (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      długość: ReadonlyArray<T>['length'];
      naPozycji: ReadonlyArray<T>['at'];
      złącz: ReadonlyArray<T>['concat'];
      znajdź: ReadonlyArray<T>['find'];
      znajdźIndeks: ReadonlyArray<T>['findIndex'];
      znajdźOstatni: ReadonlyArray<T>['findLast'];
      znajdźOstatniIndeks: ReadonlyArray<T>['findLastIndex'];
      ostatniIndeks: ReadonlyArray<T>['lastIndexOf'];
      indeks: ReadonlyArray<T>['indexOf'];
      wytnij: ReadonlyArray<T>['slice'];
      zawiera: ReadonlyArray<T>['includes'];
      połącz: ReadonlyArray<T>['join'];
      klucze: ReadonlyArray<T>['keys'];
      pary: ReadonlyArray<T>['entries'];
      wartości: ReadonlyArray<T>['values'];
      dlaKażdego: ReadonlyArray<T>['forEach'];
      filtruj: ReadonlyArray<T>['filter'];
      spłaszcz: ReadonlyArray<T>['flat'];
      mapujISpłaszcz: ReadonlyArray<T>['flatMap'];
      mapuj: ReadonlyArray<T>['map'];
      każdy: ReadonlyArray<T>['every'];
      któryś: ReadonlyArray<T>['some'];
      zredukuj: ReadonlyArray<T>['reduce'];
      zredukujOdPrawej: ReadonlyArray<T>['reduceRight'];
      odwrócona: ReadonlyArray<T>['toReversed'];
      posortowana: ReadonlyArray<T>['toSorted'];
      zmodyfikowana: ReadonlyArray<T>['toSpliced'];
      zZamienionym: ReadonlyArray<T>['with'];
    }

    interface TemplateStringsArray {
      readonly surowe: TemplateStringsArray['raw'];
    }

    interface ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
      readonly bufor: TArrayBuffer;
      readonly długośćBajtów: number;
      readonly przesunięcieBajtów: number;
    }

    interface GeneratorFunction {
      readonly nazwa: string;
      readonly długość: number;
      readonly prototyp: Generator;
    }

    interface AsyncGeneratorFunction {
      readonly nazwa: string;
      readonly długość: number;
      readonly prototyp: AsyncGenerator;
    }

    interface ArrayConstructor {
      jestTablicą: ArrayConstructor['isArray'];
      z: ArrayConstructor['from'];
      zAsynchroniczne: ArrayConstructor['fromAsync'];
      zElementów: ArrayConstructor['of'];
    }

    interface String {
      naCiąg: String['toString'];
      naCiągLokalny: String['toLocaleString'];
      wartość: String['valueOf'];
      readonly długość: String['length'];
      naPozycji: String['at'];
      znak: String['charAt'];
      kodZnaku: String['charCodeAt'];
      punktKodowy: String['codePointAt'];
      złącz: String['concat'];
      kończySięNa: String['endsWith'];
      zaczynaSięOd: String['startsWith'];
      zawiera: String['includes'];
      indeks: String['indexOf'];
      ostatniIndeks: String['lastIndexOf'];
      jestPoprawny: String['isWellFormed'];
      naPoprawny: String['toWellFormed'];
      // @tłumaczy localeCompare
      porównaj(that: string): number;
      porównaj(that: string, locales?: string | string[], options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): number;
      porównaj(that: string, locales?: Intl.LocalesArgument, options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): number;
      // @tłumaczy match
      dopasuj(regexp: string | RegExp): (RegExpMatchArray & polskie.Wy_RegExpMatchArray) | null;
      dopasuj(matcher: { [Symbol.match](string: string): RegExpMatchArray | null; }): (RegExpMatchArray & polskie.Wy_RegExpMatchArray) | null;
      // @tłumaczy matchAll
      dopasujWszystkie(regexp: RegExp): RegExpStringIterator<(RegExpExecArray & polskie.Wy_RegExpExecArray)>;
      znormalizuj: String['normalize'];
      dopełnijKoniec: String['padEnd'];
      dopełnijPoczątek: String['padStart'];
      powtórz: String['repeat'];
      zastąp: String['replace'];
      zastąpWszystkie: String['replaceAll'];
      szukaj: String['search'];
      wytnij: String['slice'];
      podziel: String['split'];
      podciąg: String['substring'];
      przytnij: String['trim'];
      przytnijPoczątek: String['trimStart'];
      przytnijKoniec: String['trimEnd'];
      naMałeLokalnie: String['toLocaleLowerCase'];
      naWielkieLokalnie: String['toLocaleUpperCase'];
      naMałe: String['toLowerCase'];
      naWielkie: String['toUpperCase'];
    }

    interface StringConstructor {
      zKodówZnaków: StringConstructor['fromCharCode'];
      zPunktówKodowych: StringConstructor['fromCodePoint'];
      surowy: StringConstructor['raw'];
    }

    interface Number {
      naCiąg: Number['toString'];
      // @tłumaczy toLocaleString
      naCiągLokalny(locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
      naCiągLokalny(locales?: Intl.LocalesArgument, options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
      wartość: Number['valueOf'];
      wykładniczo: Number['toExponential'];
      zMiejscami: Number['toFixed'];
      zPrecyzją: Number['toPrecision'];
    }

    interface NumberConstructor {
      jestSkończona: NumberConstructor['isFinite'];
      jestCałkowita: NumberConstructor['isInteger'];
      jestNieLiczbą: NumberConstructor['isNaN'];
      jestBezpiecznąCałkowitą: NumberConstructor['isSafeInteger'];
      parsujUłamek: NumberConstructor['parseFloat'];
      parsujCałkowitą: NumberConstructor['parseInt'];
      NAJWIĘKSZA: NumberConstructor['MAX_VALUE'];
      NAJMNIEJSZA_DODATNIA: NumberConstructor['MIN_VALUE'];
      NIESKOŃCZONOŚĆ: NumberConstructor['POSITIVE_INFINITY'];
      MINUS_NIESKOŃCZONOŚĆ: NumberConstructor['NEGATIVE_INFINITY'];
      NAJWIĘKSZA_BEZPIECZNA: NumberConstructor['MAX_SAFE_INTEGER'];
      NAJMNIEJSZA_BEZPIECZNA: NumberConstructor['MIN_SAFE_INTEGER'];
      EPSYLON: NumberConstructor['EPSILON'];
    }

    interface Boolean {
      naCiąg: Boolean['toString'];
      wartość: Boolean['valueOf'];
    }

    interface BigInt {
      naCiąg: BigInt['toString'];
      // @tłumaczy toLocaleString
      naCiągLokalny(locales?: Intl.LocalesArgument, options?: (BigIntToLocaleStringOptions | polskie.We_BigIntToLocaleStringOptions)): string;
      wartość: BigInt['valueOf'];
    }

    interface Symbol {
      naCiąg: Symbol['toString'];
      naCiągLokalny: Symbol['toLocaleString'];
      wartość: Symbol['valueOf'];
      readonly opis: Symbol['description'];
    }

    interface ObjectConstructor {
      przypisz: ObjectConstructor['assign'];
      utwórz: ObjectConstructor['create'];
      // @tłumaczy defineProperty
      zdefiniujWłaściwość<T>(o: T, p: PropertyKey, attributes: (PropertyDescriptor | polskie.We_PropertyDescriptor) & ThisType<any>): T;
      zdefiniujWłaściwości: ObjectConstructor['defineProperties'];
      pary: ObjectConstructor['entries'];
      zamroź: ObjectConstructor['freeze'];
      zPar: ObjectConstructor['fromEntries'];
      // @tłumaczy getOwnPropertyDescriptor
      opisWłaściwości(o: any, p: PropertyKey): (PropertyDescriptor & polskie.Wy_PropertyDescriptor) | undefined;
      opisyWłaściwości: ObjectConstructor['getOwnPropertyDescriptors'];
      nazwyWłasnych: ObjectConstructor['getOwnPropertyNames'];
      symboleWłasnych: ObjectConstructor['getOwnPropertySymbols'];
      prototyp: ObjectConstructor['getPrototypeOf'];
      ustawPrototyp: ObjectConstructor['setPrototypeOf'];
      grupuj: ObjectConstructor['groupBy'];
      maWłasną: ObjectConstructor['hasOwn'];
      takiSam: ObjectConstructor['is'];
      jestRozszerzalny: ObjectConstructor['isExtensible'];
      jestZamrożony: ObjectConstructor['isFrozen'];
      jestZapieczętowany: ObjectConstructor['isSealed'];
      klucze: ObjectConstructor['keys'];
      zablokujRozszerzanie: ObjectConstructor['preventExtensions'];
      zapieczętuj: ObjectConstructor['seal'];
      wartości: ObjectConstructor['values'];
    }

    interface Math {
      wartośćBezwzględna: Math['abs'];
      arcusCosinus: Math['acos'];
      areaCosinusHiperboliczny: Math['acosh'];
      arcusSinus: Math['asin'];
      areaSinusHiperboliczny: Math['asinh'];
      arcusTangens: Math['atan'];
      areaTangensHiperboliczny: Math['atanh'];
      arcusTangens2: Math['atan2'];
      pierwiastekSześcienny: Math['cbrt'];
      sufit: Math['ceil'];
      zeraWiodące32: Math['clz32'];
      cosinus: Math['cos'];
      cosinusHiperboliczny: Math['cosh'];
      eksponenta: Math['exp'];
      eksponentaMinus1: Math['expm1'];
      podłoga: Math['floor'];
      zaokrąglij32: Math['fround'];
      zaokrąglij16: Math['f16round'];
      przeciwprostokątna: Math['hypot'];
      pomnóż32: Math['imul'];
      logarytm: Math['log'];
      logarytm1p: Math['log1p'];
      logarytm10: Math['log10'];
      logarytm2: Math['log2'];
      maksimum: Math['max'];
      minimum: Math['min'];
      potęga: Math['pow'];
      losowa: Math['random'];
      zaokrąglij: Math['round'];
      znak: Math['sign'];
      sinus: Math['sin'];
      sinusHiperboliczny: Math['sinh'];
      pierwiastek: Math['sqrt'];
      tangens: Math['tan'];
      tangensHiperboliczny: Math['tanh'];
      obetnij: Math['trunc'];
    }

    interface JSON {
      parsuj: JSON['parse'];
      naCiąg: JSON['stringify'];
    }

    interface Promise<T> {
      następnie: Promise<T>['then'];
      przechwyć: Promise<T>['catch'];
      naKoniec: Promise<T>['finally'];
    }

    interface PromiseConstructor {
      wszystkie: PromiseConstructor['all'];
      // @tłumaczy allSettled
      wszystkieZakończone<T extends readonly unknown[] | []>(values: T): Promise<{ -readonly [P in keyof T]: ZPolami<PromiseSettledResult<Awaited<T[P]>>, { powód: 'reason'; wartość: 'value' }>; }>;
      wszystkieZakończone<T>(values: Iterable<T | PromiseLike<T>>): Promise<ZPolami<PromiseSettledResult<Awaited<T>>, { powód: 'reason'; wartość: 'value' }>[]>;
      którakolwiek: PromiseConstructor['any'];
      wyścig: PromiseConstructor['race'];
      spełniona: PromiseConstructor['resolve'];
      odrzucona: PromiseConstructor['reject'];
      // @tłumaczy withResolvers
      zRozstrzygaczami<T>(): (PromiseWithResolvers<T> & polskie.Wy_PromiseWithResolvers<T>);
      spróbujWywołać: PromiseConstructor['try'];
    }

    interface Map<K, V> {
      pobierz: Map<K, V>['get'];
      ustaw: Map<K, V>['set'];
      ma: Map<K, V>['has'];
      skasuj: Map<K, V>['delete'];
      wyczyść: Map<K, V>['clear'];
      dlaKażdego: Map<K, V>['forEach'];
      klucze: Map<K, V>['keys'];
      wartości: Map<K, V>['values'];
      pary: Map<K, V>['entries'];
      readonly rozmiar: Map<K, V>['size'];
    }

    interface ReadonlyMap<K, V> {
      pobierz: ReadonlyMap<K, V>['get'];
      ma: ReadonlyMap<K, V>['has'];
      dlaKażdego: ReadonlyMap<K, V>['forEach'];
      klucze: ReadonlyMap<K, V>['keys'];
      wartości: ReadonlyMap<K, V>['values'];
      pary: ReadonlyMap<K, V>['entries'];
      readonly rozmiar: ReadonlyMap<K, V>['size'];
    }

    interface MapConstructor {
      grupuj: MapConstructor['groupBy'];
    }

    interface Set<T> {
      dodaj: Set<T>['add'];
      ma: Set<T>['has'];
      skasuj: Set<T>['delete'];
      wyczyść: Set<T>['clear'];
      dlaKażdego: Set<T>['forEach'];
      klucze: Set<T>['keys'];
      wartości: Set<T>['values'];
      pary: Set<T>['entries'];
      readonly rozmiar: Set<T>['size'];
      różnica: Set<T>['difference'];
      przecięcie: Set<T>['intersection'];
      suma: Set<T>['union'];
      różnicaSymetryczna: Set<T>['symmetricDifference'];
      jestPodzbiorem: Set<T>['isSubsetOf'];
      jestNadzbiorem: Set<T>['isSupersetOf'];
      jestRozłączny: Set<T>['isDisjointFrom'];
    }

    interface ReadonlySet<T> {
      ma: ReadonlySet<T>['has'];
      dlaKażdego: ReadonlySet<T>['forEach'];
      klucze: ReadonlySet<T>['keys'];
      wartości: ReadonlySet<T>['values'];
      pary: ReadonlySet<T>['entries'];
      readonly rozmiar: ReadonlySet<T>['size'];
      różnica: ReadonlySet<T>['difference'];
      przecięcie: ReadonlySet<T>['intersection'];
      suma: ReadonlySet<T>['union'];
      różnicaSymetryczna: ReadonlySet<T>['symmetricDifference'];
      jestPodzbiorem: ReadonlySet<T>['isSubsetOf'];
      jestNadzbiorem: ReadonlySet<T>['isSupersetOf'];
      jestRozłączny: ReadonlySet<T>['isDisjointFrom'];
    }

    interface WeakMap<K, V> {
      pobierz: WeakMap<K, V>['get'];
      ustaw: WeakMap<K, V>['set'];
      ma: WeakMap<K, V>['has'];
      skasuj: WeakMap<K, V>['delete'];
    }

    interface WeakSet<T> {
      dodaj: WeakSet<T>['add'];
      ma: WeakSet<T>['has'];
      skasuj: WeakSet<T>['delete'];
    }

    interface Date {
      naCiąg: Date['toString'];
      // @tłumaczy toLocaleString
      naCiągLokalny(): string;
      naCiągLokalny(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      naCiągLokalny(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      wartość: Date['valueOf'];
      pobierzDzień: Date['getDate'];
      pobierzDzieńTygodnia: Date['getDay'];
      pobierzRok: Date['getFullYear'];
      pobierzGodzinę: Date['getHours'];
      pobierzMilisekundy: Date['getMilliseconds'];
      pobierzMinuty: Date['getMinutes'];
      pobierzMiesiąc: Date['getMonth'];
      pobierzSekundy: Date['getSeconds'];
      pobierzCzas: Date['getTime'];
      pobierzPrzesunięcieStrefy: Date['getTimezoneOffset'];
      pobierzDzieńUTC: Date['getUTCDate'];
      pobierzDzieńTygodniaUTC: Date['getUTCDay'];
      pobierzRokUTC: Date['getUTCFullYear'];
      pobierzGodzinęUTC: Date['getUTCHours'];
      pobierzMilisekundyUTC: Date['getUTCMilliseconds'];
      pobierzMinutyUTC: Date['getUTCMinutes'];
      pobierzMiesiącUTC: Date['getUTCMonth'];
      pobierzSekundyUTC: Date['getUTCSeconds'];
      ustawDzień: Date['setDate'];
      ustawRok: Date['setFullYear'];
      ustawGodzinę: Date['setHours'];
      ustawMilisekundy: Date['setMilliseconds'];
      ustawMinuty: Date['setMinutes'];
      ustawMiesiąc: Date['setMonth'];
      ustawSekundy: Date['setSeconds'];
      ustawCzas: Date['setTime'];
      ustawDzieńUTC: Date['setUTCDate'];
      ustawRokUTC: Date['setUTCFullYear'];
      ustawGodzinęUTC: Date['setUTCHours'];
      ustawMilisekundyUTC: Date['setUTCMilliseconds'];
      ustawMinutyUTC: Date['setUTCMinutes'];
      ustawMiesiącUTC: Date['setUTCMonth'];
      ustawSekundyUTC: Date['setUTCSeconds'];
      naCiągDaty: Date['toDateString'];
      naCiągCzasu: Date['toTimeString'];
      naISO: Date['toISOString'];
      naUTC: Date['toUTCString'];
      naJSON: Date['toJSON'];
      // @tłumaczy toLocaleDateString
      naDatęLokalną(): string;
      naDatęLokalną(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      naDatęLokalną(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      // @tłumaczy toLocaleTimeString
      naCzasLokalny(): string;
      naCzasLokalny(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
      naCzasLokalny(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string;
    }

    interface DateConstructor {
      teraz: DateConstructor['now'];
      parsuj: DateConstructor['parse'];
    }

    interface RegExp {
      naCiąg: RegExp['toString'];
      // @tłumaczy exec
      wykonaj(string: string): (RegExpExecArray & polskie.Wy_RegExpExecArray) | null;
      testuj: RegExp['test'];
      readonly źródło: RegExp['source'];
      readonly flagi: RegExp['flags'];
      readonly wszystkieDopasowania: RegExp['global'];
      readonly bezWielkościLiter: RegExp['ignoreCase'];
      readonly wieloliniowe: RegExp['multiline'];
      readonly kropkaŁapieWszystko: RegExp['dotAll'];
      readonly lepkie: RegExp['sticky'];
      readonly unikod: RegExp['unicode'];
      readonly zbioryUnikodu: RegExp['unicodeSets'];
      readonly zIndeksami: RegExp['hasIndices'];
    }

    interface RegExpConstructor {
      ucieknij: (tekst: string) => string;
    }

    interface Error {
      naCiąg: Error['toString'];
      nazwa: Error['name'];
      komunikat: Error['message'];
      stos: Error['stack'];
      przyczyna: Error['cause'];
    }

    interface ErrorConstructor {
      jestBłędem: ErrorConstructor['isError'];
    }

    interface CallableFunction {
      wywołaj: CallableFunction['call'];
      zastosuj: CallableFunction['apply'];
      powiąż: CallableFunction['bind'];
    }

    interface Generator<T, TReturn, TNext> {
      // @tłumaczy next
      dalej(...[value]: [] | [TNext]): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;
      // @tłumaczy return
      zakończ(value: TReturn): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;
      // @tłumaczy throw
      rzuć(e: any): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;
    }

    interface Console {
      wypisz: Console['log'];
      informuj: Console['info'];
      diagnozuj: Console['debug'];
      ostrzeż: Console['warn'];
      błąd: Console['error'];
      obejrzyj: Console['dir'];
      czas: Console['time'];
      koniecCzasu: Console['timeEnd'];
      wypiszCzas: Console['timeLog'];
      ślad: Console['trace'];
      zapewnij: Console['assert'];
      wyczyść: Console['clear'];
      licz: Console['count'];
      zresetujLicznik: Console['countReset'];
      grupa: Console['group'];
      zwiniętaGrupa: Console['groupCollapsed'];
      koniecGrupy: Console['groupEnd'];
      tabela: Console['table'];
    }

    interface URL {
      naCiąg: URL['toString'];
      naJSON: URL['toJSON'];
      adres: URL['href'];
      pochodzenie: URL['origin'];
      protokół: URL['protocol'];
      użytkownik: URL['username'];
      hasło: URL['password'];
      gospodarz: URL['host'];
      nazwaGospodarza: URL['hostname'];
      ścieżka: URL['pathname'];
      zapytanie: URL['search'];
      parametry: URL['searchParams'];
      fragment: URL['hash'];
    }

    interface URLSearchParams {
      naCiąg: URLSearchParams['toString'];
      rozmiar: URLSearchParams['size'];
      dopisz: URLSearchParams['append'];
      skasuj: URLSearchParams['delete'];
      pobierz: URLSearchParams['get'];
      pobierzWszystkie: URLSearchParams['getAll'];
      ma: URLSearchParams['has'];
      ustaw: URLSearchParams['set'];
      sortuj: URLSearchParams['sort'];
      pary: URLSearchParams['entries'];
      dlaKażdego: URLSearchParams['forEach'];
      klucze: URLSearchParams['keys'];
      wartości: URLSearchParams['values'];
    }

    interface AbortController {
      sygnał: AbortController['signal'];
      przerwij: AbortController['abort'];
    }

    interface AbortSignal {
      przerwany: AbortSignal['aborted'];
      powód: AbortSignal['reason'];
      rzućJeśliPrzerwany: AbortSignal['throwIfAborted'];
      gdyPrzerwano: AbortSignal['onabort'];
    }
}

export {};

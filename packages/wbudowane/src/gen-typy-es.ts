// Plik generowany przez tools/generuj-wbudowane.mjs — nie edytuj ręcznie.
/// <reference lib="esnext" preserve="true" />
import type { ZPolami } from '@polishts/klucze';

declare global {
type KluczWłaściwości = PropertyKey;
type DeskryptorWłaściwości = PropertyDescriptor;
type MapaDeskryptorówWłaściwości = PropertyDescriptorMap;
type KonstruktorObiektu = ObjectConstructor;
type KonstruktorFunkcji = FunctionConstructor;
type FunkcjaWywoływalna = CallableFunction;
type FunkcjaKonstruowalna = NewableFunction;
type ObiektArgumentów = IArguments;
type KonstruktorCiągu = StringConstructor;
type KonstruktorWartościLogicznej = BooleanConstructor;
type KonstruktorLiczby = NumberConstructor;
type TablicaCiągówSzablonu = TemplateStringsArray;
type MetadaneImportu = ImportMeta;
type OpcjeWywołaniaImportu = ImportCallOptions;
type AsercjeImportu = ImportAssertions;
type AtrybutyImportu = ImportAttributes;
type KonstruktorDaty = DateConstructor;
type TablicaDopasowaniaWyrażeniaRegularnego = RegExpMatchArray;
type TablicaWynikuWykonaniaWyrażeniaRegularnego = RegExpExecArray;
type KonstruktorWyrażeniaRegularnego = RegExpConstructor;
type KonstruktorBłędu = ErrorConstructor;
type BłądWykonaniaKodu = EvalError;
type KonstruktorBłęduWykonaniaKodu = EvalErrorConstructor;
type KonstruktorBłęduZakresu = RangeErrorConstructor;
type KonstruktorBłęduReferencji = ReferenceErrorConstructor;
type KonstruktorBłęduSkładni = SyntaxErrorConstructor;
type KonstruktorBłęduTypu = TypeErrorConstructor;
type KonstruktorBłęduURI = URIErrorConstructor;
type TablicaDoZłączenia<T> = ConcatArray<T>;
type KonstruktorTablicy = ArrayConstructor;
type TypowanyDeskryptorWłaściwości<T> = TypedPropertyDescriptor<T>;
type JakKonstruktorObietnicy = PromiseConstructorLike;
type JakObietnica<T> = PromiseLike<T>;
type JakTablica<T> = ArrayLike<T>;
type TypySłabychKluczy = WeakKeyTypes;
type SłabyKlucz = WeakKey;
type BuforTablicy = ArrayBuffer;
type TypyBuforaTablicy = ArrayBufferTypes;
type JakBuforTablicy = ArrayBufferLike;
type KonstruktorBuforaTablicy = ArrayBufferConstructor;
type WidokBuforaTablicy<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = ArrayBufferView<TArrayBuffer>;
type WidokDanych<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = DataView<TArrayBuffer>;
type KonstruktorWidokuDanych = DataViewConstructor;
type TablicaInt8<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Int8Array<TArrayBuffer>;
type KonstruktorTablicyInt8 = Int8ArrayConstructor;
type TablicaUint8<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Uint8Array<TArrayBuffer>;
type KonstruktorTablicyUint8 = Uint8ArrayConstructor;
type TablicaUint8Przycięta<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Uint8ClampedArray<TArrayBuffer>;
type KonstruktorTablicyUint8Przyciętej = Uint8ClampedArrayConstructor;
type TablicaInt16<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Int16Array<TArrayBuffer>;
type KonstruktorTablicyInt16 = Int16ArrayConstructor;
type TablicaUint16<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Uint16Array<TArrayBuffer>;
type KonstruktorTablicyUint16 = Uint16ArrayConstructor;
type TablicaInt32<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Int32Array<TArrayBuffer>;
type KonstruktorTablicyInt32 = Int32ArrayConstructor;
type TablicaUint32<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Uint32Array<TArrayBuffer>;
type KonstruktorTablicyUint32 = Uint32ArrayConstructor;
type TablicaFloat32<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Float32Array<TArrayBuffer>;
type KonstruktorTablicyFloat32 = Float32ArrayConstructor;
type TablicaFloat64<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Float64Array<TArrayBuffer>;
type KonstruktorTablicyFloat64 = Float64ArrayConstructor;
type OpcjePorządkownika = Intl.CollatorOptions;
type RozstrzygnięteOpcjePorządkownika = Intl.ResolvedCollatorOptions;
type Porządkownik = Intl.Collator;
type KonstruktorPorządkownika = Intl.CollatorConstructor;
type RejestrStylówFormatuLiczby = Intl.NumberFormatOptionsStyleRegistry;
type StylFormatuLiczby = Intl.NumberFormatOptionsStyle;
type RejestrSposobówWyświetlaniaWaluty = Intl.NumberFormatOptionsCurrencyDisplayRegistry;
type SposóbWyświetlaniaWaluty = Intl.NumberFormatOptionsCurrencyDisplay;
type RejestrUżyciaGrupowaniaCyfr = Intl.NumberFormatOptionsUseGroupingRegistry;
type UżycieGrupowaniaCyfr = Intl.NumberFormatOptionsUseGrouping;
type RozstrzygnięteUżycieGrupowaniaCyfr = Intl.ResolvedNumberFormatOptionsUseGrouping;
type OpcjeFormatuLiczby = Intl.NumberFormatOptions;
type RozstrzygnięteOpcjeFormatuLiczby = Intl.ResolvedNumberFormatOptions;
type FormatLiczby = Intl.NumberFormat;
type KonstruktorFormatuLiczby = Intl.NumberFormatConstructor;
type OpcjeFormatuDatyICzasu = Intl.DateTimeFormatOptions;
type RozstrzygnięteOpcjeFormatuDatyICzasu = Intl.ResolvedDateTimeFormatOptions;
type FormatDatyICzasu = Intl.DateTimeFormat;
type KonstruktorFormatuDatyICzasu = Intl.DateTimeFormatConstructor;
type KonstruktorMapy = MapConstructor;
type MapaTylkoDoOdczytu<K, V> = ReadonlyMap<K, V>;
type KonstruktorSłabejMapy = WeakMapConstructor;
type KonstruktorZbioru = SetConstructor;
type ZbiórTylkoDoOdczytu<T> = ReadonlySet<T>;
type KonstruktorSłabegoZbioru = WeakSetConstructor;
type FunkcjaGenerująca = GeneratorFunction;
type KonstruktorFunkcjiGenerującej = GeneratorFunctionConstructor;
type KonstruktorSymbolu = SymbolConstructor;
type WynikWydaniaIteratora<TYield> = IteratorYieldResult<TYield>;
type WynikZakończeniaIteratora<TReturn> = IteratorReturnResult<TReturn>;
type WynikIteratora<T, TReturn = any> = IteratorResult<T, TReturn>;
type Iterowalny<T, TReturn = any, TNext = any> = Iterable<T, TReturn, TNext>;
type IterowalnyIterator<T, TReturn = any, TNext = any> = IterableIterator<T, TReturn, TNext>;
type ObiektIteratora<T, TReturn = unknown, TNext = unknown> = IteratorObject<T, TReturn, TNext>;
type WynikZwracanyWbudowanegoIteratora = BuiltinIteratorReturn;
type IteratorTablicy<T> = ArrayIterator<T>;
type IteratorMapy<T> = MapIterator<T>;
type IteratorZbioru<T> = SetIterator<T>;
type KonstruktorObietnicy = PromiseConstructor;
type IteratorCiągu<T> = StringIterator<T>;
type ObsługaPełnomocnika<T extends object> = ProxyHandler<T>;
type KonstruktorPełnomocnika = ProxyConstructor;
type WspółdzielonyBuforTablicy = SharedArrayBuffer;
type KonstruktorWspółdzielonegoBuforaTablicy = SharedArrayBufferConstructor;
type OperacjeAtomowe = Atomics;
type RejestrTypówCzęściFormatuDatyICzasu = Intl.DateTimeFormatPartTypesRegistry;
type TypyCzęściFormatuDatyICzasu = Intl.DateTimeFormatPartTypes;
type CzęśćFormatuDatyICzasu = Intl.DateTimeFormatPart;
type GeneratorAsynchroniczny<T = unknown, TReturn = any, TNext = any> = AsyncGenerator<T, TReturn, TNext>;
type AsynchronicznaFunkcjaGenerująca = AsyncGeneratorFunction;
type KonstruktorAsynchronicznejFunkcjiGenerującej = AsyncGeneratorFunctionConstructor;
type IteratorAsynchroniczny<T, TReturn = any, TNext = any> = AsyncIterator<T, TReturn, TNext>;
type IterowalnyAsynchronicznie<T, TReturn = any, TNext = any> = AsyncIterable<T, TReturn, TNext>;
type IterowalnyIteratorAsynchroniczny<T, TReturn = any, TNext = any> = AsyncIterableIterator<T, TReturn, TNext>;
type ObiektIteratoraAsynchronicznego<T, TReturn = unknown, TNext = unknown> = AsyncIteratorObject<T, TReturn, TNext>;
type RegułaLiczbyMnogiejLDML = Intl.LDMLPluralRule;
type TypRegułyLiczbyMnogiej = Intl.PluralRuleType;
type OpcjeRegułLiczbyMnogiej = Intl.PluralRulesOptions;
type RozstrzygnięteOpcjeRegułLiczbyMnogiej = Intl.ResolvedPluralRulesOptions;
type RegułyLiczbyMnogiej = Intl.PluralRules;
type KonstruktorRegułLiczbyMnogiej = Intl.PluralRulesConstructor;
type RejestrTypówCzęściFormatuLiczby = Intl.NumberFormatPartTypeRegistry;
type TypyCzęściFormatuLiczby = Intl.NumberFormatPartTypes;
type CzęśćFormatuLiczby = Intl.NumberFormatPart;
type SpłaszczonaTablica<Arr, Depth extends number> = FlatArray<Arr, Depth>;
type OpcjeLokalnegoZapisuWielkiejLiczby = BigIntToLocaleStringOptions;
type KonstruktorWielkiejLiczby = BigIntConstructor;
type TablicaBigInt64<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = BigInt64Array<TArrayBuffer>;
type KonstruktorTablicyBigInt64 = BigInt64ArrayConstructor;
type TablicaBigUint64<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = BigUint64Array<TArrayBuffer>;
type KonstruktorTablicyBigUint64 = BigUint64ArrayConstructor;
type WynikSpełnionejObietnicy<T> = PromiseFulfilledResult<T>;
type WynikOdrzuconejObietnicy = PromiseRejectedResult;
type WynikRozstrzygniętejObietnicy<T> = PromiseSettledResult<T>;
type IteratorCiąguWyrażeniaRegularnego<T> = RegExpStringIterator<T>;
type IdentyfikatorUstawieńRegionalnychUnicodeBCP47 = Intl.UnicodeBCP47LocaleIdentifier;
type JednostkaFormatuCzasuWzględnego = Intl.RelativeTimeFormatUnit;
type JednostkaFormatuCzasuWzględnegoWLiczbiePojedynczej = Intl.RelativeTimeFormatUnitSingular;
type DopasowanieUstawieńRegionalnychFormatuCzasuWzględnego = Intl.RelativeTimeFormatLocaleMatcher;
type LiczbowośćFormatuCzasuWzględnego = Intl.RelativeTimeFormatNumeric;
type StylFormatuCzasuWzględnego = Intl.RelativeTimeFormatStyle;
type ArgumentUstawieńRegionalnych = Intl.LocalesArgument;
type OpcjeFormatuCzasuWzględnego = Intl.RelativeTimeFormatOptions;
type RozstrzygnięteOpcjeFormatuCzasuWzględnego = Intl.ResolvedRelativeTimeFormatOptions;
type CzęśćFormatuCzasuWzględnego = Intl.RelativeTimeFormatPart;
type FormatCzasuWzględnego = Intl.RelativeTimeFormat;
type RejestrSposobówWyświetlaniaZnaku = Intl.NumberFormatOptionsSignDisplayRegistry;
type SposóbWyświetlaniaZnaku = Intl.NumberFormatOptionsSignDisplay;
type KluczCykluGodzinowegoUstawieńRegionalnych = Intl.LocaleHourCycleKey;
type PierwszeństwoWielkościLiterSortowaniaRegionalnego = Intl.LocaleCollationCaseFirst;
type OpcjeLokalizacji = Intl.LocaleOptions;
type UstawieniaRegionalne = Intl.Locale;
type ZastępczeNazwyWyświetlane = Intl.DisplayNamesFallback;
type TypNazwWyświetlanych = Intl.DisplayNamesType;
type SposóbWyświetlaniaNazwJęzyków = Intl.DisplayNamesLanguageDisplay;
type OpcjeNazwWyświetlanych = Intl.DisplayNamesOptions;
type RozstrzygnięteOpcjeNazwWyświetlanych = Intl.ResolvedDisplayNamesOptions;
type NazwyWyświetlane = Intl.DisplayNames;
type KonstruktorBłęduZbiorczego = AggregateErrorConstructor;
type SłabaReferencja<T extends WeakKey> = WeakRef<T>;
type KonstruktorSłabejReferencji = WeakRefConstructor;
type RejestrFinalizacji<T> = FinalizationRegistry<T>;
type KonstruktorRejestruFinalizacji = FinalizationRegistryConstructor;
type CzęśćFormatuZakresuDatIGodzin = Intl.DateTimeRangeFormatPart;
type DopasowanieUstawieńRegionalnychFormatuListy = Intl.ListFormatLocaleMatcher;
type TypFormatuListy = Intl.ListFormatType;
type StylFormatuListy = Intl.ListFormatStyle;
type OpcjeFormatuListy = Intl.ListFormatOptions;
type RozstrzygnięteOpcjeFormatuListy = Intl.ResolvedListFormatOptions;
type FormatListy = Intl.ListFormat;
type OpcjeBłędu = ErrorOptions;
type OpcjeSegmentatora = Intl.SegmenterOptions;
type Segmentator = Intl.Segmenter;
type RozstrzygnięteOpcjeSegmentatora = Intl.ResolvedSegmenterOptions;
type IteratorSegmentów<T> = Intl.SegmentIterator<T>;
type Segmenty = Intl.Segments;
type DaneSegmentu = Intl.SegmentData;
type TablicaIndeksówWyrażeniaRegularnego = RegExpIndicesArray;
type CzęśćFormatuZakresuLiczb = Intl.NumberRangeFormatPart;
type LiterałLiczbowyWCiągu = Intl.StringNumericLiteral;
type ObietnicaZRozstrzygaczami<T> = PromiseWithResolvers<T>;
type JakZbiórTylkoDoOdczytu<T> = ReadonlySetLike<T>;
type Zwalnialny = Disposable;
type AsynchronicznieZwalnialny = AsyncDisposable;
type BłądStłumiony = SuppressedError;
type KonstruktorBłęduStłumionego = SuppressedErrorConstructor;
type StosZwalnialny = DisposableStack;
type KonstruktorStosuZwalnialnego = DisposableStackConstructor;
type StosAsynchronicznieZwalnialny = AsyncDisposableStack;
type KonstruktorStosuAsynchronicznieZwalnialnego = AsyncDisposableStackConstructor;
type KonstruktorIteratora = IteratorConstructor;
type TablicaFloat16<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> = Float16Array<TArrayBuffer>;
type KonstruktorTablicyFloat16 = Float16ArrayConstructor;
type KontekstDekoratoraSkładowejKlasy = ClassMemberDecoratorContext;
type KontekstDekoratora = DecoratorContext;
type ObiektMetadanychDekoratora = DecoratorMetadataObject;
type MetadaneDekoratora = DecoratorMetadata;
type KontekstDekoratoraKlasy<Class extends abstract new (...args: any) => any = abstract new (...args: any) => any> = ClassDecoratorContext<Class>;
type KontekstDekoratoraMetodyKlasy<This = unknown, Value extends (this: This, ...args: any) => any = (this: This, ...args: any) => any> = ClassMethodDecoratorContext<This, Value>;
type KontekstDekoratoraPobieraczaKlasy<This = unknown, Value = unknown> = ClassGetterDecoratorContext<This, Value>;
type KontekstDekoratoraUstawiaczaKlasy<This = unknown, Value = unknown> = ClassSetterDecoratorContext<This, Value>;
type KontekstDekoratoraAkcesoraKlasy<This = unknown, Value = unknown> = ClassAccessorDecoratorContext<This, Value>;
type CelDekoratoraAkcesoraKlasy<This, Value> = ClassAccessorDecoratorTarget<This, Value>;
type WynikDekoratoraAkcesoraKlasy<This, Value> = ClassAccessorDecoratorResult<This, Value>;
type KontekstDekoratoraPolaKlasy<This = unknown, Value = unknown> = ClassFieldDecoratorContext<This, Value>;
type DekoratorKlasy = ClassDecorator;
type DekoratorWłaściwości = PropertyDecorator;
type DekoratorMetody = MethodDecorator;
type DekoratorParametru = ParameterDecorator;
var NieLiczba: typeof NaN;
var Nieskończoność: typeof Infinity;
var wykonajKod: typeof eval;
var parsujCałkowitą: typeof parseInt;
var parsujUłamek: typeof parseFloat;
var jestNieLiczbą: typeof isNaN;
var jestSkończona: typeof isFinite;
var ucieknij: typeof escape;
var cofnijUcieczkę: typeof unescape;
// @tłumaczy EvalError
var BłądWykonaniaKodu: {
    new(message?: string): EvalError;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): EvalError;
    new(message?: string): Error;
    new(message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
    (message?: string): EvalError;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): EvalError;
    (message?: string): Error;
    (message?: string, options?: (ErrorOptions | polskie.We_ErrorOptions)): Error;
  } & typeof EvalError;
var BuforTablicy: typeof ArrayBuffer;
var WidokDanych: typeof DataView;
var TablicaInt8: typeof Int8Array;
var TablicaUint8: typeof Uint8Array;
var TablicaUint8Przycięta: typeof Uint8ClampedArray;
var TablicaInt16: typeof Int16Array;
var TablicaUint16: typeof Uint16Array;
var TablicaInt32: typeof Int32Array;
var TablicaUint32: typeof Uint32Array;
var TablicaFloat32: typeof Float32Array;
var TablicaFloat64: typeof Float64Array;
var Międzynarodowe: typeof Intl;
// @tłumaczy Proxy
var Pełnomocnik: {
    new<T extends object>(target: T, handler: (ProxyHandler<T> | polskie.We_ProxyHandler<T>)): T;
  } & typeof Proxy;
var Refleksja: typeof Reflect;
var WspółdzielonyBuforTablicy: typeof SharedArrayBuffer;
var OperacjeAtomowe: typeof Atomics;
var TablicaBigInt64: typeof BigInt64Array;
var TablicaBigUint64: typeof BigUint64Array;
var SłabaReferencja: typeof WeakRef;
var RejestrFinalizacji: typeof FinalizationRegistry;
var BłądStłumiony: typeof SuppressedError;
var StosZwalnialny: typeof DisposableStack;
var StosAsynchronicznieZwalnialny: typeof AsyncDisposableStack;
var TablicaFloat16: typeof Float16Array;
interface ObjectConstructor {
  readonly prototypKonstruktora: ObjectConstructor['prototype'];
}
interface Function {
  zastosuj: Function['apply'];
  wywołaj: Function['call'];
  powiąż: Function['bind'];
  naCiąg: Function['toString'];
  prototypKonstruktora: Function['prototype'];
  readonly rozmiar: Function['length'];
  argumenty: Function['arguments'];
  wywołujący: Function['caller'];
  readonly nazwa: Function['name'];
}
interface FunctionConstructor {
  readonly prototypKonstruktora: FunctionConstructor['prototype'];
}
interface String {
  wytnijPodciąg: String['substr'];
  kotwica: String['anchor'];
  duży: String['big'];
  migotanie: String['blink'];
  pogrubienie: String['bold'];
  czcionkaStałejSzerokości: String['fixed'];
  kolorCzcionki: String['fontcolor'];
  rozmiarCzcionkiHTML: String['fontsize'];
  kursywa: String['italics'];
  odnośnik: String['link'];
  mały: String['small'];
  przekreślony: String['strike'];
  odejmij: String['sub'];
  indeksGórny: String['sup'];
  przytnijZLewej: String['trimLeft'];
  przytnijZPrawej: String['trimRight'];
}
interface StringConstructor {
  readonly prototypKonstruktora: StringConstructor['prototype'];
}
interface BooleanConstructor {
  readonly prototypKonstruktora: BooleanConstructor['prototype'];
}
interface NumberConstructor {
  readonly prototypKonstruktora: NumberConstructor['prototype'];
  readonly NieLiczba: NumberConstructor['NaN'];
}
interface DateConstructor {
  readonly prototypKonstruktora: DateConstructor['prototype'];
}
interface RegExp {
  ostatniaPozycjaDopasowania: RegExp['lastIndex'];
  skompiluj: RegExp['compile'];
}
interface RegExpConstructor {
  readonly prototypKonstruktora: RegExpConstructor['prototype'];
  wejście: RegExpConstructor['input'];
  ostatnieDopasowanie: RegExpConstructor['lastMatch'];
  ostatniNawias: RegExpConstructor['lastParen'];
  kontekstZLewej: RegExpConstructor['leftContext'];
  kontekstZPrawej: RegExpConstructor['rightContext'];
}
interface ErrorConstructor {
  readonly prototypKonstruktora: ErrorConstructor['prototype'];
}
interface EvalErrorConstructor {
  readonly prototypKonstruktora: EvalErrorConstructor['prototype'];
}
interface RangeErrorConstructor {
  readonly prototypKonstruktora: RangeErrorConstructor['prototype'];
}
interface ReferenceErrorConstructor {
  readonly prototypKonstruktora: ReferenceErrorConstructor['prototype'];
}
interface SyntaxErrorConstructor {
  readonly prototypKonstruktora: SyntaxErrorConstructor['prototype'];
}
interface TypeErrorConstructor {
  readonly prototypKonstruktora: TypeErrorConstructor['prototype'];
}
interface URIErrorConstructor {
  readonly prototypKonstruktora: URIErrorConstructor['prototype'];
}
interface ArrayConstructor {
  readonly prototypKonstruktora: ArrayConstructor['prototype'];
}
interface ArrayBuffer {
  readonly długośćBajtów: ArrayBuffer['byteLength'];
  wytnij: ArrayBuffer['slice'];
  readonly maksDługośćBajtów: ArrayBuffer['maxByteLength'];
  readonly możnaZmieniaćRozmiar: ArrayBuffer['resizable'];
  zmieńRozmiar: ArrayBuffer['resize'];
  readonly odłączony: ArrayBuffer['detached'];
  przenieśWłasność: ArrayBuffer['transfer'];
  przenieśDoStałejDługości: ArrayBuffer['transferToFixedLength'];
}
interface ArrayBufferConstructor {
  readonly prototypKonstruktora: ArrayBufferConstructor['prototype'];
  czyWidok: ArrayBufferConstructor['isView'];
}
interface DataView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly bufor: DataView<TArrayBuffer>['buffer'];
  readonly długośćBajtów: DataView<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: DataView<TArrayBuffer>['byteOffset'];
  pobierzFloat32: DataView<TArrayBuffer>['getFloat32'];
  pobierzFloat64: DataView<TArrayBuffer>['getFloat64'];
  pobierzInt8: DataView<TArrayBuffer>['getInt8'];
  pobierzInt16: DataView<TArrayBuffer>['getInt16'];
  pobierzInt32: DataView<TArrayBuffer>['getInt32'];
  pobierzUint8: DataView<TArrayBuffer>['getUint8'];
  pobierzUint16: DataView<TArrayBuffer>['getUint16'];
  pobierzUint32: DataView<TArrayBuffer>['getUint32'];
  ustawFloat32: DataView<TArrayBuffer>['setFloat32'];
  ustawFloat64: DataView<TArrayBuffer>['setFloat64'];
  ustawInt8: DataView<TArrayBuffer>['setInt8'];
  ustawInt16: DataView<TArrayBuffer>['setInt16'];
  ustawInt32: DataView<TArrayBuffer>['setInt32'];
  ustawUint8: DataView<TArrayBuffer>['setUint8'];
  ustawUint16: DataView<TArrayBuffer>['setUint16'];
  ustawUint32: DataView<TArrayBuffer>['setUint32'];
  pobierzBigInt64: DataView<TArrayBuffer>['getBigInt64'];
  pobierzBigUint64: DataView<TArrayBuffer>['getBigUint64'];
  ustawBigInt64: DataView<TArrayBuffer>['setBigInt64'];
  ustawBigUint64: DataView<TArrayBuffer>['setBigUint64'];
  pobierzFloat16: DataView<TArrayBuffer>['getFloat16'];
  ustawFloat16: DataView<TArrayBuffer>['setFloat16'];
}
interface DataViewConstructor {
  readonly prototypKonstruktora: DataViewConstructor['prototype'];
}
interface Int8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Int8Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Int8Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Int8Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Int8Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Int8Array<TArrayBuffer>['copyWithin'];
  każdy: Int8Array<TArrayBuffer>['every'];
  wypełnij: Int8Array<TArrayBuffer>['fill'];
  filtruj: Int8Array<TArrayBuffer>['filter'];
  znajdź: Int8Array<TArrayBuffer>['find'];
  znajdźIndeks: Int8Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Int8Array<TArrayBuffer>['forEach'];
  indeks: Int8Array<TArrayBuffer>['indexOf'];
  połącz: Int8Array<TArrayBuffer>['join'];
  ostatniIndeks: Int8Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Int8Array<TArrayBuffer>['length'];
  mapuj: Int8Array<TArrayBuffer>['map'];
  zredukuj: Int8Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Int8Array<TArrayBuffer>['reduceRight'];
  odwróć: Int8Array<TArrayBuffer>['reverse'];
  ustaw: Int8Array<TArrayBuffer>['set'];
  wytnij: Int8Array<TArrayBuffer>['slice'];
  któryś: Int8Array<TArrayBuffer>['some'];
  sortuj: Int8Array<TArrayBuffer>['sort'];
  podwidok: Int8Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Int8Array<TArrayBuffer>['toString'];
  wartość: Int8Array<TArrayBuffer>['valueOf'];
  pary: Int8Array<TArrayBuffer>['entries'];
  klucze: Int8Array<TArrayBuffer>['keys'];
  wartości: Int8Array<TArrayBuffer>['values'];
  zawiera: Int8Array<TArrayBuffer>['includes'];
  naPozycji: Int8Array<TArrayBuffer>['at'];
  znajdźOstatni: Int8Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Int8Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Int8Array<TArrayBuffer>['toReversed'];
  posortowana: Int8Array<TArrayBuffer>['toSorted'];
  zZamienionym: Int8Array<TArrayBuffer>['with'];
}
interface Int8ArrayConstructor {
  readonly prototypKonstruktora: Int8ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Int8ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Int8ArrayConstructor['of'];
  zeŹródła: Int8ArrayConstructor['from'];
}
interface Uint8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Uint8Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Uint8Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Uint8Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Uint8Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Uint8Array<TArrayBuffer>['copyWithin'];
  każdy: Uint8Array<TArrayBuffer>['every'];
  wypełnij: Uint8Array<TArrayBuffer>['fill'];
  filtruj: Uint8Array<TArrayBuffer>['filter'];
  znajdź: Uint8Array<TArrayBuffer>['find'];
  znajdźIndeks: Uint8Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Uint8Array<TArrayBuffer>['forEach'];
  indeks: Uint8Array<TArrayBuffer>['indexOf'];
  połącz: Uint8Array<TArrayBuffer>['join'];
  ostatniIndeks: Uint8Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Uint8Array<TArrayBuffer>['length'];
  mapuj: Uint8Array<TArrayBuffer>['map'];
  zredukuj: Uint8Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Uint8Array<TArrayBuffer>['reduceRight'];
  odwróć: Uint8Array<TArrayBuffer>['reverse'];
  ustaw: Uint8Array<TArrayBuffer>['set'];
  wytnij: Uint8Array<TArrayBuffer>['slice'];
  któryś: Uint8Array<TArrayBuffer>['some'];
  sortuj: Uint8Array<TArrayBuffer>['sort'];
  podwidok: Uint8Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Uint8Array<TArrayBuffer>['toString'];
  wartość: Uint8Array<TArrayBuffer>['valueOf'];
  pary: Uint8Array<TArrayBuffer>['entries'];
  klucze: Uint8Array<TArrayBuffer>['keys'];
  wartości: Uint8Array<TArrayBuffer>['values'];
  zawiera: Uint8Array<TArrayBuffer>['includes'];
  naPozycji: Uint8Array<TArrayBuffer>['at'];
  znajdźOstatni: Uint8Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Uint8Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Uint8Array<TArrayBuffer>['toReversed'];
  posortowana: Uint8Array<TArrayBuffer>['toSorted'];
  zZamienionym: Uint8Array<TArrayBuffer>['with'];
}
interface Uint8ArrayConstructor {
  readonly prototypKonstruktora: Uint8ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Uint8ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Uint8ArrayConstructor['of'];
  zeŹródła: Uint8ArrayConstructor['from'];
}
interface Uint8ClampedArray<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Uint8ClampedArray<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Uint8ClampedArray<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Uint8ClampedArray<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Uint8ClampedArray<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Uint8ClampedArray<TArrayBuffer>['copyWithin'];
  każdy: Uint8ClampedArray<TArrayBuffer>['every'];
  wypełnij: Uint8ClampedArray<TArrayBuffer>['fill'];
  filtruj: Uint8ClampedArray<TArrayBuffer>['filter'];
  znajdź: Uint8ClampedArray<TArrayBuffer>['find'];
  znajdźIndeks: Uint8ClampedArray<TArrayBuffer>['findIndex'];
  dlaKażdego: Uint8ClampedArray<TArrayBuffer>['forEach'];
  indeks: Uint8ClampedArray<TArrayBuffer>['indexOf'];
  połącz: Uint8ClampedArray<TArrayBuffer>['join'];
  ostatniIndeks: Uint8ClampedArray<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Uint8ClampedArray<TArrayBuffer>['length'];
  mapuj: Uint8ClampedArray<TArrayBuffer>['map'];
  zredukuj: Uint8ClampedArray<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Uint8ClampedArray<TArrayBuffer>['reduceRight'];
  odwróć: Uint8ClampedArray<TArrayBuffer>['reverse'];
  ustaw: Uint8ClampedArray<TArrayBuffer>['set'];
  wytnij: Uint8ClampedArray<TArrayBuffer>['slice'];
  któryś: Uint8ClampedArray<TArrayBuffer>['some'];
  sortuj: Uint8ClampedArray<TArrayBuffer>['sort'];
  podwidok: Uint8ClampedArray<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Uint8ClampedArray<TArrayBuffer>['toString'];
  wartość: Uint8ClampedArray<TArrayBuffer>['valueOf'];
  pary: Uint8ClampedArray<TArrayBuffer>['entries'];
  klucze: Uint8ClampedArray<TArrayBuffer>['keys'];
  wartości: Uint8ClampedArray<TArrayBuffer>['values'];
  zawiera: Uint8ClampedArray<TArrayBuffer>['includes'];
  naPozycji: Uint8ClampedArray<TArrayBuffer>['at'];
  znajdźOstatni: Uint8ClampedArray<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Uint8ClampedArray<TArrayBuffer>['findLastIndex'];
  odwrócona: Uint8ClampedArray<TArrayBuffer>['toReversed'];
  posortowana: Uint8ClampedArray<TArrayBuffer>['toSorted'];
  zZamienionym: Uint8ClampedArray<TArrayBuffer>['with'];
}
interface Uint8ClampedArrayConstructor {
  readonly prototypKonstruktora: Uint8ClampedArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Uint8ClampedArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Uint8ClampedArrayConstructor['of'];
  zeŹródła: Uint8ClampedArrayConstructor['from'];
}
interface Int16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Int16Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Int16Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Int16Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Int16Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Int16Array<TArrayBuffer>['copyWithin'];
  każdy: Int16Array<TArrayBuffer>['every'];
  wypełnij: Int16Array<TArrayBuffer>['fill'];
  filtruj: Int16Array<TArrayBuffer>['filter'];
  znajdź: Int16Array<TArrayBuffer>['find'];
  znajdźIndeks: Int16Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Int16Array<TArrayBuffer>['forEach'];
  indeks: Int16Array<TArrayBuffer>['indexOf'];
  połącz: Int16Array<TArrayBuffer>['join'];
  ostatniIndeks: Int16Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Int16Array<TArrayBuffer>['length'];
  mapuj: Int16Array<TArrayBuffer>['map'];
  zredukuj: Int16Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Int16Array<TArrayBuffer>['reduceRight'];
  odwróć: Int16Array<TArrayBuffer>['reverse'];
  ustaw: Int16Array<TArrayBuffer>['set'];
  wytnij: Int16Array<TArrayBuffer>['slice'];
  któryś: Int16Array<TArrayBuffer>['some'];
  sortuj: Int16Array<TArrayBuffer>['sort'];
  podwidok: Int16Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Int16Array<TArrayBuffer>['toString'];
  wartość: Int16Array<TArrayBuffer>['valueOf'];
  pary: Int16Array<TArrayBuffer>['entries'];
  klucze: Int16Array<TArrayBuffer>['keys'];
  wartości: Int16Array<TArrayBuffer>['values'];
  zawiera: Int16Array<TArrayBuffer>['includes'];
  naPozycji: Int16Array<TArrayBuffer>['at'];
  znajdźOstatni: Int16Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Int16Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Int16Array<TArrayBuffer>['toReversed'];
  posortowana: Int16Array<TArrayBuffer>['toSorted'];
  zZamienionym: Int16Array<TArrayBuffer>['with'];
}
interface Int16ArrayConstructor {
  readonly prototypKonstruktora: Int16ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Int16ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Int16ArrayConstructor['of'];
  zeŹródła: Int16ArrayConstructor['from'];
}
interface Uint16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Uint16Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Uint16Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Uint16Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Uint16Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Uint16Array<TArrayBuffer>['copyWithin'];
  każdy: Uint16Array<TArrayBuffer>['every'];
  wypełnij: Uint16Array<TArrayBuffer>['fill'];
  filtruj: Uint16Array<TArrayBuffer>['filter'];
  znajdź: Uint16Array<TArrayBuffer>['find'];
  znajdźIndeks: Uint16Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Uint16Array<TArrayBuffer>['forEach'];
  indeks: Uint16Array<TArrayBuffer>['indexOf'];
  połącz: Uint16Array<TArrayBuffer>['join'];
  ostatniIndeks: Uint16Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Uint16Array<TArrayBuffer>['length'];
  mapuj: Uint16Array<TArrayBuffer>['map'];
  zredukuj: Uint16Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Uint16Array<TArrayBuffer>['reduceRight'];
  odwróć: Uint16Array<TArrayBuffer>['reverse'];
  ustaw: Uint16Array<TArrayBuffer>['set'];
  wytnij: Uint16Array<TArrayBuffer>['slice'];
  któryś: Uint16Array<TArrayBuffer>['some'];
  sortuj: Uint16Array<TArrayBuffer>['sort'];
  podwidok: Uint16Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Uint16Array<TArrayBuffer>['toString'];
  wartość: Uint16Array<TArrayBuffer>['valueOf'];
  pary: Uint16Array<TArrayBuffer>['entries'];
  klucze: Uint16Array<TArrayBuffer>['keys'];
  wartości: Uint16Array<TArrayBuffer>['values'];
  zawiera: Uint16Array<TArrayBuffer>['includes'];
  naPozycji: Uint16Array<TArrayBuffer>['at'];
  znajdźOstatni: Uint16Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Uint16Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Uint16Array<TArrayBuffer>['toReversed'];
  posortowana: Uint16Array<TArrayBuffer>['toSorted'];
  zZamienionym: Uint16Array<TArrayBuffer>['with'];
}
interface Uint16ArrayConstructor {
  readonly prototypKonstruktora: Uint16ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Uint16ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Uint16ArrayConstructor['of'];
  zeŹródła: Uint16ArrayConstructor['from'];
}
interface Int32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Int32Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Int32Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Int32Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Int32Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Int32Array<TArrayBuffer>['copyWithin'];
  każdy: Int32Array<TArrayBuffer>['every'];
  wypełnij: Int32Array<TArrayBuffer>['fill'];
  filtruj: Int32Array<TArrayBuffer>['filter'];
  znajdź: Int32Array<TArrayBuffer>['find'];
  znajdźIndeks: Int32Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Int32Array<TArrayBuffer>['forEach'];
  indeks: Int32Array<TArrayBuffer>['indexOf'];
  połącz: Int32Array<TArrayBuffer>['join'];
  ostatniIndeks: Int32Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Int32Array<TArrayBuffer>['length'];
  mapuj: Int32Array<TArrayBuffer>['map'];
  zredukuj: Int32Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Int32Array<TArrayBuffer>['reduceRight'];
  odwróć: Int32Array<TArrayBuffer>['reverse'];
  ustaw: Int32Array<TArrayBuffer>['set'];
  wytnij: Int32Array<TArrayBuffer>['slice'];
  któryś: Int32Array<TArrayBuffer>['some'];
  sortuj: Int32Array<TArrayBuffer>['sort'];
  podwidok: Int32Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Int32Array<TArrayBuffer>['toString'];
  wartość: Int32Array<TArrayBuffer>['valueOf'];
  pary: Int32Array<TArrayBuffer>['entries'];
  klucze: Int32Array<TArrayBuffer>['keys'];
  wartości: Int32Array<TArrayBuffer>['values'];
  zawiera: Int32Array<TArrayBuffer>['includes'];
  naPozycji: Int32Array<TArrayBuffer>['at'];
  znajdźOstatni: Int32Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Int32Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Int32Array<TArrayBuffer>['toReversed'];
  posortowana: Int32Array<TArrayBuffer>['toSorted'];
  zZamienionym: Int32Array<TArrayBuffer>['with'];
}
interface Int32ArrayConstructor {
  readonly prototypKonstruktora: Int32ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Int32ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Int32ArrayConstructor['of'];
  zeŹródła: Int32ArrayConstructor['from'];
}
interface Uint32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Uint32Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Uint32Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Uint32Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Uint32Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Uint32Array<TArrayBuffer>['copyWithin'];
  każdy: Uint32Array<TArrayBuffer>['every'];
  wypełnij: Uint32Array<TArrayBuffer>['fill'];
  filtruj: Uint32Array<TArrayBuffer>['filter'];
  znajdź: Uint32Array<TArrayBuffer>['find'];
  znajdźIndeks: Uint32Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Uint32Array<TArrayBuffer>['forEach'];
  indeks: Uint32Array<TArrayBuffer>['indexOf'];
  połącz: Uint32Array<TArrayBuffer>['join'];
  ostatniIndeks: Uint32Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Uint32Array<TArrayBuffer>['length'];
  mapuj: Uint32Array<TArrayBuffer>['map'];
  zredukuj: Uint32Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Uint32Array<TArrayBuffer>['reduceRight'];
  odwróć: Uint32Array<TArrayBuffer>['reverse'];
  ustaw: Uint32Array<TArrayBuffer>['set'];
  wytnij: Uint32Array<TArrayBuffer>['slice'];
  któryś: Uint32Array<TArrayBuffer>['some'];
  sortuj: Uint32Array<TArrayBuffer>['sort'];
  podwidok: Uint32Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Uint32Array<TArrayBuffer>['toString'];
  wartość: Uint32Array<TArrayBuffer>['valueOf'];
  pary: Uint32Array<TArrayBuffer>['entries'];
  klucze: Uint32Array<TArrayBuffer>['keys'];
  wartości: Uint32Array<TArrayBuffer>['values'];
  zawiera: Uint32Array<TArrayBuffer>['includes'];
  naPozycji: Uint32Array<TArrayBuffer>['at'];
  znajdźOstatni: Uint32Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Uint32Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Uint32Array<TArrayBuffer>['toReversed'];
  posortowana: Uint32Array<TArrayBuffer>['toSorted'];
  zZamienionym: Uint32Array<TArrayBuffer>['with'];
}
interface Uint32ArrayConstructor {
  readonly prototypKonstruktora: Uint32ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Uint32ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Uint32ArrayConstructor['of'];
  zeŹródła: Uint32ArrayConstructor['from'];
}
interface Float32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Float32Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Float32Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Float32Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Float32Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Float32Array<TArrayBuffer>['copyWithin'];
  każdy: Float32Array<TArrayBuffer>['every'];
  wypełnij: Float32Array<TArrayBuffer>['fill'];
  filtruj: Float32Array<TArrayBuffer>['filter'];
  znajdź: Float32Array<TArrayBuffer>['find'];
  znajdźIndeks: Float32Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Float32Array<TArrayBuffer>['forEach'];
  indeks: Float32Array<TArrayBuffer>['indexOf'];
  połącz: Float32Array<TArrayBuffer>['join'];
  ostatniIndeks: Float32Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Float32Array<TArrayBuffer>['length'];
  mapuj: Float32Array<TArrayBuffer>['map'];
  zredukuj: Float32Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Float32Array<TArrayBuffer>['reduceRight'];
  odwróć: Float32Array<TArrayBuffer>['reverse'];
  ustaw: Float32Array<TArrayBuffer>['set'];
  wytnij: Float32Array<TArrayBuffer>['slice'];
  któryś: Float32Array<TArrayBuffer>['some'];
  sortuj: Float32Array<TArrayBuffer>['sort'];
  podwidok: Float32Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Float32Array<TArrayBuffer>['toString'];
  wartość: Float32Array<TArrayBuffer>['valueOf'];
  pary: Float32Array<TArrayBuffer>['entries'];
  klucze: Float32Array<TArrayBuffer>['keys'];
  wartości: Float32Array<TArrayBuffer>['values'];
  zawiera: Float32Array<TArrayBuffer>['includes'];
  naPozycji: Float32Array<TArrayBuffer>['at'];
  znajdźOstatni: Float32Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Float32Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Float32Array<TArrayBuffer>['toReversed'];
  posortowana: Float32Array<TArrayBuffer>['toSorted'];
  zZamienionym: Float32Array<TArrayBuffer>['with'];
}
interface Float32ArrayConstructor {
  readonly prototypKonstruktora: Float32ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Float32ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Float32ArrayConstructor['of'];
  zeŹródła: Float32ArrayConstructor['from'];
}
interface Float64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Float64Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Float64Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Float64Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Float64Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: Float64Array<TArrayBuffer>['copyWithin'];
  każdy: Float64Array<TArrayBuffer>['every'];
  wypełnij: Float64Array<TArrayBuffer>['fill'];
  filtruj: Float64Array<TArrayBuffer>['filter'];
  znajdź: Float64Array<TArrayBuffer>['find'];
  znajdźIndeks: Float64Array<TArrayBuffer>['findIndex'];
  dlaKażdego: Float64Array<TArrayBuffer>['forEach'];
  indeks: Float64Array<TArrayBuffer>['indexOf'];
  połącz: Float64Array<TArrayBuffer>['join'];
  ostatniIndeks: Float64Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Float64Array<TArrayBuffer>['length'];
  mapuj: Float64Array<TArrayBuffer>['map'];
  zredukuj: Float64Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Float64Array<TArrayBuffer>['reduceRight'];
  odwróć: Float64Array<TArrayBuffer>['reverse'];
  ustaw: Float64Array<TArrayBuffer>['set'];
  wytnij: Float64Array<TArrayBuffer>['slice'];
  któryś: Float64Array<TArrayBuffer>['some'];
  sortuj: Float64Array<TArrayBuffer>['sort'];
  podwidok: Float64Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(): string;
  naCiągLokalny(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: Float64Array<TArrayBuffer>['toString'];
  wartość: Float64Array<TArrayBuffer>['valueOf'];
  pary: Float64Array<TArrayBuffer>['entries'];
  klucze: Float64Array<TArrayBuffer>['keys'];
  wartości: Float64Array<TArrayBuffer>['values'];
  zawiera: Float64Array<TArrayBuffer>['includes'];
  naPozycji: Float64Array<TArrayBuffer>['at'];
  znajdźOstatni: Float64Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Float64Array<TArrayBuffer>['findLastIndex'];
  odwrócona: Float64Array<TArrayBuffer>['toReversed'];
  posortowana: Float64Array<TArrayBuffer>['toSorted'];
  zZamienionym: Float64Array<TArrayBuffer>['with'];
}
interface Float64ArrayConstructor {
  readonly prototypKonstruktora: Float64ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Float64ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Float64ArrayConstructor['of'];
  zeŹródła: Float64ArrayConstructor['from'];
}
interface MapConstructor {
  readonly prototypKonstruktora: MapConstructor['prototype'];
}
interface WeakMapConstructor {
  readonly prototypKonstruktora: WeakMapConstructor['prototype'];
}
interface SetConstructor {
  readonly prototypKonstruktora: SetConstructor['prototype'];
}
interface WeakSetConstructor {
  readonly prototypKonstruktora: WeakSetConstructor['prototype'];
}
interface SymbolConstructor {
  readonly prototypKonstruktora: SymbolConstructor['prototype'];
  dla: SymbolConstructor['for'];
  kluczDla: SymbolConstructor['keyFor'];
  readonly maInstancję: SymbolConstructor['hasInstance'];
  readonly czyRozwijanyPrzyZłączaniu: SymbolConstructor['isConcatSpreadable'];
  readonly dopasuj: SymbolConstructor['match'];
  readonly zastąp: SymbolConstructor['replace'];
  readonly zapytanie: SymbolConstructor['search'];
  readonly gatunek: SymbolConstructor['species'];
  readonly podziel: SymbolConstructor['split'];
  readonly naTypProsty: SymbolConstructor['toPrimitive'];
  readonly etykietaNaCiąg: SymbolConstructor['toStringTag'];
  readonly wykluczoneZZakresuWith: SymbolConstructor['unscopables'];
  readonly iteratorAsynchroniczny: SymbolConstructor['asyncIterator'];
  readonly dopasujWszystkie: SymbolConstructor['matchAll'];
  readonly zwolnij: SymbolConstructor['dispose'];
  readonly asynchroniczneZwolnienie: SymbolConstructor['asyncDispose'];
  readonly metadane: SymbolConstructor['metadata'];
}
interface Iterator<T, TReturn = any, TNext = any> {
  // @tłumaczy next
  dalej(...[value]: [] | [TNext]): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;
  // @tłumaczy return
  zakończ?(value?: TReturn): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;
  // @tłumaczy throw
  rzuć?(e?: any): ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>;
}
interface IteratorObject<T, TReturn = unknown, TNext = unknown> {
  mapuj: IteratorObject<T, TReturn, TNext>['map'];
  filtruj: IteratorObject<T, TReturn, TNext>['filter'];
  weź: IteratorObject<T, TReturn, TNext>['take'];
  upuść: IteratorObject<T, TReturn, TNext>['drop'];
  mapujISpłaszcz: IteratorObject<T, TReturn, TNext>['flatMap'];
  zredukuj: IteratorObject<T, TReturn, TNext>['reduce'];
  naTablicę: IteratorObject<T, TReturn, TNext>['toArray'];
  dlaKażdego: IteratorObject<T, TReturn, TNext>['forEach'];
  któryś: IteratorObject<T, TReturn, TNext>['some'];
  każdy: IteratorObject<T, TReturn, TNext>['every'];
  znajdź: IteratorObject<T, TReturn, TNext>['find'];
}
interface PromiseConstructor {
  readonly prototypKonstruktora: PromiseConstructor['prototype'];
}
interface ProxyConstructor {
  // @tłumaczy revocable
  odwoływalne<T extends object>(target: T, handler: (ProxyHandler<T> | polskie.We_ProxyHandler<T>)): { proxy: T; revoke: () => void; };
}
interface SharedArrayBuffer {
  readonly długośćBajtów: SharedArrayBuffer['byteLength'];
  wytnij: SharedArrayBuffer['slice'];
  readonly możnaPowiększać: SharedArrayBuffer['growable'];
  readonly maksDługośćBajtów: SharedArrayBuffer['maxByteLength'];
  powiększ: SharedArrayBuffer['grow'];
}
interface SharedArrayBufferConstructor {
  readonly prototypKonstruktora: SharedArrayBufferConstructor['prototype'];
}
interface Atomics {
  dodaj: Atomics['add'];
  iloczynBitowy: Atomics['and'];
  porównajIZamień: Atomics['compareExchange'];
  wymień: Atomics['exchange'];
  czyBezBlokad: Atomics['isLockFree'];
  załaduj: Atomics['load'];
  sumaBitowa: Atomics['or'];
  zapiszAtomowo: Atomics['store'];
  odejmij: Atomics['sub'];
  czekaj: Atomics['wait'];
  powiadomOczekujących: Atomics['notify'];
  różnicaBitowa: Atomics['xor'];
  czekajAsynchronicznie: Atomics['waitAsync'];
  wstrzymaj: Atomics['pause'];
}
interface AsyncGenerator<T = unknown, TReturn = any, TNext = any> {
  // @tłumaczy next
  dalej(...[value]: [] | [TNext]): Promise<ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>>;
  // @tłumaczy return
  zakończ(value: TReturn | PromiseLike<TReturn>): Promise<ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>>;
  // @tłumaczy throw
  rzuć(e: any): Promise<ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>>;
}
interface AsyncIterator<T, TReturn = any, TNext = any> {
  // @tłumaczy next
  dalej(...[value]: [] | [TNext]): Promise<ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>>;
  // @tłumaczy return
  zakończ?(value?: TReturn | PromiseLike<TReturn>): Promise<ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>>;
  // @tłumaczy throw
  rzuć?(e?: any): Promise<ZPolami<IteratorResult<T, TReturn>, { gotowe: 'done'; wartość: 'value' }>>;
}
interface BigIntConstructor {
  readonly prototypKonstruktora: BigIntConstructor['prototype'];
  jakoLiczbęZeZnakiemN: BigIntConstructor['asIntN'];
  jakoLiczbęBezZnakuN: BigIntConstructor['asUintN'];
}
interface BigInt64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: BigInt64Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: BigInt64Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: BigInt64Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: BigInt64Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: BigInt64Array<TArrayBuffer>['copyWithin'];
  pary: BigInt64Array<TArrayBuffer>['entries'];
  każdy: BigInt64Array<TArrayBuffer>['every'];
  wypełnij: BigInt64Array<TArrayBuffer>['fill'];
  filtruj: BigInt64Array<TArrayBuffer>['filter'];
  znajdź: BigInt64Array<TArrayBuffer>['find'];
  znajdźIndeks: BigInt64Array<TArrayBuffer>['findIndex'];
  dlaKażdego: BigInt64Array<TArrayBuffer>['forEach'];
  zawiera: BigInt64Array<TArrayBuffer>['includes'];
  indeks: BigInt64Array<TArrayBuffer>['indexOf'];
  połącz: BigInt64Array<TArrayBuffer>['join'];
  klucze: BigInt64Array<TArrayBuffer>['keys'];
  ostatniIndeks: BigInt64Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: BigInt64Array<TArrayBuffer>['length'];
  mapuj: BigInt64Array<TArrayBuffer>['map'];
  zredukuj: BigInt64Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: BigInt64Array<TArrayBuffer>['reduceRight'];
  odwróć: BigInt64Array<TArrayBuffer>['reverse'];
  ustaw: BigInt64Array<TArrayBuffer>['set'];
  wytnij: BigInt64Array<TArrayBuffer>['slice'];
  któryś: BigInt64Array<TArrayBuffer>['some'];
  sortuj: BigInt64Array<TArrayBuffer>['sort'];
  podwidok: BigInt64Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: BigInt64Array<TArrayBuffer>['toString'];
  wartość: BigInt64Array<TArrayBuffer>['valueOf'];
  wartości: BigInt64Array<TArrayBuffer>['values'];
  naPozycji: BigInt64Array<TArrayBuffer>['at'];
  znajdźOstatni: BigInt64Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: BigInt64Array<TArrayBuffer>['findLastIndex'];
  odwrócona: BigInt64Array<TArrayBuffer>['toReversed'];
  posortowana: BigInt64Array<TArrayBuffer>['toSorted'];
  zZamienionym: BigInt64Array<TArrayBuffer>['with'];
}
interface BigInt64ArrayConstructor {
  readonly prototypKonstruktora: BigInt64ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: BigInt64ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: BigInt64ArrayConstructor['of'];
  zeŹródła: BigInt64ArrayConstructor['from'];
}
interface BigUint64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: BigUint64Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: BigUint64Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: BigUint64Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: BigUint64Array<TArrayBuffer>['byteOffset'];
  kopiujWewnątrz: BigUint64Array<TArrayBuffer>['copyWithin'];
  pary: BigUint64Array<TArrayBuffer>['entries'];
  każdy: BigUint64Array<TArrayBuffer>['every'];
  wypełnij: BigUint64Array<TArrayBuffer>['fill'];
  filtruj: BigUint64Array<TArrayBuffer>['filter'];
  znajdź: BigUint64Array<TArrayBuffer>['find'];
  znajdźIndeks: BigUint64Array<TArrayBuffer>['findIndex'];
  dlaKażdego: BigUint64Array<TArrayBuffer>['forEach'];
  zawiera: BigUint64Array<TArrayBuffer>['includes'];
  indeks: BigUint64Array<TArrayBuffer>['indexOf'];
  połącz: BigUint64Array<TArrayBuffer>['join'];
  klucze: BigUint64Array<TArrayBuffer>['keys'];
  ostatniIndeks: BigUint64Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: BigUint64Array<TArrayBuffer>['length'];
  mapuj: BigUint64Array<TArrayBuffer>['map'];
  zredukuj: BigUint64Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: BigUint64Array<TArrayBuffer>['reduceRight'];
  odwróć: BigUint64Array<TArrayBuffer>['reverse'];
  ustaw: BigUint64Array<TArrayBuffer>['set'];
  wytnij: BigUint64Array<TArrayBuffer>['slice'];
  któryś: BigUint64Array<TArrayBuffer>['some'];
  sortuj: BigUint64Array<TArrayBuffer>['sort'];
  podwidok: BigUint64Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  naCiąg: BigUint64Array<TArrayBuffer>['toString'];
  wartość: BigUint64Array<TArrayBuffer>['valueOf'];
  wartości: BigUint64Array<TArrayBuffer>['values'];
  naPozycji: BigUint64Array<TArrayBuffer>['at'];
  znajdźOstatni: BigUint64Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: BigUint64Array<TArrayBuffer>['findLastIndex'];
  odwrócona: BigUint64Array<TArrayBuffer>['toReversed'];
  posortowana: BigUint64Array<TArrayBuffer>['toSorted'];
  zZamienionym: BigUint64Array<TArrayBuffer>['with'];
}
interface BigUint64ArrayConstructor {
  readonly prototypKonstruktora: BigUint64ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: BigUint64ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: BigUint64ArrayConstructor['of'];
  zeŹródła: BigUint64ArrayConstructor['from'];
}
interface AggregateError {
  błędy: AggregateError['errors'];
}
interface AggregateErrorConstructor {
  readonly prototypKonstruktora: AggregateErrorConstructor['prototype'];
}
interface WeakRef<T extends WeakKey> {
  wyłuskaj: WeakRef<T>['deref'];
}
interface WeakRefConstructor {
  readonly prototypKonstruktora: WeakRefConstructor['prototype'];
}
interface FinalizationRegistry<T> {
  zarejestruj: FinalizationRegistry<T>['register'];
  wyrejestruj: FinalizationRegistry<T>['unregister'];
}
interface FinalizationRegistryConstructor {
  readonly prototypKonstruktora: FinalizationRegistryConstructor['prototype'];
}
interface SuppressedError {
  błąd: SuppressedError['error'];
  stłumiony: SuppressedError['suppressed'];
}
interface SuppressedErrorConstructor {
  readonly prototypKonstruktora: SuppressedErrorConstructor['prototype'];
}
interface DisposableStack {
  readonly zwolniony: DisposableStack['disposed'];
  zwolnij: DisposableStack['dispose'];
  użyj: DisposableStack['use'];
  przejmij: DisposableStack['adopt'];
  odrocz: DisposableStack['defer'];
  przenieś: DisposableStack['move'];
}
interface DisposableStackConstructor {
  readonly prototypKonstruktora: DisposableStackConstructor['prototype'];
}
interface AsyncDisposableStack {
  readonly zwolniony: AsyncDisposableStack['disposed'];
  zwolnijAsynchronicznie: AsyncDisposableStack['disposeAsync'];
  użyj: AsyncDisposableStack['use'];
  przejmij: AsyncDisposableStack['adopt'];
  odrocz: AsyncDisposableStack['defer'];
  przenieś: AsyncDisposableStack['move'];
}
interface AsyncDisposableStackConstructor {
  readonly prototypKonstruktora: AsyncDisposableStackConstructor['prototype'];
}
interface IteratorConstructor {
  zeŹródła: IteratorConstructor['from'];
}
interface Float16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
  readonly BAJTY_NA_ELEMENT: Float16Array<TArrayBuffer>['BYTES_PER_ELEMENT'];
  readonly bufor: Float16Array<TArrayBuffer>['buffer'];
  readonly długośćBajtów: Float16Array<TArrayBuffer>['byteLength'];
  readonly przesunięcieBajtów: Float16Array<TArrayBuffer>['byteOffset'];
  naPozycji: Float16Array<TArrayBuffer>['at'];
  kopiujWewnątrz: Float16Array<TArrayBuffer>['copyWithin'];
  każdy: Float16Array<TArrayBuffer>['every'];
  wypełnij: Float16Array<TArrayBuffer>['fill'];
  filtruj: Float16Array<TArrayBuffer>['filter'];
  znajdź: Float16Array<TArrayBuffer>['find'];
  znajdźIndeks: Float16Array<TArrayBuffer>['findIndex'];
  znajdźOstatni: Float16Array<TArrayBuffer>['findLast'];
  znajdźOstatniIndeks: Float16Array<TArrayBuffer>['findLastIndex'];
  dlaKażdego: Float16Array<TArrayBuffer>['forEach'];
  zawiera: Float16Array<TArrayBuffer>['includes'];
  indeks: Float16Array<TArrayBuffer>['indexOf'];
  połącz: Float16Array<TArrayBuffer>['join'];
  ostatniIndeks: Float16Array<TArrayBuffer>['lastIndexOf'];
  readonly rozmiar: Float16Array<TArrayBuffer>['length'];
  mapuj: Float16Array<TArrayBuffer>['map'];
  zredukuj: Float16Array<TArrayBuffer>['reduce'];
  zredukujOdPrawej: Float16Array<TArrayBuffer>['reduceRight'];
  odwróć: Float16Array<TArrayBuffer>['reverse'];
  ustaw: Float16Array<TArrayBuffer>['set'];
  wytnij: Float16Array<TArrayBuffer>['slice'];
  któryś: Float16Array<TArrayBuffer>['some'];
  sortuj: Float16Array<TArrayBuffer>['sort'];
  podwidok: Float16Array<TArrayBuffer>['subarray'];
  // @tłumaczy toLocaleString
  naCiągLokalny(locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string;
  odwrócona: Float16Array<TArrayBuffer>['toReversed'];
  posortowana: Float16Array<TArrayBuffer>['toSorted'];
  naCiąg: Float16Array<TArrayBuffer>['toString'];
  wartość: Float16Array<TArrayBuffer>['valueOf'];
  zZamienionym: Float16Array<TArrayBuffer>['with'];
  pary: Float16Array<TArrayBuffer>['entries'];
  klucze: Float16Array<TArrayBuffer>['keys'];
  wartości: Float16Array<TArrayBuffer>['values'];
}
interface Float16ArrayConstructor {
  readonly prototypKonstruktora: Float16ArrayConstructor['prototype'];
  readonly BAJTY_NA_ELEMENT: Float16ArrayConstructor['BYTES_PER_ELEMENT'];
  zElementów: Float16ArrayConstructor['of'];
  zeŹródła: Float16ArrayConstructor['from'];
}
namespace Intl {
interface Collator {
  porównaj: Collator['compare'];
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedCollatorOptions & polskie.Wy_Intl_ResolvedCollatorOptions);
}
interface CollatorConstructor {
  // @tłumaczy supportedLocalesOf
  obsługiwaneUstawieniaRegionalne(locales: string | string[], options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): string[];
  obsługiwaneUstawieniaRegionalne(locales: Intl.LocalesArgument, options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): string[];
}
interface NumberFormat {
  sformatuj: NumberFormat['format'];
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedNumberFormatOptions & polskie.Wy_Intl_ResolvedNumberFormatOptions);
  // @tłumaczy formatToParts
  sformatujNaCzęści(number?: number | bigint): (Intl.NumberFormatPart & polskie.Wy_Intl_NumberFormatPart)[];
  sformatujNaCzęści(value: number | bigint | Intl.StringNumericLiteral): (Intl.NumberFormatPart & polskie.Wy_Intl_NumberFormatPart)[];
  sformatujZakres: NumberFormat['formatRange'];
  // @tłumaczy formatRangeToParts
  sformatujZakresNaCzęści(start: number | bigint | Intl.StringNumericLiteral, end: number | bigint | Intl.StringNumericLiteral): (Intl.NumberRangeFormatPart & polskie.Wy_Intl_NumberRangeFormatPart)[];
}
interface NumberFormatConstructor {
  // @tłumaczy supportedLocalesOf
  obsługiwaneUstawieniaRegionalne(locales: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string[];
  obsługiwaneUstawieniaRegionalne(locales: Intl.LocalesArgument, options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): string[];
  readonly prototypKonstruktora: NumberFormatConstructor['prototype'];
}
interface DateTimeFormat {
  sformatuj: DateTimeFormat['format'];
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedDateTimeFormatOptions & polskie.Wy_Intl_ResolvedDateTimeFormatOptions);
  // @tłumaczy formatToParts
  sformatujNaCzęści(date?: Date | number): (Intl.DateTimeFormatPart & polskie.Wy_Intl_DateTimeFormatPart)[];
  sformatujZakres: DateTimeFormat['formatRange'];
  // @tłumaczy formatRangeToParts
  sformatujZakresNaCzęści(startDate: Date | number | bigint, endDate: Date | number | bigint): (Intl.DateTimeRangeFormatPart & polskie.Wy_Intl_DateTimeRangeFormatPart)[];
}
interface DateTimeFormatConstructor {
  // @tłumaczy supportedLocalesOf
  obsługiwaneUstawieniaRegionalne(locales: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string[];
  obsługiwaneUstawieniaRegionalne(locales: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): string[];
  readonly prototypKonstruktora: DateTimeFormatConstructor['prototype'];
}
interface PluralRules {
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedPluralRulesOptions & polskie.Wy_Intl_ResolvedPluralRulesOptions);
  zaznaczTekst: PluralRules['select'];
}
interface PluralRulesConstructor {
  obsługiwaneUstawieniaRegionalne: PluralRulesConstructor['supportedLocalesOf'];
}
interface RelativeTimeFormat {
  sformatuj: RelativeTimeFormat['format'];
  sformatujNaCzęści: RelativeTimeFormat['formatToParts'];
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedRelativeTimeFormatOptions & polskie.Wy_Intl_ResolvedRelativeTimeFormatOptions);
}
interface Locale {
  nazwaBazowa: Locale['baseName'];
  język: Locale['language'];
  zmaksymalizuj: Locale['maximize'];
  zminimalizuj: Locale['minimize'];
  naCiąg: Locale['toString'];
}
interface DisplayNames {
  zElementów: DisplayNames['of'];
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedDisplayNamesOptions & polskie.Wy_Intl_ResolvedDisplayNamesOptions);
}
interface ListFormat {
  sformatuj: ListFormat['format'];
  sformatujNaCzęści: ListFormat['formatToParts'];
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedListFormatOptions & polskie.Wy_Intl_ResolvedListFormatOptions);
}
interface Segmenter {
  // @tłumaczy resolvedOptions
  rozstrzygnięteOpcje(): (Intl.ResolvedSegmenterOptions & polskie.Wy_Intl_ResolvedSegmenterOptions);
  // @tłumaczy segment
  segment(input: string): (polskie.Wy_Intl_Segments & Intl.Segments);
}
}
namespace Intl {
// @tłumaczy Collator
const Porządkownik: {
    new(locales?: string | string[], options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): Intl.Collator;
    new(locales?: Intl.LocalesArgument, options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): Intl.Collator;
    (locales?: string | string[], options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): Intl.Collator;
    (locales?: Intl.LocalesArgument, options?: (Intl.CollatorOptions | polskie.We_Intl_CollatorOptions)): Intl.Collator;
  } & typeof Intl.Collator;
// @tłumaczy NumberFormat
const FormatLiczby: {
    new(locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): Intl.NumberFormat;
    new(locales?: Intl.LocalesArgument, options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): Intl.NumberFormat;
    (locales?: string | string[], options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): Intl.NumberFormat;
    (locales?: Intl.LocalesArgument, options?: (Intl.NumberFormatOptions | polskie.We_Intl_NumberFormatOptions)): Intl.NumberFormat;
  } & typeof Intl.NumberFormat;
// @tłumaczy DateTimeFormat
const FormatDatyICzasu: {
    new(locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): Intl.DateTimeFormat;
    new(locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): Intl.DateTimeFormat;
    (locales?: string | string[], options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): Intl.DateTimeFormat;
    (locales?: Intl.LocalesArgument, options?: (Intl.DateTimeFormatOptions | polskie.We_Intl_DateTimeFormatOptions)): Intl.DateTimeFormat;
  } & typeof Intl.DateTimeFormat;
const pobierzKanoniczneUstawieniaRegionalne: typeof Intl.getCanonicalLocales;
// @tłumaczy PluralRules
const RegułyLiczbyMnogiej: {
    new(locales?: string | readonly string[], options?: (Intl.PluralRulesOptions | polskie.We_Intl_PluralRulesOptions)): Intl.PluralRules;
    new(locales?: Intl.LocalesArgument, options?: (Intl.PluralRulesOptions | polskie.We_Intl_PluralRulesOptions)): Intl.PluralRules;
    (locales?: string | readonly string[], options?: (Intl.PluralRulesOptions | polskie.We_Intl_PluralRulesOptions)): Intl.PluralRules;
    (locales?: Intl.LocalesArgument, options?: (Intl.PluralRulesOptions | polskie.We_Intl_PluralRulesOptions)): Intl.PluralRules;
  } & typeof Intl.PluralRules;
// @tłumaczy RelativeTimeFormat
const FormatCzasuWzględnego: {
    new(locales?: Intl.LocalesArgument, options?: (Intl.RelativeTimeFormatOptions | polskie.We_Intl_RelativeTimeFormatOptions)): Intl.RelativeTimeFormat;
    supportedLocalesOf(locales?: Intl.LocalesArgument, options?: (Intl.RelativeTimeFormatOptions | polskie.We_Intl_RelativeTimeFormatOptions)): Intl.UnicodeBCP47LocaleIdentifier[];
  } & typeof Intl.RelativeTimeFormat;
// @tłumaczy Locale
const UstawieniaRegionalne: {
    new(tag: Intl.UnicodeBCP47LocaleIdentifier | Intl.Locale, options?: (Intl.LocaleOptions | polskie.We_Intl_LocaleOptions)): Intl.Locale;
  } & typeof Intl.Locale;
// @tłumaczy DisplayNames
const NazwyWyświetlane: {
    new(locales: Intl.LocalesArgument, options: (Intl.DisplayNamesOptions | polskie.We_Intl_DisplayNamesOptions)): Intl.DisplayNames;
  } & typeof Intl.DisplayNames;
// @tłumaczy ListFormat
const FormatListy: {
    new(locales?: Intl.LocalesArgument, options?: (Intl.ListFormatOptions | polskie.We_Intl_ListFormatOptions)): Intl.ListFormat;
    supportedLocalesOf(locales: Intl.LocalesArgument, options?: (Pick<Intl.ListFormatOptions, "localeMatcher"> | { dopasowanieUstawieńRegionalnych?: Intl.ListFormatOptions['localeMatcher'] })): Intl.UnicodeBCP47LocaleIdentifier[];
  } & typeof Intl.ListFormat;
// @tłumaczy Segmenter
const Segmentator: {
    new(locales?: Intl.LocalesArgument, options?: (Intl.SegmenterOptions | polskie.We_Intl_SegmenterOptions)): Intl.Segmenter;
    supportedLocalesOf(locales: Intl.LocalesArgument, options?: (Pick<Intl.SegmenterOptions, "localeMatcher"> | { dopasowanieUstawieńRegionalnych?: Intl.SegmenterOptions['localeMatcher'] })): Intl.UnicodeBCP47LocaleIdentifier[];
  } & typeof Intl.Segmenter;
const obsługiwaneWartości: typeof Intl.supportedValuesOf;
}
namespace Reflect {
const zastosuj: typeof Reflect.apply;
const skonstruuj: typeof Reflect.construct;
// @tłumaczy defineProperty
const zdefiniujWłaściwość: {
    (target: object, propertyKey: PropertyKey, attributes: (PropertyDescriptor | polskie.We_PropertyDescriptor) & ThisType<any>): boolean;
  } & typeof Reflect.defineProperty;
const skasujWłaściwość: typeof Reflect.deleteProperty;
const pobierz: typeof Reflect.get;
// @tłumaczy getOwnPropertyDescriptor
const opisWłaściwości: {
    <T extends object, P extends PropertyKey>(target: T, propertyKey: P): (TypedPropertyDescriptor<P extends keyof T ? T[P] : any> & polskie.Wy_TypedPropertyDescriptor<P extends keyof T ? T[P] : any>) | undefined;
  } & typeof Reflect.getOwnPropertyDescriptor;
const prototyp: typeof Reflect.getPrototypeOf;
const ma: typeof Reflect.has;
const jestRozszerzalny: typeof Reflect.isExtensible;
const własneKlucze: typeof Reflect.ownKeys;
const zablokujRozszerzanie: typeof Reflect.preventExtensions;
const ustaw: typeof Reflect.set;
const ustawPrototyp: typeof Reflect.setPrototypeOf;
}
namespace polskie {
interface We_PropertyDescriptor {
  konfigurowalna?: PropertyDescriptor['configurable'];
  wyliczalna?: PropertyDescriptor['enumerable'];
  wartość?: PropertyDescriptor['value'];
  zapisywalne?: PropertyDescriptor['writable'];
  pobierz?(): any;
  ustaw?(v: any): void;
}
interface Wy_PropertyDescriptor {
  readonly konfigurowalna?: PropertyDescriptor['configurable'];
  readonly wyliczalna?: PropertyDescriptor['enumerable'];
  readonly wartość?: PropertyDescriptor['value'];
  readonly zapisywalne?: PropertyDescriptor['writable'];
  pobierz?(): any;
  ustaw?(v: any): void;
}
interface We_Intl_CollatorOptions {
  zastosowanie?: Intl.CollatorOptions['usage'];
  dopasowanieUstawieńRegionalnych?: Intl.CollatorOptions['localeMatcher'];
  liczbowo?: Intl.CollatorOptions['numeric'];
  pierwszeLitery?: Intl.CollatorOptions['caseFirst'];
  czułość?: Intl.CollatorOptions['sensitivity'];
  sortowanie?: Intl.CollatorOptions['collation'];
  ignorujInterpunkcję?: Intl.CollatorOptions['ignorePunctuation'];
}
interface Wy_RegExpMatchArray {
  readonly pozycjaDopasowania?: RegExpMatchArray['index'];
  readonly wejście?: RegExpMatchArray['input'];
  readonly grupy?: RegExpMatchArray['groups'];
  readonly indeksy?: (RegExpIndicesArray & polskie.Wy_RegExpIndicesArray);
  [klucz: string]: any;
}
interface Wy_RegExpExecArray {
  readonly pozycjaDopasowania: RegExpExecArray['index'];
  readonly wejście: RegExpExecArray['input'];
  readonly grupy?: RegExpExecArray['groups'];
  readonly indeksy?: (RegExpIndicesArray & polskie.Wy_RegExpIndicesArray);
  [klucz: string]: any;
}
interface We_Intl_NumberFormatOptions {
  dopasowanieUstawieńRegionalnych?: Intl.NumberFormatOptions['localeMatcher'];
  styl?: Intl.NumberFormatOptions['style'];
  waluta?: Intl.NumberFormatOptions['currency'];
  zapisWaluty?: Intl.NumberFormatOptions['currencyDisplay'];
  grupowanie?: Intl.NumberFormatOptions['useGrouping'];
  minCyfryCałkowite?: Intl.NumberFormatOptions['minimumIntegerDigits'];
  minCyfryUłamka?: Intl.NumberFormatOptions['minimumFractionDigits'];
  maksCyfryUłamka?: Intl.NumberFormatOptions['maximumFractionDigits'];
  minCyfryZnaczące?: Intl.NumberFormatOptions['minimumSignificantDigits'];
  maksCyfryZnaczące?: Intl.NumberFormatOptions['maximumSignificantDigits'];
  systemLiczbowy?: Intl.NumberFormatOptions['numberingSystem'];
  zapisSkrócony?: Intl.NumberFormatOptions['compactDisplay'];
  notacja?: Intl.NumberFormatOptions['notation'];
  zapisZnaku?: Intl.NumberFormatOptions['signDisplay'];
  jednostka?: Intl.NumberFormatOptions['unit'];
  zapisJednostki?: Intl.NumberFormatOptions['unitDisplay'];
  znakWaluty?: Intl.NumberFormatOptions['currencySign'];
  priorytetZaokrąglania?: Intl.NumberFormatOptions['roundingPriority'];
  krokZaokrąglania?: Intl.NumberFormatOptions['roundingIncrement'];
  trybZaokrąglania?: Intl.NumberFormatOptions['roundingMode'];
  zapisZerKońcowych?: Intl.NumberFormatOptions['trailingZeroDisplay'];
}
interface We_Intl_DateTimeFormatOptions {
  dopasowanieUstawieńRegionalnych?: Intl.DateTimeFormatOptions['localeMatcher'];
  dzieńTygodnia?: Intl.DateTimeFormatOptions['weekday'];
  era?: Intl.DateTimeFormatOptions['era'];
  rok?: Intl.DateTimeFormatOptions['year'];
  miesiąc?: Intl.DateTimeFormatOptions['month'];
  dzień?: Intl.DateTimeFormatOptions['day'];
  godzina?: Intl.DateTimeFormatOptions['hour'];
  minuta?: Intl.DateTimeFormatOptions['minute'];
  sekunda?: Intl.DateTimeFormatOptions['second'];
  nazwaStrefyCzasowej?: Intl.DateTimeFormatOptions['timeZoneName'];
  dopasowanieFormatu?: Intl.DateTimeFormatOptions['formatMatcher'];
  format12godzinny?: Intl.DateTimeFormatOptions['hour12'];
  strefaCzasowa?: Intl.DateTimeFormatOptions['timeZone'];
  kalendarz?: Intl.DateTimeFormatOptions['calendar'];
  poraDnia?: Intl.DateTimeFormatOptions['dayPeriod'];
  systemLiczbowy?: Intl.DateTimeFormatOptions['numberingSystem'];
  stylDaty?: Intl.DateTimeFormatOptions['dateStyle'];
  stylCzasu?: Intl.DateTimeFormatOptions['timeStyle'];
  cyklGodzin?: Intl.DateTimeFormatOptions['hourCycle'];
  cyfryUłamkaSekundy?: Intl.DateTimeFormatOptions['fractionalSecondDigits'];
}
interface Wy_Intl_ResolvedCollatorOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedCollatorOptions['locale'];
  readonly zastosowanie: Intl.ResolvedCollatorOptions['usage'];
  readonly czułość: Intl.ResolvedCollatorOptions['sensitivity'];
  readonly ignorujInterpunkcję: Intl.ResolvedCollatorOptions['ignorePunctuation'];
  readonly sortowanie: Intl.ResolvedCollatorOptions['collation'];
  readonly pierwszeLitery: Intl.ResolvedCollatorOptions['caseFirst'];
  readonly liczbowo: Intl.ResolvedCollatorOptions['numeric'];
}
interface Wy_Intl_ResolvedNumberFormatOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedNumberFormatOptions['locale'];
  readonly systemLiczbowy: Intl.ResolvedNumberFormatOptions['numberingSystem'];
  readonly styl: Intl.ResolvedNumberFormatOptions['style'];
  readonly waluta?: Intl.ResolvedNumberFormatOptions['currency'];
  readonly zapisWaluty?: Intl.ResolvedNumberFormatOptions['currencyDisplay'];
  readonly minCyfryCałkowite: Intl.ResolvedNumberFormatOptions['minimumIntegerDigits'];
  readonly minCyfryUłamka?: Intl.ResolvedNumberFormatOptions['minimumFractionDigits'];
  readonly maksCyfryUłamka?: Intl.ResolvedNumberFormatOptions['maximumFractionDigits'];
  readonly minCyfryZnaczące?: Intl.ResolvedNumberFormatOptions['minimumSignificantDigits'];
  readonly maksCyfryZnaczące?: Intl.ResolvedNumberFormatOptions['maximumSignificantDigits'];
  readonly grupowanie: Intl.ResolvedNumberFormatOptions['useGrouping'];
  readonly zapisSkrócony?: Intl.ResolvedNumberFormatOptions['compactDisplay'];
  readonly notacja: Intl.ResolvedNumberFormatOptions['notation'];
  readonly zapisZnaku: Intl.ResolvedNumberFormatOptions['signDisplay'];
  readonly jednostka?: Intl.ResolvedNumberFormatOptions['unit'];
  readonly zapisJednostki?: Intl.ResolvedNumberFormatOptions['unitDisplay'];
  readonly znakWaluty?: Intl.ResolvedNumberFormatOptions['currencySign'];
  readonly priorytetZaokrąglania: Intl.ResolvedNumberFormatOptions['roundingPriority'];
  readonly trybZaokrąglania: Intl.ResolvedNumberFormatOptions['roundingMode'];
  readonly krokZaokrąglania: Intl.ResolvedNumberFormatOptions['roundingIncrement'];
  readonly zapisZerKońcowych: Intl.ResolvedNumberFormatOptions['trailingZeroDisplay'];
}
interface Wy_Intl_NumberFormatPart {
  readonly typ: Intl.NumberFormatPart['type'];
  readonly wartość: Intl.NumberFormatPart['value'];
}
interface Wy_Intl_NumberRangeFormatPart {
  readonly źródło: Intl.NumberRangeFormatPart['source'];
  readonly typ: Intl.NumberRangeFormatPart['type'];
  readonly wartość: Intl.NumberRangeFormatPart['value'];
}
interface Wy_Intl_ResolvedDateTimeFormatOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedDateTimeFormatOptions['locale'];
  readonly kalendarz: Intl.ResolvedDateTimeFormatOptions['calendar'];
  readonly systemLiczbowy: Intl.ResolvedDateTimeFormatOptions['numberingSystem'];
  readonly strefaCzasowa: Intl.ResolvedDateTimeFormatOptions['timeZone'];
  readonly format12godzinny?: Intl.ResolvedDateTimeFormatOptions['hour12'];
  readonly dzieńTygodnia?: Intl.ResolvedDateTimeFormatOptions['weekday'];
  readonly rok?: Intl.ResolvedDateTimeFormatOptions['year'];
  readonly miesiąc?: Intl.ResolvedDateTimeFormatOptions['month'];
  readonly dzień?: Intl.ResolvedDateTimeFormatOptions['day'];
  readonly godzina?: Intl.ResolvedDateTimeFormatOptions['hour'];
  readonly minuta?: Intl.ResolvedDateTimeFormatOptions['minute'];
  readonly sekunda?: Intl.ResolvedDateTimeFormatOptions['second'];
  readonly nazwaStrefyCzasowej?: Intl.ResolvedDateTimeFormatOptions['timeZoneName'];
  readonly dopasowanieFormatu?: Intl.ResolvedDateTimeFormatOptions['formatMatcher'];
  readonly stylDaty?: Intl.ResolvedDateTimeFormatOptions['dateStyle'];
  readonly stylCzasu?: Intl.ResolvedDateTimeFormatOptions['timeStyle'];
  readonly cyklGodzin?: Intl.ResolvedDateTimeFormatOptions['hourCycle'];
  readonly poraDnia?: Intl.ResolvedDateTimeFormatOptions['dayPeriod'];
  readonly cyfryUłamkaSekundy?: Intl.ResolvedDateTimeFormatOptions['fractionalSecondDigits'];
}
interface Wy_Intl_DateTimeFormatPart {
  readonly typ: Intl.DateTimeFormatPart['type'];
  readonly wartość: Intl.DateTimeFormatPart['value'];
}
interface Wy_Intl_DateTimeRangeFormatPart {
  readonly źródło: Intl.DateTimeRangeFormatPart['source'];
  readonly typ: Intl.DateTimeRangeFormatPart['type'];
  readonly wartość: Intl.DateTimeRangeFormatPart['value'];
}
interface Wy_IteratorYieldResult<TYield> {
  readonly gotowe?: IteratorYieldResult<TYield>['done'];
  readonly wartość: IteratorYieldResult<TYield>['value'];
}
interface Wy_IteratorReturnResult<TReturn> {
  readonly gotowe: IteratorReturnResult<TReturn>['done'];
  readonly wartość: IteratorReturnResult<TReturn>['value'];
}
interface Wy_PromiseRejectedResult {
  readonly powód: PromiseRejectedResult['reason'];
}
interface Wy_PromiseFulfilledResult<T> {
  readonly wartość: PromiseFulfilledResult<T>['value'];
}
interface Wy_PromiseWithResolvers<T> {
  readonly obietnica: PromiseWithResolvers<T>['promise'];
  readonly spełnij: PromiseWithResolvers<T>['resolve'];
  readonly odrzuć: PromiseWithResolvers<T>['reject'];
}
interface We_ProxyHandler<T extends object> {
  zastosuj?(target: T, thisArg: any, argArray: any[]): any;
  skonstruuj?(target: T, argArray: any[], newTarget: Function): object;
  zdefiniujWłaściwość?(target: T, property: string | symbol, attributes: (PropertyDescriptor & polskie.Wy_PropertyDescriptor)): boolean;
  skasujWłaściwość?(target: T, p: string | symbol): boolean;
  pobierz?(target: T, p: string | symbol, receiver: any): any;
  opisWłaściwości?(target: T, p: string | symbol): (PropertyDescriptor | polskie.We_PropertyDescriptor) | undefined;
  prototyp?(target: T): object | null;
  ma?(target: T, p: string | symbol): boolean;
  jestRozszerzalny?(target: T): boolean;
  kluczeWłasne?(target: T): ArrayLike<string | symbol>;
  zablokujRozszerzanie?(target: T): boolean;
  ustaw?(target: T, p: string | symbol, newValue: any, receiver: any): boolean;
  ustawPrototyp?(target: T, v: object | null): boolean;
}
interface Wy_Intl_ResolvedPluralRulesOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedPluralRulesOptions['locale'];
  readonly kategorieLiczbyMnogiej: Intl.ResolvedPluralRulesOptions['pluralCategories'];
  readonly typ: Intl.ResolvedPluralRulesOptions['type'];
  readonly minCyfryCałkowite: Intl.ResolvedPluralRulesOptions['minimumIntegerDigits'];
  readonly minCyfryUłamka: Intl.ResolvedPluralRulesOptions['minimumFractionDigits'];
  readonly maksCyfryUłamka: Intl.ResolvedPluralRulesOptions['maximumFractionDigits'];
  readonly minCyfryZnaczące?: Intl.ResolvedPluralRulesOptions['minimumSignificantDigits'];
  readonly maksCyfryZnaczące?: Intl.ResolvedPluralRulesOptions['maximumSignificantDigits'];
}
interface We_BigIntToLocaleStringOptions {
  dopasowanieUstawieńRegionalnych?: BigIntToLocaleStringOptions['localeMatcher'];
  styl?: BigIntToLocaleStringOptions['style'];
  systemLiczbowy?: BigIntToLocaleStringOptions['numberingSystem'];
  jednostka?: BigIntToLocaleStringOptions['unit'];
  zapisJednostki?: BigIntToLocaleStringOptions['unitDisplay'];
  waluta?: BigIntToLocaleStringOptions['currency'];
  zapisWaluty?: BigIntToLocaleStringOptions['currencyDisplay'];
  grupowanie?: BigIntToLocaleStringOptions['useGrouping'];
  minCyfryCałkowite?: BigIntToLocaleStringOptions['minimumIntegerDigits'];
  minCyfryUłamka?: BigIntToLocaleStringOptions['minimumFractionDigits'];
  maksCyfryUłamka?: BigIntToLocaleStringOptions['maximumFractionDigits'];
  minCyfryZnaczące?: BigIntToLocaleStringOptions['minimumSignificantDigits'];
  maksCyfryZnaczące?: BigIntToLocaleStringOptions['maximumSignificantDigits'];
  notacja?: BigIntToLocaleStringOptions['notation'];
  zapisSkrócony?: BigIntToLocaleStringOptions['compactDisplay'];
}
interface Wy_Intl_ResolvedRelativeTimeFormatOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedRelativeTimeFormatOptions['locale'];
  readonly styl: Intl.ResolvedRelativeTimeFormatOptions['style'];
  readonly liczbowo: Intl.ResolvedRelativeTimeFormatOptions['numeric'];
  readonly systemLiczbowy: Intl.ResolvedRelativeTimeFormatOptions['numberingSystem'];
}
interface Wy_Intl_ResolvedDisplayNamesOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedDisplayNamesOptions['locale'];
  readonly styl: Intl.ResolvedDisplayNamesOptions['style'];
  readonly typ: Intl.ResolvedDisplayNamesOptions['type'];
  readonly wartośćZastępcza: Intl.ResolvedDisplayNamesOptions['fallback'];
  readonly zapisJęzyka?: Intl.ResolvedDisplayNamesOptions['languageDisplay'];
}
interface Wy_Intl_ResolvedListFormatOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedListFormatOptions['locale'];
  readonly styl: Intl.ResolvedListFormatOptions['style'];
  readonly typ: Intl.ResolvedListFormatOptions['type'];
}
interface Wy_Intl_Segments {
  [Symbol.iterator](): IterableIterator<Intl.SegmentData & polskie.Wy_Intl_SegmentData>;
  zawierający(codeUnitIndex?: number): (Intl.SegmentData & polskie.Wy_Intl_SegmentData) | undefined;
}
interface Wy_Intl_ResolvedSegmenterOptions {
  readonly ustawieniaRegionalne: Intl.ResolvedSegmenterOptions['locale'];
  readonly ziarnistość: Intl.ResolvedSegmenterOptions['granularity'];
}
interface We_ErrorOptions {
  przyczyna?: ErrorOptions['cause'];
}
interface Wy_TypedPropertyDescriptor<T> {
  readonly wyliczalna?: TypedPropertyDescriptor<T>['enumerable'];
  readonly konfigurowalna?: TypedPropertyDescriptor<T>['configurable'];
  readonly zapisywalne?: TypedPropertyDescriptor<T>['writable'];
  readonly wartość?: TypedPropertyDescriptor<T>['value'];
  readonly pobierz?: TypedPropertyDescriptor<T>['get'];
  readonly ustaw?: TypedPropertyDescriptor<T>['set'];
}
interface We_Intl_PluralRulesOptions {
  dopasowanieUstawieńRegionalnych?: Intl.PluralRulesOptions['localeMatcher'];
  typ?: Intl.PluralRulesOptions['type'];
  minCyfryCałkowite?: Intl.PluralRulesOptions['minimumIntegerDigits'];
  minCyfryUłamka?: Intl.PluralRulesOptions['minimumFractionDigits'];
  maksCyfryUłamka?: Intl.PluralRulesOptions['maximumFractionDigits'];
  minCyfryZnaczące?: Intl.PluralRulesOptions['minimumSignificantDigits'];
  maksCyfryZnaczące?: Intl.PluralRulesOptions['maximumSignificantDigits'];
}
interface We_Intl_RelativeTimeFormatOptions {
  dopasowanieUstawieńRegionalnych?: Intl.RelativeTimeFormatOptions['localeMatcher'];
  liczbowo?: Intl.RelativeTimeFormatOptions['numeric'];
  styl?: Intl.RelativeTimeFormatOptions['style'];
}
interface We_Intl_LocaleOptions {
  nazwaBazowa?: Intl.LocaleOptions['baseName'];
  kalendarz?: Intl.LocaleOptions['calendar'];
  pierwszeLitery?: Intl.LocaleOptions['caseFirst'];
  sortowanie?: Intl.LocaleOptions['collation'];
  cyklGodzin?: Intl.LocaleOptions['hourCycle'];
  język?: Intl.LocaleOptions['language'];
  systemLiczbowy?: Intl.LocaleOptions['numberingSystem'];
  liczbowo?: Intl.LocaleOptions['numeric'];
  region?: Intl.LocaleOptions['region'];
  skrypt?: Intl.LocaleOptions['script'];
}
interface We_Intl_DisplayNamesOptions {
  dopasowanieUstawieńRegionalnych?: Intl.DisplayNamesOptions['localeMatcher'];
  styl?: Intl.DisplayNamesOptions['style'];
  typ: Intl.DisplayNamesOptions['type'];
  zapisJęzyka?: Intl.DisplayNamesOptions['languageDisplay'];
  wartośćZastępcza?: Intl.DisplayNamesOptions['fallback'];
}
interface We_Intl_ListFormatOptions {
  dopasowanieUstawieńRegionalnych?: Intl.ListFormatOptions['localeMatcher'];
  typ?: Intl.ListFormatOptions['type'];
  styl?: Intl.ListFormatOptions['style'];
}
interface We_Intl_SegmenterOptions {
  dopasowanieUstawieńRegionalnych?: Intl.SegmenterOptions['localeMatcher'];
  ziarnistość?: Intl.SegmenterOptions['granularity'];
}
interface Wy_RegExpIndicesArray {
  readonly grupy?: RegExpIndicesArray['groups'];
  [klucz: string]: any;
}
interface Wy_Intl_SegmentData {
  readonly indeks: Intl.SegmentData['index'];
  readonly wejście: Intl.SegmentData['input'];
  readonly czyPrzypominaSłowo?: Intl.SegmentData['isWordLike'];
}
}
}

export {};

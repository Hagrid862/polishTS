/**
 * Polskie metody na klasach schematów samego zoda. zod kopiuje `Klasa.prototype` na każdy
 * tworzony schemat, więc mają je także schematy zbudowane przez `z.*` i po łączeniu metod.
 */
import { przełóż, type Tabela } from '@polishts/klucze';
import * as z from 'zod';
import type * as core from 'zod/v4/core';
import type { ParametryJson } from './dodatki.js';
import { zKontekstem, type KontekstSprawdzenia } from './sprawdzenia.js';
import { PARAMETRY, PARAMETRY_JSON, PARSOWANIE, przełóżArgument, zPolamiWyniku, type PoPolsku, type WynikZoda } from './parametry.js';

export type Wynik<T> = { sukces: true; dane: T; błąd?: never } | { sukces: false; dane?: never; błąd: z.ZodError<T> };

type Parametry<P> = string | PoPolsku<P>;
type Kontekst = PoPolsku<core.ParseContext<core.$ZodIssue>, typeof PARSOWANIE>;
/** Metoda `T[K]` (z parametrami jako pierwszym argumentem), która przyjmuje je też po polsku. */
type Z1<T, K extends keyof T> = T[K] & (T[K] extends (parametry?: infer P) => infer W ? (parametry: PoPolsku<P>) => W : unknown);
/** To samo dla parametrów w drugim argumencie. */
type Z2<T, K extends keyof T> = T[K] & (T[K] extends (wartość: infer A, parametry?: infer P) => infer W ? (wartość: A, parametry: PoPolsku<P>) => W : unknown);

declare module 'zod' {
  interface ZodType<out Output, out Input, out Internals extends core.$ZodTypeInternals<Output, Input>> {
    parsuj(dane: unknown, opcje?: Kontekst): core.output<this>;
    parsujBezpiecznie(dane: unknown, opcje?: Kontekst): Wynik<core.output<this>>;
    parsujAsynchronicznie(dane: unknown, opcje?: Kontekst): Promise<core.output<this>>;
    parsujBezpiecznieAsynchronicznie(dane: unknown, opcje?: Kontekst): Promise<Wynik<core.output<this>>>;
    opcjonalny(): z.ZodOptional<this>;
    dopuszczaPustkę(): z.ZodNullable<this>;
    pustyLubBrak(): z.ZodOptional<z.ZodNullable<this>>;
    wymagany(params?: Parametry<core.$ZodNonOptionalParams>): z.ZodNonOptional<this>;
    tablica(): z.ZodArray<this>;
    lub<T extends core.SomeType>(opcja: T): z.ZodUnion<[this, T]>;
    oraz<T extends core.SomeType>(drugi: T): z.ZodIntersection<this, T>;
    przekształć<Nowy>(funkcja: (wartość: core.output<this>, kontekst: KontekstSprawdzenia<core.output<this>>) => Nowy | Promise<Nowy>): z.ZodPipe<this, z.ZodTransform<Awaited<Nowy>, core.output<this>>>;
    potok<T extends core.$ZodType<any, core.output<this>>>(cel: T | core.$ZodType<any, core.output<this>>): z.ZodPipe<this, T>;
    domyślnie(wartość: Exclude<core.output<this>, undefined>): z.ZodDefault<this>;
    domyślnie(wartość: () => Exclude<core.output<this>, undefined>): z.ZodDefault<this>;
    przyBłędzie(wartość: core.output<this>): z.ZodCatch<this>;
    przyBłędzie(wartość: (kontekst: core.$ZodCatchCtx) => core.output<this>): z.ZodCatch<this>;
    tylkoDoOdczytu(): z.ZodReadonly<this>;
    opisz(opis: string): this;
    sprawdź<W extends (wartość: core.output<this>) => unknown>(warunek: W, params?: Parametry<core.$ZodCustomParams>): W extends (wartość: any) => wartość is infer R ? this & z.ZodType<R, core.input<this>> : this;
    sprawdźSzczegółowo(funkcja: (wartość: core.output<this>, kontekst: KontekstSprawdzenia<core.output<this>>) => void | Promise<void>, params?: PoPolsku<core.$ZodSuperRefineParams>): this;
    zastosuj<Wynik>(funkcja: (schemat: this) => Wynik): Wynik;
    oznacz<Znak extends PropertyKey = PropertyKey, Kierunek extends 'in' | 'out' | 'inout' = 'out'>(wartość?: Znak): PropertyKey extends Znak ? this : core.$ZodBranded<this, Znak, Kierunek>;
    dołączSprawdzenia(...sprawdzenia: (core.CheckFn<core.output<this>> | core.$ZodCheck<core.output<this>>)[]): this;
    zeSprawdzeniami(...sprawdzenia: (core.CheckFn<core.output<this>> | core.$ZodCheck<core.output<this>>)[]): this;
    klonuj(definicja?: Internals['def'], params?: PoPolsku<{ parent: boolean }>): this;
    zarejestruj<R extends core.$ZodRegistry>(rejestr: R, ...meta: this extends R['_schema'] ? undefined extends R['_meta'] ? [core.$replace<R['_meta'], this>?] : [core.$replace<R['_meta'], this>] : ['Incompatible schema']): this;
    zakoduj(dane: core.output<this>, opcje?: Kontekst): core.input<this>;
    odkoduj(dane: core.input<this>, opcje?: Kontekst): core.output<this>;
    zakodujAsynchronicznie(dane: core.output<this>, opcje?: Kontekst): Promise<core.input<this>>;
    odkodujAsynchronicznie(dane: core.input<this>, opcje?: Kontekst): Promise<core.output<this>>;
    zakodujBezpiecznie(dane: core.output<this>, opcje?: Kontekst): WynikZoda<core.input<this>>;
    odkodujBezpiecznie(dane: core.input<this>, opcje?: Kontekst): WynikZoda<core.output<this>>;
    zakodujBezpiecznieAsynchronicznie(dane: core.output<this>, opcje?: Kontekst): Promise<WynikZoda<core.input<this>>>;
    odkodujBezpiecznieAsynchronicznie(dane: core.input<this>, opcje?: Kontekst): Promise<WynikZoda<core.output<this>>>;
    waliduj(dane: unknown, opcje?: Kontekst): dane is core.input<this>;
    walidujAsynchronicznie(dane: unknown, opcje?: Kontekst): Promise<boolean>;
    ściśleOpcjonalny(): z.ZodExactOptional<this>;
    czyDopuszczaPustkę(): boolean;
    czyOpcjonalny(): boolean;
    metadane(): core.$replace<core.GlobalMeta, this> | undefined;
    metadane(dane: core.$replace<core.GlobalMeta, this>): this;
    nadpisz(funkcja: (wartość: core.output<this>) => core.output<this>): this;
    wstępnie(wartość: core.input<this> | (() => core.input<this>)): z.ZodPrefault<this>;
  }

  interface ZodType<out Output, out Input, out Internals extends core.$ZodTypeInternals<Output, Input>> {
    doSchematuJson(parametry?: ParametryJson): core.ZodStandardJSONSchemaPayload<this>;
    /** `def` */
    readonly definicja: Internals['def'];
    /** `type` */
    readonly rodzaj: Internals['def']['type'];
    /** `description` */
    readonly opis: string | undefined;
  }

  interface ZodString {
    adresEmail: Z1<this, 'email'>;
    dataCzasIso: Z1<this, 'datetime'>;
    dataIso: Z1<this, 'date'>;
    czasIso: Z1<this, 'time'>;
    czasTrwaniaIso: Z1<this, 'duration'>;
  }

  interface _ZodString<T extends core.$ZodStringInternals<unknown>> {
    minimum(długość: number, params?: Parametry<core.$ZodCheckMinLengthParams>): this;
    maksimum(długość: number, params?: Parametry<core.$ZodCheckMaxLengthParams>): this;
    długość(długość: number, params?: Parametry<core.$ZodCheckLengthEqualsParams>): this;
    niepusty(params?: Parametry<core.$ZodCheckMinLengthParams>): this;
    wzorzec(wzorzec: RegExp, params?: Parametry<core.$ZodCheckRegexParams>): this;
    zawiera(fragment: string, params?: Parametry<core.$ZodCheckIncludesParams>): this;
    zaczynaSięOd(początek: string, params?: Parametry<core.$ZodCheckStartsWithParams>): this;
    kończySięNa(koniec: string, params?: Parametry<core.$ZodCheckEndsWithParams>): this;
    przytnij(): this;
    małymiLiterami(): this;
    wielkimiLiterami(): this;
    tylkoMałe: Z1<this, 'lowercase'>;
    tylkoWielkie: Z1<this, 'uppercase'>;
    normalizuj: this['normalize'];
    naSlug: this['slugify'];
    minimalnaDługość: this['minLength'];
    maksymalnaDługość: this['maxLength'];
  }

  interface _ZodNumber<Internals extends core.$ZodNumberInternals> {
    minimum(wartość: number, params?: Parametry<core.$ZodCheckGreaterThanParams>): this;
    maksimum(wartość: number, params?: Parametry<core.$ZodCheckLessThanParams>): this;
    większyNiż(wartość: number, params?: Parametry<core.$ZodCheckGreaterThanParams>): this;
    mniejszyNiż(wartość: number, params?: Parametry<core.$ZodCheckLessThanParams>): this;
    całkowita(params?: Parametry<core.$ZodCheckNumberFormatParams>): this;
    dodatnia(params?: Parametry<core.$ZodCheckGreaterThanParams>): this;
    ujemna(params?: Parametry<core.$ZodCheckLessThanParams>): this;
    nieujemna(params?: Parametry<core.$ZodCheckGreaterThanParams>): this;
    niedodatnia(params?: Parametry<core.$ZodCheckLessThanParams>): this;
    wielokrotność(liczba: number, params?: Parametry<core.$ZodCheckMultipleOfParams>): this;
    większyLubRówny: Z2<this, 'gte'>;
    mniejszyLubRówny: Z2<this, 'lte'>;
    skończona: Z1<this, 'finite'>;
    bezpieczna: Z1<this, 'safe'>;
    krok: Z2<this, 'step'>;
    /** `isInt` */
    readonly czyCałkowita: this['isInt'];
    /** `isFinite` */
    readonly czySkończona: this['isFinite'];
    /** `minValue` */
    readonly wartośćMinimalna: this['minValue'];
    /** `maxValue` */
    readonly wartośćMaksymalna: this['maxValue'];
  }

  interface _ZodDate<T extends core.$ZodDateInternals> {
    /** `minDate` */
    readonly dataMinimalna: this['minDate'];
    /** `maxDate` */
    readonly dataMaksymalna: this['maxDate'];
    minimum(data: number | Date, params?: Parametry<core.$ZodCheckGreaterThanParams>): this;
    maksimum(data: number | Date, params?: Parametry<core.$ZodCheckLessThanParams>): this;
  }

  interface ZodEnum<
    /** @ts-ignore rzutowanie zmienia wariancję */
    out T extends core.util.EnumLike,
  > {
    wyklucz: this['exclude'];
    wyodrębnij: this['extract'];
    /** `options` */
    readonly opcje: this['options'];
  }

  interface ZodUnion<T extends readonly core.SomeType[]> {
    /** `options` */
    readonly opcje: this['options'];
  }

  interface ZodLiteral<T extends core.util.Literal> {
    /** `value` */
    readonly wartość: this['value'];
    /** `values` */
    readonly wartości: this['values'];
  }

  interface ZodRecord<Key extends core.$ZodRecordKey, Value extends core.SomeType> {
    /** `keyType` */
    readonly typKlucza: this['keyType'];
    /** `valueType` */
    readonly typWartości: this['valueType'];
  }

  interface ZodMap<Key extends core.SomeType, Value extends core.SomeType> {
    /** `keyType` */
    readonly typKlucza: this['keyType'];
    /** `valueType` */
    readonly typWartości: this['valueType'];
  }

  interface ZodPipe<A extends core.SomeType, B extends core.SomeType> {
    /** `in` */
    readonly wejście: this['in'];
    /** `out` */
    readonly wyjście: this['out'];
  }

  interface ZodTuple<T extends core.util.TupleItems, Rest extends core.SomeType | null> {
    reszta: this['rest'];
  }

  interface ZodDefault<T extends core.SomeType> {
    skasujDomyślną: this['removeDefault'];
  }

  interface ZodCatch<T extends core.SomeType> {
    skasujPrzyBłędzie: this['removeCatch'];
  }

  interface ZodFunction<Args extends core.$ZodFunctionIn, Returns extends core.$ZodFunctionOut> {
    zaimplementuj: this['implement'];
    zaimplementujAsynchronicznie: this['implementAsync'];
  }

  interface ZodArray<T extends core.SomeType> {
    minimum(ile: number, params?: Parametry<core.$ZodCheckMinLengthParams>): this;
    maksimum(ile: number, params?: Parametry<core.$ZodCheckMaxLengthParams>): this;
    długość(ile: number, params?: Parametry<core.$ZodCheckLengthEqualsParams>): this;
    niepusty(params?: Parametry<core.$ZodCheckMinLengthParams>): this;
    rozpakuj: this['unwrap'];
  }

  interface ZodObject<
    /** @ts-ignore rzutowanie zmienia wariancję */
    out Shape extends core.$ZodShape,
    out Config extends core.$ZodObjectConfig,
  > {
    /** `shape` */
    readonly kształt: this['shape'];
    rozszerz<U extends core.$ZodLooseShape>(kształt: U): z.ZodObject<core.util.Extend<Shape, core.util.Writeable<U>>, Config>;
    wybierz<M extends core.util.Mask<keyof Shape>>(maska: M & Record<Exclude<keyof M, keyof Shape>, never>): z.ZodObject<core.util.Flatten<Pick<Shape, Extract<keyof Shape, keyof M>>>, Config>;
    pomiń<M extends core.util.Mask<keyof Shape>>(maska: M & Record<Exclude<keyof M, keyof Shape>, never>): z.ZodObject<core.util.Flatten<Omit<Shape, Extract<keyof Shape, keyof M>>>, Config>;
    częściowy(): z.ZodObject<{ -readonly [k in keyof Shape]: z.ZodOptional<Shape[k]> }, Config>;
    częściowy<M extends core.util.Mask<keyof Shape>>(maska: M & Record<Exclude<keyof M, keyof Shape>, never>): z.ZodObject<{ -readonly [k in keyof Shape]: k extends keyof M ? z.ZodOptional<Shape[k]> : Shape[k] }, Config>;
    wszystkieWymagane(): z.ZodObject<{ -readonly [k in keyof Shape]: z.ZodNonOptional<Shape[k]> }, Config>;
    ścisły(): z.ZodObject<Shape, core.$strict>;
    luźny(): z.ZodObject<Shape, core.$loose>;
    klucze(): z.ZodEnum<core.util.ToEnum<keyof Shape & string>>;
    pozostałe: this['catchall'];
    ściśleCzęściowy: this['exactPartial'];
    scal: this['merge'];
    przepuszczajNieznane: this['passthrough'];
    rozszerzBezpiecznie: this['safeExtend'];
    obcinajNieznane: this['strip'];
  }
}

declare module 'zod/v4/core' {
  interface $ZodRegistry<Meta extends object | undefined, Schema extends core.$ZodType> {
    dodaj: this['add'];
    pobierz: this['get'];
    ma: this['has'];
    skasuj: this['remove'];
    wyczyść: this['clear'];
  }
}

type Cel = any;

/** Pozostałe metody schematów: polska nazwa → angielska. */
const WSPÓLNE = {
  zastosuj: 'apply',
  oznacz: 'brand',
  dołączSprawdzenia: 'check',
  klonuj: 'clone',
  odkoduj: 'decode',
  odkodujAsynchronicznie: 'decodeAsync',
  zakoduj: 'encode',
  zakodujAsynchronicznie: 'encodeAsync',
  ściśleOpcjonalny: 'exactOptional',
  czyDopuszczaPustkę: 'isNullable',
  czyOpcjonalny: 'isOptional',
  metadane: 'meta',
  nadpisz: 'overwrite',
  wstępnie: 'prefault',
  zarejestruj: 'register',
  odkodujBezpiecznie: 'safeDecode',
  odkodujBezpiecznieAsynchronicznie: 'safeDecodeAsync',
  zakodujBezpiecznie: 'safeEncode',
  zakodujBezpiecznieAsynchronicznie: 'safeEncodeAsync',
  waliduj: 'validate',
  walidujAsynchronicznie: 'validateAsync',
  zeSprawdzeniami: 'with',
} as const;

const WŁASNE = {
  _ZodString: {
    tylkoMałe: 'lowercase',
    tylkoWielkie: 'uppercase',
    normalizuj: 'normalize',
    naSlug: 'slugify',
    minimalnaDługość: 'minLength',
    maksymalnaDługość: 'maxLength',
  },
  ZodString: {
    adresEmail: 'email',
    dataCzasIso: 'datetime',
    dataIso: 'date',
    czasIso: 'time',
    czasTrwaniaIso: 'duration',
  },
  ZodNumber: {
    większyLubRówny: 'gte',
    mniejszyLubRówny: 'lte',
    skończona: 'finite',
    bezpieczna: 'safe',
    krok: 'step',
  },
  ZodArray: {
    rozpakuj: 'unwrap',
  },
  ZodEnum: { wyklucz: 'exclude', wyodrębnij: 'extract' },
  ZodTuple: { reszta: 'rest' },
  ZodDefault: { skasujDomyślną: 'removeDefault' },
  ZodCatch: { skasujPrzyBłędzie: 'removeCatch' },
  ZodFunction: { zaimplementuj: 'implement', zaimplementujAsynchronicznie: 'implementAsync' },
  $ZodRegistry: { dodaj: 'add', pobierz: 'get', ma: 'has', skasuj: 'remove', wyczyść: 'clear' },
  ZodObject: {
    pozostałe: 'catchall',
    ściśleCzęściowy: 'exactPartial',
    scal: 'merge',
    przepuszczajNieznane: 'passthrough',
    rozszerzBezpiecznie: 'safeExtend',
    obcinajNieznane: 'strip',
  },
} as const;


/** Pola, które zod ustawia na instancjach: polska nazwa → angielska. */
const POLA = {
  definicja: 'def',
  rodzaj: 'type',
  opis: 'description',
  czyCałkowita: 'isInt',
  czySkończona: 'isFinite',
  wartośćMinimalna: 'minValue',
  wartośćMaksymalna: 'maxValue',
  dataMinimalna: 'minDate',
  dataMaksymalna: 'maxDate',
  kształt: 'shape',
  opcje: 'options',
  wartość: 'value',
  wartości: 'values',
  typKlucza: 'keyType',
  typWartości: 'valueType',
  wejście: 'in',
  wyjście: 'out',
} as const;

/** Który argument polskiej metody to parametry z polskimi kluczami (liczony od zera). */
const Z_PARAMETRAMI = {
  ZodType: { wymagany: 0, sprawdź: 1, klonuj: 1 },
  _ZodString: {
    minimum: 1, maksimum: 1, długość: 1, niepusty: 0, wzorzec: 1, zawiera: 1, zaczynaSięOd: 1, kończySięNa: 1,
    minimalnaDługość: 1, maksymalnaDługość: 1, tylkoMałe: 0, tylkoWielkie: 0,
  },
  ZodString: { adresEmail: 0, dataCzasIso: 0, dataIso: 0, czasIso: 0, czasTrwaniaIso: 0 },
  ZodNumber: {
    minimum: 1, maksimum: 1, większyNiż: 1, mniejszyNiż: 1, całkowita: 0, dodatnia: 0, ujemna: 0, nieujemna: 0,
    niedodatnia: 0, wielokrotność: 1, większyLubRówny: 1, mniejszyLubRówny: 1, skończona: 0, bezpieczna: 0, krok: 1,
  },
  ZodDate: { minimum: 1, maksimum: 1 },
  ZodArray: { minimum: 1, maksimum: 1, długość: 1, niepusty: 0 },
} as const;

/** Metody, których drugi argument to kontekst parsowania. */
const Z_KONTEKSTEM = [
  'parsuj', 'parsujBezpiecznie', 'parsujAsynchronicznie', 'parsujBezpiecznieAsynchronicznie', 'waliduj', 'walidujAsynchronicznie',
  'zakoduj', 'odkoduj', 'zakodujAsynchronicznie', 'odkodujAsynchronicznie', 'zakodujBezpiecznie', 'odkodujBezpiecznie',
  'zakodujBezpiecznieAsynchronicznie', 'odkodujBezpiecznieAsynchronicznie',
];

function przekładajArgument(klasa: unknown, metoda: string, gdzie: number, tabela?: Tabela): void {
  const prototyp = (klasa as { prototype: Record<string, any> }).prototype;
  const oryginał = prototyp[metoda];
  prototyp[metoda] = function (this: Cel, ...argumenty: unknown[]) {
    return oryginał.apply(this, przełóżArgument(argumenty, gdzie, tabela));
  };
}

/**
 * Pola powstają na instancji, więc polskie nazwy to gettery na prototypie każdej klasy schematu
 * (zod nie ma dla nich wspólnej klasy bazowej).
 */
function zainstalujPola(): void {
  const gettery: PropertyDescriptorMap = Object.fromEntries(Object.entries(POLA).map(([polska, angielska]) => [polska, {
    configurable: true,
    get(this: Cel) { return this[angielska]; },
  }]));
  for (const [nazwa, klasa] of Object.entries(z)) {
    if (/^_?Zod(?!.*Error$)/.test(nazwa) && typeof klasa === 'function' && klasa.prototype) Object.defineProperties(klasa.prototype, gettery);
  }
}

const wynik = (w: z.ZodSafeParseResult<unknown>): Wynik<unknown> =>
  w.success ? { sukces: true, dane: w.data } : { sukces: false, błąd: w.error };

/** Dodaje metody do klasy zoda; każda woła angielską metodę na samym schemacie. */
function dodajMetody(klasa: unknown, metody: Record<string, (this: Cel, ...argumenty: any[]) => unknown>): void {
  Object.assign((klasa as { prototype: object }).prototype, metody);
}

function przelotki(klasa: unknown, tabela: Record<string, string>): void {
  dodajMetody(klasa, Object.fromEntries(Object.entries(tabela).map(([polska, angielska]) => [polska, function (this: Cel, ...argumenty: unknown[]) { return this[angielska](...argumenty); }])));
}

let zainstalowane = false;

export function zainstalujMetody(): void {
  if (zainstalowane) return;
  zainstalowane = true;
  const klasy = z as unknown as Record<string, unknown>;

  dodajMetody(z.ZodType, {
    /** @tłumaczy parse safeParse parseAsync safeParseAsync spa */
    parsuj(dane, opcje) { return this.parse(dane, opcje); },
    parsujBezpiecznie(dane, opcje) { return wynik(this.safeParse(dane, opcje)); },
    parsujAsynchronicznie(dane, opcje) { return this.parseAsync(dane, opcje); },
    parsujBezpiecznieAsynchronicznie(dane, opcje) { return this.safeParseAsync(dane, opcje).then(wynik); },
    opcjonalny() { return this.optional(); },
    dopuszczaPustkę() { return this.nullable(); },
    pustyLubBrak() { return this.nullish(); },
    wymagany(...a) { return this.nonoptional(...a); },
    tablica() { return this.array(); },
    lub(...a) { return this.or(...a); },
    oraz(...a) { return this.and(...a); },
    przekształć(funkcja) { return this.transform(zKontekstem(funkcja)); },
    potok(...a) { return this.pipe(...a); },
    domyślnie(...a) { return this.default(...a); },
    przyBłędzie(...a) { return this.catch(...a); },
    tylkoDoOdczytu() { return this.readonly(); },
    opisz(...a) { return this.describe(...a); },
    sprawdź(...a) { return this.refine(...a); },
    sprawdźSzczegółowo(funkcja, params) { return this.superRefine(zKontekstem(funkcja), przełóż(params, PARAMETRY)); },
  });
  dodajMetody(klasy['_ZodString'], {
    minimum(...a) { return this.min(...a); },
    maksimum(...a) { return this.max(...a); },
    długość(...a) { return this.length(...a); },
    niepusty(...a) { return this.nonempty(...a); },
    wzorzec(...a) { return this.regex(...a); },
    zawiera(...a) { return this.includes(...a); },
    zaczynaSięOd(...a) { return this.startsWith(...a); },
    kończySięNa(...a) { return this.endsWith(...a); },
    przytnij() { return this.trim(); },
    małymiLiterami() { return this.toLowerCase(); },
    wielkimiLiterami() { return this.toUpperCase(); },
  });
  dodajMetody(z.ZodNumber, {
    minimum(...a) { return this.min(...a); },
    maksimum(...a) { return this.max(...a); },
    większyNiż(...a) { return this.gt(...a); },
    mniejszyNiż(...a) { return this.lt(...a); },
    całkowita(...a) { return this.int(...a); },
    dodatnia(...a) { return this.positive(...a); },
    ujemna(...a) { return this.negative(...a); },
    nieujemna(...a) { return this.nonnegative(...a); },
    niedodatnia(...a) { return this.nonpositive(...a); },
    wielokrotność(...a) { return this.multipleOf(...a); },
  });
  dodajMetody(z.ZodDate, {
    minimum(...a) { return this.min(...a); },
    maksimum(...a) { return this.max(...a); },
  });
  dodajMetody(z.ZodArray, {
    minimum(...a) { return this.min(...a); },
    maksimum(...a) { return this.max(...a); },
    długość(...a) { return this.length(...a); },
    niepusty(...a) { return this.nonempty(...a); },
  });
  dodajMetody(z.ZodObject, {
    rozszerz(...a) { return this.extend(...a); },
    wybierz(...a) { return this.pick(...a); },
    pomiń(...a) { return this.omit(...a); },
    częściowy(...a) { return this.partial(...a); },
    wszystkieWymagane() { return this.required(); },
    ścisły() { return this.strict(); },
    luźny() { return this.loose(); },
    klucze() { return this.keyof(); },
  });
  przelotki(z.ZodType, WSPÓLNE);
  // Kodeki oddają wynik zoda; pod polską nazwą ma też pola `sukces`, `dane` i `błąd`.
  for (const metoda of ['zakodujBezpiecznie', 'odkodujBezpiecznie', 'zakodujBezpiecznieAsynchronicznie', 'odkodujBezpiecznieAsynchronicznie']) {
    const prototyp = (z.ZodType as unknown as { prototype: Record<string, (...argumenty: unknown[]) => unknown> }).prototype;
    const oryginał = prototyp[metoda]!;
    prototyp[metoda] = function (this: unknown, ...argumenty: unknown[]) {
      return zPolamiWyniku(oryginał.apply(this, argumenty));
    };
  }
  przelotki(klasy['_ZodString'], WŁASNE._ZodString);
  przelotki(z.ZodString, WŁASNE.ZodString);
  przelotki(z.ZodNumber, WŁASNE.ZodNumber);
  przelotki(z.ZodArray, WŁASNE.ZodArray);
  przelotki(z.ZodObject, WŁASNE.ZodObject);
  przelotki(z.ZodEnum, WŁASNE.ZodEnum);
  przelotki(z.ZodTuple, WŁASNE.ZodTuple);
  przelotki(z.ZodDefault, WŁASNE.ZodDefault);
  przelotki(z.ZodCatch, WŁASNE.ZodCatch);
  przelotki(z.ZodFunction, WŁASNE.ZodFunction);
  przelotki(z.core.$ZodRegistry, WŁASNE.$ZodRegistry);
  dodajMetody(z.ZodType, {
    /** `schema.toJSONSchema`. @tłumaczy toJSONSchema */
    doSchematuJson(parametry) { return this.toJSONSchema(przełóż(parametry, PARAMETRY_JSON)); },
  });
  for (const [nazwa, metody] of Object.entries(Z_PARAMETRAMI)) {
    for (const [metoda, gdzie] of Object.entries(metody)) przekładajArgument(klasy[nazwa], metoda, gdzie);
  }
  for (const metoda of Z_KONTEKSTEM) przekładajArgument(z.ZodType, metoda, 1, PARSOWANIE);
  zainstalujPola();
}

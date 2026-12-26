/**
 * Polskie metody na klasach schematów samego zoda. zod kopiuje `Klasa.prototype` na każdy
 * tworzony schemat, więc mają je także schematy zbudowane przez `z.*` i po łączeniu metod.
 */
import * as z from 'zod';
import type * as core from 'zod/v4/core';

export type Wynik<T> = { sukces: true; dane: T; błąd?: never } | { sukces: false; dane?: never; błąd: z.ZodError<T> };

type Parametry<P> = string | P;

declare module 'zod' {
  interface ZodType<out Output, out Input, out Internals extends core.$ZodTypeInternals<Output, Input>> {
    parsuj(dane: unknown, opcje?: core.ParseContext<core.$ZodIssue>): core.output<this>;
    parsujBezpiecznie(dane: unknown, opcje?: core.ParseContext<core.$ZodIssue>): Wynik<core.output<this>>;
    parsujAsynchronicznie(dane: unknown, opcje?: core.ParseContext<core.$ZodIssue>): Promise<core.output<this>>;
    parsujBezpiecznieAsynchronicznie(dane: unknown, opcje?: core.ParseContext<core.$ZodIssue>): Promise<Wynik<core.output<this>>>;
    opcjonalny(): z.ZodOptional<this>;
    dopuszczaPustkę(): z.ZodNullable<this>;
    pustyLubBrak(): z.ZodOptional<z.ZodNullable<this>>;
    wymagany(params?: Parametry<core.$ZodNonOptionalParams>): z.ZodNonOptional<this>;
    tablica(): z.ZodArray<this>;
    lub<T extends core.SomeType>(opcja: T): z.ZodUnion<[this, T]>;
    oraz<T extends core.SomeType>(drugi: T): z.ZodIntersection<this, T>;
    przekształć<Nowy>(funkcja: (wartość: core.output<this>, kontekst: core.$RefinementCtx<core.output<this>>) => Nowy | Promise<Nowy>): z.ZodPipe<this, z.ZodTransform<Awaited<Nowy>, core.output<this>>>;
    potok<T extends core.$ZodType<any, core.output<this>>>(cel: T | core.$ZodType<any, core.output<this>>): z.ZodPipe<this, T>;
    domyślnie(wartość: Exclude<core.output<this>, undefined>): z.ZodDefault<this>;
    domyślnie(wartość: () => Exclude<core.output<this>, undefined>): z.ZodDefault<this>;
    przyBłędzie(wartość: core.output<this>): z.ZodCatch<this>;
    przyBłędzie(wartość: (kontekst: core.$ZodCatchCtx) => core.output<this>): z.ZodCatch<this>;
    tylkoDoOdczytu(): z.ZodReadonly<this>;
    opisz(opis: string): this;
    sprawdź<W extends (wartość: core.output<this>) => unknown>(warunek: W, params?: Parametry<core.$ZodCustomParams>): W extends (wartość: any) => wartość is infer R ? this & z.ZodType<R, core.input<this>> : this;
    sprawdźSzczegółowo(funkcja: (wartość: core.output<this>, kontekst: core.$RefinementCtx<core.output<this>>) => void | Promise<void>): this;
    zastosuj<Wynik>(funkcja: (schemat: this) => Wynik): Wynik;
    oznacz<Znak extends PropertyKey = PropertyKey, Kierunek extends 'in' | 'out' | 'inout' = 'out'>(wartość?: Znak): PropertyKey extends Znak ? this : core.$ZodBranded<this, Znak, Kierunek>;
    dołączSprawdzenia(...sprawdzenia: (core.CheckFn<core.output<this>> | core.$ZodCheck<core.output<this>>)[]): this;
    zeSprawdzeniami(...sprawdzenia: (core.CheckFn<core.output<this>> | core.$ZodCheck<core.output<this>>)[]): this;
    klonuj(definicja?: Internals['def'], params?: { parent: boolean }): this;
    zarejestruj<R extends core.$ZodRegistry>(rejestr: R, ...meta: this extends R['_schema'] ? undefined extends R['_meta'] ? [core.$replace<R['_meta'], this>?] : [core.$replace<R['_meta'], this>] : ['Incompatible schema']): this;
    zakoduj(dane: core.output<this>, opcje?: core.ParseContext<core.$ZodIssue>): core.input<this>;
    odkoduj(dane: core.input<this>, opcje?: core.ParseContext<core.$ZodIssue>): core.output<this>;
    zakodujAsynchronicznie(dane: core.output<this>, opcje?: core.ParseContext<core.$ZodIssue>): Promise<core.input<this>>;
    odkodujAsynchronicznie(dane: core.input<this>, opcje?: core.ParseContext<core.$ZodIssue>): Promise<core.output<this>>;
    zakodujBezpiecznie(dane: core.output<this>, opcje?: core.ParseContext<core.$ZodIssue>): z.ZodSafeParseResult<core.input<this>>;
    odkodujBezpiecznie(dane: core.input<this>, opcje?: core.ParseContext<core.$ZodIssue>): z.ZodSafeParseResult<core.output<this>>;
    zakodujBezpiecznieAsynchronicznie(dane: core.output<this>, opcje?: core.ParseContext<core.$ZodIssue>): Promise<z.ZodSafeParseResult<core.input<this>>>;
    odkodujBezpiecznieAsynchronicznie(dane: core.input<this>, opcje?: core.ParseContext<core.$ZodIssue>): Promise<z.ZodSafeParseResult<core.output<this>>>;
    waliduj(dane: unknown, opcje?: core.ParseContext<core.$ZodIssue>): dane is core.input<this>;
    walidujAsynchronicznie(dane: unknown, opcje?: core.ParseContext<core.$ZodIssue>): Promise<boolean>;
    ściśleOpcjonalny(): z.ZodExactOptional<this>;
    czyDopuszczaPustkę(): boolean;
    czyOpcjonalny(): boolean;
    metadane(): core.$replace<core.GlobalMeta, this> | undefined;
    metadane(dane: core.$replace<core.GlobalMeta, this>): this;
    nadpisz(funkcja: (wartość: core.output<this>) => core.output<this>): this;
    wstępnie(wartość: core.input<this> | (() => core.input<this>)): z.ZodPrefault<this>;
  }

  interface ZodType<out Output, out Input, out Internals extends core.$ZodTypeInternals<Output, Input>> {
    /** `def` */
    readonly definicja: Internals['def'];
    /** `type` */
    readonly rodzaj: Internals['def']['type'];
    /** `description` */
    readonly opis: string | undefined;
  }

  interface ZodString {
    adresEmail: this['email'];
    dataCzasIso: this['datetime'];
    dataIso: this['date'];
    czasIso: this['time'];
    czasTrwaniaIso: this['duration'];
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
    tylkoMałe: this['lowercase'];
    tylkoWielkie: this['uppercase'];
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
    większyLubRówny: this['gte'];
    mniejszyLubRówny: this['lte'];
    skończona: this['finite'];
    bezpieczna: this['safe'];
    krok: this['step'];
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
} as const;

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
    przekształć(...a) { return this.transform(...a); },
    potok(...a) { return this.pipe(...a); },
    domyślnie(...a) { return this.default(...a); },
    przyBłędzie(...a) { return this.catch(...a); },
    tylkoDoOdczytu() { return this.readonly(); },
    opisz(...a) { return this.describe(...a); },
    sprawdź(...a) { return this.refine(...a); },
    sprawdźSzczegółowo(...a) { return this.superRefine(...a); },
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
  przelotki(klasy['_ZodString'], WŁASNE._ZodString);
  przelotki(z.ZodString, WŁASNE.ZodString);
  przelotki(z.ZodNumber, WŁASNE.ZodNumber);
  przelotki(z.ZodArray, WŁASNE.ZodArray);
  przelotki(z.ZodObject, WŁASNE.ZodObject);
  zainstalujPola();
}

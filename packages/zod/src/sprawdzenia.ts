/** Funkcje zoda, którym parametry można podać po polsku. Angielskie klucze też działają. */
import { przełóż, zKluczami, type Przełożone, type Tabela } from '@polishts/klucze';
import * as z from 'zod';
import type * as core from 'zod/v4/core';
import { CODEC, FUNKCJA, PARAMETRY, PARSOWANIE, PROBLEM, zPolamiWyniku, type PoPolsku, type WynikZoda } from './parametry.js';

type Funkcja = (...argumenty: any[]) => any;

/** Argument na pozycji `gdzie` to obiekt z kluczami z tabeli. */
const zTabelą = <F>(funkcja: F, gdzie: number, tabela: Tabela = PARAMETRY): F =>
  zKluczami(funkcja as Funkcja, { argumenty: Array.from({ length: gdzie + 1 }, (_, i) => (i === gdzie ? tabela : undefined)) }) as F;

// ——— Kontekst sprawdzeń i przekształceń ———

type NowyProblemSprawdzenia =
  | string
  | core.$ZodSuperRefineIssue
  | Przełożone<core.$ZodSuperRefineIssue, typeof PROBLEM>;

/** Argument `sprawdźSzczegółowo`, `przekształć` i `wstępniePrzetwórz` z metodą `dodajProblem`. */
export type KontekstSprawdzenia<T = unknown> = core.$RefinementCtx<T> & {
  /** `addIssue` */
  dodajProblem(problem: NowyProblemSprawdzenia): void;
};

/**
 * Dopisuje `dodajProblem` do kontekstu. Funkcja asynchroniczna zostaje asynchroniczna, bo zod
 * rozpoznaje to po jej budowie.
 */
export function zKontekstem<F extends Funkcja>(funkcja: F): F {
  const dopisz = (kontekst: any): void => {
    kontekst.dodajProblem = (problem: unknown) => kontekst.addIssue(przełóż(problem, PROBLEM));
  };
  return (funkcja.constructor.name === 'AsyncFunction'
    ? async (wartość: unknown, kontekst: unknown) => (dopisz(kontekst), funkcja(wartość, kontekst))
    : (wartość: unknown, kontekst: unknown) => (dopisz(kontekst), funkcja(wartość, kontekst))) as F;
}

// ——— Sprawdzenia dla `.check(...)` ———

type Pierwszy<F> = F extends (parametry?: infer P) => infer W ? F & ((parametry: PoPolsku<P>) => W) : F;
type Drugi<F> = F extends (wartość: infer A, parametry?: infer P) => infer W ? F & ((wartość: A, parametry: PoPolsku<P>) => W) : F;

/** `gt`. @tłumaczy gt */
export const większyNiż = zTabelą(z.gt, 1) as Drugi<typeof z.gt>;
/** `gte`. @tłumaczy gte */
export const większyLubRówny = zTabelą(z.gte, 1) as Drugi<typeof z.gte>;
/** `lt`. @tłumaczy lt */
export const mniejszyNiż = zTabelą(z.lt, 1) as Drugi<typeof z.lt>;
/** `lte`. @tłumaczy lte */
export const mniejszyLubRówny = zTabelą(z.lte, 1) as Drugi<typeof z.lte>;
/** `multipleOf`. @tłumaczy multipleOf */
export const wielokrotność = zTabelą(z.multipleOf, 1) as Drugi<typeof z.multipleOf>;
/** `maxSize`. @tłumaczy maxSize */
export const maksymalnyRozmiar = zTabelą(z.maxSize, 1) as Drugi<typeof z.maxSize>;
/** `minSize`. @tłumaczy minSize */
export const minimalnyRozmiar = zTabelą(z.minSize, 1) as Drugi<typeof z.minSize>;
/** `size`. @tłumaczy size */
export const rozmiar = zTabelą(z.size, 1) as Drugi<typeof z.size>;
/** `maxLength`. @tłumaczy maxLength */
export const maksymalnaDługość = zTabelą(z.maxLength, 1) as Drugi<typeof z.maxLength>;
/** `minLength`. @tłumaczy minLength */
export const minimalnaDługość = zTabelą(z.minLength, 1) as Drugi<typeof z.minLength>;
/** `length`. @tłumaczy length */
export const długość = zTabelą(z.length, 1) as Drugi<typeof z.length>;
/** `regex`. @tłumaczy regex */
export const wzorzec = zTabelą(z.regex, 1) as Drugi<typeof z.regex>;
/** `includes`. @tłumaczy includes */
export const zawieraTekst = zTabelą(z.includes, 1) as Drugi<typeof z.includes>;
/** `startsWith`. @tłumaczy startsWith */
export const zaczynaSięOd = zTabelą(z.startsWith, 1) as Drugi<typeof z.startsWith>;
/** `endsWith`. @tłumaczy endsWith */
export const kończySięNa = zTabelą(z.endsWith, 1) as Drugi<typeof z.endsWith>;
/** `mime`. @tłumaczy mime */
export const typMime = zTabelą(z.mime, 1) as Drugi<typeof z.mime>;
/** `positive`. @tłumaczy positive */
export const dodatnia = zTabelą(z.positive, 0) as Pierwszy<typeof z.positive>;
/** `negative`. @tłumaczy negative */
export const ujemna = zTabelą(z.negative, 0) as Pierwszy<typeof z.negative>;
/** `nonpositive`. @tłumaczy nonpositive */
export const niedodatnia = zTabelą(z.nonpositive, 0) as Pierwszy<typeof z.nonpositive>;
/** `nonnegative`. @tłumaczy nonnegative */
export const nieujemna = zTabelą(z.nonnegative, 0) as Pierwszy<typeof z.nonnegative>;
/** `lowercase`. @tłumaczy lowercase */
export const tylkoMałe = zTabelą(z.lowercase, 0) as Pierwszy<typeof z.lowercase>;
/** `uppercase`. @tłumaczy uppercase */
export const tylkoWielkie = zTabelą(z.uppercase, 0) as Pierwszy<typeof z.uppercase>;

type Typ = core.SomeType;

/** `property`. @tłumaczy property */
export const właściwość = zTabelą(z.property, 2) as typeof z.property &
  (<K extends string, T extends core.$ZodType>(pole: K, schemat: T, parametry: PoPolsku<core.$ZodCheckPropertyParams>) => ReturnType<typeof z.property<K, T>>);

/** `properties`. @tłumaczy properties */
export const właściwości = zTabelą(z.properties, 1) as typeof z.properties &
  (<S extends core.$ZodShape>(kształt: S, parametry: PoPolsku<core.$ZodCheckPropertiesParams>) => ReturnType<typeof z.properties<S>>);

/** `refine`. @tłumaczy refine */
export const sprawdźWarunek = zTabelą(z.refine, 1) as typeof z.refine &
  (<T>(warunek: (wartość: NoInfer<T>) => unknown, parametry: PoPolsku<core.$ZodCustomParams>) => core.$ZodCheck<T>);

/** `superRefine`. @tłumaczy superRefine */
export const sprawdźSzczegółowo = ((funkcja: Funkcja, parametry?: object) =>
  z.superRefine(zKontekstem(funkcja), przełóż(parametry, PARAMETRY))) as <T>(
  funkcja: (wartość: T, kontekst: KontekstSprawdzenia<T>) => void | Promise<void>,
  parametry?: PoPolsku<core.$ZodSuperRefineParams>,
) => core.$ZodCheck<T>;

/** `preprocess`. @tłumaczy preprocess */
export const wstępniePrzetwórz = ((funkcja: Funkcja, schemat: core.SomeType) => z.preprocess(zKontekstem(funkcja), schemat)) as <A, U extends Typ, B = unknown>(
  funkcja: (wartość: B, kontekst: KontekstSprawdzenia) => A,
  schemat: U,
) => z.ZodPreprocess<U>;

/** `nonoptional`. @tłumaczy nonoptional */
export const wymagany = zTabelą(z.nonoptional, 1) as typeof z.nonoptional &
  (<T extends Typ>(schemat: T, parametry: PoPolsku<core.$ZodNonOptionalParams>) => z.ZodNonOptional<T>);

/** `stringFormat`. @tłumaczy stringFormat */
export const formatCiągu = zTabelą(z.stringFormat, 2) as typeof z.stringFormat &
  (<F extends string>(format: F, warunek: ((wartość: string) => unknown) | RegExp, parametry: PoPolsku<core.$ZodStringFormatParams>) => z.ZodCustomStringFormat<F>);

/** `codec`. @tłumaczy codec */
export const kodek = zTabelą(z.codec, 2, CODEC) as typeof z.codec &
  (<const A extends Typ, B extends Typ>(wejście: A, wyjście: B, parametry: {
    odkoduj: (wartość: core.output<A>, kontekst: core.ParsePayload<core.output<A>>) => core.util.MaybeAsync<core.input<B>>;
    zakoduj: (wartość: core.input<B>, kontekst: core.ParsePayload<core.input<B>>) => core.util.MaybeAsync<core.output<A>>;
  }) => z.ZodCodec<A, B>);

/** `function`. @tłumaczy function */
export const funkcjaSchematu = zTabelą(z.function, 0, FUNKCJA) as typeof z.function &
  (<const A extends core.$ZodFunctionIn, W extends core.$ZodFunctionOut>(parametry: { wejście: A; wyjście: W }) => z.ZodFunction<A, W>);

/** `clone`. @tłumaczy clone */
export const klonujSchemat = zTabelą(z.clone, 2) as typeof z.clone &
  (<T extends core.$ZodType>(schemat: T, definicja: T['_zod']['def'] | undefined, parametry: PoPolsku<{ parent: boolean }>) => T);

// ——— Parsowanie funkcjami ———

type Kontekst = PoPolsku<core.ParseContext<core.$ZodIssue>, typeof PARSOWANIE>;
const zParsowaniem = <F>(funkcja: F): F => zTabelą(funkcja, 2, PARSOWANIE);
/** Jak `zParsowaniem`; wynik ma też pola `sukces`, `dane` i `błąd`. */
const zPolamiPoParsowaniu = <F>(funkcja: F): F => {
  const parsuj = zParsowaniem(funkcja) as unknown as (...argumenty: unknown[]) => unknown;
  return ((...argumenty: unknown[]) => zPolamiWyniku(parsuj(...argumenty))) as F;
};

/** `safeParse`. @tłumaczy safeParse */
export const parsujSchematemBezpiecznie: (<T extends core.$ZodType>(schemat: T, dane: unknown, opcje?: Kontekst) => WynikZoda<core.output<T>>) & typeof z.safeParse = zPolamiPoParsowaniu(z.safeParse) as any;
/** `safeParseAsync`. @tłumaczy safeParseAsync */
export const parsujSchematemBezpiecznieAsynchronicznie: (<T extends core.$ZodType>(schemat: T, dane: unknown, opcje?: Kontekst) => Promise<WynikZoda<core.output<T>>>) & typeof z.safeParseAsync = zPolamiPoParsowaniu(z.safeParseAsync) as any;
/** `encode`. @tłumaczy encode */
export const zakoduj: typeof z.encode &
  (<T extends core.$ZodType>(schemat: T, dane: core.output<T>, opcje: Kontekst) => core.input<T>) = zParsowaniem(z.encode) as any;
/** `encodeAsync`. @tłumaczy encodeAsync */
export const zakodujAsynchronicznie: typeof z.encodeAsync &
  (<T extends core.$ZodType>(schemat: T, dane: core.output<T>, opcje: Kontekst) => Promise<core.input<T>>) = zParsowaniem(z.encodeAsync) as any;
/** `decode`. @tłumaczy decode */
export const odkoduj: typeof z.decode &
  (<T extends core.$ZodType>(schemat: T, dane: core.input<T>, opcje: Kontekst) => core.output<T>) = zParsowaniem(z.decode) as any;
/** `decodeAsync`. @tłumaczy decodeAsync */
export const odkodujAsynchronicznie: typeof z.decodeAsync &
  (<T extends core.$ZodType>(schemat: T, dane: core.input<T>, opcje: Kontekst) => Promise<core.output<T>>) = zParsowaniem(z.decodeAsync) as any;
/** `safeEncode`. @tłumaczy safeEncode */
export const zakodujBezpiecznie: (<T extends core.$ZodType>(schemat: T, dane: core.output<T>, opcje?: Kontekst) => WynikZoda<core.input<T>>) & typeof z.safeEncode = zPolamiPoParsowaniu(z.safeEncode) as any;
/** `safeEncodeAsync`. @tłumaczy safeEncodeAsync */
export const zakodujBezpiecznieAsynchronicznie: (<T extends core.$ZodType>(schemat: T, dane: core.output<T>, opcje?: Kontekst) => Promise<WynikZoda<core.input<T>>>) & typeof z.safeEncodeAsync = zPolamiPoParsowaniu(z.safeEncodeAsync) as any;
/** `safeDecode`. @tłumaczy safeDecode */
export const odkodujBezpiecznie: (<T extends core.$ZodType>(schemat: T, dane: core.input<T>, opcje?: Kontekst) => WynikZoda<core.output<T>>) & typeof z.safeDecode = zPolamiPoParsowaniu(z.safeDecode) as any;
/** `safeDecodeAsync`. @tłumaczy safeDecodeAsync */
export const odkodujBezpiecznieAsynchronicznie: (<T extends core.$ZodType>(schemat: T, dane: core.input<T>, opcje?: Kontekst) => Promise<WynikZoda<core.output<T>>>) & typeof z.safeDecodeAsync = zPolamiPoParsowaniu(z.safeDecodeAsync) as any;
/** `validate`. @tłumaczy validate */
export const waliduj: typeof z.validate &
  (<T extends core.$ZodType>(schemat: T, dane: unknown, opcje: Kontekst) => dane is core.input<T>) = zParsowaniem(z.validate) as any;
/** `validateAsync`. @tłumaczy validateAsync */
export const walidujAsynchronicznie: typeof z.validateAsync &
  (<T extends core.$ZodType>(schemat: T, dane: unknown, opcje: Kontekst) => Promise<boolean>) = zParsowaniem(z.validateAsync) as any;

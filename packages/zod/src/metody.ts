/**
 * Polish methods on zod's own schema classes. zod copies `Klasa.prototype` onto every
 * schema it creates, so schemas built with `z.*` and after chaining get them too.
 */
import * as z from 'zod';
import { polskieOpcje } from './bledy.js';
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
  }

  interface _ZodDate<T extends core.$ZodDateInternals> {
    minimum(data: number | Date, params?: Parametry<core.$ZodCheckGreaterThanParams>): this;
    maksimum(data: number | Date, params?: Parametry<core.$ZodCheckLessThanParams>): this;
  }

  interface ZodArray<T extends core.SomeType> {
    minimum(ile: number, params?: Parametry<core.$ZodCheckMinLengthParams>): this;
    maksimum(ile: number, params?: Parametry<core.$ZodCheckMaxLengthParams>): this;
    długość(ile: number, params?: Parametry<core.$ZodCheckLengthEqualsParams>): this;
    niepusty(params?: Parametry<core.$ZodCheckMinLengthParams>): this;
  }

  interface ZodObject<
    /** @ts-ignore Cast variance */
    out Shape extends core.$ZodShape,
    out Config extends core.$ZodObjectConfig,
  > {
    rozszerz<U extends core.$ZodLooseShape>(kształt: U): z.ZodObject<core.util.Extend<Shape, core.util.Writeable<U>>, Config>;
    wybierz<M extends core.util.Mask<keyof Shape>>(maska: M & Record<Exclude<keyof M, keyof Shape>, never>): z.ZodObject<core.util.Flatten<Pick<Shape, Extract<keyof Shape, keyof M>>>, Config>;
    pomiń<M extends core.util.Mask<keyof Shape>>(maska: M & Record<Exclude<keyof M, keyof Shape>, never>): z.ZodObject<core.util.Flatten<Omit<Shape, Extract<keyof Shape, keyof M>>>, Config>;
    częściowy(): z.ZodObject<{ -readonly [k in keyof Shape]: z.ZodOptional<Shape[k]> }, Config>;
    częściowy<M extends core.util.Mask<keyof Shape>>(maska: M & Record<Exclude<keyof M, keyof Shape>, never>): z.ZodObject<{ -readonly [k in keyof Shape]: k extends keyof M ? z.ZodOptional<Shape[k]> : Shape[k] }, Config>;
    wszystkieWymagane(): z.ZodObject<{ -readonly [k in keyof Shape]: z.ZodNonOptional<Shape[k]> }, Config>;
    ścisły(): z.ZodObject<Shape, core.$strict>;
    luźny(): z.ZodObject<Shape, core.$loose>;
    klucze(): z.ZodEnum<core.util.ToEnum<keyof Shape & string>>;
  }
}

type Cel = any;

const wynik = (w: z.ZodSafeParseResult<unknown>): Wynik<unknown> =>
  w.success ? { sukces: true, dane: w.data } : { sukces: false, błąd: w.error };

/** Adds methods to a zod class; each one calls the English method on the schema itself. */
function dodajMetody(klasa: unknown, metody: Record<string, (this: Cel, ...argumenty: any[]) => unknown>): void {
  Object.assign((klasa as { prototype: object }).prototype, metody);
}

let zainstalowane = false;

export function zainstalujMetody(): void {
  if (zainstalowane) return;
  zainstalowane = true;
  const klasy = z as unknown as Record<string, unknown>;

  dodajMetody(z.ZodType, {
    parsuj(dane, opcje) { return this.parse(dane, polskieOpcje(opcje)); },
    parsujBezpiecznie(dane, opcje) { return wynik(this.safeParse(dane, polskieOpcje(opcje))); },
    parsujAsynchronicznie(dane, opcje) { return this.parseAsync(dane, polskieOpcje(opcje)); },
    parsujBezpiecznieAsynchronicznie(dane, opcje) { return this.safeParseAsync(dane, polskieOpcje(opcje)).then(wynik); },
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
}

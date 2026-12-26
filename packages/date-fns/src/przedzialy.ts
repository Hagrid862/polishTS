/**
 * Funkcje, które przyjmują przedziały, wartości daty albo opcje: polskie i angielskie nazwy kluczy.
 */
import { spolszcz } from '@polishts/klucze';
import * as d from 'date-fns';
import { KLUCZE_DATY, KLUCZE_PRZEDZIAŁU, przełóż, type Opcje } from './klucze.js';

type Data = d.DateArg<Date> & {};

/** `Interval` z polskimi nazwami pól. */
export interface PrzedziałPoPolsku<P extends Data = Data, K extends Data = Data> {
  początek: P;
  koniec: K;
}
export type DowolnyPrzedział = d.Interval | PrzedziałPoPolsku;
/** Przedział w zapisie angielskim, żeby typ wyniku liczył się jak w date-fns. */
export type JakoInterval<I> = I extends PrzedziałPoPolsku<infer P, infer K> ? d.Interval<P, K> : I extends d.Interval ? I : never;

/** Wartości dla `ustaw`: `{ rok, miesiąc, dzień, … }` albo `{ year, month, date, … }`. */
/** @tłumaczy DateValues */
export type WartościDaty = d.DateValues & {
  [N in keyof typeof KLUCZE_DATY]?: number;
};

export const poAngielsku = <I extends DowolnyPrzedział>(przedział: I): JakoInterval<I> =>
  przełóż(przedział, KLUCZE_PRZEDZIAŁU) as unknown as JakoInterval<I>;

/** `interval`; wynik można czytać jako `.początek` albo `.start`. @tłumaczy interval */
export function przedział<P extends Data, K extends Data, O extends Opcje<d.IntervalOptions> | undefined = undefined>(
  początek: P, koniec: K, opcje?: O,
): d.IntervalResult<P, K, O> & { readonly początek: d.IntervalResult<P, K, O>['start']; readonly koniec: d.IntervalResult<P, K, O>['end'] } {
  return spolszcz(d.interval(początek, koniec, przełóż(opcje)), KLUCZE_PRZEDZIAŁU) as never;
}

export function czyWPrzedziale(data: Data, przedział: DowolnyPrzedział, opcje?: Opcje<d.IsWithinIntervalOptions>): boolean {
  return d.isWithinInterval(data, poAngielsku(przedział), przełóż(opcje));
}

export function czyPrzedziałySięPokrywają(pierwszy: DowolnyPrzedział, drugi: DowolnyPrzedział, opcje?: Opcje<d.AreIntervalsOverlappingOptions>): boolean {
  return d.areIntervalsOverlapping(poAngielsku(pierwszy), poAngielsku(drugi), przełóż(opcje));
}

export function pobierzWspólneDniPrzedziałów(pierwszy: DowolnyPrzedział, drugi: DowolnyPrzedział): number {
  return d.getOverlappingDaysInIntervals(poAngielsku(pierwszy), poAngielsku(drugi));
}

export function ogranicz<D extends Data, I extends DowolnyPrzedział, O extends Opcje<d.ClampOptions> | undefined = undefined>(
  data: D, przedział: I, opcje?: O,
): d.ClampResult<D, JakoInterval<I>, O> {
  return d.clamp(data, poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdaMinutaPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachMinuteOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachMinuteOfIntervalResult<JakoInterval<I>, O> {
  return d.eachMinuteOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdaGodzinaPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachHourOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachHourOfIntervalResult<JakoInterval<I>, O> {
  return d.eachHourOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdyDzieńPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachDayOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachDayOfIntervalResult<JakoInterval<I>, O> {
  return d.eachDayOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdyWeekendPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachWeekendOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachWeekendOfIntervalResult<JakoInterval<I>, O> {
  return d.eachWeekendOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdyMiesiącPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachMonthOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachMonthOfIntervalResult<JakoInterval<I>, O> {
  return d.eachMonthOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdyKwartałPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachQuarterOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachQuarterOfIntervalResult<JakoInterval<I>, O> {
  return d.eachQuarterOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

export function każdyRokPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachYearOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachYearOfIntervalResult<JakoInterval<I>, O> {
  return d.eachYearOfInterval(poAngielsku(przedział), przełóż(opcje)) as never;
}

/** `set`: `ustaw(data, { rok: 2026, miesiąc: 0, dzień: 5 })`. Miesiące liczone są od zera. */
export function ustaw<D extends Date, W extends Date = D>(data: d.DateArg<D>, wartości: WartościDaty, opcje?: Opcje<d.SetOptions<W>>): W {
  return d.set<D, W>(data, przełóż(wartości, KLUCZE_DATY), przełóż(opcje));
}

export function formatujRfc3339(data: Data, opcje?: Opcje<d.FormatRFC3339Options>): string {
  return d.formatRFC3339(data, przełóż(opcje));
}

type OpcjeJęzykaIntl = Opcje<d.IntlFormatLocaleOptions> | { lokalizacja: d.IntlFormatLocaleOptions['locale'] };

/** `intlFormat`: opcje formatu to zwykłe `Intl.DateTimeFormatOptions`, a język można podać jako `lokalizacja`. */
export function formatujIntl(data: Data, opcjeJęzyka?: OpcjeJęzykaIntl): string;
export function formatujIntl(data: Data, opcjeFormatu: d.IntlFormatFormatOptions, opcjeJęzyka?: OpcjeJęzykaIntl): string;
export function formatujIntl(data: Data, ...opcje: (object | undefined)[]): string {
  return (d.intlFormat as (...argumenty: unknown[]) => string)(data, ...opcje.map((o) => przełóż(o)));
}

export function ustawOpcjeDomyślne(opcje: Opcje<Parameters<typeof d.setDefaultOptions>[0]>): void {
  d.setDefaultOptions(przełóż(opcje));
}

import * as d from 'date-fns';
import { pl } from 'date-fns/locale/pl';
import { KLUCZE_CZASU, przełóż, zPolskimiPolami, type CzasTrwania, type Opcje } from './klucze.js';
import { poAngielsku, type DowolnyPrzedział, type JakoInterval } from './przedzialy.js';

let włączona = true;

/**
 * Ustawia globalnie polską lokalizację (także dla bezpośrednich importów z `date-fns`): polskie
 * nazwy miesięcy i tydzień od poniedziałku. Pozostałe opcje domyślne zostają. Robi to sam import paczki.
 */
export function ustawPolskąLokalizację(): void {
  włączona = true;
  d.setDefaultOptions({ locale: pl });
}

/** Cofa polską lokalizację: polskie funkcje używają wtedy tylko ustawień aplikacji. */
export function wyłączPolskąLokalizację(): void {
  włączona = false;
  if (d.getDefaultOptions().locale === pl) d.setDefaultOptions({ locale: undefined! });
}

// Import włącza polski, chyba że aplikacja wcześniej ustawiła własną lokalizację.
if (!d.getDefaultOptions().locale) d.setDefaultOptions({ locale: pl });

// Jawne opcje wywołania i ustawienia domyślne aplikacji mają pierwszeństwo.
// date-fns sprawdza options.locale przed globalnymi ustawieniami tygodnia, więc je też przekazujemy.
function lokalnie<T extends { locale?: unknown }>(podaneOpcje?: T) {
  const opcje = przełóż(podaneOpcje);
  if (!włączona) return opcje;
  const domyślne = d.getDefaultOptions();
  if (opcje?.locale || domyślne.locale) return opcje;
  // Jawne `undefined` nie może przesłaniać ustawień tygodnia aplikacji.
  const podane = Object.fromEntries(Object.entries(opcje ?? {}).filter(([, v]) => v !== undefined));
  return { ...domyślne, ...podane, locale: pl } as unknown as T;
}

type Data = Date | number | string;

export const formatuj = (data: Data, wzorzec: string, opcje?: Opcje<d.FormatOptions>): string => d.format(data, wzorzec, lokalnie(opcje));
export const opiszOdstęp = (data: Data, baza: Data, opcje?: Opcje<d.FormatDistanceOptions>): string => d.formatDistance(data, baza, lokalnie(opcje));
export const opiszOdstępŚciśle = (data: Data, baza: Data, opcje?: Opcje<d.FormatDistanceStrictOptions>): string => d.formatDistanceStrict(data, baza, lokalnie(opcje));
export const opiszOdstępOdTeraz = (data: Data, opcje?: Opcje<d.FormatDistanceToNowOptions>): string => d.formatDistanceToNow(data, lokalnie(opcje));
export const opiszOdstępOdTerazŚciśle = (data: Data, opcje?: Opcje<d.FormatDistanceToNowStrictOptions>): string => d.formatDistanceToNowStrict(data, lokalnie(opcje));
export const formatujWzględnie = (data: Data, baza: Data, opcje?: Opcje<d.FormatRelativeOptions>): string => d.formatRelative(data, baza, lokalnie(opcje));
export const formatujCzasTrwania = (czas: CzasTrwania, opcje?: Opcje<d.FormatDurationOptions>): string => d.formatDuration(przełóż(czas, KLUCZE_CZASU), lokalnie(opcje));
export const formatujIso = (data: Data, opcje?: Opcje<d.FormatISOOptions>): string => d.formatISO(data, przełóż(opcje));
export const parsuj = <D extends Date = Date>(tekst: string, wzorzec: string, baza: D | number | string, opcje?: Opcje<d.ParseOptions>): D => d.parse(tekst, wzorzec, baza, lokalnie(opcje)) as D;
export const parsujIso = (tekst: string, opcje?: Opcje<d.ParseISOOptions>): Date => d.parseISO(tekst, przełóż(opcje));
export const czyPasujeDoWzorca = (tekst: string, wzorzec: string, opcje?: Opcje<d.IsMatchOptions>): boolean => d.isMatch(tekst, wzorzec, lokalnie(opcje));
export const początekTygodnia = <D extends Date>(data: D | number | string, opcje?: Opcje<d.StartOfWeekOptions>): D => d.startOfWeek(data, lokalnie(opcje)) as D;
export const koniecTygodnia = <D extends Date>(data: D | number | string, opcje?: Opcje<d.EndOfWeekOptions>): D => d.endOfWeek(data, lokalnie(opcje)) as D;
export const czyTenSamTydzień = (data: Data, druga: Data, opcje?: Opcje<d.IsSameWeekOptions>): boolean => d.isSameWeek(data, druga, lokalnie(opcje));
export const czyWTymTygodniu = (data: Data, opcje?: Opcje<d.IsThisWeekOptions>): boolean => d.isThisWeek(data, lokalnie(opcje));
export const pobierzTydzień = (data: Data, opcje?: Opcje<d.GetWeekOptions>): number => d.getWeek(data, lokalnie(opcje));
export const ustawDzieńTygodnia = <D extends Date>(data: D | number | string, dzień: number, opcje?: Opcje<d.SetDayOptions>): D => d.setDay(data, dzień, lokalnie(opcje)) as D;

export const dodaj = <D extends Date>(data: D | number | string, czas: CzasTrwania, opcje?: Opcje<d.AddOptions>): D => d.add(data, przełóż(czas, KLUCZE_CZASU), przełóż(opcje)) as D;
export const odejmij = <D extends Date>(data: D | number | string, czas: CzasTrwania, opcje?: Opcje<d.SubOptions>): D => d.sub(data, przełóż(czas, KLUCZE_CZASU), przełóż(opcje)) as D;
export const wMilisekundach = (czas: CzasTrwania): number => d.milliseconds(przełóż(czas, KLUCZE_CZASU));
/** @tłumaczy intervalToDuration */
/** `intervalToDuration`; wynik można czytać jako `.dni` albo `.days`. */
export const przedziałNaCzasTrwania = (przedział: DowolnyPrzedział, opcje?: Opcje<d.IntervalToDurationOptions>) => zPolskimiPolami(d.intervalToDuration(poAngielsku(przedział), przełóż(opcje)));

export function każdyTydzieńPrzedziału<I extends DowolnyPrzedział, O extends Opcje<d.EachWeekOfIntervalOptions> | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachWeekOfIntervalResult<JakoInterval<I>, O> {
  return d.eachWeekOfInterval(poAngielsku(przedział), lokalnie(opcje as d.EachWeekOfIntervalOptions | undefined)) as never;
}

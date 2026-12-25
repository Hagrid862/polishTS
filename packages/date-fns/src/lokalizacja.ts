import * as d from 'date-fns';
import { pl } from 'date-fns/locale/pl';

/**
 * Sets the Polish locale globally (also for direct `date-fns` imports): Polish month names,
 * weeks starting on Monday. Other default options are kept.
 */
export function ustawPolskąLokalizację(): void {
  d.setDefaultOptions({ locale: pl });
}

// A caller's explicit options and the application's defaults take precedence.
// date-fns checks options.locale before global week settings, so forward those too.
function lokalnie<T extends { locale?: unknown }>(opcje?: T) {
  const domyślne = d.getDefaultOptions();
  if (opcje?.locale || domyślne.locale) return opcje;
  // An explicit `undefined` must not hide the application's week settings.
  const podane = Object.fromEntries(Object.entries(opcje ?? {}).filter(([, v]) => v !== undefined));
  return { ...domyślne, ...podane, locale: pl } as unknown as T;
}

export const formatuj: typeof d.format = (data, wzorzec, opcje) => d.format(data, wzorzec, lokalnie(opcje));
export const opiszOdstęp: typeof d.formatDistance = (data, baza, opcje) => d.formatDistance(data, baza, lokalnie(opcje));
export const opiszOdstępŚciśle: typeof d.formatDistanceStrict = (data, baza, opcje) => d.formatDistanceStrict(data, baza, lokalnie(opcje));
export const opiszOdstępOdTeraz: typeof d.formatDistanceToNow = (data, opcje) => d.formatDistanceToNow(data, lokalnie(opcje));
export const opiszOdstępOdTerazŚciśle: typeof d.formatDistanceToNowStrict = (data, opcje) => d.formatDistanceToNowStrict(data, lokalnie(opcje));
export const formatujWzględnie: typeof d.formatRelative = (data, baza, opcje) => d.formatRelative(data, baza, lokalnie(opcje));
export const formatujCzasTrwania: typeof d.formatDuration = (czas, opcje) => d.formatDuration(czas, lokalnie(opcje));
export const parsuj: typeof d.parse = (tekst, wzorzec, baza, opcje) => d.parse(tekst, wzorzec, baza, lokalnie(opcje));
export const czyPasujeDoWzorca: typeof d.isMatch = (tekst, wzorzec, opcje) => d.isMatch(tekst, wzorzec, lokalnie(opcje));
export const początekTygodnia: typeof d.startOfWeek = (data, opcje) => d.startOfWeek(data, lokalnie(opcje));
export const koniecTygodnia: typeof d.endOfWeek = (data, opcje) => d.endOfWeek(data, lokalnie(opcje));
export const czyTenSamTydzień: typeof d.isSameWeek = (data, druga, opcje) => d.isSameWeek(data, druga, lokalnie(opcje));
export const czyWTymTygodniu: typeof d.isThisWeek = (data, opcje) => d.isThisWeek(data, lokalnie(opcje));
export const pobierzTydzień: typeof d.getWeek = (data, opcje) => d.getWeek(data, lokalnie(opcje));
export const ustawDzieńTygodnia: typeof d.setDay = (data, dzień, opcje) => d.setDay(data, dzień, lokalnie(opcje));

export function każdyTydzieńPrzedziału<I extends d.Interval, O extends d.EachWeekOfIntervalOptions | undefined = undefined>(
  przedział: I, opcje?: O,
): d.EachWeekOfIntervalResult<I, O>;
export function każdyTydzieńPrzedziału(przedział: d.Interval, opcje?: d.EachWeekOfIntervalOptions) {
  return d.eachWeekOfInterval(przedział, lokalnie(opcje));
}

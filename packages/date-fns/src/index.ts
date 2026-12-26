/** date-fns z polskimi nazwami. Import włącza polską lokalizację (`wyłączPolskąLokalizację` ją cofa). */
import * as d from 'date-fns';
import { zOpcjami } from './klucze.js';
// Opakowania, których licznik nazw nie odczyta ze składni:
// @tłumaczy intlFormat setDefaultOptions
// @tłumaczy formatISO9075 parseJSON fromUnixTime addMilliseconds addSeconds addMinutes
// @tłumaczy addHours addDays addBusinessDays addWeeks addMonths addQuarters
// @tłumaczy addYears subMilliseconds subSeconds subMinutes subHours subDays
// @tłumaczy subBusinessDays subWeeks subMonths subQuarters subYears differenceInSeconds
// @tłumaczy differenceInMinutes differenceInHours differenceInDays differenceInCalendarDays differenceInBusinessDays differenceInWeeks
// @tłumaczy differenceInMonths differenceInCalendarMonths differenceInQuarters differenceInYears startOfSecond startOfMinute
// @tłumaczy startOfHour startOfDay startOfMonth startOfQuarter startOfYear startOfToday
// @tłumaczy endOfSecond endOfMinute endOfHour endOfDay endOfMonth endOfQuarter
// @tłumaczy endOfYear endOfToday lastDayOfMonth min max closestTo
// @tłumaczy isSameHour isSameDay isSameMonth isSameQuarter isSameYear isToday
// @tłumaczy isTomorrow isYesterday isThisMonth isThisYear isWeekend isLeapYear
// @tłumaczy isFirstDayOfMonth isLastDayOfMonth isMonday isTuesday isWednesday isThursday
// @tłumaczy isFriday isSaturday isSunday getMinutes getHours getDate
// @tłumaczy getDay getISODay getDayOfYear getISOWeek getMonth getQuarter
// @tłumaczy getYear getDaysInMonth getDaysInYear setMilliseconds setSeconds setMinutes
// @tłumaczy setHours setDate setMonth setQuarter setYear nextDay
// @tłumaczy nextMonday nextFriday nextSaturday nextSunday previousDay previousMonday
// @tłumaczy previousFriday
export {
  formatuj,
  opiszOdstęp,
  opiszOdstępŚciśle,
  opiszOdstępOdTeraz,
  opiszOdstępOdTerazŚciśle,
  formatujWzględnie,
  formatujCzasTrwania,
  parsuj,
  czyPasujeDoWzorca,
  początekTygodnia,
  koniecTygodnia,
  czyTenSamTydzień,
  czyWTymTygodniu,
  pobierzTydzień,
  ustawDzieńTygodnia,
  każdyTydzieńPrzedziału,
  formatujIso,
  parsujIso,
  dodaj,
  odejmij,
  przedziałNaCzasTrwania,
} from './lokalizacja.js';
export { ustawPolskąLokalizację, wyłączPolskąLokalizację, wMilisekundach } from './lokalizacja.js';
export { KLUCZE_CZASU, KLUCZE_OPCJI, KLUCZE_PRZEDZIAŁU, KLUCZE_DATY, type Opcje } from './klucze.js';
export { pl as polskaLokalizacja } from 'date-fns/locale/pl';

// Formatowanie i parsowanie
export {
  lightFormat as formatujProsto,
  formatRFC7231 as formatujRfc7231,
  formatISODuration as formatujCzasTrwaniaIso,
  toDate as naDatę,
  getUnixTime as pobierzCzasUniksa,
  getTime as pobierzZnacznikCzasu,
} from 'date-fns';
export const formatujIso9075 = /* @__PURE__ */ zOpcjami(d.formatISO9075);
export const parsujJson = /* @__PURE__ */ zOpcjami(d.parseJSON);
export const zCzasuUniksa = /* @__PURE__ */ zOpcjami(d.fromUnixTime);

// Dodawanie i odejmowanie
export const dodajMilisekundy = /* @__PURE__ */ zOpcjami(d.addMilliseconds);
export const dodajSekundy = /* @__PURE__ */ zOpcjami(d.addSeconds);
export const dodajMinuty = /* @__PURE__ */ zOpcjami(d.addMinutes);
export const dodajGodziny = /* @__PURE__ */ zOpcjami(d.addHours);
export const dodajDni = /* @__PURE__ */ zOpcjami(d.addDays);
export const dodajDniRobocze = /* @__PURE__ */ zOpcjami(d.addBusinessDays);
export const dodajTygodnie = /* @__PURE__ */ zOpcjami(d.addWeeks);
export const dodajMiesiące = /* @__PURE__ */ zOpcjami(d.addMonths);
export const dodajKwartały = /* @__PURE__ */ zOpcjami(d.addQuarters);
export const dodajLata = /* @__PURE__ */ zOpcjami(d.addYears);
export const odejmijMilisekundy = /* @__PURE__ */ zOpcjami(d.subMilliseconds);
export const odejmijSekundy = /* @__PURE__ */ zOpcjami(d.subSeconds);
export const odejmijMinuty = /* @__PURE__ */ zOpcjami(d.subMinutes);
export const odejmijGodziny = /* @__PURE__ */ zOpcjami(d.subHours);
export const odejmijDni = /* @__PURE__ */ zOpcjami(d.subDays);
export const odejmijDniRobocze = /* @__PURE__ */ zOpcjami(d.subBusinessDays);
export const odejmijTygodnie = /* @__PURE__ */ zOpcjami(d.subWeeks);
export const odejmijMiesiące = /* @__PURE__ */ zOpcjami(d.subMonths);
export const odejmijKwartały = /* @__PURE__ */ zOpcjami(d.subQuarters);
export const odejmijLata = /* @__PURE__ */ zOpcjami(d.subYears);

// Różnice
export {
  differenceInMilliseconds as różnicaWMilisekundach,
} from 'date-fns';
export const różnicaWSekundach = /* @__PURE__ */ zOpcjami(d.differenceInSeconds);
export const różnicaWMinutach = /* @__PURE__ */ zOpcjami(d.differenceInMinutes);
export const różnicaWGodzinach = /* @__PURE__ */ zOpcjami(d.differenceInHours);
export const różnicaWDniach = /* @__PURE__ */ zOpcjami(d.differenceInDays);
export const różnicaWDniachKalendarzowych = /* @__PURE__ */ zOpcjami(d.differenceInCalendarDays);
export const różnicaWDniachRoboczych = /* @__PURE__ */ zOpcjami(d.differenceInBusinessDays);
export const różnicaWTygodniach = /* @__PURE__ */ zOpcjami(d.differenceInWeeks);
export const różnicaWMiesiącach = /* @__PURE__ */ zOpcjami(d.differenceInMonths);
export const różnicaWMiesiącachKalendarzowych = /* @__PURE__ */ zOpcjami(d.differenceInCalendarMonths);
export const różnicaWKwartałach = /* @__PURE__ */ zOpcjami(d.differenceInQuarters);
export const różnicaWLatach = /* @__PURE__ */ zOpcjami(d.differenceInYears);

// Początki i końce
export const początekSekundy = /* @__PURE__ */ zOpcjami(d.startOfSecond);
export const początekMinuty = /* @__PURE__ */ zOpcjami(d.startOfMinute);
export const początekGodziny = /* @__PURE__ */ zOpcjami(d.startOfHour);
export const początekDnia = /* @__PURE__ */ zOpcjami(d.startOfDay);
export const początekMiesiąca = /* @__PURE__ */ zOpcjami(d.startOfMonth);
export const początekKwartału = /* @__PURE__ */ zOpcjami(d.startOfQuarter);
export const początekRoku = /* @__PURE__ */ zOpcjami(d.startOfYear);
export const początekDzisiaj = /* @__PURE__ */ zOpcjami(d.startOfToday);
export const koniecSekundy = /* @__PURE__ */ zOpcjami(d.endOfSecond);
export const koniecMinuty = /* @__PURE__ */ zOpcjami(d.endOfMinute);
export const koniecGodziny = /* @__PURE__ */ zOpcjami(d.endOfHour);
export const koniecDnia = /* @__PURE__ */ zOpcjami(d.endOfDay);
export const koniecMiesiąca = /* @__PURE__ */ zOpcjami(d.endOfMonth);
export const koniecKwartału = /* @__PURE__ */ zOpcjami(d.endOfQuarter);
export const koniecRoku = /* @__PURE__ */ zOpcjami(d.endOfYear);
export const koniecDzisiaj = /* @__PURE__ */ zOpcjami(d.endOfToday);
export const ostatniDzieńMiesiąca = /* @__PURE__ */ zOpcjami(d.lastDayOfMonth);

// Porównania
export {
  isAfter as czyPo,
  isBefore as czyPrzed,
  isEqual as czyRówne,
  compareAsc as porównajRosnąco,
  compareDesc as porównajMalejąco,
  closestIndexTo as indeksNajbliższej,
  isSameSecond as czyTaSamaSekunda,
  isSameMinute as czyTaSamaMinuta,
} from 'date-fns';
export const minimum = /* @__PURE__ */ zOpcjami(d.min);
export const maksimum = /* @__PURE__ */ zOpcjami(d.max);
export const najbliższa = /* @__PURE__ */ zOpcjami(d.closestTo);
export const czyTaSamaGodzina = /* @__PURE__ */ zOpcjami(d.isSameHour);
export const czyTenSamDzień = /* @__PURE__ */ zOpcjami(d.isSameDay);
export const czyTenSamMiesiąc = /* @__PURE__ */ zOpcjami(d.isSameMonth);
export const czyTenSamKwartał = /* @__PURE__ */ zOpcjami(d.isSameQuarter);
export const czyTenSamRok = /* @__PURE__ */ zOpcjami(d.isSameYear);

// Pytania o datę
export {
  isValid as czyPoprawna,
  isDate as czyData,
  isExists as czyIstnieje,
  isPast as czyWPrzeszłości,
  isFuture as czyWPrzyszłości,
} from 'date-fns';
export const czyDzisiaj = /* @__PURE__ */ zOpcjami(d.isToday);
export const czyJutro = /* @__PURE__ */ zOpcjami(d.isTomorrow);
export const czyWczoraj = /* @__PURE__ */ zOpcjami(d.isYesterday);
export const czyWTymMiesiącu = /* @__PURE__ */ zOpcjami(d.isThisMonth);
export const czyWTymRoku = /* @__PURE__ */ zOpcjami(d.isThisYear);
export const czyWeekend = /* @__PURE__ */ zOpcjami(d.isWeekend);
export const czyRokPrzestępny = /* @__PURE__ */ zOpcjami(d.isLeapYear);
export const czyPierwszyDzieńMiesiąca = /* @__PURE__ */ zOpcjami(d.isFirstDayOfMonth);
export const czyOstatniDzieńMiesiąca = /* @__PURE__ */ zOpcjami(d.isLastDayOfMonth);
export const czyPoniedziałek = /* @__PURE__ */ zOpcjami(d.isMonday);
export const czyWtorek = /* @__PURE__ */ zOpcjami(d.isTuesday);
export const czyŚroda = /* @__PURE__ */ zOpcjami(d.isWednesday);
export const czyCzwartek = /* @__PURE__ */ zOpcjami(d.isThursday);
export const czyPiątek = /* @__PURE__ */ zOpcjami(d.isFriday);
export const czySobota = /* @__PURE__ */ zOpcjami(d.isSaturday);
export const czyNiedziela = /* @__PURE__ */ zOpcjami(d.isSunday);

// Odczyt i ustawianie pól
export {
  getMilliseconds as pobierzMilisekundy,
  getSeconds as pobierzSekundy,
} from 'date-fns';
export const pobierzMinuty = /* @__PURE__ */ zOpcjami(d.getMinutes);
export const pobierzGodzinę = /* @__PURE__ */ zOpcjami(d.getHours);
export const pobierzDzieńMiesiąca = /* @__PURE__ */ zOpcjami(d.getDate);
export const pobierzDzieńTygodnia = /* @__PURE__ */ zOpcjami(d.getDay);
export const pobierzDzieńTygodniaIso = /* @__PURE__ */ zOpcjami(d.getISODay);
export const pobierzDzieńRoku = /* @__PURE__ */ zOpcjami(d.getDayOfYear);
export const pobierzTydzieńIso = /* @__PURE__ */ zOpcjami(d.getISOWeek);
export const pobierzMiesiąc = /* @__PURE__ */ zOpcjami(d.getMonth);
export const pobierzKwartał = /* @__PURE__ */ zOpcjami(d.getQuarter);
export const pobierzRok = /* @__PURE__ */ zOpcjami(d.getYear);
export const pobierzLiczbęDniMiesiąca = /* @__PURE__ */ zOpcjami(d.getDaysInMonth);
export const pobierzLiczbęDniRoku = /* @__PURE__ */ zOpcjami(d.getDaysInYear);
export const ustawMilisekundy = /* @__PURE__ */ zOpcjami(d.setMilliseconds);
export const ustawSekundy = /* @__PURE__ */ zOpcjami(d.setSeconds);
export const ustawMinuty = /* @__PURE__ */ zOpcjami(d.setMinutes);
export const ustawGodzinę = /* @__PURE__ */ zOpcjami(d.setHours);
export const ustawDzieńMiesiąca = /* @__PURE__ */ zOpcjami(d.setDate);
export const ustawMiesiąc = /* @__PURE__ */ zOpcjami(d.setMonth);
export const ustawKwartał = /* @__PURE__ */ zOpcjami(d.setQuarter);
export const ustawRok = /* @__PURE__ */ zOpcjami(d.setYear);

// Następne i poprzednie
export const następnyDzień = /* @__PURE__ */ zOpcjami(d.nextDay);
export const następnyPoniedziałek = /* @__PURE__ */ zOpcjami(d.nextMonday);
export const następnyPiątek = /* @__PURE__ */ zOpcjami(d.nextFriday);
export const następnaSobota = /* @__PURE__ */ zOpcjami(d.nextSaturday);
export const następnaNiedziela = /* @__PURE__ */ zOpcjami(d.nextSunday);
export const poprzedniDzień = /* @__PURE__ */ zOpcjami(d.previousDay);
export const poprzedniPoniedziałek = /* @__PURE__ */ zOpcjami(d.previousMonday);
export const poprzedniPiątek = /* @__PURE__ */ zOpcjami(d.previousFriday);

// Przedziały, wartości daty i inne funkcje z polskimi kluczami
export {
  przedział,
  czyWPrzedziale,
  czyPrzedziałySięPokrywają,
  pobierzWspólneDniPrzedziałów,
  ogranicz,
  każdaGodzinaPrzedziału,
  każdyDzieńPrzedziału,
  każdyMiesiącPrzedziału,
  każdyRokPrzedziału,
  każdyWeekendPrzedziału,
  ustaw,
  formatujRfc3339,
  formatujIntl,
  ustawOpcjeDomyślne,
} from './przedzialy.js';
export type { PrzedziałPoPolsku, DowolnyPrzedział, WartościDaty } from './przedzialy.js';

// Ustawienia
export {
  getDefaultOptions as pobierzOpcjeDomyślne,
} from 'date-fns';

export type {
  DateArg as ArgumentDaty,
  Interval as Przedział,
  Locale as Lokalizacja,
} from 'date-fns';
export * from './reszta.js';
export type { CzasTrwania } from './klucze.js';
export type * from './typy-pl.js';

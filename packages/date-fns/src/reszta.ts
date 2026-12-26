/** Pozostałe funkcje date-fns (bez zależności od języka albo z domyślną lokalizacją aplikacji). */
import * as d from 'date-fns';
import { zOpcjami } from './klucze.js';
// Opakowania, których licznik nazw nie odczyta ze składni:
// @tłumaczy addISOWeekYears differenceInCalendarISOWeekYears differenceInCalendarISOWeeks differenceInCalendarQuarters differenceInCalendarWeeks differenceInCalendarYears
// @tłumaczy differenceInISOWeekYears eachWeekendOfMonth eachWeekendOfYear endOfDecade endOfISOWeek endOfISOWeekYear
// @tłumaczy endOfTomorrow endOfYesterday formatDate getDecade getISOWeekYear getISOWeeksInYear
// @tłumaczy getWeekOfMonth getWeekYear getWeeksInMonth intlFormatDistance isSameISOWeek isSameISOWeekYear
// @tłumaczy isThisHour isThisISOWeek isThisQuarter lastDayOfDecade lastDayOfISOWeek lastDayOfISOWeekYear
// @tłumaczy lastDayOfQuarter lastDayOfWeek lastDayOfYear nextThursday nextTuesday nextWednesday
// @tłumaczy previousSaturday previousSunday previousThursday previousTuesday previousWednesday roundToNearestHours
// @tłumaczy roundToNearestMinutes setDayOfYear setISODay setISOWeek setISOWeekYear setWeek
// @tłumaczy setWeekYear startOfDecade startOfISOWeek startOfISOWeekYear startOfTomorrow startOfWeekYear
// @tłumaczy startOfYesterday subISOWeekYears
export {
  constructFrom as utwórzZDaty,
  constructNow as utwórzTeraz,
  daysToWeeks as dniNaTygodnie,
  formatters as formatery,
  hoursToMilliseconds as godzinyNaMilisekundy,
  hoursToMinutes as godzinyNaMinuty,
  hoursToSeconds as godzinyNaSekundy,
  isThisMinute as czyWTejMinucie,
  isThisSecond as czyWTejSekundzie,
  lightFormatters as formateryProste,
  longFormatters as formateryDługie,
  millisecondsToHours as milisekundyNaGodziny,
  millisecondsToMinutes as milisekundyNaMinuty,
  millisecondsToSeconds as milisekundyNaSekundy,
  minutesToHours as minutyNaGodziny,
  minutesToMilliseconds as minutyNaMilisekundy,
  minutesToSeconds as minutyNaSekundy,
  monthsToQuarters as miesiąceNaKwartały,
  monthsToYears as miesiąceNaLata,
  parsers as parsery,
  quartersToMonths as kwartałyNaMiesiące,
  quartersToYears as kwartałyNaLata,
  secondsToHours as sekundyNaGodziny,
  secondsToMilliseconds as sekundyNaMilisekundy,
  secondsToMinutes as sekundyNaMinuty,
  transpose as przenieśDoStrefy,
  weeksToDays as tygodnieNaDni,
  yearsToDays as lataNaDni,
  yearsToMonths as lataNaMiesiące,
  yearsToQuarters as lataNaKwartały,
} from 'date-fns';
export const dodajLataTygodnioweIso = /* @__PURE__ */ zOpcjami(d.addISOWeekYears);
export const różnicaWKalendarzowychLatachTygodniowychIso = /* @__PURE__ */ zOpcjami(d.differenceInCalendarISOWeekYears);
export const różnicaWKalendarzowychTygodniachIso = /* @__PURE__ */ zOpcjami(d.differenceInCalendarISOWeeks);
export const różnicaWKwartałachKalendarzowych = /* @__PURE__ */ zOpcjami(d.differenceInCalendarQuarters);
export const różnicaWTygodniachKalendarzowych = /* @__PURE__ */ zOpcjami(d.differenceInCalendarWeeks);
export const różnicaWLatachKalendarzowych = /* @__PURE__ */ zOpcjami(d.differenceInCalendarYears);
export const różnicaWLatachTygodniowychIso = /* @__PURE__ */ zOpcjami(d.differenceInISOWeekYears);
export const każdyWeekendMiesiąca = /* @__PURE__ */ zOpcjami(d.eachWeekendOfMonth);
export const każdyWeekendRoku = /* @__PURE__ */ zOpcjami(d.eachWeekendOfYear);
export const koniecDekady = /* @__PURE__ */ zOpcjami(d.endOfDecade);
export const koniecTygodniaIso = /* @__PURE__ */ zOpcjami(d.endOfISOWeek);
export const koniecRokuTygodniowegoIso = /* @__PURE__ */ zOpcjami(d.endOfISOWeekYear);
export const koniecJutra = /* @__PURE__ */ zOpcjami(d.endOfTomorrow);
export const koniecWczoraj = /* @__PURE__ */ zOpcjami(d.endOfYesterday);
export const formatujDatę = /* @__PURE__ */ zOpcjami(d.formatDate);
export const pobierzDekadę = /* @__PURE__ */ zOpcjami(d.getDecade);
export const pobierzRokTygodniaIso = /* @__PURE__ */ zOpcjami(d.getISOWeekYear);
export const pobierzLiczbęTygodniIsoRoku = /* @__PURE__ */ zOpcjami(d.getISOWeeksInYear);
export const pobierzTydzieńMiesiąca = /* @__PURE__ */ zOpcjami(d.getWeekOfMonth);
export const pobierzRokTygodnia = /* @__PURE__ */ zOpcjami(d.getWeekYear);
export const pobierzLiczbęTygodniMiesiąca = /* @__PURE__ */ zOpcjami(d.getWeeksInMonth);
export const formatujOdstępIntl = /* @__PURE__ */ zOpcjami(d.intlFormatDistance);
export const czyTenSamTydzieńIso = /* @__PURE__ */ zOpcjami(d.isSameISOWeek);
export const czyTenSamRokTygodniowyIso = /* @__PURE__ */ zOpcjami(d.isSameISOWeekYear);
export const czyWTejGodzinie = /* @__PURE__ */ zOpcjami(d.isThisHour);
export const czyWTymTygodniuIso = /* @__PURE__ */ zOpcjami(d.isThisISOWeek);
export const czyWTymKwartale = /* @__PURE__ */ zOpcjami(d.isThisQuarter);
export const ostatniDzieńDekady = /* @__PURE__ */ zOpcjami(d.lastDayOfDecade);
export const ostatniDzieńTygodniaIso = /* @__PURE__ */ zOpcjami(d.lastDayOfISOWeek);
export const ostatniDzieńRokuTygodniowegoIso = /* @__PURE__ */ zOpcjami(d.lastDayOfISOWeekYear);
export const ostatniDzieńKwartału = /* @__PURE__ */ zOpcjami(d.lastDayOfQuarter);
export const ostatniDzieńTygodnia = /* @__PURE__ */ zOpcjami(d.lastDayOfWeek);
export const ostatniDzieńRoku = /* @__PURE__ */ zOpcjami(d.lastDayOfYear);
export const następnyCzwartek = /* @__PURE__ */ zOpcjami(d.nextThursday);
export const następnyWtorek = /* @__PURE__ */ zOpcjami(d.nextTuesday);
export const następnaŚroda = /* @__PURE__ */ zOpcjami(d.nextWednesday);
export const poprzedniaSobota = /* @__PURE__ */ zOpcjami(d.previousSaturday);
export const poprzedniaNiedziela = /* @__PURE__ */ zOpcjami(d.previousSunday);
export const poprzedniCzwartek = /* @__PURE__ */ zOpcjami(d.previousThursday);
export const poprzedniWtorek = /* @__PURE__ */ zOpcjami(d.previousTuesday);
export const poprzedniaŚroda = /* @__PURE__ */ zOpcjami(d.previousWednesday);
export const zaokrąglijDoGodzin = /* @__PURE__ */ zOpcjami(d.roundToNearestHours);
export const zaokrąglijDoMinut = /* @__PURE__ */ zOpcjami(d.roundToNearestMinutes);
export const ustawDzieńRoku = /* @__PURE__ */ zOpcjami(d.setDayOfYear);
export const ustawDzieńTygodniaIso = /* @__PURE__ */ zOpcjami(d.setISODay);
export const ustawTydzieńIso = /* @__PURE__ */ zOpcjami(d.setISOWeek);
export const ustawRokTygodniaIso = /* @__PURE__ */ zOpcjami(d.setISOWeekYear);
export const ustawTydzień = /* @__PURE__ */ zOpcjami(d.setWeek);
export const ustawRokTygodnia = /* @__PURE__ */ zOpcjami(d.setWeekYear);
export const początekDekady = /* @__PURE__ */ zOpcjami(d.startOfDecade);
export const początekTygodniaIso = /* @__PURE__ */ zOpcjami(d.startOfISOWeek);
export const początekRokuTygodniowegoIso = /* @__PURE__ */ zOpcjami(d.startOfISOWeekYear);
export const początekJutra = /* @__PURE__ */ zOpcjami(d.startOfTomorrow);
export const początekRokuTygodniowego = /* @__PURE__ */ zOpcjami(d.startOfWeekYear);
export const początekWczoraj = /* @__PURE__ */ zOpcjami(d.startOfYesterday);
export const odejmijLataTygodnioweIso = /* @__PURE__ */ zOpcjami(d.subISOWeekYears);
export { każdaMinutaPrzedziału, każdyKwartałPrzedziału } from './przedzialy.js';

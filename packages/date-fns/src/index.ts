/** date-fns z polskimi nazwami. Import nie zmienia ustawień aplikacji. */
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
} from './lokalizacja.js';
export { ustawPolskąLokalizację } from './lokalizacja.js';
export { pl as polskaLokalizacja } from 'date-fns/locale/pl';

// Formatowanie i parsowanie
export {
  lightFormat as formatujProsto,
  formatISO as formatujIso,
  formatISO9075 as formatujIso9075,
  formatRFC3339 as formatujRfc3339,
  formatRFC7231 as formatujRfc7231,
  formatISODuration as formatujCzasTrwaniaIso,
  intlFormat as formatujIntl,
  parseISO as parsujIso,
  parseJSON as parsujJson,
  toDate as naDatę,
  fromUnixTime as zCzasuUniksa,
  getUnixTime as pobierzCzasUniksa,
  getTime as pobierzZnacznikCzasu,
} from 'date-fns';

// Dodawanie i odejmowanie
export {
  add as dodaj,
  addMilliseconds as dodajMilisekundy,
  addSeconds as dodajSekundy,
  addMinutes as dodajMinuty,
  addHours as dodajGodziny,
  addDays as dodajDni,
  addBusinessDays as dodajDniRobocze,
  addWeeks as dodajTygodnie,
  addMonths as dodajMiesiące,
  addQuarters as dodajKwartały,
  addYears as dodajLata,
  sub as odejmij,
  subMilliseconds as odejmijMilisekundy,
  subSeconds as odejmijSekundy,
  subMinutes as odejmijMinuty,
  subHours as odejmijGodziny,
  subDays as odejmijDni,
  subBusinessDays as odejmijDniRobocze,
  subWeeks as odejmijTygodnie,
  subMonths as odejmijMiesiące,
  subQuarters as odejmijKwartały,
  subYears as odejmijLata,
} from 'date-fns';

// Różnice
export {
  differenceInMilliseconds as różnicaWMilisekundach,
  differenceInSeconds as różnicaWSekundach,
  differenceInMinutes as różnicaWMinutach,
  differenceInHours as różnicaWGodzinach,
  differenceInDays as różnicaWDniach,
  differenceInCalendarDays as różnicaWDniachKalendarzowych,
  differenceInBusinessDays as różnicaWDniachRoboczych,
  differenceInWeeks as różnicaWTygodniach,
  differenceInMonths as różnicaWMiesiącach,
  differenceInCalendarMonths as różnicaWMiesiącachKalendarzowych,
  differenceInQuarters as różnicaWKwartałach,
  differenceInYears as różnicaWLatach,
  intervalToDuration as przedziałNaCzasTrwania,
} from 'date-fns';

// Początki i końce
export {
  startOfSecond as początekSekundy,
  startOfMinute as początekMinuty,
  startOfHour as początekGodziny,
  startOfDay as początekDnia,
  startOfMonth as początekMiesiąca,
  startOfQuarter as początekKwartału,
  startOfYear as początekRoku,
  startOfToday as początekDzisiaj,
  endOfSecond as koniecSekundy,
  endOfMinute as koniecMinuty,
  endOfHour as koniecGodziny,
  endOfDay as koniecDnia,
  endOfMonth as koniecMiesiąca,
  endOfQuarter as koniecKwartału,
  endOfYear as koniecRoku,
  endOfToday as koniecDzisiaj,
  lastDayOfMonth as ostatniDzieńMiesiąca,
} from 'date-fns';

// Porównania
export {
  isAfter as czyPo,
  isBefore as czyPrzed,
  isEqual as czyRówne,
  compareAsc as porównajRosnąco,
  compareDesc as porównajMalejąco,
  min as minimum,
  max as maksimum,
  closestTo as najbliższa,
  closestIndexTo as indeksNajbliższej,
  clamp as ogranicz,
  isSameSecond as czyTaSamaSekunda,
  isSameMinute as czyTaSamaMinuta,
  isSameHour as czyTaSamaGodzina,
  isSameDay as czyTenSamDzień,
  isSameMonth as czyTenSamMiesiąc,
  isSameQuarter as czyTenSamKwartał,
  isSameYear as czyTenSamRok,
} from 'date-fns';

// Pytania o datę
export {
  isValid as czyPoprawna,
  isDate as czyData,
  isExists as czyIstnieje,
  isPast as czyWPrzeszłości,
  isFuture as czyWPrzyszłości,
  isToday as czyDzisiaj,
  isTomorrow as czyJutro,
  isYesterday as czyWczoraj,
  isThisMonth as czyWTymMiesiącu,
  isThisYear as czyWTymRoku,
  isWeekend as czyWeekend,
  isLeapYear as czyRokPrzestępny,
  isFirstDayOfMonth as czyPierwszyDzieńMiesiąca,
  isLastDayOfMonth as czyOstatniDzieńMiesiąca,
  isMonday as czyPoniedziałek,
  isTuesday as czyWtorek,
  isWednesday as czyŚroda,
  isThursday as czyCzwartek,
  isFriday as czyPiątek,
  isSaturday as czySobota,
  isSunday as czyNiedziela,
} from 'date-fns';

// Odczyt i ustawianie pól
export {
  getMilliseconds as pobierzMilisekundy,
  getSeconds as pobierzSekundy,
  getMinutes as pobierzMinuty,
  getHours as pobierzGodzinę,
  getDate as pobierzDzieńMiesiąca,
  getDay as pobierzDzieńTygodnia,
  getISODay as pobierzDzieńTygodniaIso,
  getDayOfYear as pobierzDzieńRoku,
  getISOWeek as pobierzTydzieńIso,
  getMonth as pobierzMiesiąc,
  getQuarter as pobierzKwartał,
  getYear as pobierzRok,
  getDaysInMonth as pobierzLiczbęDniMiesiąca,
  getDaysInYear as pobierzLiczbęDniRoku,
  set as ustaw,
  setMilliseconds as ustawMilisekundy,
  setSeconds as ustawSekundy,
  setMinutes as ustawMinuty,
  setHours as ustawGodzinę,
  setDate as ustawDzieńMiesiąca,
  setMonth as ustawMiesiąc,
  setQuarter as ustawKwartał,
  setYear as ustawRok,
} from 'date-fns';

// Następne i poprzednie
export {
  nextDay as następnyDzień,
  nextMonday as następnyPoniedziałek,
  nextFriday as następnyPiątek,
  nextSaturday as następnaSobota,
  nextSunday as następnaNiedziela,
  previousDay as poprzedniDzień,
  previousMonday as poprzedniPoniedziałek,
  previousFriday as poprzedniPiątek,
} from 'date-fns';

// Przedziały
export {
  interval as przedział,
  isWithinInterval as czyWPrzedziale,
  areIntervalsOverlapping as czyPrzedziałySięPokrywają,
  getOverlappingDaysInIntervals as pobierzWspólneDniPrzedziałów,
  eachHourOfInterval as każdaGodzinaPrzedziału,
  eachDayOfInterval as każdyDzieńPrzedziału,
  eachMonthOfInterval as każdyMiesiącPrzedziału,
  eachYearOfInterval as każdyRokPrzedziału,
  eachWeekendOfInterval as każdyWeekendPrzedziału,
} from 'date-fns';

// Ustawienia
export {
  setDefaultOptions as ustawOpcjeDomyślne,
  getDefaultOptions as pobierzOpcjeDomyślne,
} from 'date-fns';

export type {
  DateArg as ArgumentDaty,
  Duration as CzasTrwania,
  Interval as Przedział,
  Locale as Lokalizacja,
} from 'date-fns';

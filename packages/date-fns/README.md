# @polishts/date-fns

[date-fns](https://date-fns.org) z polskimi nazwami i polską lokalizacją.

```bash
npm install @polishts/date-fns date-fns
```

```ts
importuj { formatuj, dodajDni, opiszOdstęp, parsuj } z "@polishts/date-fns";

stała wigilia = parsuj("24 grudnia 2026", "d MMMM yyyy", nowa Date());
console.log(formatuj(wigilia, "EEEE, d MMMM yyyy")); // czwartek, 24 grudnia 2026
console.log(opiszOdstęp(dodajDni(wigilia, 7), wigilia, { addSuffix: prawda })); // za 7 dni
```

## Lokalizacja

Import paczki ustawia polską lokalizację globalnie (`setDefaultOptions`), także dla bezpośrednich importów z `date-fns`: polskie nazwy, tydzień od poniedziałku. Jeśli lokalizacja została ustawiona przed importem, zostaje. Pojedyncze wywołanie może podać własne `{ locale }`. `ustawPolskąLokalizację()` przywraca polską.

`formatujIntl` (`intlFormat`) korzysta z `Intl`, nie z tej lokalizacji: podaj `{ locale: "pl-PL" }`.

Pola opcji i obiektów (`addSuffix`, `weekStartsOn`, `{ days: 1 }`, `{ start, end }`) są takie jak w date-fns. Typy: `CzasTrwania`, `Przedział`, `Lokalizacja`, `ArgumentDaty`. Funkcje spoza tabeli importuj wprost z `date-fns`.

## Formatowanie i parsowanie

| PolishTS | date-fns |
|---|---|
| `formatuj` | `format` |
| `formatujProsto` | `lightFormat` |
| `opiszOdstęp` | `formatDistance` |
| `opiszOdstępŚciśle` | `formatDistanceStrict` |
| `opiszOdstępOdTeraz` | `formatDistanceToNow` |
| `opiszOdstępOdTerazŚciśle` | `formatDistanceToNowStrict` |
| `formatujWzględnie` | `formatRelative` |
| `formatujCzasTrwania` | `formatDuration` |
| `formatujIso` | `formatISO` |
| `formatujIso9075` | `formatISO9075` |
| `formatujRfc3339` | `formatRFC3339` |
| `formatujRfc7231` | `formatRFC7231` |
| `formatujCzasTrwaniaIso` | `formatISODuration` |
| `formatujIntl` | `intlFormat` |
| `parsuj` | `parse` |
| `parsujIso` | `parseISO` |
| `parsujJson` | `parseJSON` |
| `czyPasujeDoWzorca` | `isMatch` |
| `naDatę` | `toDate` |
| `zCzasuUniksa` | `fromUnixTime` |
| `pobierzCzasUniksa` | `getUnixTime` |
| `pobierzZnacznikCzasu` | `getTime` |

## Dodawanie i odejmowanie

| PolishTS | date-fns |
|---|---|
| `dodaj` | `add` |
| `dodajMilisekundy` | `addMilliseconds` |
| `dodajSekundy` | `addSeconds` |
| `dodajMinuty` | `addMinutes` |
| `dodajGodziny` | `addHours` |
| `dodajDni` | `addDays` |
| `dodajDniRobocze` | `addBusinessDays` |
| `dodajTygodnie` | `addWeeks` |
| `dodajMiesiące` | `addMonths` |
| `dodajKwartały` | `addQuarters` |
| `dodajLata` | `addYears` |
| `odejmij` | `sub` |
| `odejmijMilisekundy` | `subMilliseconds` |
| `odejmijSekundy` | `subSeconds` |
| `odejmijMinuty` | `subMinutes` |
| `odejmijGodziny` | `subHours` |
| `odejmijDni` | `subDays` |
| `odejmijDniRobocze` | `subBusinessDays` |
| `odejmijTygodnie` | `subWeeks` |
| `odejmijMiesiące` | `subMonths` |
| `odejmijKwartały` | `subQuarters` |
| `odejmijLata` | `subYears` |

## Różnice

| PolishTS | date-fns |
|---|---|
| `różnicaWMilisekundach` | `differenceInMilliseconds` |
| `różnicaWSekundach` | `differenceInSeconds` |
| `różnicaWMinutach` | `differenceInMinutes` |
| `różnicaWGodzinach` | `differenceInHours` |
| `różnicaWDniach` | `differenceInDays` |
| `różnicaWDniachKalendarzowych` | `differenceInCalendarDays` |
| `różnicaWDniachRoboczych` | `differenceInBusinessDays` |
| `różnicaWTygodniach` | `differenceInWeeks` |
| `różnicaWMiesiącach` | `differenceInMonths` |
| `różnicaWMiesiącachKalendarzowych` | `differenceInCalendarMonths` |
| `różnicaWKwartałach` | `differenceInQuarters` |
| `różnicaWLatach` | `differenceInYears` |
| `przedziałNaCzasTrwania` | `intervalToDuration` |

## Początki i końce

| PolishTS | date-fns |
|---|---|
| `początekSekundy` | `startOfSecond` |
| `początekMinuty` | `startOfMinute` |
| `początekGodziny` | `startOfHour` |
| `początekDnia` | `startOfDay` |
| `początekTygodnia` | `startOfWeek` |
| `początekMiesiąca` | `startOfMonth` |
| `początekKwartału` | `startOfQuarter` |
| `początekRoku` | `startOfYear` |
| `początekDzisiaj` | `startOfToday` |
| `koniecSekundy` | `endOfSecond` |
| `koniecMinuty` | `endOfMinute` |
| `koniecGodziny` | `endOfHour` |
| `koniecDnia` | `endOfDay` |
| `koniecTygodnia` | `endOfWeek` |
| `koniecMiesiąca` | `endOfMonth` |
| `koniecKwartału` | `endOfQuarter` |
| `koniecRoku` | `endOfYear` |
| `koniecDzisiaj` | `endOfToday` |
| `ostatniDzieńMiesiąca` | `lastDayOfMonth` |

## Porównania

| PolishTS | date-fns |
|---|---|
| `czyPo` | `isAfter` |
| `czyPrzed` | `isBefore` |
| `czyRówne` | `isEqual` |
| `porównajRosnąco` | `compareAsc` |
| `porównajMalejąco` | `compareDesc` |
| `minimum` | `min` |
| `maksimum` | `max` |
| `najbliższa` | `closestTo` |
| `indeksNajbliższej` | `closestIndexTo` |
| `ogranicz` | `clamp` |
| `czyTaSamaSekunda` | `isSameSecond` |
| `czyTaSamaMinuta` | `isSameMinute` |
| `czyTaSamaGodzina` | `isSameHour` |
| `czyTenSamDzień` | `isSameDay` |
| `czyTenSamTydzień` | `isSameWeek` |
| `czyTenSamMiesiąc` | `isSameMonth` |
| `czyTenSamKwartał` | `isSameQuarter` |
| `czyTenSamRok` | `isSameYear` |

## Pytania o datę

| PolishTS | date-fns |
|---|---|
| `czyPoprawna` | `isValid` |
| `czyData` | `isDate` |
| `czyIstnieje` | `isExists` |
| `czyWPrzeszłości` | `isPast` |
| `czyWPrzyszłości` | `isFuture` |
| `czyDzisiaj` | `isToday` |
| `czyJutro` | `isTomorrow` |
| `czyWczoraj` | `isYesterday` |
| `czyWTymTygodniu` | `isThisWeek` |
| `czyWTymMiesiącu` | `isThisMonth` |
| `czyWTymRoku` | `isThisYear` |
| `czyWeekend` | `isWeekend` |
| `czyRokPrzestępny` | `isLeapYear` |
| `czyPierwszyDzieńMiesiąca` | `isFirstDayOfMonth` |
| `czyOstatniDzieńMiesiąca` | `isLastDayOfMonth` |
| `czyPoniedziałek` | `isMonday` |
| `czyWtorek` | `isTuesday` |
| `czyŚroda` | `isWednesday` |
| `czyCzwartek` | `isThursday` |
| `czyPiątek` | `isFriday` |
| `czySobota` | `isSaturday` |
| `czyNiedziela` | `isSunday` |

## Odczyt i ustawianie pól

| PolishTS | date-fns |
|---|---|
| `pobierzMilisekundy` | `getMilliseconds` |
| `pobierzSekundy` | `getSeconds` |
| `pobierzMinuty` | `getMinutes` |
| `pobierzGodzinę` | `getHours` |
| `pobierzDzieńMiesiąca` | `getDate` |
| `pobierzDzieńTygodnia` | `getDay` |
| `pobierzDzieńTygodniaIso` | `getISODay` |
| `pobierzDzieńRoku` | `getDayOfYear` |
| `pobierzTydzień` | `getWeek` |
| `pobierzTydzieńIso` | `getISOWeek` |
| `pobierzMiesiąc` | `getMonth` |
| `pobierzKwartał` | `getQuarter` |
| `pobierzRok` | `getYear` |
| `pobierzLiczbęDniMiesiąca` | `getDaysInMonth` |
| `pobierzLiczbęDniRoku` | `getDaysInYear` |
| `ustaw` | `set` |
| `ustawMilisekundy` | `setMilliseconds` |
| `ustawSekundy` | `setSeconds` |
| `ustawMinuty` | `setMinutes` |
| `ustawGodzinę` | `setHours` |
| `ustawDzieńMiesiąca` | `setDate` |
| `ustawDzieńTygodnia` | `setDay` |
| `ustawMiesiąc` | `setMonth` |
| `ustawKwartał` | `setQuarter` |
| `ustawRok` | `setYear` |

## Następne i poprzednie

| PolishTS | date-fns |
|---|---|
| `następnyDzień` | `nextDay` |
| `następnyPoniedziałek` | `nextMonday` |
| `następnyPiątek` | `nextFriday` |
| `następnaSobota` | `nextSaturday` |
| `następnaNiedziela` | `nextSunday` |
| `poprzedniDzień` | `previousDay` |
| `poprzedniPoniedziałek` | `previousMonday` |
| `poprzedniPiątek` | `previousFriday` |

## Przedziały

| PolishTS | date-fns |
|---|---|
| `przedział` | `interval` |
| `czyWPrzedziale` | `isWithinInterval` |
| `czyPrzedziałySięPokrywają` | `areIntervalsOverlapping` |
| `pobierzWspólneDniPrzedziałów` | `getOverlappingDaysInIntervals` |
| `każdaGodzinaPrzedziału` | `eachHourOfInterval` |
| `każdyDzieńPrzedziału` | `eachDayOfInterval` |
| `każdyTydzieńPrzedziału` | `eachWeekOfInterval` |
| `każdyMiesiącPrzedziału` | `eachMonthOfInterval` |
| `każdyRokPrzedziału` | `eachYearOfInterval` |
| `każdyWeekendPrzedziału` | `eachWeekendOfInterval` |

## Ustawienia

| PolishTS | date-fns |
|---|---|
| `ustawOpcjeDomyślne` | `setDefaultOptions` |
| `pobierzOpcjeDomyślne` | `getDefaultOptions` |

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

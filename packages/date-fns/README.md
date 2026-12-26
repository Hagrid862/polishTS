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

Sam import `@polishts/date-fns` ustawia polską lokalizację dla całego `date-fns` w procesie (także dla bezpośrednich wywołań `format` czy `startOfWeek`): polskie nazwy, tydzień od poniedziałku. Jeśli aplikacja ustawiła wcześniej własną lokalizację, zostaje.

Wyłączenie: wywołaj `wyłączPolskąLokalizację()`. Przywraca domyślne zachowanie `date-fns`, także w polskich funkcjach. `ustawPolskąLokalizację()` włącza polski z powrotem. Opcje wywołania (`{ lokalizacja }`) zawsze mają pierwszeństwo.

`formatujIntl` (`intlFormat`) korzysta z `Intl`, nie z tej lokalizacji: podaj `{ locale: "pl-PL" }`.

## Klucze po polsku

Czas trwania: `lata`, `miesiące`, `tygodnie`, `dni`, `godziny`, `minuty`, `sekundy` w `dodaj`, `odejmij`, `formatujCzasTrwania`, `wMilisekundach` i w wyniku `przedziałNaCzasTrwania`.

Opcje: `zPrzyrostkiem` (`addSuffix`), `pierwszyDzieńTygodnia` (`weekStartsOn`), `dataWPierwszymTygodniu` (`firstWeekContainsDate`), `lokalizacja` (`locale`), `jednostka` (`unit`), `sposóbZaokrąglania` (`roundingMethod`), `zSekundami` (`includeSeconds`), `zZerami` (`zero`), `separator` (`delimiter`), `postać` (`representation`), `dodatkoweCyfry` (`additionalDigits`), `doNajbliższych` (`nearestTo`), `strefa` (`in`), `włącznie` (`inclusive`), `krok` (`step`), `cyfryUłamkowe` (`fractionDigits`), `wymagajDodatniego` (`assertPositive`), `dodatkoweZnacznikiRokuTygodniowego` (`useAdditionalWeekYearTokens`), `dodatkoweZnacznikiDniaRoku` (`useAdditionalDayOfYearTokens`) w funkcjach zależnych od języka (`formatuj`, `parsuj`, `opiszOdstęp…`, funkcje tygodni), `dodaj`, `odejmij`, `formatujIso`, `parsujIso`, `formatujRfc3339`, `ustaw` i funkcjach przedziałów. Funkcje będące zwykłymi aliasami (np. `początekDnia`) przyjmują klucze angielskie.

Przedział to `{ początek, koniec }` albo `{ start, end }` (`przedział`, `czyWPrzedziale`, `czyPrzedziałySięPokrywają`, `ogranicz`, `każdy…Przedziału`, `przedziałNaCzasTrwania`). Wartości dla `ustaw`: `rok`, `miesiąc` (od zera), `dzień` (miesiąca), `godziny`, `minuty`, `sekundy`, `milisekundy`.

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

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 564 z 565 nazw publicznego API (mierzone: `date-fns`, `Duration`, `typy date-fns`, `opcje i wyniki date-fns`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `date-fns` | 250 | 0 | 250 |
| `Duration` | 7 | 0 | 7 |
| `typy date-fns` | 274 | 1 | 275 |
| `opcje i wyniki date-fns` | 33 | 0 | 33 |

<!-- /po-angielsku -->

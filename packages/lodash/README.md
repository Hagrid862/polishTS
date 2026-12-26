# @polishts/lodash

[lodash-es](https://lodash.com) z polskimi nazwami. Prawie wszystko to same aliasy: typy, przeciążenia i tree-shaking działają bez zmian. Funkcje z opcjami (`odbij`, `dławij`, `zapamiętaj`, `skróć`, `szablon`) to cienkie opakowania, które przyjmują opcje po polsku i po angielsku.

```bash
npm install @polishts/lodash lodash-es
npm install -D @types/lodash-es
```

```ts
importuj { grupujWedług, podzielNaPorcje, odbij, klonujGłęboko } z "@polishts/lodash";

stała osoby = [{ imie: "Ola", miasto: "Łódź" }, { imie: "Jan", miasto: "Gdańsk" }];
stała wgMiasta = grupujWedług(osoby, "miasto");
stała porcje = podzielNaPorcje(osoby, 1);
stała zapisz = odbij(() => console.log("zapisano"), 300);
```

Uwagi:

- `klucze` to słowo PolishTS, więc `keys` to `kluczeObiektu`.
- Metody łańcuchów (`łańcuchWywołań`, `chain`, `_()`) też mają polskie nazwy, takie same jak funkcje; poza tym `wartość`, `zatwierdź`, `zWartością`, `zdejmij`, `dodajNaKoniec`, `zdejmijPierwszy`, `dodajNaPoczątek`, `sortuj` i `zmodyfikuj`.
- Komunikaty lodasha (rzadkie `TypeError`) pozostają po angielsku.
- Funkcje spoza tabeli importuj wprost z `lodash-es`.

## Łańcuchy i opcje

```ts
importuj { łańcuchWywołań, odbij, skróć } z "@polishts/lodash";

stała wynik = łańcuchWywołań([3, 1, 2]).filtruj((n) => n > 1).odwzoruj((n) => n * 10).posortujWedług().wartość();
stała zapisz = odbij(() => console.log("zapisano"), 300, { naPoczątku: prawda, maksymalneOczekiwanie: 1000 });
zapisz.anuluj();
skróć("Zażółć gęślą jaźń", { długość: 8, zakończenie: "…" });
```

| Funkcja | Polskie opcje i pola |
|---|---|
| `odbij` | `naPoczątku`, `naKońcu`, `maksymalneOczekiwanie`; wynik: `anuluj`, `opróżnij` |
| `dławij` | `naPoczątku`, `naKońcu`; wynik: `anuluj`, `opróżnij` |
| `zapamiętaj` | wynik: `pamięćPodręczna` |
| `skróć` | `długość`, `zakończenie` (`separator` bez zmian) |
| `szablon`, `ustawieniaSzablonów` | `kodowanie`, `obliczanie`, `interpolacja`, `importy`, `zmienna`, `adresŹródła` |

## Obiekt `_`

```ts
importuj _ z "@polishts/lodash";

_.podzielNaPorcje([1, 2, 3], 2);
_.skróć("Zażółć gęślą jaźń", { długość: 8 });
_([1, 2, 3]).filtruj((n) => n > 1).wartość();
```

To ten sam obiekt co domyślny eksport `lodash-es`; polskie nazwy dostaje też wtedy, gdy zaimportujesz go wprost z `lodash-es` po załadowaniu `@polishts/lodash`. Typy z polskimi nazwami ma import z `@polishts/lodash`.

## Tablice

| PolishTS | lodash-es |
|---|---|
| `podzielNaPorcje` | `chunk` |
| `bezPustych` | `compact` |
| `sklej` | `concat` |
| `różnica` | `difference` |
| `różnicaWedług` | `differenceBy` |
| `różnicaZ` | `differenceWith` |
| `pomińPierwsze` | `drop` |
| `pomińOstatnie` | `dropRight` |
| `pomińDopóki` | `dropWhile` |
| `weźDopóki` | `takeWhile` |
| `weź` | `take` |
| `weźOstatnie` | `takeRight` |
| `pierwszy` | `head` |
| `ostatni` | `last` |
| `bezOstatniego` | `initial` |
| `bezPierwszego` | `tail` |
| `element` | `nth` |
| `spłaszcz` | `flatten` |
| `spłaszczGłęboko` | `flattenDeep` |
| `spłaszczDoPoziomu` | `flattenDepth` |
| `zPar` | `fromPairs` |
| `indeks` | `indexOf` |
| `ostatniIndeks` | `lastIndexOf` |
| `znajdźIndeks` | `findIndex` |
| `znajdźOstatniIndeks` | `findLastIndex` |
| `częśćWspólna` | `intersection` |
| `częśćWspólnaWedług` | `intersectionBy` |
| `sumaZbiorów` | `union` |
| `sumaZbiorówWedług` | `unionBy` |
| `różnicaSymetryczna` | `xor` |
| `połącz` | `join` |
| `wytnijWartości` | `pull` |
| `bez` | `without` |
| `wytnij` | `remove` |
| `odwróć` | `reverse` |
| `wycinek` | `slice` |
| `bezPowtórzeń` | `uniq` |
| `bezPowtórzeńWedług` | `uniqBy` |
| `bezPowtórzeńZ` | `uniqWith` |
| `bezPowtórzeńZPosortowanej` | `sortedUniq` |
| `miejsceWstawienia` | `sortedIndex` |
| `spleć` | `zip` |
| `rozpleć` | `unzip` |
| `obiektZList` | `zipObject` |
| `splećPrzez` | `zipWith` |

## Kolekcje

| PolishTS | lodash-es |
|---|---|
| `dlaKażdego` | `forEach` |
| `odwzoruj` | `map` |
| `odwzorujISpłaszcz` | `flatMap` |
| `filtruj` | `filter` |
| `odrzuć` | `reject` |
| `rozdziel` | `partition` |
| `zredukuj` | `reduce` |
| `zredukujOdKońca` | `reduceRight` |
| `znajdź` | `find` |
| `znajdźOstatni` | `findLast` |
| `zawiera` | `includes` |
| `każdy` | `every` |
| `którykolwiek` | `some` |
| `grupujWedług` | `groupBy` |
| `indeksujWedług` | `keyBy` |
| `policzWedług` | `countBy` |
| `posortujWedług` | `sortBy` |
| `uporządkuj` | `orderBy` |
| `potasuj` | `shuffle` |
| `wylosujElement` | `sample` |
| `wylosujElementy` | `sampleSize` |
| `rozmiar` | `size` |

## Obiekty

| PolishTS | lodash-es |
|---|---|
| `pobierz` | `get` |
| `ustaw` | `set` |
| `ma` | `has` |
| `skasujPole` | `unset` |
| `popraw` | `update` |
| `wybierz` | `pick` |
| `wybierzGdy` | `pickBy` |
| `pomiń` | `omit` |
| `pomińGdy` | `omitBy` |
| `kluczeObiektu` | `keys` |
| `wartości` | `values` |
| `paryObiektu` | `entries` |
| `naPary` | `toPairs` |
| `odwróćObiekt` | `invert` |
| `odwzorujKlucze` | `mapKeys` |
| `odwzorujWartości` | `mapValues` |
| `znajdźKlucz` | `findKey` |
| `dlaKażdegoPola` | `forOwn` |
| `przypiszPola` | `assign` |
| `scal` | `merge` |
| `scalPrzez` | `mergeWith` |
| `uzupełnij` | `defaults` |
| `uzupełnijGłęboko` | `defaultsDeep` |
| `klonuj` | `clone` |
| `klonujGłęboko` | `cloneDeep` |
| `przekształć` | `transform` |

## Napisy

| PolishTS | lodash-es |
|---|---|
| `naCamelCase` | `camelCase` |
| `naKebabCase` | `kebabCase` |
| `naSnakeCase` | `snakeCase` |
| `naNagłówkowe` | `startCase` |
| `naMałeSłowa` | `lowerCase` |
| `naWielkieSłowa` | `upperCase` |
| `małymiLiterami` | `toLower` |
| `wielkimiLiterami` | `toUpper` |
| `zWielkiejLitery` | `capitalize` |
| `pierwszaMała` | `lowerFirst` |
| `pierwszaWielka` | `upperFirst` |
| `przytnij` | `trim` |
| `przytnijPoczątek` | `trimStart` |
| `przytnijKoniec` | `trimEnd` |
| `dopełnij` | `pad` |
| `dopełnijZPrzodu` | `padStart` |
| `dopełnijZTyłu` | `padEnd` |
| `powtórz` | `repeat` |
| `zastąp` | `replace` |
| `rozdzielNapis` | `split` |
| `zaczynaSięOd` | `startsWith` |
| `kończySięNa` | `endsWith` |
| `skróć` | `truncate` |
| `słowa` | `words` |
| `bezOgonków` | `deburr` |
| `zakodujHtml` | `escape` |
| `odkodujHtml` | `unescape` |
| `zakodujRegExp` | `escapeRegExp` |
| `szablon` | `template` |

## Funkcje

| PolishTS | lodash-es |
|---|---|
| `odbij` | `debounce` |
| `dławij` | `throttle` |
| `zapamiętaj` | `memoize` |
| `raz` | `once` |
| `poWywołaniach` | `after` |
| `przedWywołaniami` | `before` |
| `opóźnij` | `delay` |
| `odłóż` | `defer` |
| `rozwiń` | `curry` |
| `częściowo` | `partial` |
| `potok` | `flow` |
| `potokOdKońca` | `flowRight` |
| `zaprzecz` | `negate` |
| `tożsamość` | `identity` |
| `nicNieRób` | `noop` |
| `stałaFunkcja` | `constant` |
| `wypróbuj` | `attempt` |

## Liczby i matematyka

| PolishTS | lodash-es |
|---|---|
| `suma` | `sum` |
| `sumaWedług` | `sumBy` |
| `średnia` | `mean` |
| `średniaWedług` | `meanBy` |
| `minimum` | `min` |
| `minimumWedług` | `minBy` |
| `maksimum` | `max` |
| `maksimumWedług` | `maxBy` |
| `zaokrąglij` | `round` |
| `zaokrąglijWDół` | `floor` |
| `zaokrąglijWGórę` | `ceil` |
| `ogranicz` | `clamp` |
| `wZakresie` | `inRange` |
| `losowa` | `random` |
| `zakres` | `range` |
| `zakresOdKońca` | `rangeRight` |
| `powtórzRazy` | `times` |

## Sprawdzanie i konwersja

| PolishTS | lodash-es |
|---|---|
| `czyPusty` | `isEmpty` |
| `czyRówne` | `isEqual` |
| `czyRównePrzez` | `isEqualWith` |
| `czyPasuje` | `isMatch` |
| `czyBrak` | `isNil` |
| `czyPustka` | `isNull` |
| `czyNieokreślony` | `isUndefined` |
| `czyCiąg` | `isString` |
| `czyLiczba` | `isNumber` |
| `czyLogiczna` | `isBoolean` |
| `czyTablica` | `isArray` |
| `czyObiekt` | `isObject` |
| `czyZwykłyObiekt` | `isPlainObject` |
| `czyFunkcja` | `isFunction` |
| `czyData` | `isDate` |
| `czyWyrażenieRegularne` | `isRegExp` |
| `czyBłąd` | `isError` |
| `czyCałkowita` | `isInteger` |
| `czySkończona` | `isFinite` |
| `czyNieLiczba` | `isNaN` |
| `czyMapa` | `isMap` |
| `czyZbiór` | `isSet` |
| `jakoTablicę` | `castArray` |
| `naTablicę` | `toArray` |
| `naLiczbę` | `toNumber` |
| `naCałkowitą` | `toInteger` |
| `naCiąg` | `toString` |
| `parsujLiczbęCałkowitą` | `parseInt` |
| `unikalnyIdentyfikator` | `uniqueId` |
| `teraz` | `now` |

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 1209 z 1218 nazw publicznego API (mierzone: `lodash-es`, `łańcuch`, `obiekt _`, `typy lodash-es`, `opcje i wyniki lodash-es`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `lodash-es` | 304 | 0 | 304 |
| `łańcuch` | 275 | 3 | 278 |
| `obiekt _` | 305 | 2 | 307 |
| `typy lodash-es` | 4 | 0 | 4 |
| `opcje i wyniki lodash-es` | 321 | 4 | 325 |

- to samo słowo lub skrót po polsku: `separator`
- wymaga tego protokół języka (`JSON.stringify` woła `toJSON`, konwersja na wartość woła `valueOf`): `toJSON`, `valueOf`
- nie istnieje w czasie działania w lodash-es (jest tylko w typach): `noConflict`, `runInContext`
- Polskie opcje przyjmują polskie funkcje i metody (`odbij`, `dławij`, `skróć`, `szablon`), nie ich angielskie odpowiedniki. Polskie nazwy na obiekcie `_` z typami daje `import _ from '@polishts/lodash'`; `_` z lodash-es i z `@polishts/lodash` to ten sam obiekt. Pakiet `lodash` (CommonJS) to inny obiekt i polskich nazw nie ma.
<!-- /po-angielsku -->

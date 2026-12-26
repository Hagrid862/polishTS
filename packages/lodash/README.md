# @polishts/lodash

[lodash-es](https://lodash.com) z polskimi nazwami. To same aliasy: typy, przeciążenia i tree-shaking działają bez zmian.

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
- Łańcuchy `_()` i `chain` nie są przetłumaczone; użyj `potok`.
- Komunikaty lodasha (rzadkie `TypeError`) pozostają po angielsku.
- Funkcje spoza tabeli importuj wprost z `lodash-es`.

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

Polską nazwę ma 308 z 308 nazw publicznego API (mierzone: `lodash-es`, `typy lodash-es`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `lodash-es` | 304 | 0 | 304 |
| `typy lodash-es` | 4 | 0 | 4 |

- Opcje funkcji (`leading`, `trailing`, `maxWait`) oraz metody łańcucha i obiektu `_` nie są przetłumaczone ani mierzone.
<!-- /po-angielsku -->

# @polishts/vitest

Testy Vitest po polsku, pisane w plikach `*.test.plts` i `*.test.pltsx`. Wymaga Node.js >= 22.15 i Vitest >= 3.

```js
// vitest.config.mjs
import { defineConfig } from "vitest/config";
import polishts from "@polishts/vitest/plugin";

export default defineConfig({ plugins: [polishts()] });
```

Wtyczka dodaje `*.{test,spec}.plts(x)` do domyślnego `test.include`. Jeśli ustawiasz `include` sam, dopisz te rozszerzenia.

```ts
importuj { opisz, to, sprawdź, atrapa } z "@polishts/vitest";

opisz("koszyk", () => {
  to("liczy sumę", () => {
    sprawdź(2 + 2).będzie(4);
  });

  to("pobiera imię", asynchroniczna () => {
    stała pobierz = atrapa.funkcja().rozwiązuje("Ola");
    oczekuj sprawdź(pobierz(1)).rozwiązana.będzie("Ola");
    sprawdź(pobierz).wywołanaZ(1);
  });
});
```

Błędy wskazują linię w pliku `.plts`. `oczekuj` to słowo kluczowe (`await`), dlatego `expect` nazywa się `sprawdź`.

## Nazwy

Te same co w `@polishts/jest`: przejście między nimi to tylko zmiana importu.

| PolishTS | Vitest |
|---|---|
| `opisz`, `to` / `test` | `describe`, `it` / `test` |
| `.pomiń`, `.tylko`, `.doZrobienia`, `.każdy` | `.skip`, `.only`, `.todo`, `.each` |
| `przedWszystkimi`, `przedKażdym`, `poWszystkich`, `poKażdym` | `beforeAll`, `beforeEach`, `afterAll`, `afterEach` |
| `sprawdź(x)` | `expect(x)` |
| `.nie`, `.rozwiązana`, `.odrzucona` | `.not`, `.resolves`, `.rejects` |

| Dopasowanie | Vitest |
|---|---|
| `będzie`, `równy`, `ściśleRówny` | `toBe`, `toEqual`, `toStrictEqual` |
| `prawdziwy`, `fałszywy` | `toBeTruthy`, `toBeFalsy` |
| `jestPustką`, `jestNieokreślony`, `jestOkreślony`, `jestNaN` | `toBeNull`, `toBeUndefined`, `toBeDefined`, `toBeNaN` |
| `zawiera`, `zawieraRówny`, `maDługość`, `maWłaściwość` | `toContain`, `toContainEqual`, `toHaveLength`, `toHaveProperty` |
| `pasuje`, `pasujeDoObiektu`, `pasujeDoMigawki`, `rzuca` | `toMatch`, `toMatchObject`, `toMatchSnapshot`, `toThrow` |
| `większyNiż`, `większyLubRówny`, `mniejszyNiż`, `mniejszyLubRówny`, `bliski`, `instancją` | `toBeGreaterThan`, `toBeGreaterThanOrEqual`, `toBeLessThan`, `toBeLessThanOrEqual`, `toBeCloseTo`, `toBeInstanceOf` |
| `wywołana`, `wywołanaRazy`, `wywołanaZ`, `ostatnioWywołanaZ`, `zaKtórymśRazemZ` | `toHaveBeenCalled`, `…Times`, `…With`, `toHaveBeenLastCalledWith`, `toHaveBeenNthCalledWith` |
| `zwróciła`, `zwróciłaRazy`, `zwróciłaWartość` | `toHaveReturned`, `toHaveReturnedTimes`, `toHaveReturnedWith` |

Także: `sprawdź.cokolwiek`, `dowolnaInstancja`, `tablicaZawierająca`, `obiektZawierający`, `ciągZawierający`, `ciągPasujący`, `liczbaAsercji`, `sąAsercje`.

## Atrapy

`atrapa.funkcja`, `szpieguj`, `moduł`, `wyczyśćWszystkie`, `zresetujWszystkie`, `przywróćWszystkie`, `fikcyjnyCzas`, `prawdziwyCzas`, `przesuńCzas`, `uruchomWszystkieTimery`.
Na atrapie: `zwraca`, `zwracaRaz`, `rozwiązuje`, `rozwiązujeRaz`, `odrzuca`, `odrzucaRaz`, `implementacja`, `implementacjaRaz`, `wyczyść`, `zresetuj`, `przywróć`, `wywołania`.

```ts
atrapa.moduł("node:os", () => ({ hostname: atrapa.funkcja().zwraca("atrapa") }));
```

`atrapa.moduł` jest przenoszone nad importy, tak jak `vi.mock`. Musi być wywołane dokładnie w tej postaci (z `atrapa` zaimportowanym pod tą nazwą).

## Ograniczenia

- Testy `.plts` nie są sprawdzane typami; do tego użyj `plts --projekt` i `tsc`.
- Brak polskich odpowiedników migawek w linii (`toMatchInlineSnapshot`).

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 284 z 392 nazw publicznego API (mierzone: `Assertion`, `MockInstance`, `VitestUtils`, `vitest`, `typy vitest`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Assertion` | 53 | 103 | 156 |
| `MockInstance` | 17 | 0 | 17 |
| `VitestUtils` | 43 | 0 | 43 |
| `vitest` | 20 | 3 | 23 |
| `typy vitest` | 151 | 2 | 153 |

- styl asercji Chai (łańcuchy `to.be.a…`); w PolishTS używaj dopasowań `będzie`, `równy`, `zawiera`…: `Arguments`, `NaN`, `Throw`, `a`, `above`, `all`, `an`, `and`, `approximately`, `arguments`, `at`, `be`, `been`, `below`, `but`, `change`, `changes`, `closeTo`, `contain`, `containSubset`, `contains`, `decrease`, `decreases`, `deep`, `does`, `empty`, `eq`, `eql`, `eqls`, `equal`, `equals`, `exist`, `extensible`, `false`, `finite`, `frozen`, `greaterThan`, `greaterThanOrEqual`, `gt`, `gte`, `has`, `have`, `haveOwnProperty`, `haveOwnPropertyDescriptor`, `include`, `includes`, `increase`, `increases`, `instanceOf`, `instanceof`, `is`, `itself`, `key`, `keys`, `least`, `length`, `lengthOf`, `lessThan`, `lessThanOrEqual`, `lt`, `lte`, `match`, `matches`, `members`, `most`, `nested`, `null`, `of`, `ok`, `oneOf`, `ordered`, `own`, `ownProperty`, `ownPropertyDescriptor`, `property`, `respondTo`, `respondsTo`, `same`, `satisfies`, `satisfy`, `sealed`, `string`, `that`, `throw`, `throws`, `to`, `true`, `undefined`, `which`, `with`, `within`
- przestarzałe lub zdublowane nazwy z czasów Jest; mają polski odpowiednik pod nazwą podstawową: `lastCalledWith`, `lastReturnedWith`, `matchSnapshot`, `nthCalledWith`, `nthReturnedWith`, `toBeCalled`, `toBeCalledTimes`, `toBeCalledWith`, `toReturn`, `toReturnTimes`, `toReturnWith`, `toThrowError`
- cała biblioteka Chai, przekazywana dalej: `chai`
- klasy z deklaracji benchmarków, nieobecne w czasie działania: `BenchFactory`, `BenchTask`
- Opcje testów i plik `vitest.config` zostają po angielsku.
<!-- /po-angielsku -->

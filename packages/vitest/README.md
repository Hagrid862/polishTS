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

## Łańcuchy Chai

Po zaimportowaniu `@polishts/vitest` działają polskie łańcuchy na `expect(x)`, a przez `sprawdź(x).aby` także bez importowania `expect`:

```ts
sprawdź(2).aby.być.równy(2);
sprawdź([1, 2]).aby.mieć.długość(2);
sprawdź(osoba).aby.mieć.zagnieżdżone.właściwość("adres.miasto");
```

Znaczenie jest takie jak w Chai: `równy` to `equal` (`===`), a głębokie porównanie to `głębokoRówny` lub `głęboko.równy`. Pełną tabelę ma eksport `ŁAŃCUCHY`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 390 z 392 nazw publicznego API (mierzone: `Assertion`, `MockInstance`, `VitestUtils`, `vitest`, `typy vitest`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `Assertion` | 156 | 0 | 156 |
| `MockInstance` | 17 | 0 | 17 |
| `VitestUtils` | 43 | 0 | 43 |
| `vitest` | 23 | 0 | 23 |
| `typy vitest` | 151 | 2 | 153 |

- Opcje testów i plik `vitest.config` zostają po angielsku.
<!-- /po-angielsku -->

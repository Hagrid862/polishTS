# @polishts/jest

Testy Jest po polsku, pisane w plikach `*.test.plts` i `*.test.pltsx`. Wymaga Node.js >= 22.15 i Jest >= 29.

```js
// jest.config.cjs
module.exports = { preset: "@polishts/jest" };
```

```ts
importuj { opisz, to, sprawdź, atrapa } z "@polishts/jest";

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

Te same co w `@polishts/vitest`: przejście między nimi to tylko zmiana importu.

| PolishTS | Jest |
|---|---|
| `opisz`, `to` / `test` | `describe`, `it` / `test` |
| `.pomiń`, `.tylko`, `.doZrobienia`, `.każdy` | `.skip`, `.only`, `.todo`, `.each` |
| `przedWszystkimi`, `przedKażdym`, `poWszystkich`, `poKażdym` | `beforeAll`, `beforeEach`, `afterAll`, `afterEach` |
| `sprawdź(x)` | `expect(x)` |
| `.nie`, `.rozwiązana`, `.odrzucona` | `.not`, `.resolves`, `.rejects` |

| Dopasowanie | Jest |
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

`atrapa.moduł` jest przenoszone nad importy, tak jak `jest.mock`. Musi być wywołane dokładnie w tej postaci (z `atrapa` zaimportowanym pod tą nazwą).

## Ograniczenia

- Testy `.plts` nie są sprawdzane typami; do tego użyj `plts --projekt` i `tsc`.
- `atrapa.moduł` nie działa w trybie ESM Jest (`--experimental-vm-modules`).
- Preset ustawia `transform` tylko dla `.plts`/`.pltsx`. Jeśli masz też pliki TS lub ESM, dodaj dla nich własny wpis `transform`.
- Brak polskich odpowiedników migawek w linii (`toMatchInlineSnapshot`).

## Skróty Jest

| PolishTS | Jest |
|---|---|
| `toTylko` | `fit` |
| `toPomiń`, `testPomiń` | `xit`, `xtest` |
| `opiszTylko`, `opiszPomiń` | `fdescribe`, `xdescribe` |

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 160 z 160 nazw publicznego API (mierzone: `expect()`, `jest.fn()`, `jest`, `@jest/globals`, `typy @jest/globals`, `opcje i wyniki @jest/globals`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `expect()` | 39 | 0 | 39 |
| `jest.fn()` | 18 | 0 | 18 |
| `jest` | 50 | 0 | 50 |
| `@jest/globals` | 14 | 0 | 14 |
| `typy @jest/globals` | 0 | 0 | 0 |
| `opcje i wyniki @jest/globals` | 39 | 0 | 39 |

- Pliki konfiguracji i opcje `jest.config` zostają po angielsku.
<!-- /po-angielsku -->

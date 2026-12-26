# @polishts/testing-library

Testing Library dla Reacta z polskimi zapytaniami i zdarzeniami.

```tsx
importuj { renderuj, ekran, użytkownik } z "@polishts/testing-library";

stała klient = użytkownik();
renderuj(<Licznik />);
oczekuj klient.kliknij(ekran.pobierzPoRoli("button", { name: "Kliknięto 0" }));
ekran.pobierzPoTekście("Kliknięto 1");
```

Potrzebny jest DOM: w Vitest `environment: "jsdom"`, w Jest `testEnvironment: "jsdom"` (pakiet `jest-environment-jsdom`), a w `node:test`:

```sh
node --import global-jsdom/register --import @polishts/node/register --test
```

## Zapytania

Nazwa to rodzaj i cecha, np. `znajdźWszystkiePoRoli` = `findAllByRole`.

| Rodzaj | Testing Library |
|---|---|
| `pobierz`, `pobierzWszystkie` | `getBy`, `getAllBy` |
| `poszukaj`, `poszukajWszystkich` | `queryBy`, `queryAllBy` |
| `znajdź`, `znajdźWszystkie` | `findBy`, `findAllBy` |

| Cecha | Testing Library |
|---|---|
| `PoRoli`, `PoEtykiecie`, `PoPodpowiedzi` | `Role`, `LabelText`, `PlaceholderText` |
| `PoTekście`, `PoWartości`, `PoTekścieZastępczym` | `Text`, `DisplayValue`, `AltText` |
| `PoTytule`, `PoIdentyfikatorze` | `Title`, `TestId` |

Role i opcje (`"button"`, `name`) pozostają angielskie, bo pochodzą z ARIA.

## Pozostałe

- `renderuj` zwraca zapytania oraz `kontener`, `elementBazowy`, `przerenderuj`, `odmontuj`, `jakoFragment`, `pokaż`, `oryginał`.
- `ekran` (także `ekran.pokaż()`), `wewnątrz(element)`, `renderujHook`, `działaj`, `poczekajNa`, `poczekajNaZniknięcie`, `posprzątaj`.
- `użytkownik()`: `kliknij`, `kliknijDwukrotnie`, `wpisz`, `wyczyść`, `wybierz`, `odznacz`, `wgraj`, `najedź`, `zjedź`, `tabulator`, `klawiatura`.
- `zdarzenia` (`fireEvent`): `kliknij`, `zmień`, `wprowadź`, `prześlij`, `naciśnijKlawisz`, `puśćKlawisz`, `skup`, `opuść`.

Sprzątanie po teście jest automatyczne tylko przy globalnym `afterEach` (Jest, Vitest z `globals: true`); inaczej wywołaj `posprzątaj()`.
Brak dopasowań z `jest-dom`.

## Opcje i wyniki po polsku

Opcje `renderuj`, `renderujHook`, `poczekajNa`, `skonfiguruj`, `sformatujDom`, `wypiszDom`, `wypiszRole`, `utwórzZdarzenie` i wyszukiwania po atrybucie można pisać po polsku (`opakowanie`, `limitCzasu`, `dokładnie`); angielskie nazwy też działają. Wyniki `renderujHook`, `pobierzKonfigurację` i `pobierzSugerowaneZapytanie` mają polskie pola (`wynik`, `trybŚcisłyReacta`, `nazwaZapytania`).

```ts
stała hook = renderujHook((start) => useState(start), { właściwościPoczątkowe: 0 });
oczekuj poczekajNa(() => hook.wynik.current, { limitCzasu: 500 });
skonfiguruj({ atrybutIdentyfikatoraTestu: "data-id" });
```

Po polsku można też pisać opcje zapytań `pobierzPo…` i `znajdźPo…` (`nazwa`, `dokładnie`, `poziom`, `selektor`), `sformatuj.format` i `użytkownik`. Role (`"button"`) to nazwy ze standardu ARIA.

```ts
ekran.pobierzPoRoli("button", { nazwa: "Zapisz" });
stała u = użytkownik({ opóźnienie: nic, pomińNajechanie: prawda });
```

## Komunikaty po polsku

Po zaimportowaniu paczki pierwszy wiersz błędu zapytania jest po polsku (`Nie znaleziono elementu o roli: "link"`), także dla angielskich nazw zapytań w tym samym procesie. Lista ról i drzewo DOM pod spodem zostają w oryginale.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 249 z 253 nazw publicznego API (mierzone: `@testing-library/react`, `typy @testing-library/react`, `opcje i wyniki @testing-library/react`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@testing-library/react` | 77 | 0 | 77 |
| `typy @testing-library/react` | 66 | 0 | 66 |
| `opcje i wyniki @testing-library/react` | 106 | 4 | 110 |

- tych właściwości szuka sam React w elemencie przekazanym do `render`: `children`, `key`, `props`
- metody o tej nazwie szuka sam język przy zamianie obiektu na tekst: `toString`
- Role (`"button"`) to nazwy ze standardu ARIA. Surowe `zapytania`, `pobierzZapytaniaElementu` i `budujZapytania` mają nazwy i opcje jak w oryginale.
<!-- /po-angielsku -->

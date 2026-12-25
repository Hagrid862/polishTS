# @polishts/zod

Zod 4 z polskimi nazwami. Schematy to zwykłe schematy zoda, więc typy, inferencja i biblioteki przyjmujące zoda działają bez zmian.

```bash
npm install @polishts/zod zod
```

```ts
importuj { schemat, typ Wywnioskuj } z "@polishts/zod";

stała Osoba = schemat.obiekt({
  imie: schemat.ciąg().minimum(2),
  wiek: schemat.liczba().całkowita().nieujemna(),
  email: schemat.email().opcjonalny(),
});

typ Osoba = Wywnioskuj<rodzaj Osoba>;

stała wynik = Osoba.parsujBezpiecznie(dane);
jeżeli (wynik.sukces) console.log(wynik.dane.imie);
inaczej console.log(wynik.błąd.issues);
```

| PolishTS | zod |
|---|---|
| `schemat.ciąg`, `liczba`, `logiczna`, `data`, `obiekt`, `tablica`, `wyliczenie`, `unia`, `słownik` | `z.string`, `number`, `boolean`, `date`, `object`, `array`, `enum`, `union`, `record` |
| `schemat.wymuś.*` | `z.coerce.*` |
| `parsuj`, `parsujBezpiecznie` (`sukces`, `dane`, `błąd`) | `parse`, `safeParse` (`success`, `data`, `error`) |
| `opcjonalny`, `dopuszczaPustkę`, `domyślnie` | `optional`, `nullable`, `default` |
| `minimum`, `maksimum`, `długość`, `niepusty`, `wzorzec` | `min`, `max`, `length`, `nonempty`, `regex` |
| `sprawdź`, `przekształć`, `potok` | `refine`, `transform`, `pipe` |
| `rozszerz`, `wybierz`, `pomiń`, `częściowy` | `extend`, `pick`, `omit`, `partial` |
| `Wywnioskuj`, `BłądWalidacji`, `czytelnyBłąd` | `z.infer`, `ZodError`, `prettifyError` |

Pełna lista metod jest w `src/metody.ts`, a klas i funkcji w `src/reszta.ts`. Angielskie metody zoda nadal działają.

## Zachowanie przy imporcie

- Sam import `@polishts/zod` ustawia polski jako domyślny język **wszystkich** błędów zoda w procesie, także z `parse` i `safeParse` oraz schematów tworzonych przez inne biblioteki. Komunikaty ze schematu, z opcji wywołania i z `customError` mają pierwszeństwo.
- Wyłączenie: `wyłączPolskieBłędy()` przywraca poprzedni język; `ustawPolskieBłędy()` włącza polski z powrotem.
- Polskie metody są dodawane do klas zoda. Schematy utworzone **przed** pierwszym importem `@polishts/zod` ich nie mają.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

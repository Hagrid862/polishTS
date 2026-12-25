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

Pełna lista metod jest w `src/metody.ts`. Angielskie metody zoda nadal działają.

## Zachowanie przy imporcie

- Import nie zmienia języka błędów Zoda. Metody `parsuj`, `parsujBezpiecznie` i ich warianty asynchroniczne zwracają polskie komunikaty. Własne komunikaty ze schematu, opcji wywołania lub `customError` mają pierwszeństwo.
- Aby włączyć polskie komunikaty także dla `parse` i `safeParse` w całej aplikacji, wywołaj `ustawPolskieBłędy()`.
- Polskie metody są dodawane do klas zoda. Schematy utworzone **przed** pierwszym importem `@polishts/zod` ich nie mają.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

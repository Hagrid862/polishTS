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

## Pola schematów

`definicja` (`def`), `rodzaj` (`type`), `opis` (`description`), `kształt` (`shape`), `czyCałkowita` (`isInt`), `czySkończona` (`isFinite`), `wartośćMinimalna` i `wartośćMaksymalna` (`minValue`, `maxValue`), `dataMinimalna` i `dataMaksymalna` (`minDate`, `maxDate`). `schemat.adresEmail()` to `z.email()`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 602 z 651 nazw publicznego API (mierzone: `zod`, `ZodType`, `ZodString`, `ZodNumber`, `ZodArray`, `ZodObject`, `ZodDate`, `typy zod`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `zod` | 227 | 26 | 253 |
| `ZodType` | 45 | 0 | 45 |
| `ZodString` | 68 | 21 | 89 |
| `ZodNumber` | 64 | 1 | 65 |
| `ZodArray` | 50 | 1 | 51 |
| `ZodObject` | 60 | 0 | 60 |
| `ZodDate` | 49 | 0 | 49 |
| `typy zod` | 39 | 0 | 39 |

- to samo słowo lub skrót po polsku: `element`, `emoji`, `format`, `symbol`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `base64`, `base64url`, `cidrv4`, `cidrv6`, `cuid`, `cuid2`, `e164`, `guid`, `hex`, `iban`, `ipv4`, `ipv6`, `iso`, `json`, `jwt`, `ksuid`, `mac`, `nanoid`, `ulid`, `uuid`, `uuidv4`, `uuidv6`, `uuidv7`, `xid`
- Parametry schematów (`message`, `error`) i pola `ZodError.issues` zostają po angielsku; same komunikaty są polskie.
<!-- /po-angielsku -->

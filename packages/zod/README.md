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
inaczej console.log(wynik.błąd.problemy);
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

## Parametry po polsku

`schemat.*` i polskie metody przyjmują parametry po polsku; angielskie nazwy też działają. Klucze Twojego obiektu nie są przekładane.

```ts
stała Hasło = schemat.ciąg().minimum(8, { komunikat: "Za krótkie", przerwij: prawda });
stała wynik = Hasło.parsujBezpiecznie("abc", { zgłaszajWejście: prawda });
wynik.błąd?.problemy[0].komunikat;
wynik.błąd?.spłaszcz().błędyFormularza;
```

Tak samo działają `doSchematuJson` (`cel`, `niereprezentowalne`), `zeSchematuJson` i `konfigurujZoda` (`błądNiestandardowy`). `z.*` i angielskie metody chcą kluczy angielskich.

Po polsku piszesz też parametry eksportowanych funkcji (`minimalnaDługość(2, { komunikat })`, `sprawdźWarunek`, `kodek(a, b, { odkoduj, zakoduj })`), a w `sprawdźSzczegółowo`, `przekształć` i `wstępniePrzetwórz` problem zgłasza `kontekst.dodajProblem`:

```ts
stała Hasło = schemat.ciąg().sprawdźSzczegółowo((hasło, kontekst) => {
  jeżeli (hasło.length < 8) kontekst.dodajProblem({ kod: "custom", komunikat: "Za krótkie" });
});
```

## Zachowanie przy imporcie

- Sam import `@polishts/zod` ustawia polski jako domyślny język **wszystkich** błędów zoda w procesie, także z `parse` i `safeParse` oraz schematów tworzonych przez inne biblioteki. Komunikaty ze schematu, z opcji wywołania i z `customError` mają pierwszeństwo.
- Wyłączenie: `wyłączPolskieBłędy()` przywraca poprzedni język; `ustawPolskieBłędy()` włącza polski z powrotem.
- Polskie metody są dodawane do klas zoda. Schematy utworzone **przed** pierwszym importem `@polishts/zod` ich nie mają.

Uruchomienie: `pltsn plik.plts` z paczki `@polishts/node`.

## Pola schematów

`definicja` (`def`), `rodzaj` (`type`), `opis` (`description`), `kształt` (`shape`), `czyCałkowita` (`isInt`), `czySkończona` (`isFinite`), `wartośćMinimalna` i `wartośćMaksymalna` (`minValue`, `maxValue`), `dataMinimalna` i `dataMaksymalna` (`minDate`, `maxDate`). `schemat.adresEmail()` to `z.email()`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 779 z 913 nazw publicznego API (mierzone: `zod`, `ZodType`, `ZodString`, `ZodNumber`, `ZodArray`, `ZodObject`, `ZodDate`, `typy zod`, `opcje i wyniki zod`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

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
| `opcje i wyniki zod` | 177 | 85 | 262 |

- to samo słowo lub skrót po polsku: `element`, `emoji`, `format`, `symbol`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `base64`, `base64url`, `cidrv4`, `cidrv6`, `cuid`, `cuid2`, `e164`, `guid`, `hex`, `iban`, `ipv4`, `ipv6`, `iso`, `json`, `jwt`, `ksuid`, `mac`, `nanoid`, `ulid`, `uuid`, `uuidv4`, `uuidv6`, `uuidv7`, `xid`
- to samo słowo lub skrót po polsku: `alg`, `id`, `minimum`, `uri`
- słowa kluczowe standardu JSON Schema, które `doSchematuJson` i `zeSchematuJson` piszą i czytają dosłownie: `additionalItems`, `additionalProperties`, `allOf`, `anyOf`, `const`, `contains`, `contentEncoding`, `contentMediaType`, `contentSchema`, `dependentRequired`, `dependentSchemas`, `deprecated`, `else`, `examples`, `exclusiveMaximum`, `exclusiveMinimum`, `if`, `items`, `maxContains`, `maxItems`, `maxProperties`, `maximum`, `minContains`, `minItems`, `minProperties`, `not`, `oneOf`, `patternProperties`, `prefixItems`, `propertyNames`, `readOnly`, `then`, `title`, `unevaluatedItems`, `unevaluatedProperties`, `uniqueItems`, `writeOnly`
- pola klasy `Error`, których szuka sam język: `name`, `stack`
- wewnętrzne pole definicji schematu (`schemat.def`), które ustawia sam zod: `catchValue`, `checks`, `defaultValue`, `discriminator`, `entries`, `fn`, `getter`, `innerType`, `left`, `parts`, `reverseTransform`, `right`
- metody interfejsu `$ZodMemoizer`, które zod sam wywołuje na zapamiętywaczu: `alloc`, `attach`, `guard`
- wewnętrzne pole parametrów parsera, sprawdzeń (`_zod`) albo konfiguracji (`@internal`), które czyta sam zod: `Err`, `callee`, `issc`, `onattach`, `postProcessor`
- Parametry po polsku (`komunikat`, `przerwij`) przyjmują `schemat.*`, polskie metody i polskie funkcje; `z.*` i angielskie metody chcą kluczy angielskich.
- Funkcje `parsujSchematemBezpiecznie` i pokrewne oddają wynik zoda (`success`, `data`); `sukces` i `dane` ma wynik metody `parsujBezpiecznie`.
- Wynik `doSchematuJson` to JSON Schema, a `meta` zapisuje w nim pola pod nazwami standardu (`title`, `examples`).
<!-- /po-angielsku -->

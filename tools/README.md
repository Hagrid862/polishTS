# Narzędzia

## Nowa paczka

```bash
pnpm nowa-paczka <nazwa> <biblioteka-npm[@wersja]>
pnpm nowa-paczka tanstack-query @tanstack/react-query@5
```

Tworzy `packages/<nazwa>`: `package.json`, `tsconfig.json`, `tsconfig.test.json`, `src/index.ts`, `test/przyklad.plts`, test i polskie README. Wersje (i `@types/*`, gdy biblioteka nie ma własnych typów) odczytuje przez `npm view`; sprawdź je w `package.json`. Niczego nie instaluje. Nie nadpisuje katalogu z plikami.

Potem:

1. `pnpm install`
2. Uzupełnij miejsca `TODO`.
3. Dopisz paczkę do `powierzchnie.mjs` (co z publicznego API biblioteki ma mieć polskie nazwy).
4. `pnpm --filter @polishts/<nazwa>... build && pnpm sprawdz-nazwy && node tools/pokrycie.mjs --readme <nazwa> && pnpm --filter @polishts/<nazwa> test`

## Konwencje paczek

- To cienka nakładka: pod spodem zwykła biblioteka, z jej typami, inferencją i ekosystemem. Biblioteka jest w `peerDependencies` i `devDependencies`, nie w `dependencies`.
- Tylko ESM, `strict`, typy w `dist`. Aliasy (`export { x as y } from`) są lepsze niż własne opakowania.
- Nazwy po polsku, z ogonkami, w camelCase; klasy i typy w PascalCase. Fabryki: `utwórzX`. Hooki zachowują `use` (`useStan`).
- Jedno znaczenie = jedno słowo: patrz `slownik.mjs`. Nowe znaczenie, które powtórzy się w innych paczkach, dopisz tam.
- Eksport nie może być słowem PolishTS (`DICTIONARY` w core), np. `z`, `typ`, `liczba`, `usuń`, `nowy`. Takie nazwy mogą być tylko metodami lub polami obiektu (`schemat.liczba()`, `x.usuń()`), bo po kropce nic nie jest tłumaczone.
- Test uruchamia prawdziwy plik `.plts` importujący `../dist/index.js`. `scripts/typecheck-examples.mjs` sprawdza jego typy, `tsconfig.test.json` sprawdza typy testów.
- README po polsku, z tabelą PolishTS ↔ biblioteka.

## Generowane nazwy

Nazwy, których nikt nie dobierał ręcznie, pochodzą ze słowników:

- `typy.json`: typy bibliotek; `generuj-typy.mjs` zapisuje `packages/*/src/typy-pl.ts`,
- `globalne.json` i `skladowe.json`: nazwy globalne i składowe JavaScriptu, DOM i Node.js; `generuj-wbudowane.mjs` zapisuje `packages/wbudowane/src/gen-*.ts`. Pominięte nazwy wypisuje `wbudowane-pominiete.txt`.

Po zmianie słownika albo wersji biblioteki: `pnpm build && pnpm generuj && pnpm build`. Ręcznie napisane aliasy mają pierwszeństwo.

## Angielski tekst

`pnpm angielski` (część `pnpm test`) szuka angielskich zdań w dokumentacji, komentarzach i napisach. Linie, które muszą zostać, są wypisane z powodem w `WYJĄTKI` w `angielski.mjs`.

## Sprawdzanie nazw

```bash
pnpm build && pnpm sprawdz-nazwy      # część `pnpm test`
node tools/sprawdz-nazwy.mjs --wyjatki # znane odstępstwa
```

Sprawdza eksporty wszystkich paczek (poza `core`, `check`, `vscode`) pod kątem kolizji z `DICTIONARY` oraz nazwy aliasów, tabel tłumaczeń i metod-przelotek względem słownika. Złożenia (`zapiszJson`, `ustawNagłówek`) są dozwolone. To sprawdzanie heurystyczne: nazw nadanych w ciele zwykłej funkcji nie widzi. Istniejącego publicznego API nie zmieniamy; świadome odstępstwo dopisz z powodem do `WYJATKI`.

## Pokrycie polskimi nazwami

```bash
pnpm build && pnpm pokrycie            # test, część `pnpm test`
node tools/pokrycie.mjs --braki zod    # czego brakuje w jednej paczce
node tools/pokrycie.mjs --readme       # odświeża sekcje „Co zostaje po angielsku”
```

Nazwy odczytuje kompilator z zainstalowanej wersji biblioteki, dla powierzchni wpisanych w `powierzchnie.mjs`. Każda musi mieć polski alias albo wpis z powodem w `zostaje.mjs`. Test nie przechodzi też, gdy paczka nie jest nigdzie wpisana, wpis w `zostaje.mjs` jest zbędny albo sekcja w README jest nieaktualna.

Ograniczenia: powierzchnie to eksporty, typy i wybrane główne klasy, nie cała biblioteka; składowe dopasowywane są po nazwie (alias z dowolnego miejsca paczki liczy się dla każdej powierzchni); klucze opcji i pola wyników nie są mierzone.

## Niespójności, których sprawdzenie nie wyłapuje

- `Zapytanie` w `supertest` to całe żądanie HTTP, a `zapytanie` wszędzie indziej to query string.
- Ustawianie nagłówka: `ustawNagłówek` (express, nest), ale `nagłówek(nazwa, wartość)` (node, supertest); w express `nagłówek(nazwa)` czyta.
- Usuwanie: `usuń` (node `pliki`, dysk) i `skasuj` (HTTP).
- `sprawdź` to `expect` (jest, vitest), własna asercja (supertest) i `refine` (zod).
- `znajdź` to asynchroniczne `findBy` (testing-library) i synchroniczne `app.get` (nest).

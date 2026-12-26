# PolishTS

> Oryginalny PolishTS napisał **Mateusz Cichosz** ([@ressca](https://github.com/ressca)): [ressca/polishTS](https://github.com/ressca/polishTS). To jest fork.

<p align="center"><img src="assets/plts-logo.svg" alt="Logo PLTS projektu PolishTS" width="112" /></p>


**PolishTS** to translator źródło-do-źródła dla podzbioru TypeScript ze słowami składniowymi po polsku. Czyta pliki `.plts` i emituje `.ts`. W trybie TSX czyta `.pltsx` i emituje `.tsx`. Nie generuje JavaScriptu, nie sprawdza typów i nie zastępuje `tsc`, Reacta ani bundlera.

Bieżący kontrakt języka ma wersję **0.5** ([`LANGUAGE_SPEC.md`](LANGUAGE_SPEC.md)). Wydanie używa przebiegu metodą rekurencyjnego zejścia, który tłumaczy słowa według ich pozycji gramatycznej, parsera TypeScript z Babel oraz generatora kodu Babel. Błędy parsera są mapowane na pozycje w oryginalnym źródle. Translator nie jest translacją AST TypeScript na AST TypeScript; przed użyciem w dużym projekcie zapoznaj się z ograniczeniami.

- Kontrakt języka i słownika: [`LANGUAGE_SPEC.md`](LANGUAGE_SPEC.md)

## Nowe w 0.5

- Polskie formy pozostałych słów kluczowych: `nadklasa`, `w`, `spośród`, `wydaj`, `pobieracz`, `ustawiacz`, `zadeklaruj`, `przestrzeń_nazw`, `moduł`, `jest`, `wywnioskuj` i inne (tabela niżej).
- Polskie nazwy wbudowanych typów generycznych: `Częściowy<T>`, `Rekord<K, V>`, `Obietnica<T>`, `Tablica<T>`, …

## Nowe w 0.4

- Słowa wewnątrz `${...}` są tłumaczone.
- Source mapy: `transpilujZMapą` (`transpileWithMap`).
- `plts --projekt --obserwuj`.
- Nowe słowa: `nowy`, `nowa`, `usuń`, `przełącz`, `pustka`.

## Wymagania

- Node.js `>=18` dla paczki `@polishts/core` i CLI.
- Starter React/Vite używa Vite 8, więc wymaga Node.js 20.19+ lub 22.12+.
- Parser akceptuje składnię TypeScript obsługiwaną przez rozwiązaną wersję `@babel/parser`. Zgodność parsera Babel nie jest tym samym co zgodność kompilatora TypeScript; do sprawdzania wynikowych plików używaj `tsc`.

## Instalacja i CLI

> Paczka nie jest jeszcze opublikowana na npm; używaj jej z tego repozytorium.

```sh
npm install @polishts/core

plts src/program.plts                 # zapisuje ./program.ts
plts src/program.plts --wyjście wynik.ts          # zapisuje wskazany plik
plts src/program.plts --wypisz                    # wypisuje TypeScript na stdout
cat src/program.plts | plts --wejście-standardowe # czyta źródło ze stdin
plts --projekt                                    # tłumaczy wszystkie źródła projektu
plts --projekt --obserwuj                         # ponawia to po każdej zmianie
plts --pomoc
```

Domyślny wynik jest zapisywany w bieżącym katalogu pod nazwą bazową pliku wejściowego. `.pltsx` automatycznie włącza parser JSX i wybiera wynik `.tsx`. Opcja `--tsx` włącza ten tryb dla innej nazwy pliku:

```sh
plts src/App.pltsx                     # zapisuje ./App.tsx
plts src/App.plts --tsx --wyjście App.tsx
```

`--wejście-standardowe` i `--wypisz` wypisują wygenerowany kod na stdout. Tryb plikowy podaje ścieżkę wyniku. Błędy trafiają na stderr i kończą proces niezerowym kodem. Działają też angielskie nazwy flag (`--out`, `--print`, `--stdin`, `--project`, `--watch`, `--help`).

### Translacja projektu

Uruchom `plts --projekt` w katalogu głównym projektu, aby znaleźć wszystkie pliki `.plts` i `.pltsx` w skonfigurowanych ścieżkach. Domyślnie PolishTS skanuje `src/` i zapisuje lustrzane drzewo projektu w `pltsxGenerated/`. Polskie źródła zamienia na `.ts`/`.tsx`; pozostałe pliki z katalogu wejściowego, np. zwykły TypeScript, CSS i obrazy, kopiuje, aby zachować działanie importów względnych. Jeśli źródło `.plts`/`.pltsx` i plik `.ts`/`.tsx` wskazują tę samą ścieżkę wynikową, wynik powstaje ze źródła polskiego.

Utwórz `polishts.config.json`, aby zmienić ścieżki wejściowe albo katalog wyjściowy:

```json
{
  "include": ["src"],
  "exclude": ["src/fixtures"],
  "outDir": "pltsxGenerated"
}
```

Klucze można też pisać po polsku: `dołącz`, `wyklucz`, `katalogWyjściowy`. Gdy są obie nazwy, wygrywa angielska.

`include` i `exclude` to ścieżki względem katalogu głównego projektu; katalogi są skanowane rekurencyjnie. Katalog wynikowy jest zastępowany przy każdym uruchomieniu tylko wtedy, gdy PolishTS wcześniej go utworzył i oznaczył. Dodaj skonfigurowany katalog wynikowy do `.gitignore`. Przykład React/Vite pokazuje ten przepływ: skrypt `translate` uruchamia `plts --projekt`, a Vite i TypeScript korzystają z `pltsxGenerated/`.

### Konfiguracja React i Vite

Trzymaj polskie źródła i zasoby w `src/`. Vite powinien ładować wygenerowany plik wejściowy, a skrypty projektu tłumaczyć pliki przed uruchomieniem Vite lub TypeScriptu:

Odpowiedni fragment `package.json`:

```json
{
  "scripts": {
    "translate": "plts --projekt",
    "dev": "npm run translate && vite",
    "typecheck": "npm run translate && tsc --noEmit",
    "build": "npm run translate && tsc --noEmit && vite build"
  }
}
```

Konfiguracja projektu skanuje całe `src/`; dodanie kolejnego pliku `.pltsx` nie wymaga zmiany polecenia:

Plik `polishts.config.json`:

```json
{
  "include": ["src"],
  "outDir": "pltsxGenerated"
}
```

Wskaż w HTML Vite'a plik wejściowy z lustrzanego drzewa wynikowego:

Dodaj ten wpis do `index.html`:

```html
<script type="module" src="/pltsxGenerated/src/main.tsx"></script>
```

Jeśli projekt React/Vite używa aliasu importów `@/`, skieruj zarówno Vite, jak i TypeScript do wygenerowanego drzewa `src/`:

Plik `vite.config.ts`:

```ts
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(projectRoot, './pltsxGenerated/src') },
  },
});
```

Dodaj alias i katalog wynikowy do `tsconfig.app.json` (lub `tsconfig.json`):

```json
{
  "compilerOptions": {
    "paths": { "@/*": ["./pltsxGenerated/src/*"] }
  },
  "include": ["pltsxGenerated/src", "vite.config.ts"]
}
```

Na koniec wyklucz wygenerowany katalog z kontroli wersji:

```gitignore
/pltsxGenerated/
```

Starter w [`examples/react-vite/`](examples/react-vite/) zawiera kompletną, działającą konfigurację.

## Użycie biblioteki

```ts
import { transpiluj, BłądTranspilacji, WERSJA_JĘZYKA } from '@polishts/core';

console.log(WERSJA_JĘZYKA); // "0.5"
const wynik = transpiluj('stała wynik: liczba przypisz 42');
// const wynik: number = 42;

const tsx = transpiluj(
  'eksportuj funkcja App() { zwróć <h1>Cześć</h1>; }',
  { jsx: true },
);

try {
  transpiluj('stała =');
} catch (błąd) {
  if (błąd instanceof BłądTranspilacji) {
    console.error(błąd.rodzaj, błąd.położenie?.wiersz, błąd.położenie?.kolumna, błąd.message);
  }
}
```

`transpiluj(source, options?)` zwraca tekst, a `transpilujZMapą` obiekt z polami `kod` i `mapa` (`mapa.źródła`, `mapa.mapowania`…). Eksporty, opcje i pola mają też nazwy angielskie (`transpile`, `TranspileError`, `code`, `map`, `location`), bo używają ich inne narzędzia. Polskie pola wyników są niewyliczalne, więc nie zmieniają JSON-u mapy źródeł. Obecne opcje:

- `jsx?: boolean` — włącza parsowanie JSX; domyślnie `false`.
- `parser?: ParserAdapter` — przyjmuje zgodny parser z etykietą `version` (`wersja`) i funkcją `parse` (`parsuj`). Etykieta jest informacyjna; PolishTS nie sprawdza, czy parser odpowiada konkretnej wersji TypeScript.

- `nazwaPliku?: string` (`filename`) — tylko `transpilujZMapą`; nazwa źródła w mapie.

`BłądTranspilacji.rodzaj` ma wartość `parse` albo `transform`. `położenie`, jeśli jest dostępne, używa numeracji linii i kolumn od 1 w oryginalnym źródle. AST Babel jest szczegółem implementacji i nie jest zwracane.

## Słownik w skrócie

Tabela zawiera wszystkie wpisy obecne w słowniku implementacji. Wpis jest kandydatem do translacji, a nie bezwarunkową zamianą tekstową: jest tłumaczony tylko w pozycji słowa kluczowego. Nazwy w pozycjach deklaracji, właściwości, parametrów, aliasów importu i JSX pozostają niezmienione; nieliczne przypadki niejednoznaczne opisuje [`LANGUAGE_SPEC.md`](LANGUAGE_SPEC.md).


| Forma polska                                 | Forma TypeScript                   | Uwagi                                                          |
| -------------------------------------------- | ---------------------------------- | -------------------------------------------------------------- |
| `stała`                                     | `const`                            | Deklaracja zmiennej                                            |
| `zmienna`                                    | `let`                              | Deklaracja zmiennej                                            |
| `var`                                        | `var`                              | Akceptowane bez zmian                                          |
| `liczba`                                     | `number`                           | Pozycja typu prymitywnego                                      |
| `ciąg`, `łańcuch`                         | `string`                           | Pozycja typu prymitywnego                                      |
| `logiczna`                                   | `boolean`                          | Pozycja typu prymitywnego                                      |
| `dowolny`                                    | `any`                              | Pozycja typu prymitywnego                                      |
| `nieznany`                                   | `unknown`                          | Pozycja typu prymitywnego                                      |
| `nic`                                        | `void`                             | Pozycja typu prymitywnego                                      |
| `nigdy`                                      | `never`                            | Pozycja typu prymitywnego                                      |
| `obiekt`                                     | `object`                           | Pozycja typu prymitywnego                                      |
| `symbol`                                     | `symbol`                           | Akceptowane bez zmian                                          |
| `duża_liczba`                               | `bigint`                           | Pozycja typu prymitywnego                                      |
| `prawda`, `fałsz`                           | `true`, `false`                    | Pozycja literału logicznego                                   |
| `nieokreślony`                              | `undefined`                        | Pozycja wartości                                              |
| `i`, `lub`, `nie` | `&&`, `\|\|`, `!` | Operatory logiczne |
| `równa`, `różne`                          | `===`, `!==`                       | Pozycje operatorów porównania                                |
| `mniejsze`, `większe`                       | `<`, `>`                           | Pozycje operatorów porównania                                |
| `mniejsze_równe`, `większe_równe`         | `<=`, `>=`                         | Pozycje operatorów porównania                                |
| `przypisz`                                   | `=`                                | Przypisanie                                                    |
| `plus_równa`, `minus_równa`, `razy_równa` | `+=`, `-=`, `*=`                   | Przypisanie z operacją                                        |
| `podziel_równo`, `modulo_równa`            | `/=`, `%=`                         | Przypisanie z operacją                                        |
| `pytajnik_kropka`, `podwójne_pytajnik`      | `?.`, `??`                         | Optional chaining i nullish coalescing                         |
| `jeżeli`, `inaczej`                         | `if`, `else`                       | Instrukcje warunkowe                                           |
| `dla`, `dopóki`, `zrób`                    | `for`, `while`, `do`               | Pętle                                                         |
| `przerwij`, `kontynuuj`, `zwróć`           | `break`, `continue`, `return`      | Sterowanie przepływem                                         |
| `przypadku`, `domyślny`                     | `case`, `default`                  | `domyślny` jest rozpoznawane w pozycji podobnej do `default:` |
| `funkcja`, `asynchroniczna`, `oczekuj`       | `function`, `async`, `await`       | Składnia funkcji                                              |
| `klasa`, `rozszerza`, `implementuj`          | `class`, `extends`, `implements`   | Składnia klas                                                 |
| `konstruktor`                                | `constructor`                      | Element klasy                                                  |
| `modyfikator`, `tylko_czytelny`              | `readonly`                         | Modyfikator                                                    |
| `publiczny`, `publiczne`                     | `public`                           | Modyfikator                                                    |
| `prywatny`, `prywatne`                       | `private`                          | Modyfikator                                                    |
| `chroniony`, `chronione`                     | `protected`                        | Modyfikator                                                    |
| `statyczny`, `abstrakcyjna`                  | `static`, `abstract`               | Modyfikatory klasy                                             |
| `ten`, `rodzaj`, `instancja`                 | `this`, `typeof`, `instanceof`     | Kandydaci do translacji tokenu                                 |
| `interfejs`, `typ`                           | `interface`, `type`                | Deklaracje                                                     |
| `enumeracja`, `wyliczenie`                   | `enum`                             | Dwa aliasy                                                     |
| `importuj`, `eksportuj`                      | `import`, `export`                 | Deklaracje modułu                                             |
| `domyślny_eksport`                          | `export default`                   | Domyślny eksport                                              |
| `jako`                                       | `as`                               | Alias/asercja typu                                             |
| `z`                                          | `from`                             | W klauzuli import/export                                      |
| `narzędzie`, `klucze`                       | `keyof`                            | Operator typów                                                |
| `spełnia`                                   | `satisfies`                        | Operator TypeScript`satisfies`                                 |
| `spróbuj`, `złap`, `na_koniec`, `rzuć`    | `try`, `catch`, `finally`, `throw` | Obsługa wyjątków                                            |
| `zmienna_funkcyjna` | `var` | Słowo deklaracji zmiennej |
| `w` | `in` | W miejscu operatora, w `dla (… w …)`, typach mapowanych i wariancji `<w T>` |
| `spośród` | `of` | W nagłówku `dla` |
| `nadklasa` | `super` | Przed `(`, `.` lub `[`, o ile nie jest zadeklarowaną nazwą |
| `nadpisuje`, `akcesor`, `pobieracz`, `ustawiacz` | `override`, `accessor`, `get`, `set` | Modyfikatory składowych i akcesory |
| `nowy.cel` | `new.target` | `cel` tylko po `nowy.`; w `importuj.meta` słowo `meta` zostaje |
| `wydaj` | `yield` | Także samo `wydaj;` i `wydaj*` |
| `używając` | `using` | Także `oczekuj używając` |
| `debuguj` | `debugger` | Samodzielna instrukcja; `debuguj()` to wywołanie |
| `wraz_z`, `z_asercją` | `with`, `assert` | Atrybuty importu; `wraz_z (o)` to instrukcja `with` |
| `odroczony` | `defer` | `importuj odroczony * jako …` |
| `wymagaj` | `require` | `wymagaj(…)` / `wymagaj.x`, o ile nie jest zadeklarowaną nazwą |
| `zadeklaruj` | `declare` | Przed deklaracją |
| `przestrzeń_nazw`, `moduł`, `globalny` | `namespace`, `module`, `global` | Deklaracje |
| `jest`, `zapewnia` | `is`, `asserts` | Predykaty typów |
| `wywnioskuj`, `unikalny` | `infer`, `unique` | Operatory typów |
| `wyjściowy` | `out` | Wariancja parametru typu |
| `wbudowany` | `intrinsic` | Pozycja typu |
| `nowy`, `nowa`, `usuń`, `przełącz`, `pustka` | `new`, `new`, `delete`, `switch`, `null` | Dodane w 0.4 |

`new`, `null`, `switch` i pozostałe słowa można nadal pisać po angielsku; obie pisownie można mieszać.

### Wbudowane typy generyczne

Tłumaczone tylko tam, gdzie oczekiwany jest typ, tylko przed `<` i tylko wtedy, gdy plik sam nie deklaruje ani nie importuje tej nazwy. Globalny `interface Parametry` albo zaimportowany `Rekord` zachowują więc swoje nazwy.

| PolishTS | TypeScript |
| --- | --- |
| `Częściowy<…>` | `Partial<…>` |
| `Wymagany<…>` | `Required<…>` |
| `TylkoDoOdczytu<…>` | `Readonly<…>` |
| `Wybrane<…>` | `Pick<…>` |
| `Pomiń<…>` | `Omit<…>` |
| `Rekord<…>` | `Record<…>` |
| `Wyklucz<…>` | `Exclude<…>` |
| `Wyodrębnij<…>` | `Extract<…>` |
| `NiePusty<…>` | `NonNullable<…>` |
| `TypZwracany<…>` | `ReturnType<…>` |
| `Parametry<…>` | `Parameters<…>` |
| `ParametryKonstruktora<…>` | `ConstructorParameters<…>` |
| `TypInstancji<…>` | `InstanceType<…>` |
| `TypParametruTen<…>` | `ThisParameterType<…>` |
| `BezParametruTen<…>` | `OmitThisParameter<…>` |
| `TypTen<…>` | `ThisType<…>` |
| `WielkimiLiterami<…>` | `Uppercase<…>` |
| `MałymiLiterami<…>` | `Lowercase<…>` |
| `ZWielkiejLitery<…>` | `Capitalize<…>` |
| `ZMałejLitery<…>` | `Uncapitalize<…>` |
| `Oczekiwany<…>` | `Awaited<…>` |
| `BezWnioskowania<…>` | `NoInfer<…>` |
| `Obietnica<…>` | `Promise<…>` |
| `Tablica<…>` | `Array<…>` |
| `TablicaTylkoDoOdczytu<…>` | `ReadonlyArray<…>` |

## Czego język nie tłumaczy

- `package` — słowo zarezerwowane, za którym nie stoi żadna składnia; nie ma czego tłumaczyć.
- `arguments`, `eval`, `meta` (w `importuj.meta`) — wbudowane nazwy, nie słowa kluczowe (`meta` to też polskie słowo).
- Samo `require` (`rodzaj require`): `wymagaj` jest rozpoznawane tylko przed `(` lub `.`.
- Dyrektywy w rodzaju `"use strict"` i komentarze sterujące `// @ts-ignore` — narzędzia porównują je dosłownie.
- Nazwy składowych wbudowanych i bibliotecznych API; od nich są paczki z polskimi nazwami, nie sam język.

## Przykład: `.plts` → `.ts`

Wejście:

```ts
// greeting.plts
eksportuj funkcja powitaj(imie: ciąg): ciąg {
  zwróć "Cześć, " + imie;
}
```

Wygenerowany TypeScript (formatowanie może zależeć od Babel):

```ts
export function powitaj(imie: string): string {
  return "Cześć, " + imie;
}
```

## React i TSX

Używaj zwykłych tagów JSX, propsów Reacta i nazw hooków. PolishTS nie tłumaczy nazw tagów HTML, nazw komponentów, propsów, API hooków, tekstu JSX ani wartości atrybutów w cudzysłowach. Kod wewnątrz klamrowych wyrażeń JSX jest kodem PolishTS/TypeScript i przechodzi przez ten sam translator słów kluczowych.

```tsx
// App.pltsx
typ Props = { imię: ciąg };

eksportuj funkcja Powitanie({ imię }: Props) {
  zwróć <h1>Cześć, {imię}!</h1>;
}
```

Repozytorium zawiera uruchamialny [starter React + Vite](examples/react-vite/). Po pobraniu repozytorium:

```sh
cd examples/react-vite
npm ci
npm run dev       # tłumaczy .pltsx, a następnie uruchamia Vite
npm run typecheck # tłumaczy, a następnie uruchamia tsc --noEmit
npm run build     # tłumaczy, sprawdza typy i buduje produkcyjnie w Vite
```

Starter używa `jsx: "react-jsx"` w TypeScripcie. PolishTS zachowuje składnię JSX; wybrany runtime kontroluje konfiguracja TypeScript projektu. PolishTS nie zamienia JSX na `React.createElement`.

## Jak działa translacja

1. Przebieg metodą rekurencyjnego zejścia śledzi gramatykę TypeScript i zapisuje słowa stojące w pozycji słowa kluczowego. Nazwy składowych i deklaracji, literały, komentarze i tekst JSX nigdy w niej nie stoją.
2. Te słowa są zamieniane według słownika; reszta jest kopiowana bez zmian.
3. Babel parsuje przetłumaczony tekst jako moduł TypeScript. Tryb TSX dodaje wtyczkę JSX. W obu trybach działają dekoratory legacy.
4. Generator Babel wypisuje program. Może zmieniać odstępy i interpunkcję; domyślnie zachowuje komentarze.

Błędy Babel są opakowywane w `BłądTranspilacji` (`TranspileError`), a ich pozycje są mapowane przez tabelę offsetów tokenów do oryginalnego źródła. `transpilujZMapą` zwraca pełną source mapę.

## Bieżące ograniczenia

- Słowo ze słownika zadeklarowane jako nazwa bywa niejednoznaczne (`nie(x)` przy zmiennej `nie`). Reguły opisuje specyfikacja.
- Przy błędnym źródle translacja w okolicy błędu jest przybliżona; błąd zgłasza Babel.
- Akceptacja przez parser Babel nie gwarantuje, że `tsc` zaakceptuje wynik lub że kod będzie typowany poprawnie. PolishTS nie uruchamia TypeScript checkera.
- Wynik formatuje Babel. CLI nie zapisuje plików source map, a tryb projektowy nie sprawdza typów wygenerowanego drzewa.
- Zakres składni TypeScript zależy od wybranej wersji parsera Babel. Adapter parsera może podmienić funkcję parsera, ale pole `version` jest tylko opisowe.

## Rozwój i weryfikacja

```sh
pnpm install
pnpm test
```

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 26 z 28 nazw publicznego API (mierzone: `@polishts/core`, `flagi plts`, `typy @polishts/core`, `opcje i wyniki @polishts/core`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@polishts/core` | 10 | 0 | 10 |
| `flagi plts` | 6 | 0 | 6 |
| `typy @polishts/core` | 3 | 0 | 3 |
| `opcje i wyniki @polishts/core` | 7 | 2 | 9 |

- to samo słowo lub skrót po polsku: `parser`
- nazwy formatów i standardów bez polskiego odpowiednika (UUID, JWT, IPv4, JSON, HTML…): `jsx`
- Opcje i `polishts.config.json` przyjmują też polskie klucze (`nazwaPliku`, `dołącz`, `wyklucz`, `katalogWyjściowy`), a wyniki i błędy mają polskie pola (`kod`, `mapa`, `położenie`). Są niewyliczalne, więc JSON mapy źródeł się nie zmienia. Słowa języka opisuje `LANGUAGE_SPEC.md`.
<!-- /po-angielsku -->

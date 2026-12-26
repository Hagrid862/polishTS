# Kontrakt języka PolishTS 0.5

Dokument opisuje słownik obecny w `src/dictionary.ts` i zachowanie zaimplementowane w lexerze, translatorze oraz parserze. „Wpis słownika” nie oznacza bezwarunkowej zamiany — translacja zależy od pozycji gramatycznej słowa.

## 1. Model przetwarzania

Implementacja wykonuje następujące etapy:

1. `translate(source)` przechodzi przez źródło metodą rekurencyjnego zejścia. Śledzi gramatykę TypeScript (i TSX) zapisaną angielskimi lub polskimi słowami kluczowymi i zapisuje, które słowa stoją w pozycji słowa kluczowego: instrukcja, operator w wyrażeniu, typ lub klauzula modułu. Nazwy składowych i deklaracji, etykiety, komentarze, literały, nazwy tagów i atrybutów JSX oraz tekst JSX nigdy nie są w takiej pozycji. Ten sam przebieg zapisuje osobno polskie nazwy atrybutów na elementach wbudowanych JSX (zob. [JSX](#jsx)). Przebieg nie buduje drzewa i nie zgłasza błędów; skaner czyta wyrażenia regularne, template literal i tekst JSX tylko wtedy, gdy wymaga tego gramatyka.
2. Zapisane słowa są zamieniane według `DICTIONARY`. Pozostałe znaki są kopiowane bez zmian; powstaje tabela offsetów wyniku do źródła.
3. Babel parsuje przetłumaczony tekst jako moduł TypeScript. `jsx: true` włącza JSX; w obu trybach działają dekoratory legacy. Wszystkie błędy składni pochodzą z tego etapu.
4. Generator Babel emituje sformatowany kod z komentarzami.

O tłumaczeniu decyduje pozycja słowa, a nie jego sąsiedzi. Pisownię TypeScript można mieszać z polską.

## 2. Tryby wejścia i parser

| Wejście/użycie | Parser JSX | Zamierzony wynik |
| --- | --- | --- |
| `transpile(source)` | Wyłączony | Tekst TypeScript |
| `transpile(source, { jsx: true })` | Włączony | TypeScript z zachowanym JSX |
| CLI `.plts` | Wyłączony bez `--tsx` | `.ts` |
| CLI `.pltsx` | Włączany automatycznie | `.tsx` |
| CLI `--tsx` | Włączony | Domyślnie `.tsx` dla pliku |
| CLI `--projekt` | Włączany dla plików `.pltsx` | Domyślnie kopiuje skonfigurowane drzewo projektu do `pltsxGenerated/` |

Domyślnym parserem jest `@babel/parser` rozwiązany przez lockfile pakietu. Używane są pluginy Babel `typescript`, `decorators-legacy`, `decoratorAutoAccessors` i `deferredImportEvaluation`; TSX dodatkowo używa `jsx`. Publiczny `ParserAdapter` pozwala podmienić funkcję parsera. Pole `version` jest informacyjne — implementacja nie wymusza wersji gramatyki TypeScript ani nie ustawia opcji kompilatora.

Gramatyka zależy więc od wybranego wydania parsera Babel. Sprawdzanie typów i zgodności kompilatora/targetu to osobny etap wykonywany przez TypeScript (`tsc`).

## 3. Słownik translacji

Tabela jest wygenerowana na podstawie obecnego słownika implementacji. Kolumna kontekstu podsumowuje działanie; nie gwarantuje rozpoznania każdej możliwej pozycji składniowej.

| Token wejściowy | Token(y) wynikowe | Obecny kontekst/uwagi |
| --- | --- | --- |
| `stała` | `const` | Słowo deklaracji zmiennej |
| `zmienna` | `let` | Słowo deklaracji zmiennej |
| `var` | `var` | Wpis bez zmiany zapisu |
| `liczba` | `number` | Pozycja typu |
| `ciąg`, `łańcuch` | `string` | Pozycja typu |
| `logiczna` | `boolean` | Pozycja typu |
| `dowolny` | `any` | Pozycja typu |
| `nieznany` | `unknown` | Pozycja typu |
| `nic` | `void` | Pozycja typu; operator `void` w wyrażeniu |
| `nigdy` | `never` | Pozycja typu |
| `obiekt` | `object` | Pozycja typu |
| `symbol` | `symbol` | Bez zmiany pisowni |
| `duża_liczba` | `bigint` | Pozycja typu |
| `prawda`, `fałsz` | `true`, `false` | Literał lub typ literałowy, o ile nie jest zadeklarowaną nazwą |
| `nieokreślony` | `undefined` | Wartość lub typ, o ile nie jest zadeklarowaną nazwą |
| `i` | `&&` | W miejscu operatora dwuargumentowego |
| `lub` | `||` | W miejscu operatora dwuargumentowego |
| `nie` | `!` | Operator przedrostkowy przed operandem |
| `równa`, `różne` | `===`, `!==` | W miejscu operatora dwuargumentowego |
| `mniejsze`, `większe` | `<`, `>` | W miejscu operatora dwuargumentowego; nigdy jako ogranicznik generyków |
| `mniejsze_równe`, `większe_równe` | `<=`, `>=` | W miejscu operatora dwuargumentowego |
| `przypisz` | `=` | Token przypisania |
| `plus_równa`, `minus_równa`, `razy_równa` | `+=`, `-=`, `*=` | Tokeny przypisania z operacją |
| `podziel_równo`, `modulo_równa` | `/=`, `%=` | Tokeny przypisania z operacją |
| `pytajnik_kropka`, `podwójne_pytajnik` | `?.`, `??` | Optional chaining i nullish coalescing |
| `jeżeli`, `inaczej` | `if`, `else` | Początek instrukcji; `inaczej` po swoim `if` |
| `dla`, `dopóki`, `zrób` | `for`, `while`, `do` | Początek instrukcji |
| `przerwij`, `kontynuuj`, `zwróć` | `break`, `continue`, `return` | Początek instrukcji |
| `przypadku` | `case` | Słowo etykiety switch |
| `domyślny` | `default` | Etykieta w `switch` lub po `eksportuj` |
| `funkcja` | `function` | Deklaracja lub wyrażenie funkcji |
| `asynchroniczna`, `oczekuj` | `async`, `await` | Wpisy słownika; używać/testować w zwykłych pozycjach TS |
| `klasa` | `class` | Deklaracja lub wyrażenie klasy |
| `rozszerza` | `extends` | Wpis słownika; kontekst klasy/typu parsuje Babel |
| `implementuj` | `implements` | Modyfikator deklaracji klasy |
| `konstruktor` | `constructor` | Nazwa składowej klasy, po której stoi `(` |
| `modyfikator`, `tylko_czytelny` | `readonly` | Modyfikatory |
| `publiczny`, `publiczne` | `public` | Modyfikatory |
| `prywatny`, `prywatne` | `private` | Modyfikatory |
| `chroniony`, `chronione` | `protected` | Modyfikatory |
| `statyczny`, `abstrakcyjna` | `static`, `abstract` | Modyfikatory klasy |
| `ten`, `rodzaj`, `instancja` | `this`, `typeof`, `instanceof` | `this` jako wartość, typ lub pierwszy parametr `this:` |
| `interfejs`, `typ` | `interface`, `type` | Deklaracja |
| `enumeracja`, `wyliczenie` | `enum` | Deklaracja |
| `importuj`, `eksportuj` | `import`, `export` | Instrukcja modułu |
| `domyślny_eksport` | `export default` | Zamiana wielotokenowa |
| `jako` | `as` | Token aliasu/asercji typu |
| `z` | `from` | Klauzula modułu, między nazwami a ścieżką |
| `narzędzie`, `klucze` | `keyof` | Operator typu |
| `spełnia` | `satisfies` | Token TypeScript `satisfies` |
| `spróbuj`, `złap`, `na_koniec`, `rzuć` | `try`, `catch`, `finally`, `throw` | Początek instrukcji |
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


## 4. Nazwy, literały, komentarze i JSX

### Nazwy

Słowo ze słownika użyte jako nazwa jest zachowywane:

- Nazwy składowych są zawsze zachowywane: składowe obiektów, klas, interfejsów, literałów typów i enumów, wszystko po `.` i `?.`, nazwy w specyfikatorach importu i eksportu, tagi i atrybuty JSX (poza polskimi atrybutami na elementach wbudowanych, zob. niżej).
- Nazwy deklaracji są zawsze zachowywane: zmienne, funkcje, klasy, typy, parametry typów, parametry, wzorce, importy i etykiety.
- Odwołanie jest tłumaczone, chyba że gramatyka lub deklaracja wskazuje, że to nazwa. Deklaracje są śledzone zakresami, osobno dla wartości i typów.

Niektóre programy można odczytać dwojako. Rozstrzygają to reguły:

- Zadeklarowana nazwa ma pierwszeństwo przed wartością, typem lub operatorem o tej pisowni: po `stała prawda = 1` słowo `prawda` w tym zakresie oznacza zmienną, a po `typ liczba = string` zapis `: liczba` oznacza ten typ.
- Zadeklarowane `nie`, `rodzaj`, `usuń`, `nowy`, `oczekuj`, `funkcja` itp. są nadal operatorem lub słowem kluczowym przed zwykłą nazwą lub literałem (`nie x`), a w innym przypadku nazwą (`nie(x)`, `nie - 1`). Bez deklaracji `nie(x)` oznacza `!(x)`.
- Słowo instrukcji, po którym stoi `=`, `.`, `,`, `)` itp., jest zmienną (`zwróć = 1`). Przed `(` jest nazwą tylko wtedy, gdy ją zadeklarowano.
- Operator słowny na początku wiersza jest operatorem tylko wtedy, gdy w tym samym wierszu następuje operand (`i b`); `i++` i `i = 0` to instrukcje dotyczące `i`.
- Jak w TypeScript, `new()` w literale typu lub interfejsie to sygnatura konstruktora, więc `nowy()` również. W klasie lub obiekcie `nowy()` jest nazwą metody.
- Pierwszy parametr `ten:` funkcji (nie strzałkowej) to parametr `this` z TypeScript. Samo `ten` oznacza zwykły parametr. Dla `this` bez adnotacji typu zachowaj pisownię angielską. W klasie `konstruktor(` to konstruktor.

### Komentarze i literały

Komentarze liniowe/blokowe i tekst w pojedynczych/podwójnych cudzysłowach są nieprzezroczyste dla translacji. Escape’y w cytowanych tekstach są skanowane, by escaped quote nie kończył tokenu. O tym, czy `/` zaczyna wyrażenie regularne, czy dzielenie, decyduje gramatyka; wyrażenia regularne są kopiowane.

Tekst template literal jest chroniony; kod wewnątrz interpolacji `${...}` jest tłumaczony jak każdy inny.

### JSX

JSX jest dostępny tylko w jawnym trybie JSX. CLI wybiera go dla `.pltsx` i `--tsx`; biblioteka używa `{ jsx: true }`. Nazwy tagów, tekstowe wartości atrybutów i tekst dzieci nigdy nie są tłumaczone; kod wewnątrz `{ ... }` jest tłumaczony. `translate(source)` wywołane bez opcji `jsx` samo wykrywa elementy.

#### Polskie atrybuty elementów wbudowanych

Na **elementach wbudowanych** polskie nazwy atrybutów są zamieniane na nazwy DOM i Reacta. Element wbudowany to tag zaczynający się małą literą, bez kropki i łącznika (`div`, `svg`, `linearGradient`); nazwy tagów zostają, bo to standard HTML.

```tsx
<div klasa="karta" przyKliknięciu={wybierz} {...reszta}>…</div>
// → <div className="karta" onClick={wybierz} {...reszta}>…</div>
```

- Tabela par jest w `src/atrybuty.ts` i jest eksportowana jako `ATRYBUTY` (`@polishts/core/atrybuty`); tej samej używa `utwórzElement` z `@polishts/react`. Np. `klasa` → `className`, `dlaPola` → `htmlFor`, `klucz` → `key`, `referencja` → `ref`, `wartość` → `value`, `przyZmianie` → `onChange`; wariant przechwytujący zdarzenia kończy się na `Przechwytująco`.
- Angielskie nazwy działają dalej, a atrybuty spoza tabeli (`data-*`, `aria-*`) zostają.
- Na komponentach (`<Odnośnik>`, `<a.b>`), elementach niestandardowych (`<moj-element>`) i atrybutach z przestrzenią nazw nic nie jest zmieniane: komponent sam decyduje, jakie propsy przyjmuje.
- Spread `{...x}` zostaje bez zmian; obiekt rozkładany na element musi mieć angielskie klucze.
- Ta sama nazwa polska i angielska na jednym elemencie (`klasa` i `className`) to zwykły błąd powtórzonego atrybutu w TypeScripcie.
- Source mapy i diagnostyki `pltsc` wskazują polską nazwę w źródle. Typy bierze TypeScript z atrybutu angielskiego, więc komunikaty błędów mogą wymieniać angielską nazwę.

PolishTS zachowuje JSX dla dalszego toolchainu TypeScript/React. Nie obniża go do `React.createElement`. Opcję TypeScript `jsx` (`react-jsx`, `react` lub `preserve`) ustawia projekt korzystający z wyniku.

## 5. Składnia TypeScript i pass-through

Translator zmienia tylko słowa ze słownika w pozycjach słów kluczowych. Następnie Babel parsuje wynik jako TypeScript (i opcjonalnie JSX). Testy przekładają prawdziwy kod TypeScript na polskie słowa kluczowe i z powrotem, wymagając identycznego AST; to szerokie pokrycie, ale nie dowód obsługi każdej formy TypeScript.

Nie ma opcji konfiguracji „wersji języka TypeScript”: gramatykę parsera określa wybrane wydanie Babel. `ParserAdapter` zastępuje funkcję parsującą, lecz nie negocjuje wersji parsera z TypeScriptem.

## 6. Diagnostyka i wynik

`TranspileError` udostępnia `kind: 'parse' | 'transform'`, komunikat, opcjonalne `location` i pierwotny błąd parsera/generatora w `cause`. Pozycje błędów parsowania są mapowane z offsetów tekstu przetworzonego na oryginalne źródło przez tabelę offsetów tokenów. Translator nie zapisuje plików source map; samą mapę zwraca `transpileWithMap` (`transpilujZMapą`).

Generator Babel może normalizować białe znaki, średniki i łamanie wierszy. Wynik to źródło TypeScript/TSX, nie JavaScript. PolishTS nie sprawdza typów, nie rozwiązuje importów, nie uruchamia kodu ani nie buduje projektu.

## 7. Wersjonowanie gramatyki

Pakiet eksportuje `LANGUAGE_VERSION`, obecnie `0.5`. Wersjonuje ona udokumentowany słownik/zachowanie, a nie numer npm ani wersję parsera Babel/TypeScript. Wersja 0.5 dodaje polskie formy pozostałych słów kluczowych i kontekstowych TypeScript (tabela wyżej) oraz wbudowanych typów generycznych. Wersja 0.4 dodaje `nowy`, `nowa` (`new`), `usuń` (`delete`), `przełącz` (`switch`), `pustka` (`null`) i tłumaczenie wewnątrz interpolacji. Każda stabilna zmiana słownika powinna aktualizować ten dokument, testy oraz `LANGUAGE_VERSION`, jeśli zmienia się kontrakt.

## Czego język nie tłumaczy

- `package` — słowo zarezerwowane, za którym nie stoi żadna składnia; nie ma czego tłumaczyć.
- `arguments`, `eval`, `meta` (w `importuj.meta`) — wbudowane nazwy, nie słowa kluczowe (`meta` to też polskie słowo).
- Samo `require` (`rodzaj require`): `wymagaj` jest rozpoznawane tylko przed `(` lub `.`.
- Dyrektywy w rodzaju `"use strict"` i komentarze sterujące `// @ts-ignore` — narzędzia porównują je dosłownie.
- Nazwy składowych wbudowanych i bibliotecznych API; od nich są paczki z polskimi nazwami, nie sam język.

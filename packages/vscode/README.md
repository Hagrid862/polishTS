# PolishTS dla VS Code

Obsługa plików `.plts` i `.pltsx`:

- kolorowanie składni (słowa kluczowe generowane ze słownika `@polishts/core`),
- konfiguracja języka (komentarze, nawiasy, wcięcia) i snippety z polskimi prefiksami (`stała`, `funkcja`, `jeżeli`, `dla`, `komponent` i inne),
- błędy typów w trakcie pisania, podpowiedzi po najechaniu, uzupełnianie (także polskie słowa kluczowe) i przechodzenie do definicji, na podstawie `@polishts/check`.

## Budowanie i instalacja

```sh
pnpm --filter @polishts/vscode... build
code --install-extension packages/vscode/polishts.vsix
```

Aby uruchomić rozszerzenie bez instalowania:

```sh
code --extensionDevelopmentPath="$PWD/packages/vscode/dist/extension"
```

Rozszerzenie nie jest opublikowane w Marketplace.

## Ograniczenia

- Błędy są pokazywane tylko dla otwartych plików `.plts`/`.pltsx`; cały projekt sprawdza `pltsc`.
- W plikach `.ts` wbudowana obsługa TypeScript w VS Code nie widzi typów z `.plts`.
- Brak zmiany nazw, wyszukiwania referencji, podpowiedzi sygnatur, automatycznych importów i formatowania.
- Kolorowanie opiera się na wyrażeniach regularnych, więc w nietypowych miejscach może różnić się od tłumaczenia.
- Komunikaty TypeScript są po polsku (oficjalne tłumaczenie z paczki `typescript`); nazwy typów i kod w komunikatach zostają takie jak w TypeScripcie.

## Testy

W VS Code 1.151.1 na macOS sprawdzono instalację VSIX w osobnym profilu, rozpoznawanie obu rozszerzeń plików, diagnostykę po edycji bez zapisu, podpowiedzi po najechaniu, uzupełnianie i przejście do definicji.

```sh
pnpm --filter @polishts/vscode test
```

Test kolorowania jest pomijany, gdy VS Code nie jest zainstalowany (ścieżkę można wskazać zmienną `VSCODE_APP`, np. `.../Visual Studio Code.app/Contents`; obsługiwany jest układ katalogów macOS).

## Co zostaje po angielsku

- Identyfikatory języków (`plts`, `pltsx`) i klucze manifestu VS Code.
- Interfejs samego VS Code; po polsku jest z oficjalnym pakietem językowym edytora.
- Sygnatury w dymkach mają składnię TypeScriptu (`function`, `string`), a opisy z bibliotek (JSDoc) są w języku ich autorów. Po polsku jest rodzaj symbolu, np. `(właściwość)`.
- Ślady stosu wypisywane do kanału „PolishTS” przy błędzie wewnętrznym rozszerzenia.

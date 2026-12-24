# PolishTS dla VS Code

Obsługa plików `.plts` i `.pltsx`:

- kolorowanie składni (słowa kluczowe generowane ze słownika `@polishts/core`),
- konfiguracja języka (komentarze, nawiasy, wcięcia) i snippety,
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

- Nie zostało jeszcze wypróbowane w działającym oknie edytora. Testy sprawdzają zbudowany plik rozszerzenia z atrapą modułu `vscode`, a kolorowanie tokenizerem i gramatyką TypeScript z zainstalowanego VS Code.
- Błędy są pokazywane tylko dla otwartych plików `.plts`/`.pltsx`; cały projekt sprawdza `pltsc`.
- W plikach `.ts` wbudowana obsługa TypeScript w VS Code nie widzi typów z `.plts`.
- Brak zmiany nazw, wyszukiwania referencji, podpowiedzi sygnatur, automatycznych importów i formatowania.
- Kolorowanie opiera się na wyrażeniach regularnych, więc w nietypowych miejscach może różnić się od tłumaczenia.
- Komunikaty TypeScript są po angielsku.

## Testy

```sh
pnpm --filter @polishts/vscode test
```

Test kolorowania jest pomijany, gdy VS Code nie jest zainstalowany (ścieżkę można wskazać zmienną `VSCODE_APP`, np. `.../Visual Studio Code.app/Contents`; obsługiwany jest układ katalogów macOS).

# @polishts/check

Sprawdzanie typów plików `.plts` i `.pltsx` kompilatorem TypeScript. Pliki są tłumaczone w pamięci (nic nie jest zapisywane), a błędy wskazują linię i kolumnę w polskim kodzie.

## pltsc

```sh
pltsc                      # projekt w bieżącym katalogu
pltsc -p ścieżka           # katalog lub plik tsconfig
pltsc --watch              # ponowne sprawdzanie po zmianach
pltsc --locale en          # komunikaty TypeScript po angielsku (domyślnie polskie)
pltsc src/a.plts           # tylko wybrane pliki (i to, co importują)
```

Kod wyjścia: `0` bez błędów, `1` z błędami, `2` przy błędnym wywołaniu.

`pltsc` czyta `tsconfig.json` (`include`, `files`, `extends`, `paths` itd.) i sprawdza też pliki `.ts` z projektu. Wzorce takie jak `"src"` obejmują pliki polskie. Jeżeli `include` wskazuje tylko pliki `.ts`, dołączane są wszystkie pliki `.plts`/`.pltsx` z katalogu projektu. Zawartość `pltsxGenerated/` jest pomijana.

Importy między plikami: `"./a.plts"`, `"./a"` i `"./a.js"` mogą wskazywać `a.plts`.

## Język komunikatów

Diagnostyka TypeScriptu jest domyślnie po polsku (oficjalna lokalizacja `pl` z paczki `typescript`), także w rozszerzeniu VS Code. `pltsc --locale en` albo `createProject({ locale: 'en' })` przywraca angielski. Ustawienie jest globalne dla modułu `typescript` w danym procesie. Nazwy typów w komunikatach (`string`, `number`) zostają angielskie, bo tak nazywa je kompilator.

## API dla edytorów

```ts
import { createProject, formatDiagnostic } from '@polishts/check';

const project = createProject({ project: '.' });
project.setFile(plik, niezapisanaTreść);   // closeFile(plik) wraca do wersji z dysku
project.diagnostics(plik);                 // bez argumentu: cały projekt
project.hover(plik, offset);
project.completions(plik, offset);
project.definition(plik, offset);
project.refresh();                         // po dodaniu lub usunięciu plików
```

Pozycje wejściowe to indeksy UTF-16 (`positionToOffset` przelicza linię i kolumnę). Wyniki mają `start`, `length` oraz `line`/`column` liczone od 1. Klasa `Mapping` mapuje pozycje w obie strony.

## Ograniczenia

- Błąd tłumaczenia pliku zgłaszany jest pojedynczo (pierwszy na plik), a jego typy nie są wtedy sprawdzane; importujące go pliki widzą jego eksporty jako `any`.
- Komunikaty TypeScript używają nazw angielskich (`string`, nie `ciąg`).
- Tłumacz formatuje kod od nowa, więc `// @ts-ignore` i `// @ts-expect-error` działają pewnie tylko przed instrukcją mieszczącą się w jednej linii.
- Uzupełnianie w kodzie, którego nie da się naprawić przez domknięcie nawiasów, może nic nie zwrócić.
- Zwykły `tsc` i edytor nie widzą typów z `.plts`; pliki `.ts` importujące `.plts` sprawdzaj przez `pltsc`.
- `references` w tsconfig nie są budowane jak w `tsc -b`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 28 z 28 nazw publicznego API (mierzone: `@polishts/check`, `PltsProject`, `typy @polishts/check`). Składowe liczone są po nazwie, a powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@polishts/check` | 9 | 0 | 9 |
| `PltsProject` | 11 | 0 | 11 |
| `typy @polishts/check` | 8 | 0 | 8 |

- Pola wyników (`file`, `line`, `message`, `severity`, …) i opcji (`locale`) to dane czytane przez inne narzędzia; polskie nazwy mają eksporty i składowe `PltsProject`.
<!-- /po-angielsku -->

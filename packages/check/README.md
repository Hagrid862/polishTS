# @polishts/check

Sprawdzanie typów plików `.plts` i `.pltsx` kompilatorem TypeScript. Pliki są tłumaczone w pamięci (nic nie jest zapisywane), a błędy wskazują linię i kolumnę w polskim kodzie.

## pltsc

```sh
pltsc                      # projekt w bieżącym katalogu
pltsc --projekt ścieżka    # katalog lub plik tsconfig (skrót: -p)
pltsc --obserwuj           # ponowne sprawdzanie po zmianach (skrót: -w)
pltsc --język en           # komunikaty TypeScript po angielsku (domyślnie polskie)
pltsc --pomoc              # lista flag (skrót: -h)
pltsc src/a.plts           # tylko wybrane pliki (i to, co importują)
```

Kod wyjścia: `0` bez błędów, `1` z błędami, `2` przy błędnym wywołaniu. Angielskie nazwy flag (`--project`, `--watch`, `--locale`, `--noEmit`, `--help`) też działają.

`pltsc` czyta `tsconfig.json` (`include`, `files`, `extends`, `paths` itd.) i sprawdza też pliki `.ts` z projektu. Wzorce takie jak `"src"` obejmują pliki polskie. Jeżeli `include` wskazuje tylko pliki `.ts`, dołączane są wszystkie pliki `.plts`/`.pltsx` z katalogu projektu. Zawartość `pltsxGenerated/` jest pomijana.

Importy między plikami: `"./a.plts"`, `"./a"` i `"./a.js"` mogą wskazywać `a.plts`.

## Język komunikatów

Diagnostyka TypeScriptu jest domyślnie po polsku (oficjalna lokalizacja `pl` z paczki `typescript`), także w rozszerzeniu VS Code. `pltsc --język en` albo `utwórzProjekt({ język: 'en' })` przywraca angielski. Ustawienie jest globalne dla modułu `typescript` w danym procesie. Nazwy typów w komunikatach (`string`, `number`) zostają angielskie, bo tak nazywa je kompilator.

## API dla edytorów

```ts
import { utwórzProjekt, sformatujDiagnostykę } from '@polishts/check';

const projekt = utwórzProjekt({ projekt: '.' });
projekt.ustawPlik(plik, niezapisanaTreść);   // zamknijPlik(plik) wraca do wersji z dysku
projekt.diagnostyki(plik);                   // bez argumentu: cały projekt
projekt.dymek(plik, przesunięcie);
projekt.podpowiedzi(plik, przesunięcie);
projekt.definicja(plik, przesunięcie);
projekt.odśwież();                           // po dodaniu lub usunięciu plików
```

Pozycje wejściowe to indeksy UTF-16 (`przesunięcieZPozycji` przelicza wiersz i kolumnę). Wyniki mają polskie pola obok angielskich: `diagnostyka.komunikat`, `diagnostyka.położenie?.wiersz` i `kolumna` (od 1), `początek`, `długość`, `dymek.tekst`, `lista.elementy[0].etykieta`. Klasa `Mapowanie` przelicza pozycje w obie strony (`naPozycjiWygenerowanej`, `doŹródła`, `zakresDoŹródła`, `doWygenerowanego`).

## Ograniczenia

- Błąd tłumaczenia pliku zgłaszany jest pojedynczo (pierwszy na plik), a jego typy nie są wtedy sprawdzane; importujące go pliki widzą jego eksporty jako `any`.
- Komunikaty TypeScript używają nazw angielskich (`string`, nie `ciąg`).
- Tłumacz formatuje kod od nowa, więc `// @ts-ignore` i `// @ts-expect-error` działają pewnie tylko przed instrukcją mieszczącą się w jednej linii.
- Uzupełnianie w kodzie, którego nie da się naprawić przez domknięcie nawiasów, może nic nie zwrócić.
- Zwykły `tsc` i edytor nie widzą typów z `.plts`; pliki `.ts` importujące `.plts` sprawdzaj przez `pltsc`.
- `references` w tsconfig nie są budowane jak w `tsc -b`.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 56 z 56 nazw publicznego API (mierzone: `@polishts/check`, `PltsProject`, `Mapping`, `flagi pltsc`, `typy @polishts/check`, `opcje i wyniki @polishts/check`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `@polishts/check` | 9 | 0 | 9 |
| `PltsProject` | 11 | 0 | 11 |
| `Mapping` | 4 | 0 | 4 |
| `flagi pltsc` | 5 | 0 | 5 |
| `typy @polishts/check` | 8 | 0 | 8 |
| `opcje i wyniki @polishts/check` | 19 | 0 | 19 |

- Polskie pola wyników (`plik`, `komunikat`, `wiersz`…) są niewyliczalne: `JSON.stringify` i rozkładanie `{...}` widzą tylko angielskie, które czyta rozszerzenie VS Code. Wartości (`'error'`, `'polish-keyword'`) zostają.
<!-- /po-angielsku -->

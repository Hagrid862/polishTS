# @polishts/commander

Commander 15 z polskimi nazwami.

```bash
npm install @polishts/commander commander
```

```ts
importuj { program } z "@polishts/commander";

program
  .nazwa("powitaj")
  .wersja("1.0.0")
  .argument("<kto>", "kogo przywitać")
  .opcja("-g, --glosno", "wielkimi literami")
  .akcja((kto: ciąg) => {
    stała tekst = `cześć ${kto}`;
    console.log(program.opcje().glosno ? tekst.toUpperCase() : tekst);
  });

program.parsuj();
```

| PolishTS | commander |
|---|---|
| `program`, `utwórzPolecenie`, `Polecenie` | `program`, `createCommand`, `Command` |
| `utwórzOpcję`, `Opcja`; `utwórzArgument`, `ArgumentPolecenia` | `Option`; `Argument` |
| `nazwa`, `opis`, `streszczenie`, `wersja`, `użycie`, `skrót`, `skróty` | `name`, `description`, `summary`, `version`, `usage`, `alias`, `aliases` |
| `polecenie`, `dodajPolecenie`, `argument`, `dodajArgument` | `command`, `addCommand`, `argument`, `addArgument` |
| `opcja`, `wymaganaOpcja`, `dodajOpcję`, `akcja`, `dodajHak` | `option`, `requiredOption`, `addOption`, `action`, `hook` |
| `parsuj`, `parsujAsynchronicznie` | `parse`, `parseAsync` |
| `opcje`, `wszystkieOpcje`, `pobierzWartośćOpcji`, `ustawWartośćOpcji` | `opts`, `optsWithGlobals`, `getOptionValue`, `setOptionValue` |
| `błąd`, `przechwyćWyjście`, `skonfigurujWyjście` | `error`, `exitOverride`, `configureOutput` |
| `pomoc`, `wypiszPomoc`, `treśćPomocy`, `opcjaPomocy`, `dodajTekstPomocy`, `pokażPomocPoBłędzie`, `skonfigurujPomoc` | `help`, `outputHelp`, `helpInformation`, `helpOption`, `addHelpText`, `showHelpAfterError`, `configureHelp` |
| `zezwólNaNieznaneOpcje`, `zezwólNaNadmiarowe` | `allowUnknownOption`, `allowExcessArguments` |
| Opcja: `domyślnie`, `wstępna`, `wyklucza`, `narzuca`, `zeZmiennej`, `parser`, `obowiązkowa`, `ukryj`, `dozwolone`, `grupaPomocy` | `default`, `preset`, `conflicts`, `implies`, `env`, `argParser`, `makeOptionMandatory`, `hideHelp`, `choices`, `helpGroup` |
| Argument: `domyślnie`, `parser`, `dozwolone`, `wymagany`, `opcjonalny` | `default`, `argParser`, `choices`, `argRequired`, `argOptional` |
| `BłądCommandera`, `NieprawidłowyArgument` | `CommanderError`, `InvalidArgumentError` |

`new Command()` z samego `commander` nie ma polskich nazw.

Uruchomienie: `pltsn cli.plts argumenty...` z paczki `@polishts/node`.

## Opcje i pola po polsku

Angielskie nazwy nadal działają.

| Gdzie | Po polsku |
|---|---|
| `polecenie`, `dodajPolecenie` | `ukryte`, `domyślne`, `bezPomocy`, `plikWykonywalny` |
| `parsuj`, `parsujAsynchronicznie` | `źródło` (wartości `"node"`, `"electron"`, `"user"` bez zmian) |
| `parsujOpcje` (wynik) | `operandy`, `nieznane` |
| `błąd` | `kod`, `kodWyjścia` |
| `BłądCommandera` | `kod`, `kodWyjścia`, `komunikat`, `zagnieżdżonyBłąd` |
| `pomoc`, `wypiszPomoc`, `treśćPomocy` | `błąd` |
| `skonfigurujWyjście` | `piszNaWyjście`, `piszNaBłędy`, `wypiszBłąd`, `szerokośćPomocyWyjścia`, `szerokośćPomocyBłędów`, `czyKoloryWyjścia`, `czyKoloryBłędów`, `usuńKolory` |
| `skonfigurujPomoc`, `utwórzPomoc()` | składowe `Help`: `sortujOpcje`, `szerokośćPomocy`, `terminOpcji`, `formatujPomoc` i pozostałe (tabela `POMOC`) |

```ts
polecenie.skonfigurujPomoc({ sortujOpcje: prawda, terminOpcji: (opcja) => opcja.flagi });
```

Własne metody pomocy podawaj przez `skonfigurujPomoc`. Metoda o polskiej nazwie w klasie dziedziczącej po `Help` nie zostanie wywołana, bo commander woła nazwy angielskie.

## Komunikaty po polsku

Błędy parsowania (`błąd: brak wymaganego argumentu 'co'`), nagłówki pomocy (`Użycie:`, `Opcje:`, `Polecenia:`) i wbudowane opisy są po polsku w poleceniach tworzonych przez tę paczkę. Kody błędów (`commander.missingArgument`) i Twoje własne komunikaty się nie zmieniają. `przetłumaczBłądPolecenia(tekst)` tłumaczy sam komunikat.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 285 z 287 nazw publicznego API (mierzone: `commander`, `Command`, `Option`, `Argument`, `typy commander`, `opcje i wyniki commander`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `commander` | 11 | 0 | 11 |
| `Command` | 65 | 1 | 66 |
| `Option` | 29 | 0 | 29 |
| `Argument` | 12 | 0 | 12 |
| `typy commander` | 13 | 0 | 13 |
| `opcje i wyniki commander` | 155 | 1 | 156 |

- to samo słowo lub skrót po polsku: `argument`
<!-- /po-angielsku -->

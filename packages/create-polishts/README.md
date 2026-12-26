# create-polishts

Tworzy nowy projekt [PolishTS](../../README.md). Bez zależności w czasie działania.

Oryginalny PolishTS napisał **Mateusz Cichosz** ([@ressca](https://github.com/ressca)):
[ressca/polishTS](https://github.com/ressca/polishTS). To repozytorium jest forkiem.

> Ani ta paczka, ani `@polishts/*` nie są jeszcze opublikowane na npm. Używaj z lokalnego monorepo i z `--lokalnie`.

## Użycie

W monorepo (raz): `pnpm install && pnpm build`. Potem, z dowolnego katalogu:

```sh
node /ścieżka/do/monorepo/packages/create-polishts/dist/cli.js moj-projekt \
  --szablon express --lokalnie /ścieżka/do/monorepo
cd moj-projekt
npm install   # albo pnpm install
npm run uruchom
```

Bez katalogu lub `--szablon` (`-s`) program zapyta o nie w terminalu. `--pomoc` (`-h`) wypisuje listę flag.
Angielskie `--local` i `--help` też działają.

| Szablon | Co powstaje | Skrypty |
|---|---|---|
| `node` | serwer HTTP na `@polishts/node` | `uruchom`, `rozwój`, `sprawdź` |
| `express` | API na `@polishts/express` | `uruchom`, `rozwój`, `sprawdź` |
| `react` | aplikacja Vite z `@polishts/react` | `rozwój`, `zbuduj`, `podgląd`, `sprawdź` |

`start`, `dev` i `build` działają obok polskich nazw, bo oczekują ich npm i inne narzędzia.

Katalog docelowy musi być pusty (może zawierać `.git`). Wymagany Node.js 22.15+.

## `--lokalnie`

Paczki `@polishts/*` są pakowane przez `pnpm pack` do `.polishts/` w nowym projekcie, a `package.json`
(npm) i `pnpm-workspace.yaml` (pnpm) wskazują na te archiwa. Yarn nie jest obsługiwany w tym trybie.
Po zmianach w monorepo utwórz projekt od nowa.

## Testy

```sh
pnpm test          # generator, bez sieci
pnpm test:e2e      # dodatkowo: instalacja, pltsc i uruchomienie każdego szablonu (sieć, npm, pnpm)
```

## Nazwy narzucone z zewnątrz

- Nazwy szablonów (`node`, `express`, `react`) i nazwa paczki `create-polishts`: tego wymagają `npm create` i nazwy bibliotek.
- Skrypty `start`, `dev` i `build` oraz pliki, których nazw oczekują narzędzia (`package.json`, `tsconfig.json`, `pnpm-workspace.yaml`).
- Wyjście zewnętrznych poleceń (npm, pnpm) jest takie, jakie wypisują.

<!-- po-angielsku: generuje tools/pokrycie.mjs --readme -->
## Co zostaje po angielsku

Polską nazwę ma 2 z 2 nazw publicznego API (mierzone: `flagi create-polishts`). Składowe, klucze opcji i pola wyników liczone są po nazwie; powierzchnie spoza tabeli nie są mierzone.

| Powierzchnia | Po polsku | Zostaje | Razem |
|---|---|---|---|
| `flagi create-polishts` | 2 | 0 | 2 |

<!-- /po-angielsku -->

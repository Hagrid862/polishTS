# create-polishts

Tworzy nowy projekt [PolishTS](../../README.md). Bez zależności w czasie działania.

Oryginalny PolishTS napisał **Mateusz Cichosz** ([@ressca](https://github.com/ressca)):
[ressca/polishTS](https://github.com/ressca/polishTS). To repozytorium jest forkiem.

> Ani ta paczka, ani `@polishts/*` nie są jeszcze opublikowane na npm. Używaj z lokalnego monorepo i z `--local`.

## Użycie

W monorepo (raz): `pnpm install && pnpm build`. Potem, z dowolnego katalogu:

```sh
node /ścieżka/do/monorepo/packages/create-polishts/dist/cli.js moj-projekt \
  --szablon express --local /ścieżka/do/monorepo
cd moj-projekt
npm install   # albo pnpm install
npm start
```

Bez katalogu lub `--szablon` program zapyta o nie w terminalu.

| Szablon | Co powstaje | Skrypty |
|---|---|---|
| `node` | serwer HTTP na `@polishts/node` | `start`, `dev`, `typecheck` |
| `express` | API na `@polishts/express` | `start`, `dev`, `typecheck` |
| `react` | aplikacja Vite z `@polishts/react` | `dev`, `build`, `preview`, `typecheck` |

Katalog docelowy musi być pusty (może zawierać `.git`). Wymagany Node.js 22.15+.

## `--local`

Paczki `@polishts/*` są pakowane przez `pnpm pack` do `.polishts/` w nowym projekcie, a `package.json`
(npm) i `pnpm-workspace.yaml` (pnpm) wskazują na te archiwa. Yarn nie jest obsługiwany w tym trybie.
Po zmianach w monorepo utwórz projekt od nowa.

## Testy

```sh
pnpm test          # generator, bez sieci
pnpm test:e2e      # dodatkowo: instalacja, pltsc i uruchomienie każdego szablonu (sieć, npm, pnpm)
```

## Co zostaje po angielsku

- Nazwy szablonów (`node`, `express`, `react`) i nazwa paczki `create-polishts`: tego wymagają `npm create` i nazwy bibliotek.
- Flaga `--local` i pliki, których nazw oczekują narzędzia (`package.json`, `tsconfig.json`, `pnpm-workspace.yaml`).
- Wyjście zewnętrznych poleceń (npm, pnpm) jest takie, jakie wypisują.

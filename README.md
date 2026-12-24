# PolishTS — monorepo

> Oryginalny **PolishTS** napisał **Mateusz Cichosz** ([@ressca](https://github.com/ressca)): [ressca/polishTS](https://github.com/ressca/polishTS).
> To repozytorium to fork, który przenosi go do monorepo i dodaje paczki.

Piszesz TypeScript po polsku (`.plts`, `.pltsx`).

| Paczka | Co daje |
|---|---|
| [`@polishts/core`](packages/core) | transpiler i CLI `plts` |
| [`@polishts/node`](packages/node) | uruchamianie `.plts` w Node i polskie API |
| [`@polishts/express`](packages/express) | Express z polskimi nazwami |

```sh
pnpm install
pnpm test
```

Paczki nie są jeszcze opublikowane na npm. Licencja MIT, zob. [LICENSE](LICENSE).

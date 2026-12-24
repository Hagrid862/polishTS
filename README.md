# PolishTS — monorepo

> Oryginalny **PolishTS** napisał **Mateusz Cichosz** ([@ressca](https://github.com/ressca)): [ressca/polishTS](https://github.com/ressca/polishTS).
> To repozytorium to fork, który przenosi go do monorepo i dodaje paczki.

Piszesz TypeScript po polsku (`.plts`, `.pltsx`).

| Paczka | Co daje |
|---|---|
| [`@polishts/core`](packages/core) | transpiler i CLI `plts` |
| [`@polishts/node`](packages/node) | uruchamianie `.plts` w Node i polskie API |
| [`@polishts/express`](packages/express) | Express z polskimi nazwami |
| [`@polishts/react`](packages/react) | polskie hooki i plugin Vite |
| [`@polishts/next`](packages/next) | `.pltsx` w Next.js (Turbopack i webpack) |
| [`@polishts/nest`](packages/nest) | NestJS z polskimi dekoratorami |
| [`@polishts/jest`](packages/jest), [`@polishts/vitest`](packages/vitest) | to samo polskie API testów |
| [`@polishts/supertest`](packages/supertest) | testy HTTP |
| [`@polishts/testing-library`](packages/testing-library) | testy komponentów |

```sh
pnpm install
pnpm test
```

Paczki nie są jeszcze opublikowane na npm. Licencja MIT, zob. [LICENSE](LICENSE).

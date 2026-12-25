# PolishTS — monorepo

> Oryginalny **PolishTS** napisał **Mateusz Cichosz** ([@ressca](https://github.com/ressca)): [ressca/polishTS](https://github.com/ressca/polishTS).
> To repozytorium to fork, który przenosi go do monorepo i dodaje paczki.

Piszesz TypeScript po polsku (`.plts`, `.pltsx`).

| Paczka | Co daje |
|---|---|
| [`@polishts/core`](packages/core) | transpiler i CLI `plts` |
| [`@polishts/node`](packages/node) | uruchamianie `.plts` w Node i polskie API |
| [`@polishts/wbudowane`](packages/wbudowane) | polskie nazwy tablic, ciągów, `Promise`, `Map`, `Date`, konsoli, DOM |
| [`@polishts/express`](packages/express) | Express z polskimi nazwami |
| [`@polishts/react`](packages/react) | polskie hooki i plugin Vite |
| [`@polishts/next`](packages/next) | `.pltsx` w Next.js (Turbopack i webpack) |
| [`@polishts/nest`](packages/nest) | NestJS z polskimi dekoratorami |
| [`@polishts/jest`](packages/jest), [`@polishts/vitest`](packages/vitest) | to samo polskie API testów |
| [`@polishts/supertest`](packages/supertest) | testy HTTP |
| [`@polishts/testing-library`](packages/testing-library) | testy komponentów |
| [`zod`](packages/zod), [`date-fns`](packages/date-fns), [`lodash`](packages/lodash), [`axios`](packages/axios) | narzędzia |
| [`drizzle`](packages/drizzle), [`prisma`](packages/prisma), [`redis`](packages/redis) | dane |
| [`react-router`](packages/react-router), [`zustand`](packages/zustand), [`tanstack-query`](packages/tanstack-query), [`react-hook-form`](packages/react-hook-form) | frontend |
| [`fastify`](packages/fastify), [`hono`](packages/hono), [`commander`](packages/commander), [`socket-io`](packages/socket-io) | serwer i CLI |
| [`check`](packages/check), [`vscode`](packages/vscode) | sprawdzanie typów (`pltsc`) i rozszerzenie VS Code |
| [`create-polishts`](packages/create-polishts) | nowy projekt jedną komendą |

Strona z dokumentacją: `node website/build.mjs` po zbudowaniu rdzenia. Nowa paczka: [`tools/README.md`](tools/README.md).

```sh
pnpm install
pnpm test
```

Paczki nie są jeszcze opublikowane na npm. Licencja MIT, zob. [LICENSE](LICENSE).

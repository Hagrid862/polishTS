#!/usr/bin/env node
// pnpm nowa-paczka <nazwa> <biblioteka-npm[@wersja]> — szkielet paczki-nakładki w packages/<nazwa>.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function koniec(komunikat) {
  console.error(komunikat);
  process.exit(1);
}

const [nazwa, specyfikacja, ...reszta] = process.argv.slice(2);
if (!nazwa || !specyfikacja || reszta.length) koniec('Użycie: pnpm nowa-paczka <nazwa> <biblioteka-npm[@wersja]>\n  pnpm nowa-paczka date-fns date-fns\n  pnpm nowa-paczka tanstack-query @tanstack/react-query@5');
if (!/^[a-z0-9][a-z0-9-]*$/.test(nazwa)) koniec(`Zła nazwa "${nazwa}": małe litery, cyfry i myślniki.`);
const [, biblioteka, wersja] = specyfikacja.match(/^((?:@[a-z0-9._~-]+\/)?[a-z0-9._~-]+)(?:@(.+))?$/i) ?? [];
if (!biblioteka) koniec(`Zła nazwa biblioteki: ${specyfikacja}`);

const katalog = path.join(ROOT, 'packages', nazwa);
if (existsSync(katalog) && readdirSync(katalog).some((p) => p !== 'node_modules')) koniec(`packages/${nazwa} nie jest pusty.`);

/** `npm view`, bez instalowania czegokolwiek. `undefined`, gdy brak sieci lub paczki. */
function npm(spec, pole) {
  try {
    const wynik = execFileSync('npm', ['view', spec, pole, '--json'], { encoding: 'utf8', timeout: 20000, stdio: ['ignore', 'pipe', 'ignore'] });
    const dane = wynik.trim() ? JSON.parse(wynik) : undefined;
    // Zakres pasujący do wielu wersji daje tablicę; bierzemy najnowszą.
    return Array.isArray(dane) ? dane.at(-1) : dane;
  } catch {
    return undefined;
  }
}

/** Zakresy dla devDependencies (dokładna znana wersja) i peerDependencies (cała linia główna). */
function zakresy(spec) {
  const v = npm(spec, 'version');
  const części = typeof v === 'string' ? v.match(/^(\d+)\.(\d+)\./) : null;
  if (!części) {
    console.warn(`Nie udało się odczytać wersji ${spec}; wpisuję "*", popraw w package.json.`);
    return { dev: '*', peer: '*' };
  }
  return { dev: `^${v}`, peer: części[1] === '0' ? `^0.${części[2]}.0` : `^${części[1]}.0.0` };
}

const spec = wersja ? `${biblioteka}@${wersja}` : biblioteka;
const główne = zakresy(spec);
const peerDependencies = { [biblioteka]: główne.peer };
const devBiblioteki = { [biblioteka]: główne.dev };

const typy = `@types/${biblioteka.replace(/^@(.+)\//, '$1__')}`;
if (!npm(spec, 'types') && !npm(spec, 'typings') && npm(typy, 'version') && !npm(typy, 'deprecated')) {
  const t = zakresy(typy);
  peerDependencies[typy] = t.peer;
  devBiblioteki[typy] = t.dev;
}

const manifest = {
  name: `@polishts/${nazwa}`,
  version: '0.1.0',
  description: `${biblioteka} po polsku`,
  type: 'module',
  license: 'MIT',
  repository: { type: 'git', url: 'https://github.com/Hagrid862/polishTS.git', directory: `packages/${nazwa}` },
  engines: { node: '>=22.15' },
  main: './dist/index.js',
  types: './dist/index.d.ts',
  exports: { '.': { types: './dist/index.d.ts', default: './dist/index.js' }, './package.json': './package.json' },
  files: ['dist', 'README.md'],
  scripts: {
    build: 'tsc',
    typecheck: 'tsc --noEmit',
    test: 'node ../../scripts/typecheck-examples.mjs && tsc -p tsconfig.test.json && tsx --test test/*.test.ts',
  },
  dependencies: {},
  peerDependencies,
  ...(peerDependencies[typy] ? { peerDependenciesMeta: { [typy]: { optional: true } } } : {}),
  devDependencies: {
    typescript: '^5.9.0',
    tsx: '^4.23.13',
    '@types/node': '^24.0.0',
    ...devBiblioteki,
    '@polishts/node': 'workspace:^',
    '@polishts/core': 'workspace:^',
  },
};

const json = (dane) => `${JSON.stringify(dane, null, 2)}\n`;
const pliki = {
  'package.json': json(manifest),
  'tsconfig.json': json({ extends: '../../tsconfig.base.json', compilerOptions: { rootDir: 'src', outDir: 'dist' }, include: ['src'] }),
  'tsconfig.test.json': json({ extends: './tsconfig.json', compilerOptions: { rootDir: '.', noEmit: true }, include: ['src', 'test/*.test.ts'] }),
  'src/index.ts': `/** ${biblioteka} z polskimi nazwami. Nazwy bierz z tools/slownik.mjs. */
import * as biblioteka from '${biblioteka}';

// TODO: zastąp polskimi nazwami, np. \`export { format as sformatuj } from '${biblioteka}';\`
export const oryginał = biblioteka;
`,
  'test/przyklad.plts': `importuj { oryginał } z "../dist/index.js";

// TODO: prawdziwy przykład użycia polskiego API.
eksportuj funkcja przykład(): logiczna {
  zwróć rodzaj oryginał różne "undefined";
}
`,
  [`test/${nazwa}.test.ts`]: `import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';

const skrypt = \`
const { przykład } = await import('./test/przyklad.plts');
console.log(JSON.stringify(przykład()));
\`;

describe('@polishts/${nazwa}', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.equal(JSON.parse(wynik.stdout), true);
  });
});
`,
  'README.md': `# @polishts/${nazwa}

${biblioteka} z polskimi nazwami.

\`\`\`bash
npm install @polishts/${nazwa} ${biblioteka}
\`\`\`

\`\`\`ts
importuj { oryginał } z "@polishts/${nazwa}";
\`\`\`

| PolishTS | ${biblioteka} |
|---|---|
| TODO | TODO |

Uruchomienie: \`pltsn plik.plts\` z paczki \`@polishts/node\`.
`,
};

for (const [plik, treść] of Object.entries(pliki)) {
  const cel = path.join(katalog, plik);
  mkdirSync(path.dirname(cel), { recursive: true });
  writeFileSync(cel, treść);
}
console.log(`Utworzono packages/${nazwa}. Dalej:
  1. pnpm install
  2. uzupełnij src/index.ts, przykład, test i README (miejsca TODO)
  3. pnpm --filter @polishts/${nazwa}... build && pnpm sprawdz-nazwy && pnpm --filter @polishts/${nazwa} test`);

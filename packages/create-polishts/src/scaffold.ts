/** Tworzy nowy projekt PolishTS z jednego z szablonów. */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SZABLONY = ['node', 'express', 'react'] as const;
export type Szablon = (typeof SZABLONY)[number];

export const jestSzablonem = (nazwa: string): nazwa is Szablon => (SZABLONY as readonly string[]).includes(nazwa);

interface Przepis {
  scripts: Record<string, string>;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  /** Paczki `@polishts/*` potrzebne w projekcie, także pośrednie. */
  polishts: string[];
}

/** Zakresy wersji na czas po publikacji w npm; `--lokalnie` zastępuje je archiwami. */
const WERSJE: Record<string, string> = {
  core: '^0.4.0',
  node: '^0.1.0',
  check: '^0.1.0',
  express: '^0.1.0',
  react: '^0.1.0',
  wbudowane: '^0.1.0',
};

const WSPÓLNE_DEV = { '@types/node': '^24.0.0', typescript: '^5.9.0' };

/**
 * `start`, `dev` i `build` to konwencje npm i narzędzi, więc zostają; obok stoją polskie nazwy
 * tych samych poleceń.
 */
function skrypty(polecenia: { start?: string; dev: string; build?: string; inne: Record<string, string> }): Record<string, string> {
  const { start, dev, build, inne } = polecenia;
  return {
    ...(start ? { start, uruchom: start } : {}),
    dev,
    rozwój: dev,
    ...(build ? { build, zbuduj: build } : {}),
    ...inne,
    sprawdź: 'pltsc',
  };
}

const SERWEROWE = skrypty({ start: 'pltsn src/serwer.plts', dev: 'pltsn --obserwuj src/serwer.plts', inne: {} });

const PRZEPISY: Record<Szablon, Przepis> = {
  node: {
    scripts: SERWEROWE,
    dependencies: {},
    devDependencies: {},
    polishts: ['node', 'wbudowane', 'check', 'core'],
  },
  express: {
    scripts: SERWEROWE,
    dependencies: { express: '^5.1.0' },
    devDependencies: { '@types/express': '^5.0.0' },
    polishts: ['express', 'node', 'wbudowane', 'check', 'core'],
  },
  react: {
    scripts: skrypty({ dev: 'vite', build: 'pltsc && vite build', inne: { podgląd: 'vite preview' } }),
    dependencies: { react: '^19.1.0', 'react-dom': '^19.1.0' },
    devDependencies: {
      '@types/react': '^19.1.0',
      '@types/react-dom': '^19.1.0',
      '@vitejs/plugin-react': '^5.0.0',
      vite: '^7.0.0',
    },
    polishts: ['react', 'node', 'check', 'core'],
  },
};

export interface Opcje {
  katalog: string;
  szablon: Szablon;
  /** Ścieżka do monorepo PolishTS: instaluje `@polishts/*` ze spakowanych archiwów. */
  local?: string;
}

export interface Wynik {
  katalog: string;
  nazwa: string;
  szablon: Szablon;
}

/** Poprawna nazwa paczki npm z nazwy katalogu; polskie litery tracą znaki diakrytyczne. */
export function nazwaPaczki(katalog: string): string {
  const nazwa = path
    .basename(path.resolve(katalog))
    .toLowerCase()
    .replaceAll('ł', 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9._~-]+/g, '-')
    .replace(/^[._-]+|[-]+$/g, '');
  return nazwa || 'projekt-polishts';
}

function sprawdźCel(cel: string): void {
  if (!existsSync(cel)) return;
  let zawartość: string[];
  try {
    zawartość = readdirSync(cel);
  } catch {
    throw new Error(`${cel} istnieje i nie jest katalogiem.`);
  }
  if (zawartość.some((plik) => plik !== '.git')) throw new Error(`Katalog ${cel} nie jest pusty.`);
}

/** Katalogi paczek monorepo, sprawdzane, zanim cokolwiek zostanie zapisane. */
function paczkiLokalne(monorepo: string, paczki: string[]): Map<string, string> {
  const wynik = new Map<string, string>();
  for (const paczka of paczki) {
    const katalog = path.resolve(monorepo, 'packages', paczka);
    const plik = path.join(katalog, 'package.json');
    if (!existsSync(plik) || JSON.parse(readFileSync(plik, 'utf8')).name !== `@polishts/${paczka}`) {
      throw new Error(`Brak paczki @polishts/${paczka} w ${katalog}. --lokalnie musi wskazywać monorepo PolishTS.`);
    }
    if (!existsSync(path.join(katalog, 'dist'))) {
      throw new Error(`Paczka @polishts/${paczka} nie jest zbudowana. W monorepo uruchom: pnpm install && pnpm build`);
    }
    wynik.set(paczka, katalog);
  }
  return wynik;
}

/** `pnpm pack` zamienia zakresy `workspace:` na zwykłe, więc npm odczyta wynik. */
function spakuj(katalog: string, dokąd: string): string {
  const przed = new Set(readdirSync(dokąd));
  const windows = process.platform === 'win32';
  try {
    execFileSync('pnpm', ['pack', '--pack-destination', windows ? `"${dokąd}"` : dokąd], {
      cwd: katalog,
      stdio: ['ignore', 'ignore', 'pipe'],
      shell: windows,
    });
  } catch (błąd) {
    const szczegóły = (błąd as { stderr?: Buffer }).stderr?.toString().trim() || (błąd as Error).message;
    throw new Error(`Nie udało się spakować ${katalog} (potrzebny jest pnpm):\n${szczegóły}`);
  }
  const nowy = readdirSync(dokąd).find((plik) => plik.endsWith('.tgz') && !przed.has(plik));
  if (!nowy) throw new Error(`pnpm pack nie utworzył archiwum dla ${katalog}.`);
  return nowy;
}

export function utwórzProjekt({ katalog, szablon, local }: Opcje): Wynik {
  const cel = path.resolve(katalog);
  const przepis = PRZEPISY[szablon];
  sprawdźCel(cel);
  const lokalne = local === undefined ? undefined : paczkiLokalne(local, przepis.polishts);

  mkdirSync(cel, { recursive: true });
  cpSync(fileURLToPath(new URL(`../templates/${szablon}`, import.meta.url)), cel, { recursive: true });
  // npm usuwa `.gitignore` z publikowanych paczek, stąd podkreślnik.
  renameSync(path.join(cel, '_gitignore'), path.join(cel, '.gitignore'));

  const nazwa = nazwaPaczki(cel);
  const zakresy = new Map(przepis.polishts.map((paczka) => [paczka, WERSJE[paczka]!]));
  const overrides: Record<string, string> = {};
  if (lokalne) {
    const archiwa = path.join(cel, '.polishts');
    mkdirSync(archiwa);
    for (const [paczka, źródło] of lokalne) {
      const spec = `file:.polishts/${spakuj(źródło, archiwa)}`;
      zakresy.set(paczka, spec);
      // Paczki zależą od siebie po wersji, której npm szukałby w rejestrze.
      overrides[`@polishts/${paczka}`] = spec;
    }
  }

  const dependencies: Record<string, string> = { ...przepis.dependencies };
  const devDependencies: Record<string, string> = { ...przepis.devDependencies, ...WSPÓLNE_DEV };
  for (const [paczka, zakres] of zakresy) {
    // `core` przychodzi razem z innymi; na liście jest tylko po to, żeby nieść nadpisanie.
    if (paczka === 'core' && !lokalne) continue;
    // Sprawdzanie typów jest potrzebne tylko przy pisaniu.
    const grupa: Record<string, string> = paczka === 'check' ? devDependencies : dependencies;
    grupa[`@polishts/${paczka}`] = zakres;
  }

  const manifest = {
    name: nazwa,
    version: '0.1.0',
    private: true,
    type: 'module',
    engines: { node: '>=22.15' },
    scripts: przepis.scripts,
    dependencies: posortuj(dependencies),
    devDependencies: posortuj(devDependencies),
    ...(lokalne ? { overrides } : {}),
  };
  writeFileSync(path.join(cel, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  // Stąd pnpm czyta nadpisania i zgodę na skrypt instalacyjny esbuild.
  const pnpm = ['allowBuilds:', '  esbuild: true', 'onlyBuiltDependencies:', '  - esbuild'];
  if (lokalne) pnpm.push('overrides:', ...Object.entries(overrides).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`));
  writeFileSync(path.join(cel, 'pnpm-workspace.yaml'), `${pnpm.join('\n')}\n`);

  const readme = path.join(cel, 'README.md');
  writeFileSync(readme, readFileSync(readme, 'utf8').replaceAll('{{nazwa}}', nazwa));
  return { katalog: cel, nazwa, szablon };
}

function posortuj(obiekt: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(obiekt).sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** Wtyczka Vite: importuje `.plts` i `.pltsx` bezpośrednio, bez generowanego folderu. */
import { readFile } from 'node:fs/promises';
import { TranspileError, isPolishFile, isPolishJsx } from '@polishts/core';
import { compile } from '@polishts/node/compile';
import { version, type Plugin } from 'vite';

export interface OpcjePolishts {
  /** Paczka dostarczająca środowisko uruchomieniowe JSX. Domyślnie `react`. */
  jsxImportSource?: string;
}

/** Przekaż jako `include` do `@vitejs/plugin-react`, żeby mieć Fast Refresh w `.pltsx`. */
export const plikiReacta: RegExp = /\.(?:[jt]sx?|pltsx?)(?:$|\?)/;

const POLSKIE = /\.pltsx?$/i;
// Loadery samego Vite zamieniają te zapytania na coś innego niż kod modułu.
const INNE_ZAPYTANIA = /[?&](?:raw|url|worker|sharedworker)\b/;

export function polishts(opcje: OpcjePolishts = {}): Plugin[] {
  const jsxImportSource = opcje.jsxImportSource ?? 'react';
  let dev = false;
  let sprawdzajOdświeżanie = false;

  const kompiluj = (kod: string, plik: string) =>
    compile(kod, plik, {
      esbuild: {
        loader: isPolishJsx(plik) ? 'tsx' : 'ts',
        format: 'esm',
        target: 'esnext',
        jsx: 'automatic',
        jsxDev: dev,
        jsxImportSource,
        sourcemap: true,
        sourcefile: plik,
        tsconfigRaw: { compilerOptions: { experimentalDecorators: true } },
      },
    });

  // Skaner zależności Vite też musi czytać .pltsx, inaczej odkrywa ich importy późno i przeładowuje stronę.
  function skaner() {
    const include = [`${jsxImportSource}/jsx-runtime`, `${jsxImportSource}/jsx-dev-runtime`];
    const extensions = ['.plts', '.pltsx'];
    const załaduj = async (plik: string) => kompiluj(await readFile(plik, 'utf8'), plik).code;
    if (Number(version.split('.')[0]) >= 8) {
      const plugin = {
        name: 'polishts:skaner',
        load: { filter: { id: POLSKIE }, handler: async (id: string) => ({ code: await załaduj(id), moduleType: 'js' }) },
      };
      return { include, extensions, rolldownOptions: { plugins: [plugin] } };
    }
    const plugin = {
      name: 'polishts:skaner',
      setup(build: any) {
        build.onLoad({ filter: POLSKIE }, async ({ path }: { path: string }) => ({ contents: await załaduj(path), loader: 'js' }));
      },
    };
    return { include, extensions, esbuildOptions: { plugins: [plugin] } };
  }

  const główny: Plugin = {
    name: 'polishts',
    enforce: 'pre',
    config: () => ({ optimizeDeps: skaner() }),
    configResolved(config) {
      dev = !config.isProduction;
      sprawdzajOdświeżanie = config.command === 'serve' && !config.isProduction && config.server.hmr !== false
        && config.plugins.some((plugin) => plugin.name.startsWith('vite:react'));
    },
    configureServer(server) {
      // Vite traktuje jako moduły tylko znane rozszerzenia; `?import` oznacza tak `<script src="/main.pltsx">`.
      server.middlewares.use((request, _response, next) => {
        const [ścieżka = '', zapytanie] = (request.url ?? '').split(/\?(.*)/s);
        if (POLSKIE.test(ścieżka) && !/(?:^|&)(?:import|raw|url)\b/.test(zapytanie ?? '')) {
          request.url = `${ścieżka}?import${zapytanie ? `&${zapytanie}` : ''}`;
        }
        next();
      });
    },
    transform: {
      // Działa przed wszystkimi innymi transformacjami, niezależnie od kolejności wtyczek w konfiguracji.
      order: 'pre',
      handler(kod, id) {
        if (!isPolishFile(id) || INNE_ZAPYTANIA.test(id)) return null;
        const plik = id.split('?')[0]!;
        try {
          return kompiluj(kod, plik);
        } catch (błąd) {
          if (!(błąd instanceof TranspileError) || !błąd.location) throw błąd;
          const { line, column } = błąd.location;
          return this.error({ message: błąd.message, id: plik, loc: { file: plik, line, column: column - 1 } });
        }
      },
    },
  };

  let ostrzeżono = false;
  const kontrola: Plugin = {
    name: 'polishts:fast-refresh',
    enforce: 'post',
    transform: {
      order: 'post',
      handler(kod, id, options) {
        if (!sprawdzajOdświeżanie || ostrzeżono || options?.ssr || !isPolishJsx(id) || INNE_ZAPYTANIA.test(id)) return null;
        if (kod.includes('$RefreshReg$') || !kod.includes('jsxDEV(') || !/(?:function|const|let)\s+\p{Lu}/u.test(kod)) return null;
        ostrzeżono = true;
        this.warn('Fast Refresh nie obejmuje plików .pltsx. Dodaj: react({ include: plikiReacta }) z "@polishts/react/vite".');
        return null;
      },
    },
  };

  return [główny, kontrola];
}

export default polishts;

/** Wtyczka Vite, dzięki której Vitest uruchamia pliki .plts/.pltsx. */
import { compile } from '@polishts/node/compile';
import type { Plugin } from 'vite';

const POLSKIE = /\.pltsx?$/;
const TESTY = '**/*.{test,spec}.?(c|m){js,ts,jsx,tsx,plts,pltsx}';

export default function polishts(): Plugin {
  return {
    name: 'polishts',
    enforce: 'pre',
    config(config) {
      const test = (config as { test?: { include?: string[] } }).test;
      return {
        resolve: { extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.plts', '.pltsx'] },
        // Jawne `include` zostawiamy użytkownikowi; inaczej Vite skleiłby obie listy.
        ...(test?.include ? {} : { test: { include: [TESTY] } }),
      };
    },
    transform(source, id) {
      const filename = id.split('?')[0]!;
      if (!POLSKIE.test(filename)) return null;
      const result = compile(source, filename, { esbuild: { charset: 'utf8' } });
      let code = result.code;
      // Vitest przenosi tylko wywołania zapisane jako `vi.mock`. Dopełnienie zachowuje kolumny mapy źródeł.
      if (/\batrapa\.moduł\(/.test(code)) {
        code = code.replace(/\batrapa\.moduł\(/g, (match) => 'vi.' + 'mock('.padStart(match.length - 3));
        if (!/import\s*\{[^}]*\bvi\b[^}]*\}\s*from\s*["']vitest["']/.test(code)) code = `import { vi } from "vitest";${code}`;
      }
      return { code, map: JSON.parse(result.map) };
    },
  };
}

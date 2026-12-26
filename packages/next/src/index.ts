/** Teaches Next.js to build `.plts` and `.pltsx` files. */
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const loader = fileURLToPath(new URL('./loader.cjs', import.meta.url));

const STRONY = ['tsx', 'ts', 'jsx', 'js'];
const POLSKIE = ['pltsx', 'plts'];
/** Turbopack replaces its default list, so the defaults have to be repeated. */
const ROZSZERZENIA = ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json', '.node'];

const bezPowtórzeń = (lista: string[]): string[] => [...new Set(lista)];

/** Evaluates a webpack condition against a file name; Next mostly writes them as `{ or: [...] }`. */
function pasuje(warunek: any, plik: string): boolean {
  if (warunek instanceof RegExp) return new RegExp(warunek.source, warunek.flags).test(plik);
  if (Array.isArray(warunek)) return warunek.some((część) => pasuje(część, plik));
  return Boolean(warunek?.or) && pasuje(warunek.or, plik);
}

/**
 * Next's webpack rules pick files with expressions such as `/\.(tsx|ts|js)$/`.
 * Every rule that handles TypeScript has to handle PolishTS too, otherwise
 * 'use client', 'use server' and the React transform would skip these files.
 */
function rozszerzReguły(reguły: any[]): void {
  for (const reguła of reguły) {
    if (!reguła || typeof reguła !== 'object') continue;
    if (reguła.oneOf) rozszerzReguły(reguła.oneOf);
    if (reguła.rules) rozszerzReguły(reguła.rules);
    if (!reguła.test) continue;
    const testy: unknown[] = Array.isArray(reguła.test) ? reguła.test : [reguła.test];
    const dodatkowe = [
      ...(pasuje(testy, '/app/plik.tsx') ? [/\.pltsx$/] : []),
      ...(pasuje(testy, '/app/plik.ts') ? [/\.plts$/] : []),
    ];
    if (dodatkowe.length) reguła.test = [...testy, ...dodatkowe];
  }
}

/** Polskie nazwy najczęstszych kluczy `next.config`. */
const KLUCZE = {
  trybŚcisłyReacta: 'reactStrictMode',
  obrazy: 'images',
  zmienneŚrodowiskowe: 'env',
  przekierowania: 'redirects',
  przepisania: 'rewrites',
  nagłówki: 'headers',
  ścieżkaBazowa: 'basePath',
  wynik: 'output',
  ukośnikNaKońcu: 'trailingSlash',
  katalogWyjściowy: 'distDir',
  rozszerzeniaStron: 'pageExtensions',
  przedrostekZasobów: 'assetPrefix',
  kompresja: 'compress',
  eksperymentalne: 'experimental',
  typowaneTrasy: 'typedRoutes',
} as const;

export type KonfiguracjaNext = NextConfig & { [N in keyof typeof KLUCZE]?: NextConfig[(typeof KLUCZE)[N]] };

function przełóż(konfiguracja: KonfiguracjaNext): NextConfig {
  const kopia = { ...konfiguracja } as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(KLUCZE)) {
    if (!(polska in kopia)) continue;
    kopia[angielska] ??= kopia[polska];
    delete kopia[polska];
  }
  return kopia as NextConfig;
}

function skonfiguruj(podana: KonfiguracjaNext): NextConfig {
  const konfiguracja = przełóż(podana);
  const { webpack, turbopack } = konfiguracja;
  return {
    ...konfiguracja,
    pageExtensions: bezPowtórzeń([...(konfiguracja.pageExtensions ?? STRONY), ...POLSKIE]),
    turbopack: {
      ...turbopack,
      rules: {
        // `as` is what lets Next's transforms run. It also renames the module, so under Turbopack
        // a server component cannot reference a `.pltsx` 'use client' file directly (see README).
        '*.plts': { loaders: [loader], as: '*.js' },
        '*.pltsx': { loaders: [loader], as: '*.jsx' },
        ...turbopack?.rules,
      },
      resolveExtensions: bezPowtórzeń([...(turbopack?.resolveExtensions ?? ROZSZERZENIA), ...POLSKIE.map((r) => `.${r}`)]),
    },
    webpack(config, kontekst) {
      const wynik = webpack ? webpack(config, kontekst) : config;
      wynik.resolve.extensions = bezPowtórzeń([...wynik.resolve.extensions, ...POLSKIE.map((r) => `.${r}`)]);
      rozszerzReguły(wynik.module.rules);
      // `pre` runs before Next's loaders, which then receive plain JavaScript.
      wynik.module.rules.push({ test: /\.pltsx?$/, enforce: 'pre', use: [{ loader }] });
      return wynik;
    },
  };
}

type FunkcjaKonfiguracji = (faza: string, kontekst: { defaultConfig: NextConfig }) => KonfiguracjaNext | Promise<KonfiguracjaNext>;

/** Wrap `next.config`: `export default zPolishTS({ ... })`. Accepts an object or a config function. */
export function zPolishTS(konfiguracja?: KonfiguracjaNext): NextConfig;
export function zPolishTS(konfiguracja: FunkcjaKonfiguracji): (faza: string, kontekst: { defaultConfig: NextConfig }) => Promise<NextConfig>;
export function zPolishTS(konfiguracja: KonfiguracjaNext | FunkcjaKonfiguracji = {}) {
  if (typeof konfiguracja !== 'function') return skonfiguruj(konfiguracja);
  return async (faza: string, kontekst: { defaultConfig: NextConfig }) => skonfiguruj(await konfiguracja(faza, kontekst));
}

export default zPolishTS;
export type * from './typy-pl.js';

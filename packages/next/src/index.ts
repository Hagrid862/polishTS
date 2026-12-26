/** Uczy Next.js budować pliki `.plts` i `.pltsx`. */
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const loader = fileURLToPath(new URL('./loader.cjs', import.meta.url));

const STRONY = ['tsx', 'ts', 'jsx', 'js'];
const POLSKIE = ['pltsx', 'plts'];
/** Turbopack zastępuje swoją domyślną listę, więc trzeba powtórzyć wartości domyślne. */
const ROZSZERZENIA = ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json', '.node'];

const bezPowtórzeń = (lista: string[]): string[] => [...new Set(lista)];

/** Sprawdza warunek webpacka na nazwie pliku; Next zapisuje je zwykle jako `{ or: [...] }`. */
function pasuje(warunek: any, plik: string): boolean {
  if (warunek instanceof RegExp) return new RegExp(warunek.source, warunek.flags).test(plik);
  if (Array.isArray(warunek)) return warunek.some((część) => pasuje(część, plik));
  return Boolean(warunek?.or) && pasuje(warunek.or, plik);
}

/**
 * Reguły webpacka w Next wybierają pliki wyrażeniami takimi jak `/\.(tsx|ts|js)$/`.
 * Każda reguła obsługująca TypeScript musi obsługiwać też PolishTS, inaczej
 * 'use client', 'use server' i transformacja Reacta pominęłyby te pliki.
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
        // Dzięki `as` działają transformacje Next. Zmienia to też nazwę modułu, więc w Turbopacku
        // komponent serwerowy nie może wprost wskazać pliku `.pltsx` z 'use client' (zob. README).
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
      // `pre` działa przed loaderami Next, które dostają już zwykły JavaScript.
      wynik.module.rules.push({ test: /\.pltsx?$/, enforce: 'pre', use: [{ loader }] });
      return wynik;
    },
  };
}

type FunkcjaKonfiguracji = (faza: string, kontekst: { defaultConfig: NextConfig }) => KonfiguracjaNext | Promise<KonfiguracjaNext>;

/** Opakowuje `next.config`: `export default zPolishTS({ ... })`. Przyjmuje obiekt albo funkcję konfiguracyjną. */
export function zPolishTS(konfiguracja?: KonfiguracjaNext): NextConfig;
export function zPolishTS(konfiguracja: FunkcjaKonfiguracji): (faza: string, kontekst: { defaultConfig: NextConfig }) => Promise<NextConfig>;
export function zPolishTS(konfiguracja: KonfiguracjaNext | FunkcjaKonfiguracji = {}) {
  if (typeof konfiguracja !== 'function') return skonfiguruj(konfiguracja);
  return async (faza: string, kontekst: { defaultConfig: NextConfig }) => skonfiguruj(await konfiguracja(faza, kontekst));
}

export default zPolishTS;
export type * from './typy-pl.js';

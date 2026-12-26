/**
 * Loader dla webpacka i Turbopacka. Usuwa tylko polską składnię i typy:
 * JSX i dyrektywy zostają na miejscu dla kompilatora Next.
 */
interface Kontekst {
  resourcePath: string;
  async(): (błąd: Error | null, kod?: string, mapa?: unknown) => void;
}

module.exports = function loaderPolishTS(this: Kontekst, źródło: string): void {
  const gotowe = this.async();
  import('@polishts/node/compile').then(({ compile }) => {
    const { code, map } = compile(źródło, this.resourcePath, { esbuild: { jsx: 'preserve', target: 'es2022' } });
    gotowe(null, code, JSON.parse(map));
  }).catch(gotowe);
};

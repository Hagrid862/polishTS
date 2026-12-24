/**
 * Loader for webpack and Turbopack. It only strips the Polish syntax and the types:
 * JSX and directives stay in place for Next's own compiler to handle.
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

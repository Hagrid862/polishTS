/** Transformer Jest dla .plts/.pltsx. Mapy źródeł wskazują na polski tekst. */
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { compile } from '@polishts/node/compile';

interface Options {
  supportsStaticESM?: boolean;
  config?: { rootDir?: string };
  configString?: string;
}

const MOCK = /\bimport_\w+\.atrapa\.moduł\(/g;
const FN = /\bimport_\w+\.atrapa\.funkcja\b/g;

/** babel-jest jest dostarczany z Jest; potrzebny tylko do przenoszenia atrap modułów nad wywołania require. */
function babelJest(): any {
  let require = createRequire(import.meta.url);
  for (const name of ['jest', 'jest-cli', 'jest-config']) require = createRequire(require.resolve(name));
  const loaded = require('babel-jest');
  return (loaded.default ?? loaded).createTransformer({ babelrc: false, configFile: false });
}

function process(source: string, filename: string, options: Options = {}): { code: string; map?: any } {
  const esm = options.supportsStaticESM ?? false;
  const result = compile(source, filename, { format: esm ? 'esm' : 'cjs', esbuild: { charset: 'utf8' } });
  const map = JSON.parse(result.map);
  if (esm || !result.code.match(MOCK)) return { code: result.code, map };

  // babel-plugin-jest-hoist rozpoznaje nazwę `jest`; w fabrykach atrap wolno używać `require`.
  const code = result.code
    .replace(MOCK, (match) => 'jest.mock'.padEnd(match.length - 1) + '(')
    .replace(FN, 'require("@polishts/jest").atrapa.funkcja');
  const inline = Buffer.from(result.map).toString('base64');
  return babelJest().process(`${code}\n//# sourceMappingURL=data:application/json;base64,${inline}`, filename.replace(/\.plts(x?)$/, '.js$1'), options);
}

function getCacheKey(source: string, filename: string, options: Options = {}): string {
  return createHash('sha1').update(['1', source, filename, options.configString ?? '', String(options.supportsStaticESM)].join('\0')).digest('hex');
}

export default { process, getCacheKey };

import { transpileWithMap, isPolishJsx } from '@polishts/core';
import { transformSync, type TransformOptions } from 'esbuild';

export interface CompileOptions {
  /** Module format of the produced JavaScript. */
  format?: 'esm' | 'cjs';
  esbuild?: TransformOptions;
}

/** `.plts`/`.pltsx` source to runnable JavaScript with a source map onto the Polish text. */
export function compile(source: string, filename: string, options: CompileOptions = {}): { code: string; map: string } {
  const jsx = isPolishJsx(filename);
  const typescript = transpileWithMap(source, { jsx, filename });
  const inline = Buffer.from(JSON.stringify(typescript.map)).toString('base64');
  const result = transformSync(`${typescript.code}\n//# sourceMappingURL=data:application/json;base64,${inline}`, {
    loader: jsx ? 'tsx' : 'ts',
    format: options.format ?? 'esm',
    target: 'node22',
    jsx: 'automatic',
    sourcemap: true,
    sourcefile: filename,
    tsconfigRaw: { compilerOptions: { experimentalDecorators: true } },
    ...options.esbuild,
  });
  return { code: result.code, map: result.map };
}

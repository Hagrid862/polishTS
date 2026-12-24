import type { Program } from '@babel/types';
import * as babelGenerate from '@babel/generator';

export interface GenerateOptions {
  comments?: boolean;
  compact?: boolean;
  concise?: boolean;
  /** Collect mappings from the generated code back to the parsed code. */
  sourceMaps?: boolean;
}

export interface RawMapping {
  generated: { line: number; column: number };
  original?: { line: number; column: number };
  name?: string;
}

export function generate(ast: Program, options: GenerateOptions = {}, code?: string): { code: string; rawMappings: RawMapping[] } {
  const gen = babelGenerate as unknown as {
    generate: (node: Program, opts?: Record<string, unknown>, code?: string) => { code: string; rawMappings?: RawMapping[] };
  };
  const result = gen.generate(ast, {
    comments: options.comments ?? true,
    compact: options.compact ?? false,
    concise: options.concise ?? false,
    retainLines: false,
    sourceMaps: options.sourceMaps ?? false,
    sourceFileName: 'translated',
  }, code);
  return { code: result.code, rawMappings: options.sourceMaps ? result.rawMappings ?? [] : [] };
}

export function generateCode(ast: Program, options: GenerateOptions = {}): string {
  return generate(ast, options).code;
}

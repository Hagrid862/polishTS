import * as babelParser from '@babel/parser';
import type { ParserOptions } from '@babel/parser';
import { TranspileError } from './errors.js';
import { popolsku } from './komunikaty.js';
import { translate } from './translator.js';

export const LANGUAGE_VERSION = '0.5';

export interface ParserAdapter {
  /** Informacyjna nazwa i wersja parsera wybranego przez wywołującego. */
  version: string;
  parse: typeof babelParser.parse;
}

/** {@link ParserAdapter} z polskimi nazwami. */
export interface PolskiAdapterParsera {
  wersja: string;
  parsuj: typeof babelParser.parse;
}

const defaultParser: ParserAdapter = { version: 'wbudowany @babel/parser', parse: babelParser.parse };

export function parseLanguage(source: string, parser: ParserAdapter | PolskiAdapterParsera = defaultParser, jsx = false) {
  const translated = translate(source, { jsx });
  try {
    const plugins = jsx ? ['typescript', 'jsx', 'decorators-legacy', 'decoratorAutoAccessors', 'deferredImportEvaluation']
      : ['typescript', 'decorators-legacy', 'decoratorAutoAccessors', 'deferredImportEvaluation'];
    const opcje: ParserOptions = { sourceType: 'module', plugins: plugins as NonNullable<ParserOptions['plugins']> };
    // Metoda wołana na adapterze, żeby klasy zachowały swoje `this`. Angielska nazwa ma pierwszeństwo.
    const adapter = parser as Partial<ParserAdapter & PolskiAdapterParsera>;
    const ast = adapter.parse ? adapter.parse(translated.code, opcje) : adapter.parsuj!(translated.code, opcje);
    return { ast, translated };
  } catch (cause) {
    const error = cause as { reasonCode?: string; message?: string; pos?: number; loc?: { line?: number; column?: number } };
    const generatedPos = typeof error.pos === 'number' ? error.pos : undefined;
    const originalPos = generatedPos === undefined
      ? undefined
      : translated.sourceOffsets[Math.min(generatedPos, translated.sourceOffsets.length - 1)];
    const lines = source.slice(0, originalPos ?? 0).split(/\r\n|[\r\n\u2028\u2029]/);
    const line = lines.length;
    const column = originalPos === undefined ? undefined : lines[line - 1]!.length + 1;
    const message = popolsku(error.reasonCode, (error.message ?? 'Niepoprawne źródło').replace(/ \(\d+:\d+\)$/, ''));
    throw new TranspileError(message, {
      kind: 'parse',
      ...(column === undefined ? {} : { location: { line, column } }),
      cause,
    });
  }
}

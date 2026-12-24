import { isPolishJsx, transpileWithMap, TranspileError } from '@polishts/core';
import { Mapping, positionToOffset } from './mapping.js';

export interface TranslationFailure {
  message: string;
  offset: number;
}

export interface Translation {
  code: string;
  mapping: Mapping | undefined;
  failure?: TranslationFailure;
}

/** Stand-in for a file that does not translate, so its importers get no follow-up errors. */
function stub(source: string): string {
  const declaration = /(?<![\p{ID_Continue}.])(?:eksportuj|export)\s+(?:(?:abstrakcyjna|abstract|asynchroniczna|async|declare)\s+)*(?:funkcja|function|klasa|class|stała|const|zmienna|let|var|interfejs|interface|typ|type|enumeracja|wyliczenie|enum)\s+([\p{ID_Start}$_][\p{ID_Continue}$]*)/gu;
  const lines = [...new Set([...source.matchAll(declaration)].map((match) => match[1]!))].map(
    (name) => `export declare const ${name}: any;\nexport type ${name}<A = any, B = any, C = any> = any;`,
  );
  if (/domyślny_eksport|(?:eksportuj|export)\s+(?:domyślny|default)/.test(source)) {
    lines.push('declare const __domyslny: any;\nexport default __domyslny;');
  }
  return `export {};\n${lines.join('\n')}\n`;
}

export function translateText(path: string, source: string): Translation {
  try {
    const { code, map } = transpileWithMap(source, { jsx: isPolishJsx(path), filename: path });
    return { code, mapping: new Mapping(source, code, map) };
  } catch (error) {
    const location = error instanceof TranspileError ? error.location : undefined;
    return {
      code: stub(source),
      mapping: undefined,
      failure: {
        message: (error as Error).message,
        offset: location ? positionToOffset(source, location.line, location.column) : 0,
      },
    };
  }
}

export const MARKER = '__pltsKursor';

/** Closers for the brackets still open at the end of `text` (strings and comments skipped). */
function closers(text: string): string {
  const open: string[] = [];
  const skip = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|[()[\]{}]/g;
  for (const [token] of text.matchAll(skip)) {
    if (token === '(') open.push(')');
    else if (token === '[') open.push(']');
    else if (token === '{') open.push('}');
    else if (token === ')' || token === ']' || token === '}') open.pop();
  }
  return open.reverse().join('');
}

/**
 * Translate with a marker identifier at the cursor, so that half-typed code
 * such as `osoba.` still parses. `offset` is where the prefix being typed starts.
 */
export function translateAtCursor(path: string, source: string, offset: number, end: number): { code: string; position: number } | undefined {
  const head = source.slice(0, offset) + MARKER;
  const rest = source.slice(end);
  const newline = rest.indexOf('\n');
  const after = newline < 0 ? '' : rest.slice(newline);
  const candidates = [
    head + rest,
    head + closers(head) + after,
    head + after,
    head + closers(head),
    `${head};\n${closers(head)}`,
  ];
  for (const candidate of candidates) {
    const translation = translateText(path, candidate);
    const position = translation.code.indexOf(MARKER);
    if (!translation.failure && position >= 0) return { code: translation.code, position };
  }
  return undefined;
}

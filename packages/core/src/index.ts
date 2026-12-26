import { LANGUAGE_VERSION, parseLanguage } from './language-parser.js';
import { popolsku } from './komunikaty.js';
import { generate } from './generator.js';
import { remapSourceMap, type SourceMap } from './source-map.js';
import { TranspileError } from './errors.js';
import type { ParserAdapter } from './language-parser.js';

export { TranspileError } from './errors.js';
export { LANGUAGE_VERSION };
export type { ParserAdapter } from './language-parser.js';
export type { SourceMap } from './source-map.js';
export { DICTIONARY, TYPE_NAMES, TRANSLATIONS } from './dictionary.js';
export { translateProject, watchProject, type ProjectTranslationResult } from './project.js';
export { isPolishFile, isPolishJsx } from './files.js';
export { ATRYBUTY, czyElementWbudowany, type Atrybuty } from './atrybuty.js';

export interface TranspileOptions {
  /** Zastępuje wbudowany parser Babel, np. żeby przypiąć w projekcie konkretne wydanie. */
  parser?: ParserAdapter;
  /** Włącza parsowanie TSX; JSX zostaje w wyniku. */
  jsx?: boolean;
}

function wrapFailure(cause: unknown, kind: 'parse' | 'transform'): TranspileError {
  const candidate = cause as { reasonCode?: string; message?: string; loc?: { line?: number; column?: number } };
  const loc = candidate?.loc;
  const location = typeof loc?.line === 'number' && typeof loc.column === 'number'
    ? { line: loc.line, column: loc.column + 1 }
    : undefined;
  const raw = (candidate?.message ?? `Nieznany błąd (${kind === 'parse' ? 'parsowanie' : 'generowanie'})`).replace(/ \(\d+:\d+\)$/, '');
  const message = candidate?.reasonCode ? popolsku(candidate.reasonCode, raw) : raw;
  return new TranspileError(message, { kind, ...(location ? { location } : {}), cause });
}

function run(source: string, options: TranspileOptions, sourceMaps: boolean) {
  let parsed;
  try {
    parsed = parseLanguage(source, options.parser, options.jsx ?? false);
  } catch (cause) {
    if (cause instanceof TranspileError) throw cause;
    throw wrapFailure(cause, 'parse');
  }
  try {
    return { ...generate(parsed.ast.program, { sourceMaps }, parsed.translated.code), translated: parsed.translated };
  } catch (cause) {
    throw wrapFailure(cause, 'transform');
  }
}

export function transpile(source: string, options: TranspileOptions = {}): string {
  return run(source, options, false).code;
}

/** Jak {@link transpile}, a do tego source mapa wskazująca na oryginalny tekst `.plts`. */
export function transpileWithMap(source: string, options: TranspileOptions & { filename?: string } = {}): { code: string; map: SourceMap } {
  const { code, rawMappings, translated } = run(source, options, true);
  return { code, map: remapSourceMap(source, translated, rawMappings, options.filename ?? 'input.plts') };
}
export { przetłumaczBłąd, przetłumaczKomunikat } from './bledy.js';

// Polskie nazwy publicznego API. Angielskie zostają, bo używają ich inne narzędzia.
export { transpile as transpiluj, transpileWithMap as transpilujZMapą, LANGUAGE_VERSION as WERSJA_JĘZYKA };
export type { TranspileOptions as OpcjeTranspilacji };
export { TranspileError as BłądTranspilacji } from './errors.js';
export type { ParserAdapter as AdapterParsera } from './language-parser.js';
export type { SourceMap as MapaŹródeł } from './source-map.js';
export { DICTIONARY as SŁOWNIK, TYPE_NAMES as NAZWY_TYPÓW, TRANSLATIONS as TŁUMACZENIA } from './dictionary.js';
export { translateProject as przetłumaczProjekt, watchProject as obserwujProjekt, type ProjectTranslationResult as WynikTłumaczeniaProjektu } from './project.js';
export { isPolishFile as czyPlikPolski, isPolishJsx as czyPolskiJsx } from './files.js';

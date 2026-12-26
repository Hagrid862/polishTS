import { przełóż, spolszcz, type Przełożone, type ZPolami } from '@polishts/klucze';
import { LANGUAGE_VERSION, parseLanguage, type PolskiAdapterParsera } from './language-parser.js';
import { popolsku } from './komunikaty.js';
import { generate } from './generator.js';
import { remapSourceMap, type PolskaMapa, type SourceMap } from './source-map.js';
import { OPCJE_TŁUMACZENIA, POLA_WYNIKU } from './polskie.js';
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
  parser?: ParserAdapter | PolskiAdapterParsera;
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

type OpcjeZMapą = TranspileOptions & { filename?: string };
type WynikZMapą = ZPolami<{ code: string; map: PolskaMapa }, typeof POLA_WYNIKU>;

/** Jak {@link transpile}, a do tego source mapa wskazująca na oryginalny tekst `.plts`. */
export function transpileWithMap(source: string, options: OpcjeZMapą | Przełożone<OpcjeZMapą, typeof OPCJE_TŁUMACZENIA> = {}): WynikZMapą {
  const opcje = przełóż(options, OPCJE_TŁUMACZENIA) as OpcjeZMapą;
  const { code, rawMappings, translated } = run(source, opcje, true);
  return spolszcz({ code, map: remapSourceMap(source, translated, rawMappings, opcje.filename ?? 'input.plts') }, POLA_WYNIKU) as WynikZMapą;
}
export { przetłumaczBłąd, przetłumaczKomunikat } from './bledy.js';

// Polskie nazwy publicznego API. Angielskie zostają, bo używają ich inne narzędzia.
export { transpile as transpiluj, transpileWithMap as transpilujZMapą, LANGUAGE_VERSION as WERSJA_JĘZYKA };
export type { TranspileOptions as OpcjeTranspilacji };
export { TranspileError as BłądTranspilacji } from './errors.js';
/** Adapter parsera z angielskimi albo polskimi nazwami. */
// @tłumaczy ParserAdapter SourceMap
export type AdapterParsera = ParserAdapter | PolskiAdapterParsera;
export type MapaŹródeł = PolskaMapa;
export { DICTIONARY as SŁOWNIK, TYPE_NAMES as NAZWY_TYPÓW, TRANSLATIONS as TŁUMACZENIA } from './dictionary.js';
export { translateProject as przetłumaczProjekt, watchProject as obserwujProjekt, type ProjectTranslationResult as WynikTłumaczeniaProjektu } from './project.js';
export { isPolishFile as czyPlikPolski, isPolishJsx as czyPolskiJsx } from './files.js';

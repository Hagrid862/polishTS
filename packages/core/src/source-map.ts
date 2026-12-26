import { GenMapping, addMapping, setSourceContent, toEncodedMap } from '@jridgewell/gen-mapping';
import { spolszcz, type ZPolami } from '@polishts/klucze';
import { POLA_MAPY } from './polskie.js';
import type { RawMapping } from './generator.js';
import type { TranslatedSource } from './translator.js';

export interface SourceMap {
  version: 3;
  sources: string[];
  sourcesContent?: (string | null)[];
  names: string[];
  mappings: string;
}

export type PolskaMapa = ZPolami<SourceMap, typeof POLA_MAPY>;

function lineStarts(text: string): number[] {
  const starts = [0];
  for (const match of text.matchAll(/\r\n|[\r\n\u2028\u2029]/g)) starts.push(match.index + match[0].length);
  return starts;
}

function position(starts: number[], offset: number): { line: number; column: number } {
  let low = 0;
  let high = starts.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (starts[middle]! <= offset) low = middle;
    else high = middle - 1;
  }
  return { line: low + 1, column: offset - starts[low]! };
}

/** Babel mapuje na przetłumaczony TypeScript; przenosi każde mapowanie z powrotem na polskie źródło. */
export function remapSourceMap(source: string, translated: TranslatedSource, mappings: RawMapping[], filename: string): PolskaMapa {
  const from = lineStarts(translated.code);
  const to = lineStarts(source);
  const map = new GenMapping();
  setSourceContent(map, filename, source);
  for (const mapping of mappings) {
    if (!mapping.original) continue;
    const offset = from[mapping.original.line - 1]! + mapping.original.column;
    addMapping(map, {
      generated: mapping.generated,
      source: filename,
      original: position(to, translated.sourceOffsets[offset] ?? source.length),
    });
  }
  return spolszcz(toEncodedMap(map) as unknown as SourceMap, POLA_MAPY) as PolskaMapa;
}

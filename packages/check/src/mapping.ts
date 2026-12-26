import { ATRYBUTY, TRANSLATIONS, type SourceMap } from '@polishts/core';
import { przełóż, spolszcz, type Przełożone, type ZPolami } from '@polishts/klucze';
import { POLA_MAPY, POLA_PARY, POLA_POZYCJI, POLA_ZAKRESU } from './polskie.js';

const atrybuty = new Map<string, string>(Object.entries(ATRYBUTY));

interface Token {
  start: number;
  text: string;
}

const TOKEN = /(\s+|\/\/[^\r\n\u2028\u2029]*|\/\*[\s\S]*?\*\/)|("(?:\\(?:\r\n|[\s\S])|[^"\\\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\n])*'|[\p{ID_Start}$_#][\p{ID_Continue}$\u200c\u200d]*|\d[\w.]*|===|!==|>>>=|\.\.\.|\*\*=|&&=|\|\|=|\?\?=|<<=|>>=|=>|==|!=|<=|>=|&&|\|\||\?\?|\?\.|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|\*\*|<<|[\s\S])/gu;

export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  for (const match of text.matchAll(TOKEN)) {
    if (match[2] !== undefined) tokens.push({ start: match.index, text: match[2] });
  }
  return tokens;
}

export function lineStarts(text: string): number[] {
  const starts = [0];
  for (const match of text.matchAll(/\r\n|[\r\n\u2028\u2029]/g)) starts.push(match.index + match[0].length);
  return starts;
}

/** Indeks ostatniego elementu o kluczu <= wartość albo -1. */
function lastAtOrBefore<T>(items: readonly T[], value: number, key: (item: T) => number): number {
  let low = 0;
  let high = items.length - 1;
  let found = -1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    if (key(items[middle]!) <= value) {
      found = middle;
      low = middle + 1;
    } else high = middle - 1;
  }
  return found;
}

export function offsetToPosition(text: string, offset: number, starts = lineStarts(text)): ZPolami<{ line: number; column: number }, typeof POLA_POZYCJI> {
  const line = lastAtOrBefore(starts, offset, (start) => start);
  return spolszcz({ line: line + 1, column: offset - starts[line]! + 1 }, POLA_POZYCJI) as ZPolami<{ line: number; column: number }, typeof POLA_POZYCJI>;
}

/** Wiersz i kolumna (od 1) na przesunięcie UTF-16, przycięte do długości tekstu. */
export function positionToOffset(text: string, line: number, column: number): number {
  const starts = lineStarts(text);
  const index = Math.min(Math.max(line, 1), starts.length) - 1;
  let end = index + 1 < starts.length ? starts[index + 1]! - 1 : text.length;
  if (text[end] === '\n' && text[end - 1] === '\r') end--;
  return Math.min(starts[index]! + Math.max(column, 1) - 1, end);
}

export interface Pair {
  generated: number;
  generatedLength: number;
  source: number;
  sourceLength: number;
}

export type PolishPair = ZPolami<Pair, typeof POLA_PARY>;
type Span = ZPolami<{ start: number; length: number }, typeof POLA_ZAKRESU>;

const zakres = (start: number, length: number): Span => spolszcz({ start, length }, POLA_ZAKRESU) as Span;

function equivalent(source: string, generated: string): boolean {
  if (source === generated || TRANSLATIONS[source] === generated || atrybuty.get(source) === generated) return true;
  if (source === 'domyślny_eksport') return generated === 'export';
  const quote = /^['"]/;
  return quote.test(source) && quote.test(generated) && source.slice(1, -1) === generated.slice(1, -1);
}

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/** Przesunięcie w kodzie wygenerowanym -> w źródle, dla każdego segmentu mapy źródeł w wersji 3. */
function anchors(map: SourceMap, generated: string, source: string): Map<number, number> {
  const from = lineStarts(generated);
  const to = lineStarts(source);
  const result = new Map<number, number>();
  let sourceLine = 0;
  let sourceColumn = 0;
  map.mappings.split(';').forEach((line, lineIndex) => {
    let column = 0;
    for (const segment of line.split(',')) {
      const values: number[] = [];
      let value = 0;
      let shift = 0;
      for (const char of segment) {
        const digit = BASE64.indexOf(char);
        value += (digit & 31) << shift;
        if (digit & 32) shift += 5;
        else {
          values.push(value & 1 ? -(value >>> 1) : value >>> 1);
          value = shift = 0;
        }
      }
      if (values.length === 0) continue;
      column += values[0]!;
      if (values.length < 4) continue;
      sourceLine += values[2]!;
      sourceColumn += values[3]!;
      const offset = (from[lineIndex] ?? generated.length) + column;
      if (!result.has(offset)) result.set(offset, (to[sourceLine] ?? source.length) + sourceColumn);
    }
  });
  return result;
}

/**
 * Przelicza pozycje między kodem polskim a wygenerowanym z dokładnością do tokenu. Mapa
 * źródeł oznacza tylko początki węzłów, więc tokeny między kotwicami są parowane po kolei.
 */
export class Mapping {
  private readonly byGenerated: Pair[] = [];
  private readonly bySource: Pair[];

  constructor(source: string, generated: string, map: SourceMap | Przełożone<SourceMap, typeof POLA_MAPY>) {
    const sourceTokens = tokenize(source);
    const marks = anchors(przełóż(map, POLA_MAPY) as SourceMap, generated, source);
    let j = 0;
    for (const token of tokenize(generated)) {
      const anchor = marks.get(token.start);
      if (anchor !== undefined) {
        const k = lastAtOrBefore(sourceTokens, anchor, (t) => t.start);
        if (k >= 0 && sourceTokens[k]!.start === anchor && equivalent(sourceTokens[k]!.text, token.text)) j = k;
      }
      // Pomijamy nieliczne tokeny gubione przez generator (średniki, przecinki, nawiasy).
      for (let k = j; k < Math.min(j + 8, sourceTokens.length); k++) {
        const candidate = sourceTokens[k]!;
        if (!equivalent(candidate.text, token.text)) continue;
        this.byGenerated.push({ generated: token.start, generatedLength: token.text.length, source: candidate.start, sourceLength: candidate.text.length });
        j = k + 1;
        break;
      }
    }
    this.bySource = [...this.byGenerated].sort((a, b) => a.source - b.source);
  }

  /** Sparowany token zawierający przesunięcie w kodzie wygenerowanym. */
  atGenerated(offset: number): PolishPair | undefined {
    const pair = this.byGenerated[lastAtOrBefore(this.byGenerated, offset, (p) => p.generated)];
    // Polskie pola dostają dopiero pary oddawane na zewnątrz; wszystkich jest tysiące.
    return pair && offset < pair.generated + pair.generatedLength ? (spolszcz(pair, POLA_PARY) as PolishPair) : undefined;
  }

  toSource(offset: number): number {
    const pair = this.byGenerated[lastAtOrBefore(this.byGenerated, offset, (p) => p.generated)];
    if (!pair) return 0;
    const inside = offset - pair.generated;
    return pair.source + (inside >= pair.generatedLength ? pair.sourceLength : Math.min(inside, pair.sourceLength - 1));
  }

  /** Przelicza półotwarty zakres z kodu wygenerowanego. */
  spanToSource(start: number, length: number): Span {
    const from = this.toSource(start);
    if (length <= 0) return zakres(from, 0);
    const last = start + length - 1;
    const pair = this.atGenerated(last);
    const end = pair && last === pair.generated + pair.generatedLength - 1 ? pair.source + pair.sourceLength : this.toSource(last) + 1;
    return zakres(from, Math.max(end - from, 1));
  }

  toGenerated(offset: number): number {
    const pair = this.bySource[lastAtOrBefore(this.bySource, offset, (p) => p.source)];
    if (!pair) return 0;
    const inside = offset - pair.source;
    return pair.generated + (inside >= pair.sourceLength ? pair.generatedLength : Math.min(inside, pair.generatedLength - 1));
  }

  // Polskie nazwy metod.
  // @tłumaczy atGenerated toSource spanToSource toGenerated
  naPozycjiWygenerowanej(przesunięcie: number): PolishPair | undefined {
    return this.atGenerated(przesunięcie);
  }

  doŹródła(przesunięcie: number): number {
    return this.toSource(przesunięcie);
  }

  zakresDoŹródła(początek: number, długość: number): Span {
    return this.spanToSource(początek, długość);
  }

  doWygenerowanego(przesunięcie: number): number {
    return this.toGenerated(przesunięcie);
  }
}

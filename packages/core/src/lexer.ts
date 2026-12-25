/**
 * On-demand scanner. It never guesses: the parser knows which goal it is in
 * (regular expression, template text, JSX text) and asks for that scan itself.
 */
export type TokenKind = 'name' | 'literal' | 'punct' | 'eof';

export interface Token {
  kind: TokenKind;
  value: string;
  start: number;
  end: number;
  /** A line break separates this token from the previous one. */
  nl: boolean;
}

const trivia = /(?:\s+|\/\/[^\n\r\u2028\u2029]*|\/\*[\s\S]*?(?:\*\/|$))+/y;
const lineBreak = /[\n\r\u2028\u2029]/;
const identifier = /(?:[$_\p{ID_Start}]|\\u[\da-fA-F]{4}|\\u\{[\da-fA-F]+\})(?:[$\u200c\u200d\p{ID_Continue}]|\\u[\da-fA-F]{4}|\\u\{[\da-fA-F]+\})*/uy;
const number = /(?:0[xXbBoO][\da-fA-F_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?)n?/y;
const string = /"(?:[^"\\\n\r]|\\(?:\r\n|[\s\S]))*"?|'(?:[^'\\\n\r]|\\(?:\r\n|[\s\S]))*'?/y;
// `>` is always a single character so that generics close; the parser joins shift and comparison operators.
const punct = /\.\.\.|===|!==|\*\*=|<<=|&&=|\|\|=|\?\?=|=>|==|!=|<=|&&|\|\||\?\?|\?\.(?!\d)|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|\*\*|<<|[\s\S]/y;

function match(pattern: RegExp, source: string, at: number): string | undefined {
  pattern.lastIndex = at;
  return pattern.exec(source)?.[0];
}

export function scan(source: string, at: number): Token {
  let start = at;
  let nl = false;
  const skipped = match(trivia, source, start);
  if (skipped !== undefined) {
    start += skipped.length;
    nl = lineBreak.test(skipped);
  }
  if (start >= source.length) return { kind: 'eof', value: '', start: source.length, end: source.length, nl };
  const ch = source[start]!;
  let kind: TokenKind = 'literal';
  let value: string | undefined;
  if (ch === '"' || ch === "'") value = match(string, source, start);
  else if ((ch >= '0' && ch <= '9') || (ch === '.' && /\d/.test(source[start + 1] ?? ''))) value = match(number, source, start);
  else if ((value = match(identifier, source, start)) !== undefined) kind = 'name';
  else {
    kind = 'punct';
    value = match(punct, source, start);
  }
  return { kind, value: value!, start, end: start + value!.length, nl };
}

/** Reads a regular expression literal that starts at the `/` at `start`. */
export function scanRegex(source: string, start: number): number {
  let i = start + 1;
  let inClass = false;
  while (i < source.length) {
    const ch = source[i]!;
    if (ch === '\\') { i += 2; continue; }
    if (ch === '[') inClass = true;
    else if (ch === ']') inClass = false;
    else if (ch === '/' && !inClass) {
      i++;
      while (i < source.length && /[a-z]/i.test(source[i]!)) i++;
      return i;
    } else if (ch === '\n' || ch === '\r') return i;
    i++;
  }
  return source.length;
}

/** Scans template text from `from` up to the closing backtick or the next `${`. */
export function scanTemplateChunk(source: string, from: number): { end: number; interpolation: boolean } {
  let i = from;
  while (i < source.length) {
    if (source[i] === '\\') { i += 2; continue; }
    if (source[i] === '`') return { end: i + 1, interpolation: false };
    if (source[i] === '$' && source[i + 1] === '{') return { end: i + 2, interpolation: true };
    i++;
  }
  return { end: source.length, interpolation: false };
}

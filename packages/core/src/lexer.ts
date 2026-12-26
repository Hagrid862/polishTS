/**
 * Skaner na żądanie. Niczego nie zgaduje: parser wie, czego w danym miejscu szuka
 * (wyrażenia regularnego, tekstu szablonu, tekstu JSX), i sam o to prosi.
 */
export type TokenKind = 'name' | 'literal' | 'punct' | 'eof';

export interface Token {
  kind: TokenKind;
  value: string;
  start: number;
  end: number;
  /** Ten token dzieli od poprzedniego koniec linii. */
  nl: boolean;
}

const trivia = /(?:\s+|\/\/[^\n\r\u2028\u2029]*|\/\*[\s\S]*?(?:\*\/|$))+/y;
const lineBreak = /[\n\r\u2028\u2029]/;
const identifier = /(?:[$_\p{ID_Start}]|\\u[\da-fA-F]{4}|\\u\{[\da-fA-F]+\})(?:[$\u200c\u200d\p{ID_Continue}]|\\u[\da-fA-F]{4}|\\u\{[\da-fA-F]+\})*/uy;
const number = /(?:0[xXbBoO][\da-fA-F_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?)n?/y;
const string = /"(?:[^"\\\n\r]|\\(?:\r\n|[\s\S]))*"?|'(?:[^'\\\n\r]|\\(?:\r\n|[\s\S]))*'?/y;
// `>` to zawsze jeden znak, żeby domykały się generyki; operatory przesunięć i porównań skleja parser.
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

/** Czyta literał wyrażenia regularnego zaczynający się od `/` na pozycji `start`. */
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

/** Skanuje tekst szablonu od `from` do zamykającego grawisa albo następnego `${`. */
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

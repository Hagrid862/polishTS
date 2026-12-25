import { TRANSLATIONS } from './dictionary.js';
import { Classifier } from './parser.js';

export interface TranslatedSource {
  code: string;
  /** For each generated UTF-16 offset, the corresponding original source offset. */
  sourceOffsets: number[];
}

export interface TranslateOptions {
  /** Whether `<` starts JSX (`true`) or a type assertion (`false`). Detected when omitted. */
  jsx?: boolean;
}

/**
 * Translates the words that stand in a keyword position and leaves everything
 * else byte for byte. Never throws: invalid input is left for the TypeScript
 * parser to reject.
 */
export function translate(source: string, options: TranslateOptions = {}): TranslatedSource {
  let classifier = new Classifier(source, options.jsx);
  classifier.run();
  // A file that declares a dictionary word as a name needs a second look, now
  // that every declaration (including later, hoisted ones) is known.
  if (classifier.bindings.length > 0) {
    classifier = new Classifier(source, options.jsx, classifier.bindings);
    classifier.run();
  }

  const parts: string[] = [];
  const sourceOffsets: number[] = [];
  let copied = 0;
  const copy = (end: number): void => {
    parts.push(source.slice(copied, end));
    for (; copied < end; copied++) sourceOffsets.push(copied);
  };
  for (const token of classifier.marks.sort((a, b) => a.start - b.start)) {
    if (token.start < copied) continue;
    copy(token.start);
    const value = TRANSLATIONS[token.value]!;
    parts.push(value);
    const length = token.value.length;
    for (let j = 0; j < value.length; j++) {
      sourceOffsets.push(token.start + (value.length === length ? j : Math.min(length - 1, Math.floor(j * length / value.length))));
    }
    copied = token.end;
  }
  copy(source.length);
  sourceOffsets.push(source.length);
  return { code: parts.join(''), sourceOffsets };
}

import { TRANSLATIONS } from './dictionary.js';
import { Classifier } from './parser.js';

export interface TranslatedSource {
  code: string;
  /** Dla każdej pozycji UTF-16 w wyniku odpowiadająca jej pozycja w oryginalnym źródle. */
  sourceOffsets: number[];
}

export interface TranslateOptions {
  /** Czy `<` zaczyna JSX (`true`), czy asercję typu (`false`). Bez tej opcji jest wykrywane. */
  jsx?: boolean;
}

/**
 * Tłumaczy słowa stojące w pozycji słowa kluczowego i polskie atrybuty elementów
 * wbudowanych JSX, a resztę zostawia co do bajta. Nigdy nie rzuca wyjątku: błędne wejście odrzuci parser TypeScriptu.
 */
export function translate(source: string, options: TranslateOptions = {}): TranslatedSource {
  let classifier = new Classifier(source, options.jsx);
  classifier.run();
  // Plik, który deklaruje słowo ze słownika jako nazwę, trzeba przejść drugi raz,
  // gdy znane są już wszystkie deklaracje (także późniejsze, wynoszone).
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
    const value = token.replacement ?? TRANSLATIONS[token.value]!;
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

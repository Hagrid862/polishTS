import * as fs from 'node:fs';
import * as path from 'node:path';
import { przełóż, type Przełożone } from '@polishts/klucze';
import type { Location, PltsDiagnostic } from './project.js';
import { OPCJE_FORMATU, POLA_DIAGNOSTYKI, POLA_POŁOŻENIA } from './polskie.js';

const CATEGORY = { error: 'błąd', warning: 'ostrzeżenie', suggestion: 'sugestia', message: 'informacja' } as const;

type FormatOptions = { cwd?: string; text?: string; color?: boolean };
type PolishKeyedDiagnostic = Przełożone<
  Omit<PltsDiagnostic, 'location'> & { location?: Przełożone<Location, typeof POLA_POŁOŻENIA> },
  typeof POLA_DIAGNOSTYKI
>;

/** `plik:wiersz:kolumna - błąd TS2322: ...` z pokazanymi wierszami kodu. */
export function formatDiagnostic(
  dane: PltsDiagnostic | PolishKeyedDiagnostic,
  opcje: FormatOptions | Przełożone<FormatOptions, typeof OPCJE_FORMATU> = {},
): string {
  const diagnostic = przełóż(dane, { klucze: POLA_DIAGNOSTYKI, wewnątrz: { location: { klucze: POLA_POŁOŻENIA } } }) as PltsDiagnostic;
  const options = przełóż(opcje, OPCJE_FORMATU) as FormatOptions;
  const paint = (code: number, value: string) => (options.color ? `\x1b[${code}m${value}\x1b[0m` : value);
  const label = paint(diagnostic.category === 'error' ? 31 : 33, CATEGORY[diagnostic.category]);
  const code = diagnostic.code === undefined ? 'PolishTS' : `TS${diagnostic.code}`;
  const { location } = diagnostic;
  if (!location) return `${label} ${code}: ${diagnostic.message}`;
  const file = path.relative(options.cwd ?? process.cwd(), location.file) || location.file;
  const header = `${paint(36, file)}:${location.line}:${location.column} - ${label} ${code}: ${diagnostic.message}`;
  let text = options.text;
  if (text === undefined) {
    try {
      text = fs.readFileSync(location.file, 'utf8');
    } catch {
      return header;
    }
  }
  const lines = text.split(/\r\n|[\r\n\u2028\u2029]/);
  const first = Math.max(location.line - 1, 1);
  const width = String(location.line).length;
  const frame: string[] = [];
  for (let number = first; number <= location.line; number++) {
    frame.push(`${String(number).padStart(width)} | ${lines[number - 1] ?? ''}`);
  }
  const line = lines[location.line - 1] ?? '';
  const end = location.endLine === location.line ? location.endColumn : line.length + 1;
  // Zachowujemy tabulatory, żeby znacznik stał pod właściwym miejscem kodu.
  const indent = line.slice(0, location.column - 1).replace(/[^\t]/g, ' ');
  frame.push(`${' '.repeat(width)} | ${indent}${paint(31, '^'.repeat(Math.max(end - location.column, 1)))}`);
  return `${header}\n\n${frame.join('\n')}`;
}

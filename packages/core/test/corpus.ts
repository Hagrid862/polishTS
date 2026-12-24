/** Round-trips real TypeScript files: TS → Polish (from Babel's AST) → `translate` → same AST. */
import { readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import * as path from 'node:path';
import { translate } from '../src/translator.js';
import { disguise } from './disguise.js';
import { parseTs, shape, toPolish } from './reverse.js';

export function collect(root: string, limit = Infinity): string[] {
  const seen = new Set<string>();
  const files: string[] = [];
  const walk = (directory: string): void => {
    for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (files.length >= limit) return;
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'pltsxGenerated' && entry.name !== '.git') walk(file);
      } else if (entry.isFile() && /\.(?:[cm]?ts|tsx)$/.test(entry.name) && statSync(file).size < 600_000) {
        const real = realpathSync(file);
        if (!seen.has(real)) {
          seen.add(real);
          files.push(real);
        }
      }
    }
  };
  walk(root);
  return files;
}

export interface Failure { file: string; stage: 'polish' | 'pass-through'; detail: string }

/** With `disguised`, declared names are first renamed to dictionary words. */
export function roundTrip(files: string[], disguised = false): { checked: number; skipped: number; replaced: number; bytes: number; failures: Failure[] } {
  const failures: Failure[] = [];
  let checked = 0, skipped = 0, replaced = 0, bytes = 0;
  for (const file of files) {
    let code = readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
    const jsx = file.endsWith('.tsx');
    let expected: string;
    let polish: { polish: string; replaced: number };
    try {
      if (disguised) code = disguise(code, jsx, checked).code;
      expected = shape(parseTs(code, jsx));
      polish = toPolish(code, jsx);
    } catch {
      skipped++; // Babel does not accept the original
      continue;
    }
    checked++;
    replaced += polish.replaced;
    bytes += polish.polish.length;
    for (const [stage, input] of [['polish', polish.polish], ['pass-through', code]] as const) {
      const output = translate(input, { jsx }).code;
      let detail = '';
      try {
        if (shape(parseTs(output, jsx)) !== expected) detail = difference(code, output);
      } catch (error) {
        const { pos, message } = error as { pos: number; message: string };
        detail = `${message}: ${JSON.stringify(output.slice(Math.max(0, pos - 90), pos + 40))}`;
      }
      if (detail) failures.push({ file, stage, detail });
    }
  }
  return { checked, skipped, replaced, bytes, failures };
}

/** The first place where the two texts differ, ignoring layout. */
function difference(expected: string, actual: string): string {
  const a = expected.replace(/\s+/g, ''), b = actual.replace(/\s+/g, '');
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return `expected ${JSON.stringify(a.slice(Math.max(0, i - 60), i + 40))} got ${JSON.stringify(b.slice(Math.max(0, i - 60), i + 40))}`;
}

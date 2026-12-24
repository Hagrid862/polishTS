/**
 * TypeScript → Polish keywords (test/reverse.ts) → `translate` must give the
 * same AST. A sample runs by default; `ROUNDTRIP_FULL=1` takes every file.
 */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { collect, roundTrip } from './corpus.js';

const core = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const full = process.env.ROUNDTRIP_FULL === '1';
const every = (files: string[], step: number): string[] => (full ? files : files.filter((_, index) => index % step === 0));

const report = (failures: ReturnType<typeof roundTrip>['failures']): string =>
  failures.slice(0, 5).map((f) => `${f.stage}: ${f.file}\n  ${f.detail}`).join('\n');

describe('round trip over real TypeScript', () => {
  it('restores the sources of this package', () => {
    const files = [...collect(path.join(core, 'src')), ...collect(path.join(core, 'test'))];
    const result = roundTrip(files);
    assert.deepEqual(result.failures, [], report(result.failures));
    assert.ok(result.replaced > 500);
  });

  const modules = path.resolve(core, '../../node_modules/.pnpm');
  it('restores a sample of the installed packages', { skip: !existsSync(modules) }, () => {
    const result = roundTrip(every(collect(modules), 25));
    assert.deepEqual(result.failures, [], report(result.failures));
    assert.ok(result.checked > 100);
  });

  // Renaming declared names to Polish keywords creates some real ambiguities
  // (a variable called `nie` next to the operator `nie`), so this has a floor
  // instead of demanding perfection.
  it('mostly survives declarations renamed to Polish keywords', { skip: !existsSync(modules) }, () => {
    const result = roundTrip(every(collect(modules), 25), true);
    const failed = new Set(result.failures.map((f) => f.file)).size;
    assert.ok(failed / result.checked < 0.05, `${failed}/${result.checked}\n${report(result.failures)}`);
  });
});

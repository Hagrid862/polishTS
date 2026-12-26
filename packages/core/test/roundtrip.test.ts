/**
 * TypeScript → polskie słowa kluczowe (test/reverse.ts) → `translate` musi dać
 * to samo AST. Domyślnie biegnie próbka; `ROUNDTRIP_FULL=1` bierze wszystkie pliki.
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

describe('tam i z powrotem na prawdziwym TypeScripcie', () => {
  it('odtwarza źródła tej paczki', () => {
    const files = [...collect(path.join(core, 'src')), ...collect(path.join(core, 'test'))];
    const result = roundTrip(files);
    assert.deepEqual(result.failures, [], report(result.failures));
    assert.ok(result.replaced > 500);
  });

  const modules = path.resolve(core, '../../node_modules/.pnpm');
  it('odtwarza próbkę zainstalowanych paczek', { skip: !existsSync(modules) }, () => {
    const result = roundTrip(every(collect(modules), 25));
    assert.deepEqual(result.failures, [], report(result.failures));
    assert.ok(result.checked > 100);
  });

  // Zmiana nazw na polskie słowa kluczowe tworzy prawdziwe niejednoznaczności
  // (zmienna `nie` obok operatora `nie`), więc zamiast ideału jest tu próg.
  it('w większości przetrwa zmianę nazw na polskie słowa kluczowe', { skip: !existsSync(modules) }, () => {
    const result = roundTrip(every(collect(modules), 25), true);
    const failed = new Set(result.failures.map((f) => f.file)).size;
    assert.ok(failed / result.checked < 0.05, `${failed}/${result.checked}\n${report(result.failures)}`);
  });
});

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { describe, it } from 'node:test';

const require = createRequire(import.meta.url);
const jest = path.join(path.dirname(require.resolve('jest/package.json')), 'bin/jest.js');
const run = (file: string) => spawnSync(process.execPath, [jest, '--config', 'test/jest.config.cjs', '--no-cache', '--ci=false', file], {
  encoding: 'utf8',
  env: { ...process.env, FORCE_COLOR: '0' },
});

describe('@polishts/jest', () => {
  it('uruchamia plik .test.plts', () => {
    const result = run('przyklad');
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /6 passed/);
  });

  it('wskazuje polską linię przy nieudanych asercjach', () => {
    const result = run('porazka');
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /at .*porazka\.test\.plts:9:/);
    assert.match(result.stderr, />\s+9 \|\s+sprawdź\(wynik\.suma\)\.będzie\(5\);/);
    assert.match(result.stderr, /porazka\.test\.plts:13:/);
    assert.doesNotMatch(result.stderr, /dist[/\\]api\.cjs/);
  });

  it('ma polskie nazwy skrótów Jest', () => {
    const result = run('skroty');
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /5 skipped, 1 passed/);
  });

  it('przenosi atrapy modułów nad importy i rozwiązuje importy .plts', () => {
    const result = run('atrapy');
    assert.equal(result.status, 0, result.stderr);
  });

  it('liczy ścieżki atrap względem pliku testu', () => {
    const result = run('sciezki');
    assert.equal(result.status, 0, result.stderr);
  });

  it('ma ten sam plik API co @polishts/vitest', () => {
    assert.equal(readFileSync('src/api.cts', 'utf8'), readFileSync('../vitest/src/api.ts', 'utf8'));
  });
});

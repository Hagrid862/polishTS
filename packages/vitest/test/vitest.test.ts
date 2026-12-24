import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { describe, it } from 'node:test';

const require = createRequire(import.meta.url);
const vitest = path.join(path.dirname(require.resolve('vitest/package.json')), 'vitest.mjs');
const run = (filter: string) => spawnSync(process.execPath, [vitest, 'run', '--root', 'test', '--config', 'vitest.config.mjs', filter], {
  encoding: 'utf8',
  env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' },
});

describe('@polishts/vitest', () => {
  it('runs a .test.plts file', () => {
    const result = run('przyklad');
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stdout, /6 passed/);
  });

  it('reports failing assertions at the Polish line', () => {
    const result = run('porazka');
    const output = result.stdout + result.stderr;
    assert.equal(result.status, 1, output);
    assert.match(output, /❯ porazka\.test\.plts:9:/);
    assert.match(output, /9\|\s+sprawdź\(wynik\.suma\)\.będzie\(5\);/);
    assert.match(output, /❯ porazka\.test\.plts:13:/);
    assert.doesNotMatch(output, /dist[/\\]api\.js/);
  });

  it('hoists module mocks and resolves .plts imports', () => {
    const result = run('atrapy');
    assert.equal(result.status, 0, result.stdout + result.stderr);
  });
});

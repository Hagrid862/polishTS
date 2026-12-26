import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { describe, it } from 'node:test';

const require = createRequire(import.meta.url);
const vitest = path.join(path.dirname(require.resolve('vitest/package.json')), 'vitest.mjs');
const run = (filter: string, polecenie = 'run') => spawnSync(process.execPath, [vitest, polecenie, '--run', '--root', 'test', '--config', 'vitest.config.mjs', filter], {
  encoding: 'utf8',
  env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' },
});

describe('@polishts/vitest', () => {
  it('uruchamia plik .test.plts', () => {
    const result = run('przyklad');
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stdout, /6 passed/);
  });

  it('wskazuje polską linię przy nieudanych asercjach', () => {
    const result = run('porazka');
    const output = result.stdout + result.stderr;
    assert.equal(result.status, 1, output);
    assert.match(output, /❯ porazka\.test\.plts:9:/);
    assert.match(output, /9\|\s+sprawdź\(wynik\.suma\)\.będzie\(5\);/);
    assert.match(output, /❯ porazka\.test\.plts:13:/);
    assert.doesNotMatch(output, /dist[/\\]api\.js/);
  });

  it('ma polskie łańcuchy Chai', () => {
    const result = run('lancuchy');
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stdout, /5 passed/);
  });

  it('przyjmuje opcje i daje pola po polsku', () => {
    const result = run('opcje');
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stdout, /12 passed \| 2 skipped/);
  });

  it('przyjmuje opcje pomiaru po polsku', () => {
    const result = run('pomiar', 'bench');
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stdout, /dodawanie/);
    assert.doesNotMatch(result.stdout + result.stderr, /brak polskich nazw/);
  });

  it('liczy ścieżki atrap względem pliku testu', () => {
    const result = run('sciezki');
    assert.equal(result.status, 0, result.stdout + result.stderr);
  });

  it('przenosi atrapy modułów nad importy i rozwiązuje importy .plts', () => {
    const result = run('atrapy');
    assert.equal(result.status, 0, result.stdout + result.stderr);
  });
});

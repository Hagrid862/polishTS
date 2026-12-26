import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';

const run = (code: string) => spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', code], { encoding: 'utf8', timeout: 20000 });

describe('@polishts/supertest', () => {
  it('uruchamia łańcuch żądań napisany w PolishTS', () => {
    const result = run("console.log(JSON.stringify(await (await import('./test/przyklad.plts')).scenariusz()))");
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), { pobrane: { imie: 'Ola', ile: '2', żeton: 'Bearer abc' }, status: 201, kto: 'kto=ola' });
  });

  it('wskazuje polską linię przy nieudanym sprawdzeniu', () => {
    const result = run("await (await import('./test/przyklad.plts')).porażka()");
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /oczekiwano statusu 404 "Not Found", otrzymano 200 "OK"/);
    assert.match(result.stderr, /przyklad\.plts:47:/);
    assert.doesNotMatch(result.stderr, /supertest[/\\]dist/);
  });
});

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import type { AddressInfo } from 'node:net';
import { describe, it } from 'node:test';
import { utwórzSerwer } from '../src/index.js';

const run = (code: string) => spawnSync(process.execPath, ['--import', './dist/register.js', '--input-type=module', '-e', code], { encoding: 'utf8' });

describe('@polishts/node', () => {
  it('runs a .plts module that uses the Polish API', () => {
    const result = run("const m = await import('./test/example.plts'); console.log(JSON.stringify(await m.przykład()));");
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), { zapisane: 'cześć', status: 201 });
  });

  it('reports stack traces at the Polish line', () => {
    const result = run("(await import('./test/example.plts')).wybuch()");
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /example\.plts:26:/);
  });

  it('has a command line runner', () => {
    const result = spawnSync(process.execPath, ['dist/cli.js', 'test/example.plts'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  });

  it('reads a path that starts with two slashes as a path', async () => {
    const serwer = utwórzSerwer((żądanie, odpowiedź) => odpowiedź.tekst(żądanie.adres.pathname));
    await new Promise<void>((resolve) => serwer.listen(0, resolve));
    try {
      const { port } = serwer.address() as AddressInfo;
      for (const ścieżka of ['//admin/x', '//']) {
        const odpowiedź = await fetch(`http://localhost:${port}${ścieżka}`);
        assert.deepEqual([odpowiedź.status, await odpowiedź.text()], [200, ścieżka]);
      }
    } finally {
      serwer.close();
    }
  });
});

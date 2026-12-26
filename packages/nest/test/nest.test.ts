import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { pathToFileURL } from 'node:url';
import { DICTIONARY } from '@polishts/core';
import * as api from '@polishts/nest';

const script = (entry: string) => `
const { zbuduj, śladStosu } = await import(${JSON.stringify(entry)});
const app = await zbuduj();
await app.nasłuchuj(0, '127.0.0.1');
const u = (await app.adres()) + '/api/osoby';
const call = async (suffix = '', init) => {
  const response = await fetch(u + suffix, init);
  const text = await response.text();
  return [response.status, text ? JSON.parse(text) : null];
};
const results = [
  await call('', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"imie":"Jan"}' }),
  await call('?ile=2', { headers: { 'x-kto': 'ja' } }),
  await call('/1'),
  (await call('/9'))[0],
  (await call('/abc'))[0],
  (await call('', { method: 'DELETE' }))[0],
];
console.log(JSON.stringify({ results, stack: śladStosu() }));
await app.zamknij();
`;

function run(args: string[]) {
  const result = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 30000 });
  assert.equal(result.status, 0, result.stderr + result.stdout);
  return result.stdout;
}

const expected = [
  [201, ['Ola', 'Jan']],
  [200, { osoby: ['Ola', 'Jan'], ile: '2', kto: 'ja' }],
  [200, { imie: 'Jan', rodzajNumeru: 'number' }],
  404,
  400,
  204,
];

describe('@polishts/nest', () => {
  it('uruchamia aplikację .plts ze wstrzykiwaniem zależności i dekoratorami parametrów', () => {
    const output = JSON.parse(run(['--import', '@polishts/nest/register', '--input-type=module', '-e', script('./test/serwer.plts')]));
    assert.deepEqual(output.results, expected);
    const line = readFileSync('test/serwer.plts', 'utf8').split('\n').findIndex((text) => text.includes('Error("tu")')) + 1;
    assert.match(output.stack, new RegExp(`serwer\\.plts:${line}:`));
  });

  it('buduje zwykły JavaScript, który działa bez haka register', () => {
    const out = mkdtempSync(path.resolve('test/.wyjscie-'));
    try {
      run(['dist/cli.js', 'buduj', 'test', out]);
      const entry = pathToFileURL(path.join(out, 'serwer.js')).href;
      const output = JSON.parse(run(['--enable-source-maps', '--input-type=module', '-e', script(entry)]));
      assert.deepEqual(output.results, expected);
      assert.match(output.stack, /serwer\.plts:\d+:/);
    } finally {
      rmSync(out, { recursive: true, force: true });
    }
  });

  it('uruchamia plik z wiersza poleceń', () => {
    run(['dist/cli.js', 'test/serwer.plts']);
  });

  it('nie eksportuje żadnego słowa kluczowego PolishTS', () => {
    assert.deepEqual(Object.keys(api).filter((name) => name in DICTIONARY), []);
  });
});

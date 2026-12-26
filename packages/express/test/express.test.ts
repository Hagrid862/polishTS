import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';

const skrypt = `
const { zbuduj } = await import('./test/serwer.plts');
const serwer = zbuduj().nasłuchuj(0);
await new Promise((gotowe) => serwer.once('listening', gotowe));
const u = 'http://localhost:' + serwer.address().port;
const get = await fetch(u + '/osoby/Ola?ile=2');
const post = await fetch(u + '/osoby', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"imie":"Jan"}' });
const del = await fetch(u + '/osoby', { method: 'DELETE' });
const err = await fetch(u + '/blad');
const red = await fetch(u + '/stare', { redirect: 'manual' });
console.log(JSON.stringify([await get.text(), post.status, await post.json(), del.status, err.status, await err.json(), red.status, red.headers.get('location')]));
serwer.close();
`;

describe('@polishts/express', () => {
  it('obsługuje żądania do aplikacji napisanej w PolishTS', () => {
    const result = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), ['cześć Ola, 2', 201, ['Jan'], 204, 500, { błąd: 'bum' }, 301, '/nowe']);
  });
});

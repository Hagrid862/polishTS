import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';

const skrypt = `
const { zbuduj } = await import('./test/przyklad.plts');
const serwer = zbuduj();
const u = await serwer.nasłuchuj({ port: 0, host: '127.0.0.1' });
const get = await fetch(u + '/osoby/Ola?ile=2');
const post = await fetch(u + '/osoby/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"imie":"Jan"}' });
const del = await fetch(u + '/osoby/', { method: 'DELETE' });
const err = await fetch(u + '/blad');
const red = await fetch(u + '/stare', { redirect: 'manual' });
const ok = await fetch(u + '/schemat?n=5');
const zly = await fetch(u + '/schemat?n=x');
const brak = await serwer.wstrzyknij('/nic');
console.log(JSON.stringify([
  get.headers.get('x-metoda'), await get.text(), post.status, await post.json(), del.status,
  err.status, await err.json(), red.status, red.headers.get('location'),
  await ok.json(), zly.status, brak.statusCode, brak.json(),
]));
await serwer.zamknij();
`;

describe('@polishts/fastify', () => {
  it('obsługuje żądania do aplikacji napisanej w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), [
      'GET', 'cześć Ola, 2', 201, ['Jan'], 204,
      500, { błąd: 'bum' }, 301, '/nowe',
      { zapytanie: { n: 5 }, adres: '/schemat?n=5' }, 400, 404, { błąd: 'brak' },
    ]);
  });
});

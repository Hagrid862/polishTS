import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import type { InferResponseType } from 'hono';
import { hc } from 'hono/client';
import { utwórzAplikację } from '../src/index.js';

const skrypt = `
const { zbuduj } = await import('./test/przyklad.plts');
const a = zbuduj();
const baza = a.ścieżkaBazowa('/v1');
baza.pobierz('/a', (c) => c.tekst('v1'));
const get = await a.żądanie('/osoby/Ola?ile=2');
const post = await a.żądanie('/osoby', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"imie":"Jan"}' });
const del = await a.fetch(new Request('http://localhost/osoby', { method: 'DELETE' }));
const kto = await a.żądanie('/kto', { headers: { 'x-kto': 'Ela' } });
const err = await a.żądanie('/blad');
const red = await a.żądanie('/stare');
const brak = await a.żądanie('/nic');
console.log(JSON.stringify([
  await get.text(), post.status, await post.json(), del.status, kto.headers.get('x-metoda'), await kto.json(),
  err.status, await err.json(), red.status, red.headers.get('location'), brak.status, await brak.text(),
  await (await baza.żądanie('/v1/a')).text(),
]));
`;

describe('@polishts/hono', () => {
  it('obsługuje prawdziwe żądania w aplikacji napisanej w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), [
      'cześć Ola, 2', 201, ['Jan'], 204, 'GET', { kto: 'Ela', też: 'Ela', ścieżka: '/kto' },
      418, { błąd: 'bum' }, 301, '/nowe', 404, 'brak', 'v1',
    ]);
  });

  it('zachowuje typy RPC przy polskich nazwach metod', async () => {
    const aplikacja = utwórzAplikację().pobierz('/osoby/:id', (c) => c.json({ id: c.żądanie.parametr('id') }));
    const klient = hc<typeof aplikacja>('http://localhost', { fetch: ((u, i) => aplikacja.żądanie(u as string, i)) as typeof fetch });
    const odpowiedź = await klient.osoby[':id'].$get({ param: { id: '7' } });
    const dane: InferResponseType<(typeof klient.osoby)[':id']['$get']> = await odpowiedź.json();
    // @ts-expect-error pole spoza typu odpowiedzi
    assert.equal(dane.brak, undefined);
    assert.equal(dane.id, '7');
  });
});

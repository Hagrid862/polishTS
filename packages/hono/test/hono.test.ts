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

  it('przyjmuje polskie klucze opcji odpowiedzi, nagłówków, treści i montowania', async () => {
    const aplikacja = utwórzAplikację()
      .dodaj('/formularz', async (c) => {
        const dane = await c.żądanie.parsujTreść({ kropki: true, wszystkie: true });
        c.ustawNagłówek('x-a', '1');
        c.ustawNagłówek('x-a', '2', { dopisz: true });
        return c.tekst(JSON.stringify(dane), { status: 201, nagłówki: { 'x-b': '3' } });
      })
      .pobierz('/pusto', (c) => c.treść(null, { status: 204, nagłówki: { 'x-c': '4' } }));
    aplikacja.zamontuj('/obce', (żądanie, opcje) => new Response(`${new URL(żądanie.url).pathname} ${String(opcje)}`), {
      obsługaOpcji: () => 'opcja',
      zastąpŻądanie: false,
    });
    const odpowiedź = await aplikacja.żądanie('/formularz', { method: 'POST', body: new URLSearchParams({ 'o.imię': 'Ola' }) });
    assert.equal(odpowiedź.status, 201);
    assert.equal(odpowiedź.headers.get('x-a'), '1, 2');
    assert.equal(odpowiedź.headers.get('x-b'), '3');
    assert.deepEqual(await odpowiedź.json(), { o: { imię: 'Ola' } });
    assert.equal((await aplikacja.żądanie('/pusto')).headers.get('x-c'), '4');
    assert.equal(await (await aplikacja.żądanie('/obce/x')).text(), '/obce/x opcja');
  });

  it('daje polskie nazwy obiektu platformy z `c.kontekstWykonania`', async () => {
    const czekane: Promise<unknown>[] = [];
    let przepuszczone = 0;
    const platforma = {
      props: { kto: 'Ala' },
      waitUntil(obietnica: Promise<unknown>) {
        czekane.push(obietnica);
      },
      passThroughOnException() {
        przepuszczone++;
      },
    };
    const aplikacja = utwórzAplikację().pobierz('/', (c) => {
      c.kontekstWykonania.poczekajAż(Promise.resolve(1));
      c.kontekstWykonania.przepuśćPrzyWyjątku();
      return c.tekst((c.kontekstWykonania.właściwości as { kto: string }).kto);
    });
    const odpowiedź = await aplikacja.żądanie('/', {}, {}, platforma);
    assert.equal(await odpowiedź.text(), 'Ala');
    assert.equal(czekane.length, 1);
    assert.equal(przepuszczone, 1);
  });
});

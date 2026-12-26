import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzSerwer } from '../src/index.js';

test('polskie nazwy haków, klucze opcji i aliasy składowych', async () => {
  const serwer = utwórzSerwer({ limitTreści: 8 });
  serwer.zarejestruj(async (wtyczka) => {
    wtyczka.dodajHak('przyŻądaniu', async (_żądanie, odpowiedź) => void odpowiedź.ustawNagłówek('x-hak', 'tak'));
    wtyczka.post('/a', async (żądanie) => żądanie.protokół);
  });
  await serwer.gotowy();
  const odpowiedź = await serwer.wstrzyknij({ method: 'POST', url: '/a' });
  assert.equal(odpowiedź.headers['x-hak'], 'tak');
  assert.equal(odpowiedź.body, 'http');
  assert.equal((await serwer.wstrzyknij({ method: 'POST', url: '/a', payload: 'x'.repeat(20), headers: { 'content-type': 'text/plain' } })).statusCode, 413);
  assert.equal(serwer.maTrasę({ method: 'POST', url: '/a' }), true);
  await serwer.zamknij();
});

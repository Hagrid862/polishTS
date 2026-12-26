import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { utwórzAplikację } from '../src/index.js';

async function odpytaj(aplikacja: express.Express, ścieżka: string): Promise<{ status: number; treść: string }> {
  const serwer = aplikacja.listen(0);
  try {
    const { port } = serwer.address() as { port: number };
    const odpowiedź = await fetch(`http://127.0.0.1:${port}${ścieżka}`);
    return { status: odpowiedź.status, treść: await odpowiedź.text() };
  } finally {
    serwer.close();
  }
}

test('domyślna strona 404 jest po polsku i ma zakodowany HTML, a błędy zachowują status', async () => {
  const aplikacja = utwórzAplikację();
  aplikacja.pobierz('/blad', () => { throw Object.assign(new Error('bum'), { status: 418 }); });
  aplikacja.set('env', 'test');
  const brak = await odpytaj(aplikacja, '/nie-ma<x>?a=1');
  assert.equal(brak.status, 404);
  assert.match(brak.treść, /Nie znaleziono: GET \/nie-ma%3Cx%3E<\/pre>/);
  assert.equal((await odpytaj(aplikacja, '/blad')).status, 418);
});

test('zamontowana aplikacja nadal przekazuje nieobsłużone żądania do nadrzędnej', async () => {
  const rodzic = express();
  rodzic.use('/pod', utwórzAplikację());
  rodzic.use((_żądanie, odpowiedź) => { odpowiedź.send('rodzic'); });
  assert.deepEqual(await odpytaj(rodzic, '/pod/x'), { status: 200, treść: 'rodzic' });
});

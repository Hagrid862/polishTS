import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzAplikację } from '../src/index.js';

test('polskie aliasy składowych i klucze opcji ciasteczek', async () => {
  const aplikacja = utwórzAplikację();
  aplikacja.ustaw('nazwa', 'sklep');
  aplikacja.pobierz('/a', (żądanie, odpowiedź) => {
    odpowiedź.ciasteczko('sesja', '1', { tylkoHttp: true, ścieżka: '/a' });
    odpowiedź.typ('text/plain');
    odpowiedź.wyślij(`${żądanie.protokół} ${żądanie.adres} ${żądanie.pobierzNagłówek('x-a')} ${aplikacja.settings['nazwa']}`);
  });
  const serwer = aplikacja.listen(0);
  try {
    const { port } = serwer.address() as { port: number };
    const odpowiedź = await fetch(`http://127.0.0.1:${port}/a`, { headers: { 'x-a': 'b' } });
    assert.equal(await odpowiedź.text(), 'http /a b sklep');
    assert.equal(odpowiedź.headers.get('set-cookie'), 'sesja=1; Path=/a; HttpOnly');
  } finally {
    serwer.close();
  }
});

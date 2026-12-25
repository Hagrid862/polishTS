import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzAplikację } from '../src/index.js';

test('the default 404 is Polish and can be replaced', async () => {
  const aplikacja = utwórzAplikację();
  const brak = await aplikacja.request('/nie-ma');
  assert.equal(brak.status, 404);
  assert.equal(await brak.text(), '404 Nie znaleziono');
  aplikacja.notFound((c) => c.text('własne', 404));
  assert.equal(await (await aplikacja.request('/nie-ma')).text(), 'własne');
});

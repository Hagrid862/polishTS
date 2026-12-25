import { test } from 'node:test';
import assert from 'node:assert/strict';
import { naTrasy } from '../src/trasy.js';

test('translates Polish route keys, also in nested routes', () => {
  const ładowarka = () => 1;
  assert.deepEqual(naTrasy([{ ścieżka: '/', ładowarka, dzieci: [{ indeks: true, identyfikator: 'a' }] }]), [
    { path: '/', loader: ładowarka, children: [{ index: true, id: 'a' }] },
  ] as never);
});

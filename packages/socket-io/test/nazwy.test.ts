import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzSerwer } from '../src/index.js';

test('polskie nazwy zdarzeń, klucze opcji i aliasy składowych', () => {
  const serwer = utwórzSerwer(undefined, { ścieżka: '/ws', odstępPing: 1000 });
  let gniazdo: unknown;
  serwer.na('połączenie', (g) => { gniazdo = g.id; });
  serwer.sockets.emit('connection' as never);
  assert.equal(serwer.ścieżka(), '/ws');
  assert.equal(serwer.sockets.listenerCount('connection'), 1);
  assert.equal(serwer.gniazda, serwer.sockets);
  assert.equal(serwer.koder, serwer.encoder);
  void gniazdo;
});

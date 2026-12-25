import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzKlienta } from '../src/index.js';

test('Polish event names and option keys without a server', () => {
  const klient = utwórzKlienta({ adres: 'redis://127.0.0.1:1', nazwa: 'test' });
  const zdarzenia: string[] = [];
  klient.gdy('błąd', () => zdarzenia.push('błąd'));
  klient.gdy('gotowy', () => zdarzenia.push('gotowy'));
  klient.emit('error', new Error('x'));
  klient.emit('ready');
  assert.deepEqual(zdarzenia, ['błąd', 'gotowy']);
  assert.equal(klient.options!.url, 'redis://127.0.0.1:1');
  assert.equal(klient.options!.name, 'test');
});

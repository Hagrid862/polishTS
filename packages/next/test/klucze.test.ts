import { test } from 'node:test';
import assert from 'node:assert/strict';
import { zPolishTS } from '../src/index.js';

test('przyjmuje polskie klucze next.config', () => {
  const konfiguracja = zPolishTS({ trybŚcisłyReacta: true, ścieżkaBazowa: '/x' });
  assert.equal(konfiguracja.reactStrictMode, true);
  assert.equal(konfiguracja.basePath, '/x');
  assert.equal('ścieżkaBazowa' in konfiguracja, false);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as oryginał from '@tanstack/react-query';
import * as polskie from '../dist/index.js';

const NAZWY = [
  ['symbolOznaczeniaBłędu', 'dataTagErrorSymbol'],
  ['symbolOznaczeniaDanych', 'dataTagSymbol'],
] as const;

test('wewnętrzne eksporty mają polskie nazwy', () => {
  for (const [polska, angielska] of NAZWY) {
    assert.notEqual(oryginał[angielska], undefined, angielska);
    assert.equal(polskie[polska], oryginał[angielska], polska);
  }
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { transpile } from '../src/index.js';

// Deterministyczny generator: błędy da się powtórzyć bez dodatkowej zależności.
function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

const alphabet = ['a', 'b', 'x', 'ż', 'ół', '東京', 'данные'];

describe('własności i skala leksera', () => {
  it('zachowuje losowe identyfikatory Unicode w deklaracjach i odwołaniach', () => {
    const next = random(0x504c5453);
    for (let index = 0; index < 250; index++) {
      const identifier = Array.from({ length: 1 + Math.floor(next() * 4) }, () => alphabet[Math.floor(next() * alphabet.length)]).join('');
      const source = `stała ${identifier} = ${index};\n${identifier};`;
      const output = transpile(source);
      assert.ok(output.includes(identifier), `identyfikator ${identifier} powinien przetrwać`);
    }
  });

  it('tłumaczy duży plik, nie zmieniając nazw użytkownika', () => {
    const declarations = Array.from({ length: 3000 }, (_, index) => `stała wartość${index}: liczba = ${index};`).join('\n');
    const output = transpile(declarations);
    assert.equal((output.match(/const wartość\d+: number = \d+;/g) ?? []).length, 3000);
  });
});

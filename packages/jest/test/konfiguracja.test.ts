import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { describe, it } from 'node:test';

const { zdefiniujKonfigurację } = createRequire(import.meta.url)('../dist/konfiguracja.cjs') as typeof import('../src/konfiguracja.cjs');

describe('@polishts/jest/konfiguracja', () => {
  it('przekłada klucze, zagnieżdżone obiekty i projekty', () => {
    const konfiguracja = zdefiniujKonfigurację({
      zestawUstawień: '@polishts/jest',
      środowisko: 'node',
      czyśćAtrapy: true,
      limitCzasuTestu: 1000,
      fikcyjneTimery: { włączGlobalnie: true, teraz: 0 },
      progiPokrycia: { ogółem: { wiersze: 80 }, './src/': { gałęzie: 50 } },
      zmienionePlikiZPrzodkiem: true,
      testTimeout: 5,
      projekty: ['pakiety/*', { nazwaWyświetlana: 'drugi' }],
    });
    assert.deepEqual(konfiguracja, {
      preset: '@polishts/jest',
      testEnvironment: 'node',
      clearMocks: true,
      testTimeout: 5,
      fakeTimers: { enableGlobally: true, now: 0 },
      coverageThreshold: { global: { lines: 80 }, './src/': { branches: 50 } },
      changedFilesWithAncestor: true,
      projects: ['pakiety/*', { displayName: 'drugi' }],
    });
  });

  it('przyjmuje funkcję asynchroniczną', async () => {
    const wytwórnia = zdefiniujKonfigurację(async () => ({ szczegółowo: true }));
    assert.deepEqual(await wytwórnia(), { verbose: true });
  });
});

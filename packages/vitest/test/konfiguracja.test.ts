import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { zdefiniujKonfigurację } from '../src/konfiguracja.js';

describe('@polishts/vitest/konfiguracja', () => {
  it('przekłada opcje testów, zagnieżdżone obiekty i projekty, a opcji Vite nie rusza', () => {
    const wtyczka = { name: 'moja' };
    const konfiguracja = zdefiniujKonfigurację({
      plugins: [wtyczka],
      testy: {
        środowisko: 'node',
        czyśćAtrapy: true,
        limitCzasuTestu: 1000,
        dołącz: ['**/*.test.plts'],
        pokrycie: { dostawca: 'v8', progi: { wiersze: 80, gałęzie: 70 } },
        kolejność: { potasuj: true, ziarno: 1 },
        zmienneŚrodowiskowe: { wiersze: 'dane zostają' },
        projekty: ['pakiety/*', { testy: { nazwa: 'drugi', izoluj: false } }],
      },
    });
    assert.ok(konfiguracja.plugins?.[0] === wtyczka);
    assert.deepEqual(konfiguracja.test, {
      environment: 'node',
      clearMocks: true,
      testTimeout: 1000,
      include: ['**/*.test.plts'],
      coverage: { provider: 'v8', thresholds: { lines: 80, branches: 70 } },
      sequence: { shuffle: true, seed: 1 },
      env: { wiersze: 'dane zostają' },
      projects: ['pakiety/*', { test: { name: 'drugi', isolate: false } }],
    });
    assert.ok(!('testy' in konfiguracja));
  });

  it('przyjmuje funkcję środowiska i angielskie klucze', async () => {
    const wytwórnia = zdefiniujKonfigurację(({ mode }) => ({ testy: { nazwa: mode }, test: undefined }));
    assert.deepEqual((await wytwórnia({ mode: 'ci', command: 'serve' })).test, { name: 'ci' });
    assert.deepEqual(zdefiniujKonfigurację({ test: { globals: true } }).test, { globals: true });
  });
});

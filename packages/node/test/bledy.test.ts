import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { pathToFileURL } from 'node:url';
import { przetłumaczBłąd, przetłumaczKomunikat } from '../src/index.js';

const uruchom = (źródło: string) => {
  const katalog = mkdtempSync(path.join(tmpdir(), 'plts-bledy-'));
  const plik = path.join(katalog, 'program.plts');
  writeFileSync(plik, źródło);
  try {
    const register = pathToFileURL(path.resolve('dist/register.js')).href;
    return spawnSync(process.execPath, ['--import', register, plik], { encoding: 'utf8', timeout: 20000 });
  } finally {
    rmSync(katalog, { recursive: true, force: true });
  }
};

describe('komunikaty błędów po polsku', () => {
  it('tłumaczy prawdziwe komunikaty tego silnika', () => {
    const komunikat = (działanie: () => unknown): string => {
      try {
        działanie();
      } catch (błąd) {
        return przetłumaczKomunikat((błąd as Error).message);
      }
      return 'brak błędu';
    };
    const pustka: any = undefined;
    assert.equal(komunikat(() => pustka.nazwa), "Nie można odczytać właściwości 'nazwa' nieokreślonej wartości (undefined)");
    assert.equal(komunikat(() => (1 as any)()), '1 nie jest funkcją');
    assert.equal(komunikat(() => new Array(-1)), 'Niepoprawna długość tablicy');
    assert.equal(komunikat(() => JSON.parse('{')), 'Niepoprawny JSON na pozycji 1 (wiersz 1, kolumna 2)');
    assert.equal(przetłumaczKomunikat('something else'), 'something else');
  });

  it('nie rusza nieznanych komunikatów ani wartości niebędących błędami', () => {
    const obcy = new Error('custom');
    assert.equal(przetłumaczBłąd(obcy).message, 'custom');
    assert.equal(przetłumaczBłąd('tekst'), 'tekst');
  });

  it('wypisuje nieobsłużone błędy i odrzucenia po polsku i nadal kończy się błędem', () => {
    for (const źródło of ['stała x: dowolny przypisz pustka;\nx.a.b;\neksportuj {};', 'stała x: dowolny przypisz pustka;\nPromise.resolve().then(() => x.a);\neksportuj {};']) {
      const wynik = uruchom(źródło);
      assert.notEqual(wynik.status, 0);
      assert.match(wynik.stderr, /BłądTypu: Nie można odczytać właściwości 'a' pustki \(null\)/);
      assert.match(wynik.stderr, /program\.plts:2/);
    }
  });

  it('zgłasza błędy składni pliku .plts po polsku', () => {
    const wynik = uruchom('stała a przypisz 1; stała a przypisz 2;');
    assert.notEqual(wynik.status, 0);
    assert.match(wynik.stderr, /Nazwa 'a' jest już zadeklarowana\./);
  });
});

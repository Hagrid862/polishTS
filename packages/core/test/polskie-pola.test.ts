import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';
import { parse } from '@babel/parser';
import { BłądTranspilacji, przetłumaczProjekt, transpilujZMapą, type AdapterParsera } from '../src/index.js';

test('polskie klucze opcji i pola wyniku tłumaczenia', () => {
  const wywołania: string[] = [];
  const adapter: AdapterParsera = {
    wersja: 'próbna',
    parsuj: (kod, opcje) => {
      wywołania.push(kod);
      return parse(kod, opcje);
    },
  };
  const wynik = transpilujZMapą('stała x = 1;', { parser: adapter, nazwaPliku: 'a.plts' });
  assert.equal(wywołania.length, 1);
  assert.equal(wynik.kod, wynik.code);
  assert.equal(wynik.mapa, wynik.map);
  assert.deepEqual(wynik.mapa.źródła, ['a.plts']);
  assert.equal(wynik.mapa.wersja, 3);
  assert.equal(wynik.mapa.mapowania, wynik.map.mappings);
  assert.deepEqual(wynik.mapa.treśćŹródeł, ['stała x = 1;']);
  assert.deepEqual(wynik.mapa.nazwy, wynik.map.names);
  // Polskie pola nie trafiają do JSON-u czytanego przez inne narzędzia.
  assert.ok(!JSON.stringify(wynik).includes('źródła'));
  // Angielska nazwa ma pierwszeństwo przed polską.
  assert.deepEqual(transpilujZMapą('1;', { filename: 'en.plts', nazwaPliku: 'pl.plts' } as {}).map.sources, ['en.plts']);
});

test('błąd tłumaczenia ma polskie pola i przyjmuje polskie opcje', () => {
  assert.throws(
    () => transpilujZMapą('stała = ;'),
    (błąd: unknown) => {
      assert.ok(błąd instanceof BłądTranspilacji);
      assert.equal(błąd.rodzaj, 'parse');
      assert.equal(błąd.położenie?.wiersz, błąd.location?.line);
      assert.equal(błąd.położenie?.kolumna, błąd.location?.column);
      assert.ok(błąd.przyczyna === błąd.cause);
      return true;
    },
  );
  const własny = new BłądTranspilacji('x', { rodzaj: 'transform', położenie: { wiersz: 2, kolumna: 3 }, przyczyna: 'bo tak' });
  assert.equal(własny.kind, 'transform');
  assert.equal(własny.location?.line, 2);
  assert.equal(własny.location?.column, 3);
  assert.equal(własny.cause, 'bo tak');
});

test('polskie klucze polishts.config.json i pola wyniku projektu', (t) => {
  const katalog = fs.mkdtempSync(path.join(os.tmpdir(), 'plts-pola-'));
  t.after(() => fs.rmSync(katalog, { recursive: true, force: true }));
  fs.mkdirSync(path.join(katalog, 'kod', 'pomiń'), { recursive: true });
  fs.writeFileSync(path.join(katalog, 'kod', 'a.plts'), 'stała x = 1;\n');
  fs.writeFileSync(path.join(katalog, 'kod', 'pomiń', 'b.plts'), 'stała y = 2;\n');
  fs.writeFileSync(
    path.join(katalog, 'polishts.config.json'),
    JSON.stringify({ dołącz: ['kod'], wyklucz: ['kod/pomiń'], katalogWyjściowy: 'wynik' }),
  );
  const wynik = przetłumaczProjekt(katalog);
  assert.equal(wynik.plikiŹródłowe, 1);
  assert.equal(wynik.skopiowanePliki, 0);
  assert.equal(wynik.katalogWyjściowy, path.join(katalog, 'wynik'));
  assert.equal(wynik.outputDirectory, wynik.katalogWyjściowy);
  assert.ok(fs.existsSync(path.join(katalog, 'wynik', 'kod', 'a.ts')));
});

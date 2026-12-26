import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';
import {
  Mapowanie,
  POLSKIE_SŁOWA_KLUCZOWE,
  pozycjaZPrzesunięcia,
  przetłumaczTekst,
  sformatujDiagnostykę,
  utwórzProjekt,
  type OpcjeProjektu,
} from '../src/index.js';

test('polskie klucze opcji i pola wyników sprawdzania', (t) => {
  const katalog = fs.mkdtempSync(path.join(os.tmpdir(), 'plts-pola-'));
  t.after(() => fs.rmSync(katalog, { recursive: true, force: true }));
  const plik = path.join(katalog, 'a.plts');
  const treść = 'stała x: liczba przypisz "a";\nx.';
  fs.writeFileSync(plik, 'stała x: liczba przypisz "a";\n');

  const opcje: OpcjeProjektu = { projekt: katalog, pliki: [plik], język: 'pl' };
  const projekt = utwórzProjekt(opcje);
  t.after(() => projekt.zwolnij());
  assert.equal(projekt.katalog, katalog);

  const [diagnostyka] = projekt.diagnostyki(plik);
  assert.ok(diagnostyka);
  assert.equal(diagnostyka.komunikat, diagnostyka.message);
  assert.equal(diagnostyka.kategoria, 'error');
  assert.equal(diagnostyka.kod, 2322);
  assert.equal(diagnostyka.położenie?.plik, plik);
  assert.equal(diagnostyka.położenie?.wiersz, 1);
  assert.equal(diagnostyka.położenie?.kolumna, 7);
  assert.equal(diagnostyka.położenie?.wierszKońca, 1);
  assert.equal(diagnostyka.położenie?.kolumnaKońca, 8);
  assert.equal(diagnostyka.położenie?.początek, 6);
  assert.equal(diagnostyka.położenie?.długość, 1);
  assert.ok(!JSON.stringify(diagnostyka).includes('komunikat'));

  const opis = sformatujDiagnostykę(diagnostyka, { katalogRoboczy: katalog, kolor: false });
  assert.ok(opis.startsWith('a.plts:1:7 - błąd TS2322'));
  const własna = sformatujDiagnostykę(
    { komunikat: 'źle', kategoria: 'warning', położenie: { plik, początek: 0, długość: 1, wiersz: 1, kolumna: 1, wierszKońca: 1, kolumnaKońca: 2 } },
    { katalogRoboczy: katalog, tekst: 'ab' },
  );
  assert.ok(własna.startsWith('a.plts:1:1 - ostrzeżenie PolishTS: źle'));
  assert.ok(własna.includes('1 | ab'));

  const dymek = projekt.dymek(plik, 6);
  assert.ok(dymek);
  assert.equal(dymek.tekst, dymek.text);
  assert.equal(dymek.dokumentacja, '');
  assert.equal(dymek.położenie.początek, 6);

  projekt.ustawPlik(plik, treść);
  const lista = projekt.podpowiedzi(plik, treść.length);
  assert.equal(lista.początek, treść.length);
  assert.equal(lista.długość, 0);
  const metoda = lista.elementy.find((element) => element.etykieta === 'toString');
  assert.ok(metoda);
  assert.equal(metoda.rodzaj, metoda.kind);
  assert.equal(metoda.tekstSortowania, metoda.sortText);
});

test('polskie pola tłumaczenia, mapowania i słów kluczowych', () => {
  const tłumaczenie = przetłumaczTekst('a.plts', 'stała x przypisz 1;');
  assert.equal(tłumaczenie.kod, tłumaczenie.code);
  assert.ok(tłumaczenie.mapowanie instanceof Mapowanie);
  assert.equal(tłumaczenie.niepowodzenie, undefined);
  const para = tłumaczenie.mapowanie.naPozycjiWygenerowanej(0);
  assert.ok(para);
  assert.equal(para.źródło, 0);
  assert.equal(para.długośćŹródła, 'stała'.length);
  assert.equal(para.wygenerowane, 0);
  assert.equal(para.długośćWygenerowanego, 'const'.length);
  assert.equal(tłumaczenie.mapowanie.doŹródła(6), 6);
  assert.equal(tłumaczenie.mapowanie.doWygenerowanego(6), 6);
  assert.equal(tłumaczenie.mapowanie.zakresDoŹródła(6, 1).początek, 6);

  const błędne = przetłumaczTekst('a.plts', 'stała = ;');
  assert.equal(błędne.niepowodzenie?.komunikat, błędne.failure?.message);
  assert.equal(błędne.niepowodzenie?.przesunięcie, błędne.failure?.offset);
  assert.equal(pozycjaZPrzesunięcia('a\nbc', 3).wiersz, 2);
  assert.equal(pozycjaZPrzesunięcia('a\nbc', 3).kolumna, 2);
  assert.ok(POLSKIE_SŁOWA_KLUCZOWE.some((słowo) => słowo.polski === 'stała' && słowo.typescript === 'const'));
});

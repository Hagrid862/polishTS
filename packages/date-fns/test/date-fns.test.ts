import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { format, startOfWeek } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import * as D from '../src/index.js';

const data = new Date(2026, 11, 24, 15, 30);

describe('@polishts/date-fns', () => {
  it('runs an example written in PolishTS', () => {
    const skrypt = `
      const { przykład } = await import('./test/przyklad.plts');
      console.log(JSON.stringify(przykład()));
    `;
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), {
      data: 'czwartek, 24 grudnia 2026',
      za: 'za 7 dni',
      ile: 7,
      weekendy: 2,
      poniedziałek: '2026-12-21',
      czas: '2 dni 5 godzin',
    });
  });

  it('uses Polish locally without changing direct date-fns calls', () => {
    assert.equal(D.pobierzOpcjeDomyślne().locale, undefined);
    assert.equal(format(data, 'LLLL'), 'December');
    assert.equal(startOfWeek(data).getDay(), 0);
    assert.equal(D.formatuj(data, 'LLLL'), 'grudzień');
    assert.equal(D.początekTygodnia(data).getDay(), 1);
    assert.equal(D.koniecTygodnia(data).getDay(), 0);
    assert.equal(D.początekTygodnia(data, { weekStartsOn: 2 }).getDay(), 2);
    assert.equal(D.czyPasujeDoWzorca('24 grudnia 2026', 'd MMMM yyyy'), true);
    assert.equal(D.każdyTydzieńPrzedziału({ start: data, end: data })[0]!.getDay(), 1);
    assert.equal(D.formatuj(data, 'd MMMM', { locale: enUS }), '24 December');
    assert.equal(D.opiszOdstępŚciśle(D.dodajGodziny(data, 2), data), '2 godziny');
    assert.match(D.formatujWzględnie(D.odejmijDni(data, 1), data), /^wczoraj/);
  });

  it('respects application options and only sets a global locale on request', () => {
    try {
      D.ustawOpcjeDomyślne({ weekStartsOn: 3 });
      assert.equal(D.początekTygodnia(data).getDay(), 3);
      assert.equal(D.początekTygodnia(data, { weekStartsOn: undefined }).getDay(), 3);
      D.ustawOpcjeDomyślne({ locale: enUS });
      assert.equal(D.formatuj(data, 'LLLL'), 'December');
      assert.equal(D.formatuj(data, 'LLLL', { locale: D.polskaLokalizacja }), 'grudzień');
      D.ustawPolskąLokalizację();
      assert.equal(format(data, 'LLLL'), 'grudzień');
      assert.equal(startOfWeek(data).getDay(), 3);
    } finally {
      D.ustawOpcjeDomyślne({ locale: undefined, weekStartsOn: undefined });
    }
  });

  it('does date arithmetic and comparisons', () => {
    assert.equal(D.formatuj(D.dodaj(data, { months: 1, days: 1 }), 'yyyy-MM-dd'), '2027-01-25');
    assert.equal(D.formatuj(D.koniecMiesiąca(data), 'dd.MM HH:mm'), '31.12 23:59');
    assert.equal(D.formatuj(D.ustaw(data, { hours: 8 }), 'HH:mm'), '08:30');
    const jutro = D.dodajDni(data, 1);
    assert.equal(D.maksimum([data, jutro]).getTime(), jutro.getTime());
    assert.equal(D.czyPrzed(data, jutro), true);
    assert.equal(D.czyWPrzedziale(data, D.przedział(data, jutro)), true);
    assert.equal(D.czyPoprawna(D.parsuj('31.02.2026', 'dd.MM.yyyy', data)), false);
    assert.equal(D.pobierzLiczbęDniMiesiąca(data), 31);
  });

  it('keeps the date type', () => {
    class MojaData extends Date {}
    const wynik: MojaData = D.dodajDni(new MojaData(2026, 0, 1), 1);
    assert.ok(wynik instanceof MojaData);
  });
});

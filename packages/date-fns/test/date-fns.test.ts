import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { format, startOfWeek } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import * as D from '../src/index.js';

const data = new Date(2026, 11, 24, 15, 30);

describe('@polishts/date-fns', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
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

  it('przełącza date-fns na polski przy imporcie i pozwala to cofnąć', () => {
    assert.equal(D.pobierzOpcjeDomyślne().locale, D.polskaLokalizacja);
    assert.equal(format(data, 'LLLL'), 'grudzień');
    assert.equal(startOfWeek(data).getDay(), 1);
    try {
      D.wyłączPolskąLokalizację();
      assert.equal(format(data, 'LLLL'), 'December');
      assert.equal(D.formatuj(data, 'LLLL'), 'December');
      assert.equal(D.początekTygodnia(data).getDay(), 0);
    } finally {
      D.ustawPolskąLokalizację();
    }
    assert.equal(D.formatuj(data, 'LLLL'), 'grudzień');
    assert.equal(D.czyPasujeDoWzorca('24 grudnia 2026', 'd MMMM yyyy'), true);
    assert.equal(D.formatuj(data, 'd MMMM', { locale: enUS }), '24 December');
    assert.match(D.formatujWzględnie(D.odejmijDni(data, 1), data), /^wczoraj/);
  });

  it('szanuje opcje aplikacji', () => {
    try {
      D.ustawOpcjeDomyślne({ weekStartsOn: 3 });
      assert.equal(D.początekTygodnia(data).getDay(), 3);
      assert.equal(D.początekTygodnia(data, { weekStartsOn: undefined }).getDay(), 3);
      D.ustawOpcjeDomyślne({ locale: enUS });
      assert.equal(D.formatuj(data, 'LLLL'), 'December');
      assert.equal(D.formatuj(data, 'LLLL', { lokalizacja: D.polskaLokalizacja }), 'grudzień');
    } finally {
      D.ustawOpcjeDomyślne({ weekStartsOn: undefined });
      D.ustawPolskąLokalizację();
    }
  });

  it('przyjmuje polskie klucze w opcjach i czasach trwania', () => {
    const później = D.dodaj(data, { dni: 1, godziny: 2 });
    assert.equal(D.formatuj(później, 'd HH:mm'), '25 17:30');
    assert.equal(D.formatuj(D.odejmij(później, { dni: 1, hours: 2 }), 'd HH:mm'), '24 15:30');
    assert.equal(D.wMilisekundach({ minuty: 1 }), 60_000);
    assert.equal(D.formatujCzasTrwania({ dni: 2, godziny: 5 }), '2 dni 5 godzin');
    assert.equal(D.opiszOdstęp(później, data, { zPrzyrostkiem: true }), 'za 1 dzień');
    assert.equal(D.formatujIso(data, { postać: 'date' }), '2026-12-24');
    assert.equal(D.początekTygodnia(data, { pierwszyDzieńTygodnia: 4 }).getDay(), 4);
    const odstęp = D.przedziałNaCzasTrwania({ start: data, end: później });
    assert.equal(odstęp.dni, 1);
    assert.deepEqual({ ...odstęp }, { days: 1, hours: 2 });
  });

  it('liczy na datach i porównuje je', () => {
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

  it('zachowuje typ daty', () => {
    class MojaData extends Date {}
    const wynik: MojaData = D.dodajDni(new MojaData(2026, 0, 1), 1);
    assert.ok(wynik instanceof MojaData);
  });

  it('przyjmuje przedziały i wartości daty po polsku', () => {
    const tydzień = { początek: data, koniec: D.dodajDni(data, 6) };
    assert.equal(D.każdyDzieńPrzedziału(tydzień).length, 7);
    assert.equal(D.każdyDzieńPrzedziału(tydzień, { krok: 3 }).length, 3);
    assert.equal(D.każdyDzieńPrzedziału({ start: data, end: tydzień.koniec }, { step: 2 }).length, 4);
    assert.equal(D.każdyTydzieńPrzedziału(tydzień).length, 2);
    assert.equal(D.czyWPrzedziale(D.dodajDni(data, 1), tydzień), true);
    const stykające = { początek: tydzień.koniec, koniec: D.dodajDni(data, 8) };
    assert.equal(D.czyPrzedziałySięPokrywają(tydzień, stykające), false);
    assert.equal(D.czyPrzedziałySięPokrywają(tydzień, stykające, { włącznie: true }), true);
    assert.equal(D.ogranicz(D.dodajDni(data, 9), tydzień).getTime(), tydzień.koniec.getTime());
    assert.equal(D.przedziałNaCzasTrwania(tydzień).dni, 6);

    const zakres = D.przedział(data, tydzień.koniec, { wymagajDodatniego: true });
    assert.equal(zakres.początek, zakres.start);
    assert.equal(D.każdyDzieńPrzedziału(zakres).length, 7);
    assert.deepEqual(Object.keys(zakres), ['start', 'end']);
    assert.throws(() => D.przedział(tydzień.koniec, data, { wymagajDodatniego: true }), TypeError);
  });

  it('przyjmuje pozostałe opcje i wartości po polsku', () => {
    const nowa = D.ustaw(data, { rok: 2027, miesiąc: 0, dzień: 5, godziny: 7, minuty: 1, sekundy: 2, milisekundy: 3 });
    assert.equal(D.formatuj(nowa, 'yyyy-MM-dd HH:mm:ss.SSS'), '2027-01-05 07:01:02.003');
    assert.match(D.formatujRfc3339(new Date(2026, 0, 1, 0, 0, 0, 123), { cyfryUłamkowe: 3 }), /^2026-01-01T00:00:00\.123/);
    assert.equal(D.formatuj(data, 'D', { dodatkoweZnacznikiDniaRoku: true }), '358');
    assert.equal(D.formatuj(data, 'YYYY', { dodatkoweZnacznikiRokuTygodniowego: true }), '2026');
  });

  it('przyjmuje polskie klucze także w funkcjach, które tylko dodają opcje', () => {
    class Własna extends Date {}
    const strefa = (x: unknown) => new Własna(x as number);
    const początek: Własna = D.początekDnia(data, { strefa });
    assert.ok(początek instanceof Własna);
    assert.ok(D.dodajDni(data, 1, { strefa }) instanceof Własna);
    assert.equal(D.różnicaWGodzinach(new Date(2026, 0, 1, 1, 30), new Date(2026, 0, 1), { sposóbZaokrąglania: 'ceil' }), 2);
    assert.equal(D.ostatniDzieńTygodnia(data, { pierwszyDzieńTygodnia: 0 }).getDay(), 6);
    assert.equal(D.formatujIso9075(data, { postać: 'date' }), '2026-12-24');
    assert.equal(D.formatujIntl(data, { month: 'long' }, { lokalizacja: 'pl-PL' }), 'grudzień');
    // Funkcja użyta jako callback dostaje dodatkowe argumenty i działa jak angielska.
    assert.equal([data].map((d) => D.początekDnia(d))[0]!.getHours(), 0);
    const przedtem = D.pobierzOpcjeDomyślne();
    D.ustawOpcjeDomyślne({ ...przedtem, pierwszyDzieńTygodnia: 3, weekStartsOn: undefined });
    assert.equal(D.pobierzOpcjeDomyślne().weekStartsOn, 3);
    D.ustawOpcjeDomyślne({ ...przedtem, weekStartsOn: undefined });
  });
});

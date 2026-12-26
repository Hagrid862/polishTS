import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import * as z from 'zod';
import { $marka, $wejście, $wyjście, parsujSchematemBezpiecznie, schemat, wyłączPolskieBłędy, ustawPolskieBłędy, type Wywnioskuj } from '../src/index.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const komunikaty = (wynik: { błąd?: z.ZodError }): string[] => wynik.błąd?.issues.map((p) => p.message) ?? [];

describe('@polishts/zod', () => {
  it('uruchamia schemat napisany w PolishTS', () => {
    const skrypt = `
      const { przywitaj, błądParsowania } = await import('./test/przyklad.plts');
      console.log(JSON.stringify([
        przywitaj({ imie: ' Ola ', wiek: 30, pseudonim: null }),
        przywitaj({ imie: 'O', wiek: 30, pseudonim: null }),
        błądParsowania({}),
      ]));
    `;
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), ['Ola (30, gość)', 'imie: Za krótki ciąg znaków: długość musi wynosić co najmniej 2', 'błąd walidacji']);
  });

  it('zachowuje wywnioskowane typy przy polskich metodach', () => {
    const Bazowy = schemat.obiekt({ id: schemat.liczba(), nazwa: schemat.ciąg(), opis: schemat.ciąg().opcjonalny() });
    const Rozszerzony = Bazowy.rozszerz({ aktywny: schemat.logiczna() }).pomiń({ opis: true });
    potwierdź<Równe<Wywnioskuj<typeof Rozszerzony>, { id: number; nazwa: string; aktywny: boolean }>>();
    const Częściowy = Bazowy.wybierz({ id: true }).częściowy();
    potwierdź<Równe<Wywnioskuj<typeof Częściowy>, { id?: number | undefined }>>();
    const Długość = schemat.ciąg().przekształć((s) => s.length).potok(schemat.liczba().maksimum(3));
    potwierdź<Równe<Wywnioskuj<typeof Długość>, number>>();
    assert.equal(Długość.parsuj('abc'), 3);
    assert.equal(Długość.parsujBezpiecznie('abcd').sukces, false);
    assert.deepEqual(Rozszerzony.parsuj({ id: 1, nazwa: 'a', aktywny: true, opis: 'x' }), { id: 1, nazwa: 'a', aktywny: true });
  });

  it('dodaje polskie metody do schematów pochodnych, wymuszających i zwykłych schematów zoda', async () => {
    assert.equal(z.string().min(1).minimum(2).parsujBezpiecznie('a').sukces, false);
    assert.equal(schemat.email().minimum(100).parsujBezpiecznie('a@b.pl').sukces, false);
    assert.equal(schemat.wymuś.liczba().większyNiż(1).parsuj('2'), 2);
    assert.equal(schemat.ciąg().sprawdź((s) => s === 'tak').opcjonalny().parsuj(undefined), undefined);
    assert.equal((await schemat.liczba().parsujBezpiecznieAsynchronicznie(5)).dane, 5);
  });

  it('przełącza przy imporcie wszystkie błędy zoda na polski i pozwala to cofnąć', async () => {
    const tekst = schemat.ciąg();
    const angielski = () => z.string().safeParse(1).error!.issues[0]!.message;
    assert.match(angielski(), /Nieprawidłowe dane/);
    await assert.rejects(tekst.parsujAsynchronicznie(1), /Nieprawidłowe dane/);
    try {
      wyłączPolskieBłędy();
      assert.match(angielski(), /expected string/i);
      assert.throws(() => tekst.parsuj(1), /expected string/i);
    } finally {
      ustawPolskieBłędy();
    }
    assert.match(komunikaty(await tekst.parsujBezpiecznieAsynchronicznie(1))[0]!, /Nieprawidłowe dane/);
  });

  it('stawia komunikaty schematu, wywołania i aplikacji ponad domyślnymi polskimi', () => {
    const tekst = schemat.ciąg();
    const opcje = { error: () => 'własny komunikat', reportInput: true };
    const wynik = tekst.parsujBezpiecznie(1, opcje);
    assert.deepEqual(komunikaty(wynik), ['własny komunikat']);
    assert.equal(wynik.błąd!.issues[0]!.input, 1);
    const { customError } = z.config();
    try {
      z.config({ customError: () => 'komunikat aplikacji' });
      assert.deepEqual(komunikaty(tekst.parsujBezpiecznie(1)), ['komunikat aplikacji']);
    } finally {
      z.config({ customError });
    }
  });

  it('ma polskie nazwy pozostałych metod schematów', () => {
    const liczba = schemat.liczba().większyLubRówny(2).krok(2);
    assert.equal(liczba.klonuj().parsuj(4), 4);
    assert.equal(liczba.czyOpcjonalny(), false);
    assert.equal(schemat.ciąg().naSlug().odkoduj('Ala ma kota'), 'ala-ma-kota');
    assert.equal(schemat.obiekt({ a: schemat.liczba() }).pozostałe(schemat.ciąg()).waliduj({ a: 1, b: 'x' }), true);
    assert.equal(schemat.tablica(schemat.liczba()).rozpakuj().parsuj(1), 1);
    assert.equal(schemat.całkowita32().parsuj(5), 5);
  });

  it('ma polskie nazwy pól instancji', () => {
    const liczba = schemat.liczba().większyLubRówny(1).maksimum(5);
    assert.equal(liczba.rodzaj, 'number');
    assert.equal(liczba.definicja, liczba.def);
    assert.equal(liczba.wartośćMinimalna, 1);
    assert.equal(liczba.wartośćMaksymalna, 5);
    assert.equal(liczba.czyCałkowita, false);
    assert.equal(schemat.liczba().całkowita().czyCałkowita, true);
    assert.equal(liczba.czySkończona, true);
    assert.equal(schemat.ciąg().opisz('imię').opis, 'imię');
    const dzień = new Date('2026-01-01');
    assert.deepEqual(schemat.data().minimum(dzień).dataMinimalna, dzień);
    assert.deepEqual(schemat.data().maksimum(dzień).dataMaksymalna, dzień);
    const Osoba = schemat.obiekt({ imie: schemat.ciąg() });
    assert.equal(Osoba.kształt, Osoba.shape);
    potwierdź<Równe<typeof Osoba.kształt, typeof Osoba.shape>>();
    assert.equal(Osoba.kształt.imie.rodzaj, 'string');
    // Także schematy zbudowane przez samego zoda i inne klasy.
    assert.equal(z.email().rodzaj, 'string');
    assert.equal(schemat.tablica(schemat.liczba()).rodzaj, 'array');
  });

  it('ma adresEmail obok email', () => {
    assert.equal(schemat.adresEmail().parsuj('a@b.pl'), 'a@b.pl');
    assert.equal(schemat.ciąg().adresEmail().parsujBezpiecznie('x').sukces, false);
  });

  it('zgłasza błędy po polsku', () => {
    assert.deepEqual(komunikaty(schemat.ciąg().parsujBezpiecznie(5)), ['Nieprawidłowe dane: oczekiwano ciąg znaków, otrzymano liczba']);
    assert.deepEqual(komunikaty(schemat.obiekt({ a: schemat.logiczna() }).parsujBezpiecznie({})), ['Nieprawidłowe dane: oczekiwano wartość logiczna, otrzymano brak wartości']);
    assert.deepEqual(komunikaty(schemat.liczba().dodatnia().parsujBezpiecznie(0)), ['Za mała liczba: musi być > 0']);
    assert.deepEqual(komunikaty(schemat.tablica(schemat.liczba()).maksimum(1).parsujBezpiecznie([1, 2])), ['Za dużo elementów: musi ich być co najwyżej 1']);
    assert.deepEqual(komunikaty(schemat.email().parsujBezpiecznie('x')), ['Nieprawidłow(y/a/e) adres email']);
    assert.deepEqual(komunikaty(schemat.ciąg().minimum(2, 'Za krótkie imię').parsujBezpiecznie('a')), ['Za krótkie imię']);
  });
});

describe('@polishts/zod: symbole typów', () => {
  it('to te same symbole co w zodzie', () => {
    assert.ok($marka === z.$brand);
    assert.ok($wejście === z.$input);
    assert.ok($wyjście === z.$output);
  });
});

describe('@polishts/zod: pola wyniku parsowania funkcjami i kodekami', () => {
  it('ma `sukces`, `dane` i `błąd` obok angielskich', async () => {
    const udany = parsujSchematemBezpiecznie(z.string(), 'a');
    assert.equal(udany.sukces, true);
    if (udany.sukces) {
      potwierdź<Równe<typeof udany.dane, string>>();
      assert.equal(udany.dane, 'a');
    }
    assert.equal(udany.success, true);
    const nieudany = parsujSchematemBezpiecznie(z.string(), 1);
    assert.equal(nieudany.sukces, false);
    if (!nieudany.sukces) assert.ok(nieudany.błąd === nieudany.error);
    const metodą = z.number().zakodujBezpiecznie(1);
    assert.equal(metodą.sukces && metodą.dane, 1);
  });
});

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import * as z from 'zod';
import { schemat, ustawPolskieBłędy, type Wywnioskuj } from '../src/index.js';

/** Fails to type-check unless the two types are identical. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const komunikaty = (wynik: { błąd?: z.ZodError }): string[] => wynik.błąd?.issues.map((p) => p.message) ?? [];

describe('@polishts/zod', () => {
  it('runs a schema written in PolishTS', () => {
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

  it('keeps inferred types through Polish methods', () => {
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

  it('adds Polish methods to derived, coerced and plain zod schemas', async () => {
    assert.equal(z.string().min(1).minimum(2).parsujBezpiecznie('a').sukces, false);
    assert.equal(schemat.email().minimum(100).parsujBezpiecznie('a@b.pl').sukces, false);
    assert.equal(schemat.wymuś.liczba().większyNiż(1).parsuj('2'), 2);
    assert.equal(schemat.ciąg().sprawdź((s) => s === 'tak').opcjonalny().parsuj(undefined), undefined);
    assert.equal((await schemat.liczba().parsujBezpiecznieAsynchronicznie(5)).dane, 5);
  });

  it('localises only Polish parsing methods, including async errors', async () => {
    const tekst = schemat.ciąg();
    assert.match(tekst.safeParse(1).error!.issues[0]!.message, /expected string/i);
    assert.throws(() => tekst.parsuj(1), /Nieprawidłowe dane/);
    await assert.rejects(tekst.parsujAsynchronicznie(1), /Nieprawidłowe dane/);
    assert.match(komunikaty(await tekst.parsujBezpiecznieAsynchronicznie(1))[0]!, /Nieprawidłowe dane/);
    assert.match(z.string().safeParse(1).error!.issues[0]!.message, /expected string/i);
    const opcje = { error: () => 'własny komunikat', reportInput: true };
    const wynik = tekst.parsujBezpiecznie(1, opcje);
    assert.deepEqual(komunikaty(wynik), ['własny komunikat']);
    assert.equal(wynik.błąd!.issues[0]!.input, 1);
    assert.match(komunikaty(tekst.parsujBezpiecznie(1, { error: () => undefined }))[0]!, /Nieprawidłowe dane/);
  });

  it('keeps global overrides and supports global Polish errors on request', () => {
    const { customError, localeError } = z.config();
    try {
      z.config({ customError: () => 'komunikat aplikacji' });
      assert.deepEqual(komunikaty(schemat.ciąg().parsujBezpiecznie(1)), ['komunikat aplikacji']);
      z.config({ customError });
      ustawPolskieBłędy();
      assert.match(z.string().safeParse(1).error!.issues[0]!.message, /Nieprawidłowe dane/);
    } finally {
      z.config({ customError, localeError });
    }
  });

  it('reports errors in Polish', () => {
    assert.deepEqual(komunikaty(schemat.ciąg().parsujBezpiecznie(5)), ['Nieprawidłowe dane: oczekiwano ciąg znaków, otrzymano liczba']);
    assert.deepEqual(komunikaty(schemat.obiekt({ a: schemat.logiczna() }).parsujBezpiecznie({})), ['Nieprawidłowe dane: oczekiwano wartość logiczna, otrzymano brak wartości']);
    assert.deepEqual(komunikaty(schemat.liczba().dodatnia().parsujBezpiecznie(0)), ['Za mała liczba: musi być > 0']);
    assert.deepEqual(komunikaty(schemat.tablica(schemat.liczba()).maksimum(1).parsujBezpiecznie([1, 2])), ['Za dużo elementów: musi ich być co najwyżej 1']);
    assert.deepEqual(komunikaty(schemat.email().parsujBezpiecznie('x')), ['Nieprawidłow(y/a/e) adres email']);
    assert.deepEqual(komunikaty(schemat.ciąg().minimum(2, 'Za krótkie imię').parsujBezpiecznie('a')), ['Za krótkie imię']);
  });
});

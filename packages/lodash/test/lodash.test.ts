import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import * as L from '../src/index.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

describe('@polishts/lodash', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const skrypt = `
      const { przykład } = await import('./test/przyklad.plts');
      console.log(JSON.stringify(przykład()));
    `;
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), { sumy: { Łódź: 17, Gdańsk: 5 }, porcje: [[10, 5], [7]], miasto: 'Łódź', równe: true, adres: 'zielona-gora' });
  });

  it('działa na tablicach i zachowuje typy', () => {
    const porcje = L.podzielNaPorcje([1, 2, 3], 2);
    potwierdź<Równe<typeof porcje, number[][]>>();
    assert.deepEqual(porcje, [[1, 2], [3]]);
    assert.deepEqual(L.bezPowtórzeń([1, 1, 2]), [1, 2]);
    assert.deepEqual(L.częśćWspólna([1, 2], [2, 3]), [2]);
    assert.deepEqual(L.różnica([1, 2], [2]), [1]);
    assert.deepEqual(L.rozdziel([1, 2, 3], (n) => n % 2 === 1), [[1, 3], [2]]);
    assert.deepEqual(L.uporządkuj([{ a: 1 }, { a: 3 }], ['a'], ['desc']), [{ a: 3 }, { a: 1 }]);
  });

  it('działa na obiektach i zachowuje typy', () => {
    const osoba = { imie: 'Ola', wiek: 30, adres: { miasto: 'Łódź' } };
    const bezWieku = L.pomiń(osoba, 'wiek');
    potwierdź<Równe<keyof typeof bezWieku, 'imie' | 'adres'>>();
    const miasto = L.pobierz(osoba, 'adres.miasto');
    potwierdź<Równe<typeof miasto, string>>();
    assert.equal(miasto, 'Łódź');
    assert.deepEqual(L.wybierz(osoba, ['imie']), { imie: 'Ola' });
    assert.deepEqual(L.kluczeObiektu(osoba), ['imie', 'wiek', 'adres']);
    assert.deepEqual(L.scal({ a: { b: 1 } }, { a: { c: 2 } }), { a: { b: 1, c: 2 } });
    assert.equal(L.czyPusty({}), true);
  });

  it('działa na napisach, liczbach i funkcjach', () => {
    assert.equal(L.zWielkiejLitery('łÓDŹ'), 'Łódź');
    assert.equal(L.ogranicz(15, 0, 10), 10);
    assert.deepEqual(L.zakres(3), [0, 1, 2]);
    assert.equal(L.parsujLiczbęCałkowitą('08'), 8);
    let ile = 0;
    const podwój = L.zapamiętaj((n: number) => ((ile += 1), n * 2));
    assert.equal(podwój(2) + podwój(2), 8);
    assert.equal(ile, 1);
    const policz = L.raz(() => (ile += 1));
    policz();
    policz();
    assert.equal(ile, 2);
  });
});

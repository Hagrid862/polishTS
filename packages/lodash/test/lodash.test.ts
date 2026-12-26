import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import type { LoDashStatic } from 'lodash';
import * as lodashEs from 'lodash-es';
import * as L from '../src/index.js';

/** `_` z lodash-es; @types/lodash-es nie opisują domyślnego eksportu. */
const _ = (lodashEs as unknown as { default: LoDashStatic }).default;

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

  it('ma polskie nazwy wszystkich metod łańcucha', () => {
    const opakowanie = L.łańcuchWywołań([1]) as unknown as Record<string, unknown>;
    for (const [polska, angielska] of Object.entries(L.METODY_ŁAŃCUCHA)) {
      assert.equal(typeof opakowanie[polska], 'function', polska);
      if (!['odbij', 'dławij', 'skróć', 'szablon'].includes(polska)) assert.ok(opakowanie[polska] === opakowanie[angielska], polska);
    }
    const angielskie = new Set<string>(Object.values(L.METODY_ŁAŃCUCHA));
    const bezNazwy = Object.getOwnPropertyNames(_.prototype).filter((n) => !angielskie.has(n) && !Object.hasOwn(L.METODY_ŁAŃCUCHA, n));
    assert.deepEqual(bezNazwy.sort(), ['constructor', 'next', 'toJSON', 'valueOf']);
  });

  it('pozwala pisać łańcuchy po polsku', () => {
    const wynik = L.łańcuchWywołań([3, 1, 2]).filtruj((n) => n > 1).odwzoruj((n) => n * 10).posortujWedług().wartość();
    potwierdź<Równe<typeof wynik, number[]>>();
    assert.deepEqual(wynik, [20, 30]);
    assert.equal(_([1, 2, 3]).suma(), 6);
    assert.equal(_([1, 2, 3]).weź(2).odwróć().połącz('-'), '2-1');

    const liczby = [2, 1];
    const łańcuch = L.łańcuchWywołań(liczby);
    łańcuch.dodajNaKoniec(3).sortuj().wartość();
    assert.deepEqual(liczby, [1, 2, 3]);
    assert.equal(_(liczby).zdejmij(), 3);
    assert.deepEqual(L.łańcuchWywołań([1]).odwzoruj((n) => n + 1).zWartością([5]).wartość(), [6]);
    assert.equal(_('abcdefgh').skróć({ długość: 5, zakończenie: '.' }), 'abcd.');
    assert.equal(L.łańcuchWywołań('abcdefgh').skróć({ długość: 5, zakończenie: '.' }).wartość(), 'abcd.');
    assert.equal(_('<%= d.x %>').szablon({ zmienna: 'd' })({ x: 1 }), '1');

    let ile = 0;
    const odroczona = _(() => (ile += 1)).odbij(1000, { naPoczątku: true, naKońcu: false }).wartość();
    odroczona();
    odroczona();
    odroczona.anuluj();
    assert.equal(ile, 1);
  });

  it('ma polskie nazwy na obiekcie `_`', () => {
    const __ = L.default;
    assert.ok((__ as unknown) === _);
    const porcje = __.podzielNaPorcje([1, 2, 3], 2);
    potwierdź<Równe<typeof porcje, number[][]>>();
    assert.deepEqual(porcje, [[1, 2], [3]]);
    assert.deepEqual(__.odwzoruj([1, 2], (n) => n * 2), [2, 4]);
    assert.equal(__(5).wartość(), 5);
    assert.equal(__.skróć('abcdefghij', { długość: 6, zakończenie: '…' }), 'abcde…');
    assert.equal(__.szablon('<%= a %>', { kodowanie: /<%-([\s\S]+?)%>/g })({ a: 1 }), '1');
    const odroczona = __.odbij(() => 1, 5, { naPoczątku: true });
    assert.equal(odroczona(), 1);
    odroczona.anuluj();
    const pamiętana = __.zapamiętaj((n: number) => n + 1);
    pamiętana(1);
    assert.equal(pamiętana.pamięćPodręczna.has(1), true);
    assert.equal(__.WERSJA, _.VERSION);
    assert.equal(__.ustawieniaSzablonów.zmienna, _.templateSettings.variable);
    assert.ok(!('wartość' in (_ as object)));
  });

  it('przyjmuje opcje po polsku', () => {
    let ile = 0;
    const odbita = L.odbij(() => (ile += 1), 1000, { naPoczątku: true, maksymalneOczekiwanie: 2000 });
    assert.equal(odbita(), 1);
    odbita();
    assert.equal(odbita.opróżnij(), 2);
    odbita.anuluj();

    const zdławiona = L.dławij(() => (ile += 1), 1000, { naPoczątku: false });
    zdławiona();
    assert.equal(ile, 2);
    zdławiona.anuluj();

    const podwój = L.zapamiętaj((n: number) => n * 2);
    podwój(4);
    assert.equal(podwój.pamięćPodręczna.get(4), 8);
    assert.equal(typeof L.zapamiętaj.Cache, 'function');

    assert.equal(L.skróć('abcdefgh', { długość: 6, separator: 'c', zakończenie: '!' }), 'ab!');
    assert.equal(L.szablon('[[ d.imie ]]', { interpolacja: /\[\[([\s\S]+?)\]\]/g, zmienna: 'd' })({ imie: 'Ola' }), 'Ola');
    const dawne = L.ustawieniaSzablonów.interpolacja;
    L.ustawieniaSzablonów.interpolacja = /\{([\s\S]+?)\}/g;
    try {
      assert.equal(L.szablon('{ x }')({ x: 'ok' }), 'ok');
    } finally {
      L.ustawieniaSzablonów.interpolacja = dawne;
    }
  });
});


import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as my from '../src/mysql.js';
import * as pg from '../src/pg.js';
import * as sq from '../src/sqlite.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const typy = (kolumny: Record<string, { getSQLType(): string }>) => Object.fromEntries(Object.entries(kolumny).map(([k, v]) => [k, v.getSQLType()]));

describe('@polishts/drizzle: opcje kolumn po polsku', () => {
  it('SQLite: tryb, długość i wyliczenie', () => {
    const t = sq.tabela('t', {
      id: sq.całkowita('id'),
      kiedy: sq.całkowita({ tryb: 'timestamp' }),
      flaga: sq.całkowita('flaga', { tryb: 'boolean' }),
      dane: sq.binarna('dane', { tryb: 'json' }),
      kwota: sq.numeryczna('kwota', { tryb: 'number' }),
      stan: sq.tekst('stan', { wyliczenie: ['nowy', 'gotowy'], długość: 6 }),
      angielskie: sq.tekst('a', { length: 3 }),
    });
    assert.equal(t.kiedy.dataType, 'date');
    assert.equal(t.flaga.dataType, 'boolean');
    assert.equal(t.kwota.dataType, 'number');
    assert.deepEqual(t.stan.enumValues, ['nowy', 'gotowy']);
    assert.deepEqual(typy({ stan: t.stan, angielskie: t.angielskie, dane: t.dane }), { stan: 'text(6)', angielskie: 'text(3)', dane: 'blob' });
    type Wiersz = typeof t.$inferSelect;
    potwierdź<Równe<Wiersz['stan'], 'nowy' | 'gotowy' | null>>();
    potwierdź<Równe<Wiersz['kiedy'], Date | null>>();
    potwierdź<Równe<Wiersz['flaga'], boolean | null>>();
    potwierdź<Równe<Wiersz['kwota'], number | null>>();
  });

  it('PostgreSQL: długość, precyzja, strefa, wymiary', () => {
    const t = pg.tabela('t', {
      nazwa: pg.tekstOgraniczony('nazwa', { długość: 20, wyliczenie: ['a', 'b'] }),
      kod: pg.znaki({ długość: 2 }),
      cena: pg.numeryczna('cena', { precyzja: 10, skala: 2, tryb: 'number' }),
      suma: pg.dziesiętna('suma', { precyzja: 6 }),
      chwila: pg.znacznikCzasu('chwila', { zeStrefą: true, precyzja: 3, tryb: 'string' }),
      godzina: pg.czas('godzina', { zeStrefą: true }),
      dzień: pg.data('dzień', { tryb: 'date' }),
      duża: pg.dużaCałkowita('duza', { tryb: 'number' }),
      okres: pg.przedziałCzasu('okres', { pola: 'day' }),
      wektor: pg.wektor('wektor', { wymiary: 3 }),
      punkt: pg.punkt('punkt', { tryb: 'xy' }),
    });
    assert.deepEqual(typy({ nazwa: t.nazwa, kod: t.kod, cena: t.cena, suma: t.suma, chwila: t.chwila, godzina: t.godzina, okres: t.okres, wektor: t.wektor }), {
      nazwa: 'varchar(20)',
      kod: 'char(2)',
      cena: 'numeric(10, 2)',
      suma: 'numeric(6)',
      chwila: 'timestamp(3) with time zone',
      godzina: 'time with time zone',
      okres: 'interval day',
      wektor: 'vector(3)',
    });
    type Wiersz = typeof t.$inferSelect;
    potwierdź<Równe<Wiersz['nazwa'], 'a' | 'b' | null>>();
    potwierdź<Równe<Wiersz['cena'], number | null>>();
    potwierdź<Równe<Wiersz['chwila'], string | null>>();
    potwierdź<Równe<Wiersz['dzień'], Date | null>>();
    potwierdź<Równe<Wiersz['duża'], number | null>>();
    potwierdź<Równe<Wiersz['punkt'], { x: number; y: number } | null>>();
  });

  it('MySQL: tabele i kolumny', () => {
    const t = my.tabela('t', {
      id: my.autonumer('id').kluczGłówny(),
      nazwa: my.tekstOgraniczony('nazwa', { długość: 40 }),
      rodzaj: my.wyliczenieBazy('rodzaj', ['x', 'y']),
      mała: my.bardzoMałaCałkowita('mala', { bezZnaku: true }),
      kwota: my.dziesiętna('kwota', { precyzja: 8, skala: 2 }),
      chwila: my.dataICzas('chwila', { ułamkiSekund: 3, tryb: 'string' }),
      bajty: my.binarnaZmienna('bajty', { długość: 8 }),
      opis: my.długiTekst('opis'),
    });
    assert.deepEqual(typy({ id: t.id, nazwa: t.nazwa, mała: t.mała, kwota: t.kwota, chwila: t.chwila, bajty: t.bajty, opis: t.opis }), {
      id: 'serial',
      nazwa: 'varchar(40)',
      mała: 'tinyint unsigned',
      kwota: 'decimal(8,2)',
      chwila: 'datetime(3)',
      bajty: 'varbinary(8)',
      opis: 'longtext',
    });
    potwierdź<Równe<(typeof t.$inferSelect)['chwila'], string | null>>();
  });

  it('klucze złożone, obce i własny typ', () => {
    const autorzy = sq.tabela('autorzy', { id: sq.całkowita('id'), kraj: sq.tekst('kraj') }, (t) => [sq.kluczZłożony({ kolumny: [t.id, t.kraj], nazwa: 'klucz' })]);
    const liczba = sq.typWłasny<{ data: number; driverData: string }>({
      typDanych: () => 'text',
      doSterownika: (w) => String(w),
      zeSterownika: (w) => Number(w),
    });
    const książki = sq.tabela('ksiazki', { autor: sq.całkowita('autor'), kraj: sq.tekst('kraj'), n: liczba('n') }, (t) => [
      sq.kluczObcy({ kolumny: [t.autor, t.kraj], kolumnyObce: [autorzy.id, autorzy.kraj], nazwa: 'obcy' }),
    ]);
    assert.equal(sq.pobierzKonfiguracjęTabeli(autorzy).primaryKeys[0]!.getName(), 'klucz');
    assert.equal(sq.pobierzKonfiguracjęTabeli(książki).foreignKeys[0]!.getName(), 'obcy');
    assert.equal(książki.n.getSQLType(), 'text');
    assert.equal(książki.n.mapFromDriverValue('5' as never), 5);
  });
});

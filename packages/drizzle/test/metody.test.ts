import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { describe, it } from 'node:test';
import { sql } from 'drizzle-orm';
import { drizzle as pgPosrednik } from 'drizzle-orm/pg-proxy';
import { DziennikDomyślny, relacje, równe } from '../src/index.js';
import { utwórzBazęNodeSqlite } from '../src/node-sqlite.js';
import * as pg from '../src/pg.js';
import { całkowita, indeks, kluczObcy, tabela, tekst, unikalne } from '../src/sqlite.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const autorzy = tabela('autorzy', { id: całkowita('id').kluczGłówny(), imie: tekst('imie').wymagana() });
const ksiazki = tabela(
  'ksiazki',
  { id: całkowita('id').kluczGłówny(), autorId: całkowita('autor_id').wymagana(), tytul: tekst('tytul') },
  (t) => [
    indeks('po_autorze').na(t.autorId).gdzie(sql`1`),
    kluczObcy({ columns: [t.autorId], foreignColumns: [autorzy.id] }).przyKasowaniu('cascade').przyAktualizacji('cascade'),
    unikalne('u').na(t.autorId, t.tytul),
  ],
);

function nowaBaza() {
  const połączenie = new DatabaseSync(':memory:');
  połączenie.exec('create table autorzy (id integer primary key, imie text not null); create table ksiazki (id integer primary key, autor_id integer not null, tytul text)');
  return utwórzBazęNodeSqlite(połączenie);
}

describe('@polishts/drizzle: budowniczowie i pola', () => {
  it('ma polskie nazwy w `with`, przygotowanych zapytaniach i transakcji', async () => {
    const baza = nowaBaza();
    await baza.dodaj(autorzy).wartości({ id: 1, imie: 'Ola' });
    const podzapytanie = baza.$with('a').as(baza.wybierz().z(autorzy));
    const zCte = await baza.zWyrażeniami(podzapytanie).wybierz({ imie: podzapytanie.imie }).z(podzapytanie);
    potwierdź<Równe<typeof zCte, { imie: string }[]>>();
    assert.deepEqual(zCte, [{ imie: 'Ola' }]);
    const przygotowane = baza.wybierz({ imie: autorzy.imie }).z(autorzy).przygotuj();
    assert.deepEqual(await przygotowane.wszystkie(), [{ imie: 'Ola' }]);
    assert.deepEqual(await baza.wybierz({ imie: autorzy.imie }).z(autorzy).wartości(), [['Ola']]);
    const różne = await baza
      .wybierz({ id: autorzy.id })
      .z(autorzy)
      .różnicaZbiorów(baza.wybierz({ id: autorzy.id }).z(autorzy).gdzie(równe(autorzy.id, 1)));
    assert.deepEqual(różne, []);
    await assert.rejects(baza.transakcja(async (transakcja) => transakcja.wycofaj()), /Rollback/);
  });

  it('ma polskie nazwy w budowniczych PostgreSQL', async () => {
    const konta = pg.tabela('konta', {
      id: pg.całkowita('id').generowanaZawszeJakoTożsamość(),
      kod: pg.uuid('kod').domyślnieLosowo(),
      utworzone: pg.znacznikCzasu('utworzone').domyślnieTeraz(),
      etykiety: pg.tekst('etykiety').tablica(),
    }, (t) => [pg.indeks('i').używając('btree', t.kod).współbieżnie().zParametrami({ fillfactor: 70 }), pg.unikalne('u').na(t.kod).pusteNieSąRóżne()]);
    assert.equal(konta.etykiety.getSQLType(), 'text[]');
    assert.equal(konta.id.tożsamośćGenerowana?.type, 'always');
    const zapytania: string[] = [];
    const baza = pgPosrednik(async (zapytanie) => {
      zapytania.push(zapytanie);
      return { rows: [] };
    });
    await baza.wybierzUnikalneWg([konta.kod]).z(konta).zBlokadą('update');
    await baza.dodaj(konta).nadpisującWartościSystemowe().wartości({ id: 1 });
    await baza.wybierz().z(konta).dołączKartezjańskoLateral(baza.wybierz().z(konta).jakoPodzapytanie('p'));
    assert.match(zapytania[0]!, /^select distinct on .* for update$/);
    assert.match(zapytania[1]!, /overriding system value/);
    assert.match(zapytania[2]!, /cross join lateral/);
  });

  it('czyta pola kolumn i zapytań pod polskimi nazwami', () => {
    assert.equal(autorzy.imie.nazwa, 'imie');
    assert.equal(autorzy.imie.wymagana, true);
    assert.equal(autorzy.imie.tabela, autorzy);
    assert.equal(autorzy.id.czyKluczGłówny, true);
    assert.equal(autorzy.imie.maDomyślną, false);
    assert.equal(autorzy.imie.pobierzTypSql(), 'text');
    const zapytanie = sql`select ${1}`;
    assert.equal(zapytanie.fragmentyZapytania, zapytanie.queryChunks);
    assert.equal(zapytanie.pobierzSql(), zapytanie);
    assert.equal(zapytanie.tylkoGdy(false), undefined);
    assert.equal(ksiazki.tytul.nazwa, 'tytul');
  });

  it('przyjmuje polskie pomocniki i klucze relacji', async () => {
    const autorzyRelacje = relacje(autorzy, ({ wiele }) => ({ ksiazki: wiele(ksiazki) }));
    const ksiazkiRelacje = relacje(ksiazki, ({ jeden }) => ({
      autor: jeden(autorzy, { pola: [ksiazki.autorId], odniesienia: [autorzy.id] }),
    }));
    const połączenie = new DatabaseSync(':memory:');
    połączenie.exec("create table autorzy (id integer primary key, imie text not null); create table ksiazki (id integer primary key, autor_id integer not null, tytul text); insert into autorzy values (1, 'Ola'); insert into ksiazki values (1, 1, 'Lalka')");
    const baza = utwórzBazęNodeSqlite(połączenie, { schema: { autorzy, ksiazki, autorzyRelacje, ksiazkiRelacje } });
    const wiersz = await baza.zapytanie.ksiazki.znajdźPierwszy({ with: { autor: true } });
    potwierdź<Równe<NonNullable<typeof wiersz>['autor'], { id: number; imie: string }>>();
    assert.equal(wiersz?.autor.imie, 'Ola');
    assert.equal(autorzyRelacje.tabela, autorzy);
  });

  it('przyjmuje polski klucz dziennika', () => {
    const linie: string[] = [];
    const dziennik = new DziennikDomyślny({ pisarz: { write: (linia) => linie.push(linia) } });
    dziennik.logQuery('select 1', []);
    assert.equal(linie.length, 1);
    assert.equal(dziennik.pisarz !== undefined, true);
  });
});

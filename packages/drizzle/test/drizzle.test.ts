import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { describe, it } from 'node:test';
import { eq } from 'drizzle-orm';
import { drizzle as pgPosrednik } from 'drizzle-orm/pg-proxy';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { równe, type NowyWiersz, type Wiersz } from '../src/index.js';
import { utwórzBazęNodeSqlite } from '../src/node-sqlite.js';
import * as pg from '../src/pg.js';
import { całkowita, tabela, tekst } from '../src/sqlite.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const skrypt = `
const { przykład } = await import('./test/przyklad.plts');
console.log(JSON.stringify(await przykład()));
`;

const ludzie = tabela('ludzie', {
  id: całkowita('id').kluczGłówny(),
  imie: tekst('imie').wymagana(),
  rola: tekst('rola', { enum: ['admin', 'gosc'] }).wymagana().domyślnie('gosc'),
  opis: tekst('opis'),
});

function nowaBaza() {
  const połączenie = new DatabaseSync(':memory:');
  połączenie.exec("create table ludzie (id integer primary key, imie text not null, rola text not null default 'gosc', opis text)");
  return utwórzBazęNodeSqlite(połączenie);
}

describe('@polishts/drizzle', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), { imie: 'Ola', tytul: null, wiek: 31, tytuly: ['Lalka'], ile: 0 });
  });

  it('zachowuje wywnioskowane typy przy polskich budowniczych', async () => {
    potwierdź<Równe<Wiersz<typeof ludzie>, { id: number; imie: string; rola: 'admin' | 'gosc'; opis: string | null }>>();
    potwierdź<Równe<NowyWiersz<typeof ludzie>['rola'], 'admin' | 'gosc' | undefined>>();
    const baza = nowaBaza();
    await baza.dodaj(ludzie).wartości({ imie: 'Ola' });
    const wiersze = await baza.wybierz({ imie: ludzie.imie, opis: ludzie.opis }).z(ludzie);
    potwierdź<Równe<typeof wiersze, { imie: string; opis: string | null }[]>>();
    const jeden = await baza.wybierz().z(ludzie).gdzie(równe(ludzie.id, 1)).pobierz();
    assert.equal(jeden?.rola, 'gosc');
    const zwrócone = await baza.popraw(ludzie).ustaw({ opis: 'x' }).zwracając({ opis: ludzie.opis });
    potwierdź<Równe<typeof zwrócone, { opis: string | null }[]>>();
    assert.deepEqual(zwrócone, [{ opis: 'x' }]);
  });

  it('obsługuje konflikty i wycofuje transakcję', async () => {
    const baza = nowaBaza();
    await baza.dodaj(ludzie).wartości({ id: 1, imie: 'Ola' });
    await baza.dodaj(ludzie).wartości({ id: 1, imie: 'Jan' }).przyKonflikcieNic();
    await baza.dodaj(ludzie).wartości({ id: 1, imie: 'Ala' }).przyKonflikciePopraw({ target: ludzie.id, set: { imie: 'Ala' } });
    await assert.rejects(baza.transakcja(async (transakcja) => {
      await transakcja.skasuj(ludzie);
      throw new Error('cofnij');
    }), /cofnij/);
    assert.deepEqual(await baza.wybierz({ imie: ludzie.imie }).z(ludzie).wszystkie(), [{ imie: 'Ala' }]);
  });

  it('dodaje polskie metody także do zwykłych tabel drizzle', async () => {
    const zwykła = sqliteTable('ludzie', { id: integer('id'), imie: text('imie') });
    const baza = nowaBaza();
    await baza.insert(zwykła).values({ id: 2, imie: 'Ewa' });
    assert.deepEqual(await baza.wybierz().z(zwykła).gdzie(eq(zwykła.id, 2)), [{ id: 2, imie: 'Ewa' }]);
  });

  it('buduje zapytania PostgreSQL bez serwera', async () => {
    const konta = pg.tabela('konta', {
      id: pg.autonumer('id').kluczGłówny(),
      email: pg.tekstOgraniczony('email', { length: 100 }).wymagana().unikalna(),
      aktywne: pg.kolumnaLogiczna('aktywne').domyślnie(true),
    });
    const wywołania: string[] = [];
    const baza = pgPosrednik(async (zapytanie) => {
      wywołania.push(zapytanie);
      return { rows: [] };
    });
    const zapytanie = baza.wybierz({ email: konta.email }).z(konta).gdzie(równe(konta.aktywne, true)).ogranicz(1);
    assert.equal(zapytanie.doSql().sql, 'select "email" from "konta" where "konta"."aktywne" = $1 limit $2');
    await baza.dodaj(konta).wartości({ email: 'a@b.pl' }).zwracając();
    await baza.popraw(konta).ustaw({ aktywne: false });
    await baza.skasuj(konta).gdzie(równe(konta.id, 1));
    assert.deepEqual(wywołania.map((s) => s.split(' ')[0]), ['insert', 'update', 'delete']);
  });
});

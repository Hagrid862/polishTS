import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { describe, it } from 'node:test';
import { sql } from 'drizzle-orm';
import { drizzle as mysqlPosrednik } from 'drizzle-orm/mysql-proxy';
import { drizzle as pgPosrednik } from 'drizzle-orm/pg-proxy';
import { pobierzOperatory, pobierzOperatorySortowania, relacje, równe } from '../src/index.js';
import * as mysql from '../src/mysql.js';
import { utwórzBazęNodeSqlite } from '../src/node-sqlite.js';
import * as pg from '../src/pg.js';
import * as sqlite from '../src/sqlite.js';
import { całkowita, indeks, kluczObcy, tabela, tekst, unikalne, widok } from '../src/sqlite.js';

const autorzy = tabela('autorzy', { id: całkowita('id').kluczGłówny(), imie: tekst('imie', { długość: 20 }).wymagana() });
const ksiazki = tabela(
  'ksiazki',
  { id: całkowita('id').kluczGłówny(), autorId: całkowita('autor_id').wymagana(), tytul: tekst('tytul') },
  (t) => [
    indeks('po_autorze').na(t.autorId).gdzie(sql`1`),
    kluczObcy({ kolumny: [t.autorId], kolumnyObce: [autorzy.id] }).przyKasowaniu('cascade'),
    unikalne('u').na(t.autorId, t.tytul),
  ],
);

function nowaBaza<S extends Record<string, unknown>>(schema?: S) {
  const połączenie = new DatabaseSync(':memory:');
  połączenie.exec(
    "create table autorzy (id integer primary key, imie text not null); create table ksiazki (id integer primary key, autor_id integer not null, tytul text); insert into autorzy values (1, 'Ola'), (2, 'Jan')",
  );
  return utwórzBazęNodeSqlite(połączenie, { schema: schema as S });
}

describe('@polishts/drizzle: operatory i obiekty dialektów', () => {
  it('daje polskie operatory w `pobierzOperatory` i wywołaniach zwrotnych relacji', async () => {
    const operatory = pobierzOperatory();
    assert.ok(operatory.równe === operatory.eq);
    assert.ok(operatory.wśród === operatory.inArray);
    const sortowania = pobierzOperatorySortowania();
    assert.ok(sortowania.malejąco === sortowania.desc);

    const autorzyRelacje = relacje(autorzy, () => ({}));
    const baza = nowaBaza({ autorzy, autorzyRelacje });
    const wiersze = await baza.zapytanie.autorzy.znajdźWiele({
      gdzie: (t, { większeNiż }) => większeNiż(t.id, 0),
      sortuj: (t, { malejąco }) => malejąco(t.id),
    });
    assert.deepEqual(wiersze.map((w) => w.imie), ['Jan', 'Ola']);
    const pierwszy = await baza.query.autorzy.findFirst({ where: (t, { equals, eq }: any) => (equals ?? eq)(t.id, 2) });
    assert.equal(pierwszy?.imie, 'Jan');
  });

  it('daje polskie nazwy `$with`, `$count` i `$cache`', async () => {
    const baza = nowaBaza();
    const a = baza.$wyrażenie('a').jako(baza.wybierz().z(autorzy));
    assert.equal((await baza.zWyrażeniami(a).wybierz().z(a)).length, 2);
    assert.equal(await baza.$zlicz(autorzy), 2);
    let unieważnione: unknown;
    Object.assign(baza, { $cache: { invalidate: async (parametry: unknown) => (unieważnione = parametry) } });
    await baza.$pamięć.unieważnij({ znaczniki: 'autorzy' });
    assert.deepEqual(unieważnione, { tags: 'autorzy' });
  });

  it('daje polskie metody kolumn i pola na kolumnie', () => {
    const t = tabela('t', { a: tekst('a').$typ<'x' | 'y'>().$domyślnaZFunkcji(() => 'x').$przyAktualizacjiFunkcją(() => 'y') });
    assert.equal(t.a.funkcjaDomyślna?.(), 'x');
    assert.equal(t.a.funkcjaPrzyAktualizacji?.(), 'y');
    assert.equal(autorzy.imie.długość, 20);
  });

  it('oddaje konfigurację tabeli i widoku z polskimi polami', () => {
    const konfiguracja = sqlite.pobierzKonfiguracjęTabeli(ksiazki);
    assert.equal(konfiguracja.nazwa, 'ksiazki');
    assert.equal(konfiguracja.indeksy[0]?.konfiguracja.nazwa, 'po_autorze');
    assert.equal(konfiguracja.kluczeObce[0]?.przyKasowaniu, 'cascade');
    assert.ok(konfiguracja.kluczeObce[0]?.odwołanie().tabelaObca === autorzy);
    assert.equal(konfiguracja.ograniczeniaUnikalności[0]?.nazwa, 'u');

    const w = widok('w').jako((qb) => qb.wybierz().z(autorzy));
    const konfiguracjaWidoku = sqlite.pobierzKonfiguracjęWidoku(w);
    assert.equal(konfiguracjaWidoku.nazwa, 'w');
    assert.equal(konfiguracjaWidoku.czyIstniejący, false);
  });

  it('ma polskie nazwy klas dialektu, `naZapytanie` i parametry widoku PostgreSQL', () => {
    assert.ok(autorzy.imie instanceof sqlite.KolumnaTekstowaSQLite);
    const osoby = pg.tabela('osoby', { id: pg.całkowita('id') });
    assert.ok(osoby instanceof pg.TabelaPg);
    const { sql: zapytanie, params } = new pg.DialektPg().naZapytanie(sql`select ${1}`);
    assert.equal(zapytanie, 'select $1');
    assert.deepEqual(params, [1]);

    const w = pg
      .widok('w')
      .zParametrami({ barieraBezpieczeństwa: true, opcjaSprawdzania: 'local' })
      .jako((qb) => qb.wybierz().z(osoby));
    assert.deepEqual(pg.pobierzKonfiguracjęWidoku(w).zParametrami, { securityBarrier: true, checkOption: 'local' });
  });

  it('dodaje polskie nazwy do bazy z replikami', () => {
    const główna = pgPosrednik(async () => ({ rows: [] }));
    const replika = pgPosrednik(async () => ({ rows: [] }));
    const baza = pg.zReplikami(główna, [replika]);
    assert.ok(baza.$główna === główna);
    assert.ok(baza.$repliki?.[0] === replika);
    assert.equal(typeof baza.wybierz, 'function');
    assert.equal(typeof baza.transakcja, 'function');
    const osoby = pg.tabela('osoby', { id: pg.całkowita('id') });
    assert.match(baza.wybierz().z(osoby).doSql().sql, /from "osoby"/);
    assert.match(baza.dodaj(osoby).wartości({ id: 1 }).doSql().sql, /insert into "osoby"/);
  });

  it('przyjmuje polskie podpowiedzi indeksów MySQL', () => {
    const baza = mysqlPosrednik(async () => ({ rows: [] }));
    const osoby = mysql.tabela('osoby', { id: mysql.całkowita('id') }, (t) => [mysql.indeks('po_id').na(t.id)]);
    const zWymuszeniem = baza.wybierz().z(osoby, mysql.podpowiedziIndeksów({ wymuśIndeks: 'po_id' }));
    assert.match(zWymuszeniem.doSql().sql, /force index \(po_id\)/i);
    const inni = mysql.tabela('inni', { id: mysql.całkowita('id') });
    const złączenie = baza.wybierz().z(osoby).dołączLewo(inni, równe(inni.id, osoby.id), mysql.podpowiedziIndeksów({ pomińIndeks: ['po_id'] }));
    assert.match(złączenie.doSql().sql, /ignore index \(po_id\)/i);
  });

  it('nie zmienia identyczności operatorów', () => {
    assert.ok(pobierzOperatory().równe === równe);
  });
});

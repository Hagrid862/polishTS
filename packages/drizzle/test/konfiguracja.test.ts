import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { describe, it } from 'node:test';
import { drizzle as proxyMysql } from 'drizzle-orm/mysql-proxy';
import { drizzle as proxyPg } from 'drizzle-orm/pg-proxy';
import { isDeepStrictEqual } from 'node:util';
import { relacje, równe, sql } from '../src/index.js';
import * as my from '../src/mysql.js';
import { utwórzBazęNodeSqlite } from '../src/node-sqlite.js';
import * as pg from '../src/pg.js';
import { całkowita, tabela, tekst } from '../src/sqlite.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const autorzy = tabela('autorzy', { id: całkowita('id').kluczGłówny({ autoNumeracja: true }), imie: tekst('imie').wymagana().unikalna() });
const ksiazki = tabela('ksiazki', {
  id: całkowita('id').kluczGłówny(),
  autor: całkowita('autor').odwołujeSięDo(() => autorzy.id, { przyKasowaniu: 'cascade' }),
  tytul: tekst('tytul').generowanaZawszeJako(sql`'t'`, { tryb: 'stored' }),
});
const relacjeAutorów = relacje(autorzy, ({ wiele }) => ({ ksiazki: wiele(ksiazki) }));
const relacjeKsiążek = relacje(ksiazki, ({ jeden }) => ({ autorRekord: jeden(autorzy, { pola: [ksiazki.autor], odniesienia: [autorzy.id] }) }));

function baza() {
  const połączenie = new DatabaseSync(':memory:');
  połączenie.exec(`
    create table autorzy (id integer primary key autoincrement, imie text not null unique);
    create table ksiazki (id integer primary key, autor integer references autorzy(id), tytul text generated always as ('t') stored);
  `);
  return utwórzBazęNodeSqlite(połączenie, { schemat: { autorzy, ksiazki, relacjeAutorów, relacjeKsiążek } });
}

describe('@polishts/drizzle: konfiguracja metod po polsku', () => {
  it('konflikty i zapytania relacyjne', async () => {
    const b = baza();
    await b.dodaj(autorzy).wartości({ imie: 'Ola' });
    await b.dodaj(autorzy).wartości({ imie: 'Ola' }).przyKonflikcieNic({ cel: autorzy.imie });
    await b.dodaj(autorzy).wartości({ imie: 'Ola' }).przyKonflikciePopraw({ cel: autorzy.imie, ustaw: { imie: 'Ala' } });
    await b.dodaj(ksiazki).wartości({ autor: 1 });
    const wynik = await b.zapytanie.autorzy.znajdźWiele({
      kolumny: { imie: true },
      dołącz: { ksiazki: { kolumny: { id: true }, sortuj: (k, { desc }) => desc(k.id), ogranicz: 1 } },
      gdzie: (a, { eq }) => eq(a.id, 1),
    });
    potwierdź<Równe<(typeof wynik)[number]['imie'], string>>();
    potwierdź<Równe<(typeof wynik)[number]['ksiazki'], { id: number }[]>>();
    assert.ok(isDeepStrictEqual(wynik, [{ imie: 'Ala', ksiazki: [{ id: 1 }] }]));
    const pierwszy = await b.zapytanie.ksiazki.znajdźPierwszy({ dołącz: { autorRekord: true }, gdzie: równe(ksiazki.id, 1) });
    potwierdź<Równe<NonNullable<typeof pierwszy>['autorRekord'], { id: number; imie: string } | null>>();
    assert.equal(pierwszy!.tytul, 't');
    const angielskie = await b.zapytanie.autorzy.znajdźWiele({ columns: { id: true } });
    potwierdź<Równe<typeof angielskie, { id: number }[]>>();
  });

  it('transakcja z zachowaniem i polskie schemat oraz dziennik', async () => {
    const b = baza();
    const ile = await b.transakcja(async (t) => {
      await t.dodaj(autorzy).wartości({ imie: 'Jan' });
      return (await t.wybierz().z(autorzy)).length;
    }, { zachowanie: 'immediate' });
    potwierdź<Równe<typeof ile, number>>();
    assert.equal(ile, 1);
  });

  it('PostgreSQL i MySQL dostają angielskie klucze', async () => {
    const zapytania: string[] = [];
    const zapisz = async (zapytanie: string) => {
      zapytania.push(zapytanie);
      return { rows: [] };
    };
    const osoby = pg.tabela('osoby', { id: pg.całkowita('id').kluczGłówny(), imie: pg.tekst('imie') });
    const p = proxyPg(zapisz);
    await p.wybierz().z(osoby).zBlokadą('update', { pomińZablokowane: true });
    await p.dodaj(osoby).wartości({ id: 1 }).przyKonflikciePopraw({ cel: osoby.id, ustaw: { imie: 'x' }, gdzieUstaw: równe(osoby.id, 1) });
    assert.match(zapytania[0]!, /for update skip locked/);
    assert.match(zapytania[1]!, /on conflict \("id"\) do update set "imie" = \$2 where/);

    const ludzie = my.tabela('ludzie', { id: my.całkowita('id').kluczGłówny().zAutonumerem(), imie: my.tekst('imie'), kiedy: my.znacznikCzasu('kiedy').domyślnieTeraz().przyAktualizacjiTeraz() });
    const m = proxyMysql(async (z) => ((await zapisz(z)), { rows: z.startsWith("insert") ? [{ insertId: 1, affectedRows: 1 }] : [] }));
    await m.dodaj(ludzie).ignorując().wartości({ imie: 'a' }).przyPowtórzonymKluczuPopraw({ ustaw: { imie: 'b' } });
    await m.wybierz().z(ludzie).gdzie(równe(ludzie.id, 1)).zBlokadą('share', { bezCzekania: true });
    assert.match(zapytania[2]!, /^insert ignore into .* on duplicate key update `imie` = \?$/);
    assert.match(zapytania[3]!, /for share nowait$/);
    const widok = my.widok('w').algorytm('merge').bezpieczeństwoSql('invoker').zOpcjąSprawdzania('local').jako((q) => q.wybierz().z(ludzie));
    assert.equal(my.pobierzKonfiguracjęWidoku(widok).algorithm, 'merge');
    assert.equal((ludzie.id as { autoIncrement?: boolean }).autoIncrement, true);
    assert.equal((ludzie.kiedy as { hasOnUpdateNow?: boolean }).hasOnUpdateNow, true);
  });
});

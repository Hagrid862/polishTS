import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { deklaracje, PLIKI } from '../generuj.js';
import '../src/index.js';
import { CELE as WYGENEROWANE } from '../src/gen-tabele-es.js';

import { TABELE, ZOSTAJE } from '../src/tabele.js';

describe('@polishts/wbudowane', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const skrypt = `
      const { przykład } = await import('./test/przyklad.plts');
      console.log(JSON.stringify(await przykład()));
    `;
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), {
      drogie: ['CHLEB'], suma: '7.70', rozmiar: 4, tylkoTeksty: 'a+b', błąd: 'BrakTowaru/brak: sól',
      json: '[1,2]', matma: 3, pary: [['a', 1]], rok: 2024, długość: 6, liczby: 4,
    });
  });

  it('nadaje polską nazwę każdemu członkowi obejmowanych obiektów wbudowanych', () => {
    const pominięte = new Set(['constructor', 'prototype', 'length', 'name', 'caller', 'arguments']);
    // Aliasy z gen-tabele: polskie nazwy (dodane do prototypów) i angielskie, które dzięki nim są pokryte.
    const wygenerowane = WYGENEROWANE.flatMap(([, napis]) => napis.split(' ').map((para) => para.split(':') as [string, string]));
    const częściowe = Object.values(TABELE).filter((t) => t.częściowa).flatMap((t) => Object.keys(t.aliasy));
    const dodane = new Set([...wygenerowane.map(([polska]) => polska), ...częściowe]);
    const nazwane = new Set(wygenerowane.map(([, angielska]) => angielska));
    const brakujące: string[] = [];
    for (const [nazwa, tabela] of Object.entries(TABELE)) {
      if (tabela.częściowa) continue;
      const obiekt = tabela.obiekt();
      assert.ok(obiekt, nazwa);
      const angielskie = new Set(Object.values(tabela.aliasy));
      const zostaje = new Set(Object.keys(ZOSTAJE[nazwa] ?? {}).flatMap((k) => k.split(' ')));
      for (const członek of Object.getOwnPropertyNames(obiekt)) {
        if (Object.hasOwn(tabela.aliasy, członek) || pominięte.has(członek) || dodane.has(członek)) continue;
        if (!angielskie.has(członek) && !nazwane.has(członek) && !zostaje.has(członek)) brakujące.push(`${nazwa}.${członek}`);
      }
    }
    assert.deepEqual(brakujące, []);
  });

  it('nie dodaje niczego, co widać przy iterowaniu, kopiowaniu lub serializacji', () => {
    const tablica = [1, 2];
    const klucze: string[] = [];
    for (const klucz in tablica) klucze.push(klucz);
    assert.deepEqual(klucze, ['0', '1']);
    assert.deepEqual(Object.keys(new Map()), []);
    assert.equal(JSON.stringify({ tablica, data: {} }), '{"tablica":[1,2],"data":{}}');
    assert.equal(Object.keys(Math).length + Object.keys(Array).length, 0);
    assert.equal(Object.getOwnPropertyNames(Object.prototype).some((n) => /[ąćęłńóśźż]/.test(n)), false);
  });

  it('zapisuje przez właściwości i zachowuje cudze pola o tej samej nazwie', () => {
    const tablica = [1, 2, 3] as any;
    tablica.długość = 1;
    assert.equal(tablica.join(), "1");
    tablica.mapuj = 'moje';
    assert.equal(tablica.mapuj, 'moje');
    assert.equal(typeof tablica.map, 'function');
    assert.equal(typeof ([] as any).mapuj, 'function');

    const błąd: any = new Error('a');
    błąd.komunikat = 'b';
    błąd.przyczyna = 'c';
    assert.equal(błąd.message, 'b');
    assert.equal(błąd.cause, 'c');

    class Własna extends Array<number> {
      // @ts-expect-error Cudze pole o tej samej nazwie, z własnym znaczeniem.
      mapuj = (): string => 'pole';
      override filter(): any { return 'nadpisane'; }
    }
    const własna: any = new Własna();
    assert.equal(własna.mapuj(), 'pole');
    assert.equal(własna.filtruj(), 'nadpisane');
  });

  it('pilnuje aktualności wygenerowanych deklaracji', () => {
    assert.ok(deklaracje(TABELE).includes('mapuj'));
    for (const [plik, treść] of Object.entries(PLIKI)) assert.equal(readFileSync(new URL(`../${plik}`, import.meta.url), 'utf8'), treść, `${plik}: uruchom pnpm generuj`);
  });
});

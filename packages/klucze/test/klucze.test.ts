import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { przełóż, spolszcz, zKluczami } from '../src/index.js';

const TABELA = { nazwa: 'name', wiek: 'age' } as const;

describe('@polishts/klucze', () => {
  it('przekłada klucze, także zagnieżdżone i w tablicach, a angielskie mają pierwszeństwo', () => {
    assert.deepEqual(przełóż({ nazwa: 'a', name: 'b', wiek: 1 }, TABELA), { name: 'b', age: 1 });
    assert.deepEqual(przełóż({ dzieci: [{ nazwa: 'c' }] }, { klucze: { dzieci: 'children' }, wewnątrz: { children: { klucze: TABELA } } }), { children: [{ name: 'c' }] });
    const bezPolskich = { name: 'a' };
    assert.equal(przełóż(bezPolskich, TABELA), bezPolskich);
    class Własna { nazwa = 'x'; }
    const instancja = new Własna();
    assert.equal(przełóż(instancja, TABELA), instancja);
  });

  it('dodaje niewyliczalne polskie pola, także zamrożonym obiektom', () => {
    const wynik = spolszcz({ name: 'a' }, TABELA) as any;
    assert.equal(wynik.nazwa, 'a');
    assert.deepEqual(Object.keys(wynik), ['name']);
    wynik.nazwa = 'b';
    assert.equal(wynik.name, 'b');
    assert.equal((spolszcz(Object.freeze({ name: 'z' }), TABELA) as any).nazwa, 'z');
  });

  it('opakowuje funkcje i klasy', async () => {
    const funkcja = zKluczami(async (opcje: { name?: string }) => ({ name: opcje.name }), { argumenty: [TABELA], wynik: TABELA });
    assert.equal(((await (funkcja as any)({ nazwa: 'a' })) as any).nazwa, 'a');
    class Punkt { constructor(public opcje: { age?: number }) {} static ile = 2; }
    const Polski = zKluczami(Punkt, { argumenty: [TABELA] });
    const punkt = new (Polski as any)({ wiek: 3 });
    assert.equal(punkt.opcje.age, 3);
    assert.ok(punkt instanceof Punkt);
    assert.equal(Polski.ile, 2);
  });
});

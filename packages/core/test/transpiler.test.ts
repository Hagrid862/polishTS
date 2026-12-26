import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { transpile, TranspileError } from '../src/index.js';

describe('transpilator PolishTS', () => {
  it('tłumaczy słowa deklaracji i typy proste', () => {
    const code = transpile('stała wynik: liczba przypisz 42');

    assert.equal(code, 'const wynik: number = 42;');
  });

  it('tłumaczy sterowanie przepływem i operatory logiczne', () => {
    const code = transpile(
      'jeżeli (prawda i nie fałsz) { stała wynik: liczba = 1; } inaczej { stała wynik: liczba = 0; }',
    );

    assert.match(code, /if \(true && !false\)/);
    assert.match(code, /const wynik: number = 1;/);
    assert.match(code, /else/);
    assert.match(code, /const wynik: number = 0;/);
  });

  it('nie tłumaczy słów w napisach i komentarzach', () => {
    const code = transpile(
      '// stała pozostaje komentarzem\nconst tekst = "stała prawda";',
    );

    assert.match(code, /\/\/ stała pozostaje komentarzem/);
    assert.match(code, /"stała prawda"/);
    assert.match(code, /const tekst/);
  });

  it('zachowuje nazwy podobne do słów kluczowych: właściwości, parametry, typy', () => {
    const code = transpile(`type prawda = { nie: string; };
function prawdaTest(prawda: boolean, wartosc: prawda) {
  return wartosc.nie;
}`);
    assert.match(code, /type prawda =/);
    assert.match(code, /function prawdaTest\(prawda: boolean/);
    assert.match(code, /wartosc\.nie/);
  });

  it('tłumaczy operatory, zachowując nazwy w obiektach i importach', () => {
    const code = transpile(`importuj { useState } z "react";
const obiekt = { prawda: 1, nie: 2 };
const wynik = obiekt.prawda i nie fałsz;`);
    assert.match(code, /import \{ useState \} from "react"/);
    assert.match(code, /prawda: 1/);
    assert.match(code, /nie: 2/);
    assert.match(code, /obiekt\.prawda && !false/);
  });

  it('zostawia identyfikatory i oraz z, a tłumaczy je jako operator i słowo modułu', () => {
    const code = transpile(`const i = 1;
const z = "literal";
const sum = i + 2;
const active = prawda i fałsz;
importuj { useState jako stan } z "react";`);
    assert.match(code, /const i = 1/);
    assert.match(code, /const z = "literal"/);
    assert.match(code, /const sum = i \+ 2/);
    assert.match(code, /true && false/);
    assert.match(code, /useState as stan/);
    assert.match(code, /from "react"/);
  });

  it('chroni napisy, szablony, wyrażenia regularne i komentarze', () => {
    const code = transpile('const tekst = "stała \\\" prawda"; // stała\nconst wzorzec = /stała\\/prawda/i;\nconst szablon = `stała ${prawda}`;');
    assert.match(code, /"stała \\\" prawda"/);
    assert.match(code, /\/stała\\\/prawda\/i/);
    assert.ok(code.includes('`stała ${true}`'));
    assert.match(code, /\/\/ stała/);
  });

  it('podaje położenie błędu w polskim źródle mimo wydłużenia tokenów', () => {
    assert.throws(() => transpile('stała wartość: liczba = 1;\njeżeli ('), (error: unknown) => {
      assert.ok(error instanceof TranspileError);
      assert.equal(error.location?.line, 2);
      assert.ok((error.location?.column ?? 0) > 0);
      return true;
    });
  });

  it('tłumaczy tylko całe identyfikatory', () => {
    const code = transpile('const stalaNazwa = 1;');

    assert.match(code, /stalaNazwa/);
    assert.doesNotMatch(code, /constNazwa/);
  });

  it('zwraca od razu wygenerowany kod', () => {
    assert.equal(transpile('stała aktywna przypisz prawda'), 'const aktywna = true;');
  });

  it('zgłasza błąd w źródle z rodzajem i położeniem', () => {
    assert.throws(() => transpile('stała ='), (error: unknown) => {
      assert.ok(error instanceof TranspileError);
      assert.equal(error.kind, 'parse');
      assert.match(error.message, /Nieoczekiwany symbol/);
      assert.equal(error.location?.line, 1);
      assert.ok((error.location?.column ?? 0) > 0);
      assert.ok(error.cause);
      return true;
    });
  });
});

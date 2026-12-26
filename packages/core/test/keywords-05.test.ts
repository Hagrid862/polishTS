import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { DICTIONARY, TYPE_NAMES } from '../src/dictionary.js';
import { parseLanguage } from '../src/language-parser.js';
import { translate } from '../src/translator.js';

const check = (polish: string, typescript: string): void => {
  assert.equal(translate(polish).code, typescript);
  parseLanguage(polish);
};
const unchanged = (code: string): void => assert.equal(translate(code).code, code);

describe('słowa dodane w 0.5', () => {
  test('składowe klas', () => {
    check(
      'klasa A rozszerza B { konstruktor() { nadklasa(); } nadpisuje m() { nadklasa.m(); } pobieracz x() { zwróć 1 } ustawiacz x(v) {} statyczny akcesor y = 1; zadeklaruj z: liczba }',
      'class A extends B { constructor() { super(); } override m() { super.m(); } get x() { return 1 } set x(v) {} static accessor y = 1; declare z: number }',
    );
    check('interfejs I { pobieracz x(): liczba; ustawiacz x(v: liczba) }', 'interface I { get x(): number; set x(v: number) }');
    check('stała o = { pobieracz x() { zwróć 1 } };', 'const o = { get x() { return 1 } };');
  });

  test('pętle, generatory i instrukcje', () => {
    check('dla (stała k w o) {} dla (stała v spośród lista) {}', 'for (const k in o) {} for (const v of lista) {}');
    check('jeżeli ("a" w o) {}', 'if ("a" in o) {}');
    check('funkcja* g() { wydaj 1; wydaj; wydaj* h(); }', 'function* g() { yield 1; yield; yield* h(); }');
    check('używając a = b(); oczekuj używając c = d();', 'using a = b(); await using c = d();');
    check('dla (oczekuj używając x spośród y) {}', 'for (await using x of y) {}');
    check('debuguj;', 'debugger;');
    check('zmienna_funkcyjna q = 1;', 'var q = 1;');
    check('funkcja f() { zwróć nowy.cel }', 'function f() { return new.target }');
  });

  test('moduły i deklaracje', () => {
    check('zadeklaruj globalny { interfejs W { x: liczba } }', 'declare global { interface W { x: number } }');
    check('zadeklaruj moduł "x" {} przestrzeń_nazw N.M {}', 'declare module "x" {} namespace N.M {}');
    check('eksportuj jako przestrzeń_nazw F;', 'export as namespace F;');
    check('stała f = wymagaj("fs"); importuj x = wymagaj("y");', 'const f = require("fs"); import x = require("y");');
    check('importuj j z "./a.json" wraz_z { type: "json" };', 'import j from "./a.json" with { type: "json" };');
    check('importuj odroczony * jako q z "q";', 'import defer * as q from "q";');
  });

  test('typy', () => {
    check('funkcja f(x: dowolny): x jest ciąg {}', 'function f(x: any): x is string {}');
    check('funkcja f(x: dowolny): zapewnia x jest liczba {}', 'function f(x: any): asserts x is number {}');
    check('typ E<T> = T rozszerza (wywnioskuj U)[] ? U : nigdy;', 'type E<T> = T extends (infer U)[] ? U : never;');
    check('zadeklaruj stała s: unikalny symbol; typ V<w T, wyjściowy U> = T;', 'declare const s: unique symbol; type V<in T, out U> = T;');
    check('typ U<S> = wbudowany;', 'type U<S> = intrinsic;');
  });

  test('wbudowane typy generyczne', () => {
    for (const [polish, typescript] of Object.entries(TYPE_NAMES)) {
      check(`typ X = ${polish}<A>;`, `type X = ${typescript}<A>;`);
    }
    check('interfejs I rozszerza Pomiń<A, "x"> {} klasa C implementuj Częściowy<A> {}', 'interface I extends Omit<A, "x"> {} class C implements Partial<A> {}');
    check('asynchroniczna funkcja f(): Obietnica<Tablica<liczba>> {}', 'async function f(): Promise<Array<number>> {}');
  });

  test('nazwa typu wbudowanego zadeklarowana w pliku albo bez argumentów zostaje', () => {
    unchanged('import { Rekord } from "x"; const a: Rekord<A> = y;');
    unchanged('type Parametry<T> = T; const p: Parametry<A> = q;');
    unchanged('const p: Parametry = q; const r: Tablica.Wpis<A> = s;');
    unchanged('function f<Wybrane>(x: Wybrane<A>) {}');
    unchanged('const a = new Tablica<A>(); Rekord<A>(1);');
  });

  test('nie rusza TypeScriptu, w którym nowe słowa są nazwami', () => {
    unchanged('const w = 1; w(w + w); const x = { w, jest: 1 }; x.jest = w;');
    unchanged('jest.fn(); expect(jest).toBe(1); moduł.exports = 1; cel = 2; globalny.x = 1;');
    unchanged('const moduł = 1; moduł = { a: 1 }; let debuguj = () => 1; debuguj();');
    unchanged('const nadklasa = a; nadklasa(); nadklasa.b; const wymagaj = c; wymagaj("x");');
    unchanged('type A = typeof jest; let pobieracz = 1, ustawiacz = 2; wydaj = 3;');
    unchanged('import { przestrzeń_nazw } from "x"; class K extends przestrzeń_nazw {}');
  });

  test('żadne słowo nie powtarza się w obu słownikach', () => {
    assert.deepEqual(Object.keys(TYPE_NAMES).filter((word) => word in DICTIONARY), []);
  });
});

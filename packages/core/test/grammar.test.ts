import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { translate } from '../src/translator.js';
import { DICTIONARY, transpile } from '../src/index.js';

/** Each pair is Polish input and the exact translation; layout is never touched. */
function cases(pairs: Array<[string, string]>): void {
  for (const [source, expected] of pairs) assert.equal(translate(source, { jsx: true }).code, expected, source);
}

describe('words are translated by grammatical position', () => {
  it('keeps member names', () => {
    cases([
      ['stała o = { jeżeli: 1, zwróć() {}, nowy: 2 }', 'const o = { jeżeli: 1, zwróć() {}, nowy: 2 }'],
      ['o.jeżeli; o?.zwróć; o pytajnik_kropka nowy', 'o.jeżeli; o?.zwróć; o ?. nowy'],
      ['klasa A { nowy() {} klasa = 1; z: ciąg; f() { zwróć ten.z } }', 'class A { nowy() {} klasa = 1; z: string; f() { return this.z } }'],
      // In a type literal `nowy()` is a construct signature, as `new()` is in TypeScript.
      ['typ T = { prawda: prawda; nowy(): nic; mniejsze: liczba }', 'type T = { prawda: true; new(): void; mniejsze: number }'],
      ['eksportuj { a jako domyślny } z "./b"', 'export { a as domyślny } from "./b"'],
      ['x = <div nie="1" z={prawda}>i z nie {nie x} prawda</div>', 'x = <div nie="1" z={true}>i z nie {! x} prawda</div>'],
    ]);
  });

  it('keeps binding names and what refers to them', () => {
    cases([
      ['stała i = 1; stała z = i i 2;', 'const i = 1; const z = i && 2;'],
      ['stała nie = 1; x = nie - 1; f(nie)', 'const nie = 1; x = nie - 1; f(nie)'],
      ['stała przypisz przypisz 1; f(przypisz)', 'const przypisz = 1; f(przypisz)'],
      ['funkcja zwróć(x) {} zwróć(1)', 'function zwróć(x) {} zwróć(1)'],
      ['funkcja f(prawda: logiczna) { zwróć prawda }\nb = prawda', 'function f(prawda: boolean) { return prawda }\nb = true'],
      ['typ liczba = 1; stała x: liczba = 1', 'type liczba = 1; const x: liczba = 1'],
      ['stała liczba = 1; stała x: liczba = liczba', 'const liczba = 1; const x: number = liczba'],
      ['zwróć = 1; typ = 2\ntyp\nFoo', 'zwróć = 1; typ = 2\ntyp\nFoo'],
    ]);
  });

  it('preserves dictionary names across independently written TypeScript patterns', () => {
    for (const name of Object.keys(DICTIONARY)) {
      if (name === 'var') continue; // reserved in TypeScript
      for (const source of [
        `function f(${name}) { return ${name}; }`,
        `let ${name} = 0; ${name}++; ${name} && f(); ${name} || g(); ${name} ?? h();`,
        `function f(){ if (ok) { var { x: ${name} } = o; } return ${name}; }`,
        `function f(){ for (var ${name} of xs) {} return ${name}; }`,
        `const C = class ${name} { static get x(){ return ${name} } };`,
        `const f = function ${name}(){ return ${name} };`,
      ]) assert.equal(translate(source).code, source);
    }
  });

  it('limits bindings to the applicable value or type scope', () => {
    cases([
      ['stała funkcja = f; funkcja<liczba>()', 'const funkcja = f; funkcja<number>()'],
      ['stała nie = tag; nie`tekst`', 'const nie = tag; nie`tekst`'],
      ['stała f = (przerwij) => { przerwij(); }', 'const f = (przerwij) => { przerwij(); }'],
      ['stała f = (oczekuj) => oczekuj!.id', 'const f = (oczekuj) => oczekuj!.id'],
      ['zmienna przypisz!: liczba', 'let przypisz!: number'],
      ['stała eksportuj = 1; eksportuj * 2', 'const eksportuj = 1; eksportuj * 2'],
      ['funkcja f(przypisz){ zwróć przypisz != pustka }', 'function f(przypisz){ return przypisz != null }'],
      ['stała razy_równa = {}; stała a = x\n i razy_równa.b', 'const razy_równa = {}; const a = x\n && razy_równa.b'],
      ['typ klucze = {x: liczba}; typ K = klucze["x"]', 'type klucze = {x: number}; type K = klucze["x"]'],
      ['importuj * jako importuj z "x"', 'import * as importuj from "x"'],
      ['stała przerwij = x; przerwij\n  .f()', 'const przerwij = x; przerwij\n  .f()'],
      ['klasa klasa {} klasa C rozszerza klasa implementuj T {}', 'class klasa {} class C extends klasa implements T {}'],
      ['funkcja f(ten) { zwróć ten; }', 'function f(ten) { return ten; }'],
      ['funkcja f(ten, x) { zwróć ten; }', 'function f(ten, x) { return ten; }'],
      ['funkcja f(this, x) { zwróć ten; }', 'function f(this, x) { return this; }'],
      ['function f(klucze: unknown): klucze is string { return true; }', 'function f(klucze: unknown): klucze is string { return true; }'],
      ['function f(modyfikator: unknown): modyfikator is Record<string, unknown> { return true; }', 'function f(modyfikator: unknown): modyfikator is Record<string, unknown> { return true; }'],
      ['function f(rodzaj: any): rodzaj is Foo { return rodzaj; }', 'function f(rodzaj: any): rodzaj is Foo { return rodzaj; }'],
      ['import { kontynuuj } from "x"; kontynuuj<A>().to();', 'import { kontynuuj } from "x"; kontynuuj<A>().to();'],
      ['const przypisz = f; beforeEach(() => {})\n\nprzypisz.on("a", 1)', 'const przypisz = f; beforeEach(() => {})\n\nprzypisz.on("a", 1)'],
      ['const modulo_równa = f\nmodulo_równa.code = "x"', 'const modulo_równa = f\nmodulo_równa.code = "x"'],
      ['declare class funkcja {}\nexport default funkcja;', 'declare class funkcja {}\nexport default funkcja;'],
      ['type klucze = 1; type A<T> = klucze extends T ? unknown : 1;', 'type klucze = 1; type A<T> = klucze extends T ? unknown : 1;'],
      ['const s = `${funkcja(this.a)}`; function funkcja(a) {}', 'const s = `${funkcja(this.a)}`; function funkcja(a) {}'],
      ['typ T = rodzaj nieokreślony;', 'type T = typeof undefined;'],
      ['funkcja f(ten: T) { zwróć ten; }', 'function f(this: T) { return this; }'],
      ['funkcja f(prawda) {} prawda && f()', 'function f(prawda) {} true && f()'],
      ['funkcja f() { { var [prawda] = xs; } zwróć prawda; } f(prawda)', 'function f() { { var [prawda] = xs; } return prawda; } f(true)'],
      ['stała C = klasa prawda { x = prawda }; f(prawda)', 'const C = class prawda { x = prawda }; f(true)'],
      ['typ A<T> = T rozszerza infer liczba ? liczba : liczba', 'type A<T> = T extends infer liczba ? liczba : number'],
      ['typ B<T> = T rozszerza (x: infer ciąg) => nic ? ciąg : ciąg', 'type B<T> = T extends (x: infer ciąg) => void ? ciąg : string'],
    ]);
  });

  it('keeps escaped CRLF and the rest of a quoted string intact', () => {
    for (const quote of ["'", '"']) {
      const literal = `${quote}a\\\r\n prawda zwróć${quote}`;
      assert.equal(translate(`stała s = ${literal}; f(prawda)`).code, `const s = ${literal}; f(true)`);
    }
  });

  it('understands types', () => {
    cases([
      ['typ F = Box<<T>() => T rozszerza X ? prawda : fałsz>', 'type F = Box<<T>() => T extends X ? true : false>'],
      ['f<<T>(x: liczba) => T>(); a << b; a <<= 1', 'f<<T>(x: number) => T>(); a << b; a <<= 1'],
      ['typ A = ciąg | liczba[]', 'type A = string | number[]'],
      ['typ F = <T rozszerza obiekt>(a: T) => T', 'type F = <T extends object>(a: T) => T'],
      ['a = [1] jako stała spełnia R', 'a = [1] as const satisfies R'],
      ['typ C<T> = T rozszerza infer U rozszerza ciąg ? U : nigdy', 'type C<T> = T extends infer U extends string ? U : never'],
      ['typ M<T> = { modyfikator [K in klucze T]?: T[K] }', 'type M<T> = { readonly [K in keyof T]?: T[K] }'],
      ['stała m = nowy Map<ciąg, Set<liczba>>()', 'const m = new Map<string, Set<number>>()'],
      ['f<liczba>(1); a mniejsze b; a < b', 'f<number>(1); a < b; a < b'],
    ]);
  });

  it('understands statements and expressions', () => {
    cases([
      ['etykieta: dopóki (prawda) przerwij etykieta', 'etykieta: while (true) break etykieta'],
      ['a = x ? (y) : z => pustka', 'a = x ? (y) : z => null'],
      ['a = [nowy Foo(), usuń b[0], rodzaj x równa "a", oczekuj f()]', 'a = [new Foo(), delete b[0], typeof x === "a", await f()]'],
      ['f(asynchroniczna funkcja () {}, asynchroniczna (a) => oczekuj a)', 'f(async function () {}, async (a) => await a)'],
      ['domyślny_eksport klasa A {}', 'export default class A {}'],
      ['a = b przypisz\n  c i\n  d', 'a = b =\n  c &&\n  d'],
    ]);
  });

  it('leaves names that Object.prototype also has', () => {
    assert.equal(transpile('f(toString, constructor, valueOf);'), 'f(toString, constructor, valueOf);');
  });

  it('never throws and keeps offsets aligned on broken input', () => {
    for (const source of ['jeżeli (', '`${', '<a', '{{{', 'f(async (a = '.repeat(30), '(a = '.repeat(40), 'typ A = <']) {
      const { code, sourceOffsets } = translate(source);
      assert.equal(sourceOffsets.length, code.length + 1);
      assert.equal(sourceOffsets.at(-1), source.length);
    }
  });
});

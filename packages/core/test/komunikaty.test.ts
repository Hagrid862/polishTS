import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { transpile, TranspileError } from '../src/index.js';
import { KODY_BŁĘDÓW, popolsku } from '../src/komunikaty.js';

type Konstruktor = (miejsce: { line: number; column: number; index: number }, szczegóły: object) => { reasonCode: string; syntaxPlugin?: string };

/**
 * `reasonCode` każdego błędu, który zainstalowany `@babel/parser` może zgłosić
 * przy wtyczkach włączanych przez PolishTS.
 */
function kodyBabela(): Set<string> {
  const require = createRequire(import.meta.url);
  const źródło = readFileSync(require.resolve('@babel/parser'), 'utf8');
  // Parser nie eksportuje tabel błędów, więc dopisujemy je do eksportów. Kody
  // czytamy z gotowych błędów, bo część różni się pisownią od kluczy tabel.
  const moduł = { exports: {} as { tabele: Array<Record<string, Konstruktor>> } };
  new Function('exports', 'module', 'require', `${źródło}\n;exports.tabele = [Errors, JsxErrors, TSErrors];`)(moduł.exports, moduł, require);
  const błędy = moduł.exports.tabele.flatMap((tabela) => Object.values(tabela))
    .map((utwórz) => utwórz({ line: 1, column: 0, index: 0 }, {}));
  // `pipelineOperator` i `functionBind` nie są włączone, więc ich błędy nie wystąpią.
  const włączone = [undefined, 'typescript', 'jsx'];
  return new Set(błędy.filter((błąd) => włączone.includes(błąd.syntaxPlugin)).map((błąd) => błąd.reasonCode));
}

const komunikat = (źródło: string): string => {
  try {
    transpile(źródło);
  } catch (error) {
    assert.ok(error instanceof TranspileError);
    return error.message;
  }
  throw new Error(`brak błędu: ${źródło}`);
};

describe('błędy składni', () => {
  it('mają polski tekst dla każdego kodu zainstalowanego parsera', () => {
    const kody = kodyBabela();
    assert.ok(kody.size > 200, `podejrzanie mało kodów: ${kody.size}`);
    assert.deepEqual([...kody].filter((kod) => !KODY_BŁĘDÓW.includes(kod)), []);
    assert.deepEqual(KODY_BŁĘDÓW.filter((kod) => !kody.has(kod)), [], 'tłumaczenia kodów, których parser nie ma');
  });

  it('są zgłaszane po polsku z fragmentami oryginału', () => {
    assert.equal(komunikat('stała a przypisz 1; stała a przypisz 2;'), "Nazwa 'a' jest już zadeklarowana.");
    assert.equal(komunikat('funkcja f(a b) {}'), 'Nieoczekiwany symbol, oczekiwano ",".');
    assert.equal(komunikat('zwróć 1'), '`zwróć` poza funkcją.');
    assert.equal(komunikat('stała a'), 'Deklaracja `stała` wymaga wartości początkowej.');
    assert.equal(komunikat('używając a'), 'Deklaracja `używając` wymaga wartości początkowej.');
    assert.equal(komunikat('importuj { "a" } z "b"'), 'Napis "a" nie może być nazwą importu. Dodaj `jako nazwa`.');
    assert.equal(komunikat('klasa A { zadeklaruj pobieracz x() }'), '`zadeklaruj` nie może stać przed pobieraczem.');
    assert.equal(komunikat('interfejs I { pobieracz x<T>(): liczba }'), 'Akcesor nie może mieć parametrów typu.');
    // Babel 7 nie zgłasza tego błędu; Babel 8 już tak.
    assert.equal(popolsku('UnexpectedToken', "Unexpected token `>`. Did you mean `&gt;` or `{'>'}`?"), "Nieoczekiwany znak `>` w treści JSX. Może chodziło o `&gt;` albo `{'>'}`?");
    assert.equal(popolsku('CośNowego', 'New thing.'), 'Błąd składni: New thing.');
  });
});

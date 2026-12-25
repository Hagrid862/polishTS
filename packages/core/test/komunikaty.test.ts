import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { transpile, TranspileError } from '../src/index.js';
import { KODY_BŁĘDÓW, popolsku } from '../src/komunikaty.js';

/** Every `reasonCode` the bundled parser defines for the grammar PolishTS uses. */
function kodyBabela(): string[] {
  const source = readFileSync(createRequire(import.meta.url).resolve('@babel/parser'), 'utf8');
  const blocks = [...source.matchAll(/(?:(?:var|const) (?:ModuleErrors|StandardErrors|StrictModeErrors) = \{|const (?:JsxErrors|TSErrors) = ParseErrorEnum`\w+`\(\{)\r?\n([\s\S]*?)\r?\n\}\)?;/g)];
  assert.equal(blocks.length, 5);
  return blocks.flatMap((block) => [...block[1]!.matchAll(/^ {2}([A-Za-z0-9]+):/gm)].map((m) => m[1]!));
}

// Proposals that PolishTS does not enable, so their messages cannot appear.
const WYŁĄCZONE = /^(?:InvalidRecordProperty|Record|Tuple|UnexpectedArgumentPlaceholder|UnexpectedAwaitAfterPipelineBody|ImportReflectionHasAssertion|ImportReflectionNotBinding|SourcePhaseImportRequiresDefault|InvalidCoverDiscardElement|UnexpectedVoid|VoidPattern|UnexpectedUsingDeclaration|ObsoleteAwaitStar|ModuleExportNameHasLoneSurrogate|ExportBindingIsString|ExportDefaultFromAsIdentifier)/;

describe('syntax errors', () => {
  it('have a Polish text for every code of the bundled parser', () => {
    const brakujące = kodyBabela().filter((kod) => !WYŁĄCZONE.test(kod) && !KODY_BŁĘDÓW.includes(kod));
    assert.deepEqual(brakujące, []);
  });

  it('are reported in Polish with the parts of the original', () => {
    const komunikat = (źródło: string): string => {
      try {
        transpile(źródło);
      } catch (error) {
        assert.ok(error instanceof TranspileError);
        return error.message;
      }
      throw new Error('brak błędu');
    };
    assert.equal(komunikat('stała a przypisz 1; stała a przypisz 2;'), "Nazwa 'a' jest już zadeklarowana.");
    assert.equal(komunikat('funkcja f(a b) {}'), 'Nieoczekiwany symbol, oczekiwano ",".');
    assert.equal(komunikat('zwróć 1'), '`zwróć` poza funkcją.');
    assert.equal(komunikat('stała a'), 'Deklaracja `stała` wymaga wartości początkowej.');
    assert.equal(popolsku('CośNowego', 'New thing.'), 'Błąd składni: New thing.');
  });
});

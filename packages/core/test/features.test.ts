import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { describe, it } from 'node:test';
import { originalPositionFor, TraceMap } from '@jridgewell/trace-mapping';
import { transpile, transpileWithMap, watchProject } from '../src/index.js';

describe('template interpolations', () => {
  it('translates code inside ${} and keeps the text', () => {
    assert.equal(transpile('stała a przypisz `prawda i ${x i prawda} stała`'), 'const a = `prawda i ${x && true} stała`;');
  });
  it('handles nesting and object braces', () => {
    assert.equal(
      transpile('stała a przypisz `1${f({ k: `2${prawda}` })}3`'),
      'const a = `1${f({\n  k: `2${true}`\n})}3`;',
    );
  });
});

describe('new words', () => {
  it('translates new, delete, null and switch', () => {
    assert.equal(transpile('stała a przypisz nowy Map()'), 'const a = new Map();');
    assert.equal(transpile('usuń a.b;'), 'delete a.b;');
    assert.equal(transpile('stała a przypisz pustka'), 'const a = null;');
    assert.match(transpile('przełącz (a) { przypadku 1: przerwij; }'), /switch \(a\)/);
  });
  it('keeps the same words when they are names', () => {
    assert.equal(transpile('a.usuń(1); b.nowy(); stała nowy przypisz 1; f(nowy);'), 'a.usuń(1);\nb.nowy();\nconst nowy = 1;\nf(nowy);');
  });
});

describe('source maps', () => {
  it('counts all JavaScript line terminators in diagnostics and mappings', () => {
    for (const eol of ['\n', '\r\n', '\r', '\u2028', '\u2029']) {
      const first = 'stała x = 1;' + eol;
      assert.throws(() => transpile(first + 'stała a = ;'), { location: { line: 2, column: 11 } });
      const { map } = transpileWithMap(first + 'rzuć nowy Error("x")');
      const pos = originalPositionFor(new TraceMap(map as never), { line: 2, column: 0 });
      assert.deepEqual([pos.line, pos.column], [2, 0]);
    }
  });

  it('points generated code at the Polish source', () => {
    const source = 'stała a przypisz 1\n\n\n  rzuć nowy Error("x")';
    const { code, map } = transpileWithMap(source, { filename: 'a.plts' });
    const lines = code.split('\n');
    const line = lines.findIndex((l) => l.includes('throw')) + 1;
    const found = originalPositionFor(new TraceMap(map as never), { line, column: lines[line - 1]!.indexOf('throw') });
    assert.deepEqual([found.source, found.line, found.column], ['a.plts', 4, 2]);
  });
});

describe('watch mode', () => {
  it('does not retrigger itself when the whole project is watched', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-watch-'));
    writeFileSync(path.join(dir, 'a.plts'), 'stała a przypisz 1');
    writeFileSync(path.join(dir, 'polishts.config.json'), '{"include":["."]}');
    let runs = 0;
    const stop = watchProject(dir, () => { runs++; });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // The first translation, plus at most the events still queued from the setup above.
      assert.ok(runs <= 2, `${runs} runs without an edit`);
    } finally {
      stop();
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('translates again after a change', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-watch-'));
    mkdirSync(path.join(dir, 'src'));
    writeFileSync(path.join(dir, 'src', 'a.plts'), 'stała a przypisz 1');
    let runs = 0;
    const stop = watchProject(dir, () => { runs++; });
    try {
      await new Promise((resolve) => setTimeout(resolve, 200));
      writeFileSync(path.join(dir, 'src', 'a.plts'), 'stała a przypisz 2');
      for (let i = 0; i < 50 && !readFileSync(path.join(dir, 'pltsxGenerated/src/a.ts'), 'utf8').includes('2'); i++) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.match(readFileSync(path.join(dir, 'pltsxGenerated/src/a.ts'), 'utf8'), /= 2/);
      assert.ok(runs >= 2);
    } finally {
      stop();
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('values and type imports', () => {
  it('translates booleans after keys and in ternaries', () => {
    assert.equal(transpile('stała a przypisz c ? prawda : fałsz;'), 'const a = c ? true : false;');
    assert.equal(transpile('stała a przypisz c ? 1 : prawda;'), 'const a = c ? 1 : true;');
    assert.equal(transpile('f({ b: fałsz, prawda: nieokreślony });'), 'f({\n  b: false,\n  prawda: undefined\n});');
  });
  it('translates inline type imports', () => {
    assert.equal(transpile('importuj { a, typ B } z "x";'), 'import { a, type B } from "x";');
    assert.equal(transpile('f(x, typ);'), 'f(x, typ);');
  });
});

describe('numbers, default exports and JSX operands', () => {
  it('treats numbers as values', () => {
    assert.equal(transpile('stała y = 2 i b;'), 'const y = 2 && b;');
    assert.equal(transpile('stała y = a równa 0x1F i 1_000n;'), 'const y = a === 0x1F && 1_000n;');
    assert.match(transpile('funkcja f() { jeżeli (x) zwróć pustka\n zwróć 1 }'), /return null;\n\s+return 1;/);
  });
  it('translates `eksportuj domyślny`', () => {
    assert.match(transpile('eksportuj domyślny funkcja f() {}'), /^export default function f/);
  });
  it('accepts an element after `i`, and keeps a variable called i', () => {
    assert.equal(transpile('stała x = a i <b/>;', { jsx: true }), 'const x = a && <b />;');
    assert.equal(transpile('funkcja f(i) { zwróć i < 5; }'), 'function f(i) {\n  return i < 5;\n}');
  });
});

describe('multi-line module clauses', () => {
  it('translates `z` after a clause spread over lines', () => {
    assert.match(transpile('importuj {\n  a,\n  b\n} z "x";'), /from "x"/);
    assert.match(transpile('eksportuj {\n  a\n} z "x";'), /from "x"/);
    assert.match(transpile('importuj * jako y\n  z "x";'), /from "x"/);
    assert.equal(transpile('stała z przypisz 1;\nf(z, "x");'), 'const z = 1;\nf(z, "x");');
  });
});

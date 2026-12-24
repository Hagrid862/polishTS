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

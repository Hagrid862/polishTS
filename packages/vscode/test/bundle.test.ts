// Ładuje spakowane rozszerzenie z atrapą modułu `vscode` (atrapa-vscode.cjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

test('spakowane rozszerzenie daje diagnostykę, dymki, uzupełnianie i definicje', () => {
  execFileSync(process.execPath, [path.join(root, 'scripts/build.mjs')], { stdio: 'pipe' });
  const directory = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'plts-bundle-')));
  const text = 'funkcja powitaj(a: ciąg): ciąg { zwróć a; }\nstała b: liczba = powitaj("x");\n';
  fs.writeFileSync(path.join(directory, 'a.plts'), text);
  fs.copyFileSync(path.join(root, 'test/atrapa-vscode.cjs'), path.join(directory, 'stub.cjs'));
  // Kopia poza repozytorium dowodzi, że pakiet nie potrzebuje node_modules.
  fs.cpSync(path.join(root, 'dist/extension'), path.join(directory, 'extension'), { recursive: true });
  const result = JSON.parse(
    execFileSync(process.execPath, [path.join(directory, 'stub.cjs'), path.join(directory, 'extension/lib/extension.cjs'), path.join(directory, 'a.plts'), text], { encoding: 'utf8' }),
  );
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.diagnostics, [['Typu „string” nie można przypisać do typu „number”.', [1, 6, 1, 7]]]);
  assert.match(result.hover, /function powitaj\(a: string\): string/);
  assert.ok(result.completions.includes('powitaj'));
  assert.deepEqual(result.definition, [[0, 8, 0, 15]]);
});

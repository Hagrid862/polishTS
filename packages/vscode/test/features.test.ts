import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { Workspace, completionKind, projectDirectory } from '../src/features.js';

function fixture(files: Record<string, string>): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'plts-vscode-')));
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), text);
  }
  return root;
}

test('znajduje najbliższy tsconfig w obszarze roboczym', () => {
  const root = fixture({ 'pkg/tsconfig.json': '{}', 'pkg/src/a.plts': '', 'b.plts': '' });
  assert.equal(projectDirectory(path.join(root, 'pkg/src/a.plts'), root), path.join(root, 'pkg'));
  assert.equal(projectDirectory(path.join(root, 'b.plts'), root), root);
});

test('przekazuje niezapisaną treść i widzi nowe pliki po odświeżeniu', () => {
  const root = fixture({ 'tsconfig.json': '{"compilerOptions":{"strict":true,"types":[]}}', 'a.plts': 'stała a: liczba = 1;\n' });
  const workspace = new Workspace();
  const file = path.join(root, 'a.plts');
  const project = workspace.projectFor(file, root);
  assert.deepEqual(project.diagnostics(file), []);
  workspace.setFile(file, 'stała a: liczba = "a";\n');
  assert.equal(project.diagnostics(file)[0]!.code, 2322);
  workspace.closeFile(file);
  fs.writeFileSync(path.join(root, 'b.plts'), 'stała b: liczba = "b";\n');
  workspace.refresh();
  assert.equal(project.diagnostics().length, 1);
  workspace.dispose();
});

test('przelicza rodzaje podpowiedzi', () => {
  assert.equal(completionKind('polish-keyword'), 'Keyword');
  assert.equal(completionKind('property'), 'Field');
  assert.equal(completionKind('something new'), 'Text');
});

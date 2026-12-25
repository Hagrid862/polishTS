// Loads the bundled extension with a stand-in for the `vscode` module.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

const STUB = `
const Module = require('node:module');
const path = require('node:path');
const [bundle, file, text] = process.argv.slice(2);
const providers = {}, diagnostics = new Map(), errors = [];
const noop = () => ({ dispose() {} });
class Range { constructor(a, b, c, d) { this.at = [a, b, c, d]; } }
const offsetAt = (p) => text.split('\\n').slice(0, p.line).join('\\n').length + (p.line ? 1 : 0) + p.character;
const positionAt = (o) => { const l = text.slice(0, o).split('\\n'); return { line: l.length - 1, character: l.at(-1).length }; };
const document = { languageId: 'plts', uri: { scheme: 'file', fsPath: file }, isDirty: false, getText: () => text, offsetAt, positionAt };
const vscode = {
  Range,
  DiagnosticSeverity: {}, CompletionItemKind: new Proxy({}, { get: (_, k) => k }),
  Diagnostic: class { constructor(range, message) { this.range = range; this.message = message; } },
  Hover: class { constructor(content, range) { this.content = content; this.range = range; } },
  MarkdownString: class { value = ''; appendCodeblock(v) { this.value += v; return this; } appendMarkdown(v) { this.value += v; return this; } },
  CompletionItem: class { constructor(label, kind) { this.label = label; this.kind = kind; } },
  Location: class { constructor(uri, range) { this.uri = uri; this.range = range; } },
  Uri: { file: (f) => ({ fsPath: f }) },
  window: { createOutputChannel: () => ({ appendLine: (l) => errors.push(l), dispose() {} }) },
  workspace: {
    textDocuments: [document], getWorkspaceFolder: () => ({ uri: { fsPath: path.dirname(file) } }),
    createFileSystemWatcher: () => ({ onDidCreate: noop, onDidDelete: noop, onDidChange: noop, dispose() {} }),
    onDidOpenTextDocument: noop, onDidChangeTextDocument: noop, onDidCloseTextDocument: noop,
  },
  languages: {
    createDiagnosticCollection: () => ({ set: (uri, list) => diagnostics.set(uri.fsPath, list), delete() {}, dispose() {} }),
    registerHoverProvider: (_, p) => ((providers.hover = p), noop()),
    registerCompletionItemProvider: (_, p) => ((providers.completion = p), noop()),
    registerDefinitionProvider: (_, p) => ((providers.definition = p), noop()),
  },
};
const load = Module._load;
Module._load = function (request, ...rest) { return request === 'vscode' ? vscode : load.call(this, request, ...rest); };
const context = { subscriptions: [] };
require(bundle).activate(context);
setTimeout(() => {
  const position = positionAt(text.lastIndexOf('powitaj') + 2);
  console.log(JSON.stringify({
    diagnostics: diagnostics.get(file).map((d) => [d.message, d.range.at]),
    hover: providers.hover.provideHover(document, position).content.value,
    completions: providers.completion.provideCompletionItems(document, position).map((i) => i.label),
    definition: providers.definition.provideDefinition(document, position).map((l) => l.range.at),
    errors,
  }));
  context.subscriptions.forEach((s) => s.dispose());
}, 600);
`;

test('the bundled extension provides diagnostics, hover, completion and definition', () => {
  execFileSync(process.execPath, [path.join(root, 'scripts/build.mjs')], { stdio: 'pipe' });
  const directory = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'plts-bundle-')));
  const text = 'funkcja powitaj(a: ciąg): ciąg { zwróć a; }\nstała b: liczba = powitaj("x");\n';
  fs.writeFileSync(path.join(directory, 'a.plts'), text);
  fs.writeFileSync(path.join(directory, 'stub.cjs'), STUB);
  // A copy outside the repository proves the bundle needs no node_modules.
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

// Uruchamia spakowane rozszerzenie z atrapą modułu `vscode` i wypisuje wynik jako JSON.
const Module = require('node:module');
const path = require('node:path');
const [bundle, file, text] = process.argv.slice(2);
const providers = {}, diagnostics = new Map(), errors = [];
const noop = () => ({ dispose() {} });
class Range { constructor(a, b, c, d) { this.at = [a, b, c, d]; } }
const offsetAt = (p) => text.split('\n').slice(0, p.line).join('\n').length + (p.line ? 1 : 0) + p.character;
const positionAt = (o) => { const l = text.slice(0, o).split('\n'); return { line: l.length - 1, character: l.at(-1).length }; };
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

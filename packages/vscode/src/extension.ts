import * as vscode from 'vscode';
import type { PltsDiagnostic, Location, PltsProject } from '@polishts/check';
import { przetłumaczBłąd } from '@polishts/core';
import { Workspace, completionKind } from './features.js';

const LANGUAGES = ['plts', 'pltsx'];
const SEVERITY = {
  error: vscode.DiagnosticSeverity.Error,
  warning: vscode.DiagnosticSeverity.Warning,
  suggestion: vscode.DiagnosticSeverity.Hint,
  message: vscode.DiagnosticSeverity.Information,
};

const isPolish = (document: vscode.TextDocument): boolean => LANGUAGES.includes(document.languageId) && document.uri.scheme === 'file';
/** Niezapisane zmiany w tych plikach wpływają na typy widziane przez polskie pliki. */
const isRelevant = (document: vscode.TextDocument): boolean =>
  document.uri.scheme === 'file' && (isPolish(document) || /^(typescript|javascript)(react)?$/.test(document.languageId));

export function activate(context: vscode.ExtensionContext): void {
  const workspace = new Workspace();
  const collection = vscode.languages.createDiagnosticCollection('polishts');
  const output = vscode.window.createOutputChannel('PolishTS');
  let timer: NodeJS.Timeout | undefined;

  const projectFor = (document: vscode.TextDocument): PltsProject => {
    if (document.isDirty) workspace.setFile(document.uri.fsPath, document.getText());
    return workspace.projectFor(document.uri.fsPath, vscode.workspace.getWorkspaceFolder(document.uri)?.uri.fsPath);
  };
  const guard = <T>(fallback: T, action: () => T): T => {
    try {
      return action();
    } catch (error) {
      const polish = przetłumaczBłąd(error) as Error;
      output.appendLine(`Błąd wewnętrzny rozszerzenia: ${polish.stack ?? String(polish)}`);
      return fallback;
    }
  };
  const range = (location: Location): vscode.Range => {
    // VS Code trzyma separatory wierszy z Unicode w środku wiersza, więc wolimy przesunięcia z edytora.
    const document = vscode.workspace.textDocuments.find((doc) => doc.uri.fsPath === location.file);
    if (document) {
      const start = document.positionAt(location.start);
      const end = document.positionAt(location.start + location.length);
      return new vscode.Range(start.line, start.character, end.line, end.character);
    }
    return new vscode.Range(location.line - 1, location.column - 1, location.endLine - 1, location.endColumn - 1);
  };
  const toDiagnostic = (item: PltsDiagnostic): vscode.Diagnostic => {
    const diagnostic = new vscode.Diagnostic(item.location ? range(item.location) : new vscode.Range(0, 0, 0, 0), item.message, SEVERITY[item.category]);
    diagnostic.source = 'polishts';
    if (item.code !== undefined) diagnostic.code = item.code;
    return diagnostic;
  };

  // Sprawdzane są tylko otwarte dokumenty; cały projekt sprawdza `pltsc`.
  const validate = (): void => {
    for (const document of vscode.workspace.textDocuments) {
      if (!isPolish(document)) continue;
      guard(undefined, () => collection.set(document.uri, projectFor(document).diagnostics(document.uri.fsPath).map(toDiagnostic)));
    }
  };
  const schedule = (): void => {
    clearTimeout(timer);
    timer = setTimeout(validate, 250);
  };

  const selector = LANGUAGES.map((language) => ({ language, scheme: 'file' }));
  const watcher = vscode.workspace.createFileSystemWatcher('**/*.{plts,pltsx,ts,tsx,json}');
  const reload = (): void => {
    guard(undefined, () => workspace.refresh());
    schedule();
  };

  context.subscriptions.push(
    collection,
    output,
    watcher,
    watcher.onDidCreate(reload),
    watcher.onDidDelete(reload),
    watcher.onDidChange((uri) => (uri.fsPath.endsWith('.json') ? reload() : schedule())),
    vscode.workspace.onDidOpenTextDocument(schedule),
    vscode.workspace.onDidChangeTextDocument(({ document }) => {
      if (!isRelevant(document)) return;
      workspace.setFile(document.uri.fsPath, document.getText());
      schedule();
    }),
    vscode.workspace.onDidCloseTextDocument((document) => {
      if (!isRelevant(document)) return;
      workspace.closeFile(document.uri.fsPath);
      collection.delete(document.uri);
      schedule();
    }),
    vscode.languages.registerHoverProvider(selector, {
      provideHover: (document, position) =>
        guard(undefined, () => {
          const hover = projectFor(document).hover(document.uri.fsPath, document.offsetAt(position));
          if (!hover) return undefined;
          const content = new vscode.MarkdownString().appendCodeblock(hover.text, 'typescript');
          if (hover.documentation) content.appendMarkdown(hover.documentation);
          return new vscode.Hover(content, range(hover.location));
        }),
    }),
    vscode.languages.registerCompletionItemProvider(
      selector,
      {
        provideCompletionItems: (document, position) =>
          guard([], () => {
            const result = projectFor(document).completions(document.uri.fsPath, document.offsetAt(position));
            const replace = new vscode.Range(document.positionAt(result.start), document.positionAt(result.start + result.length));
            return result.items.map((entry) => {
              const item = new vscode.CompletionItem(entry.label, vscode.CompletionItemKind[completionKind(entry.kind)]);
              item.sortText = entry.sortText;
              item.range = replace;
              if (entry.detail) item.detail = entry.detail;
              // `?.name` i `["a-b"]` zastępują też kropkę, a to wymaga innego zakresu.
              if (entry.insertText && !/^[?.[]/.test(entry.insertText)) item.insertText = entry.insertText;
              return item;
            });
          }),
      },
      '.',
      '"',
      "'",
      '/',
    ),
    vscode.languages.registerDefinitionProvider(selector, {
      provideDefinition: (document, position) =>
        guard([], () =>
          projectFor(document)
            .definition(document.uri.fsPath, document.offsetAt(position))
            .map((location) => new vscode.Location(vscode.Uri.file(location.file), range(location))),
        ),
    }),
    { dispose: () => { clearTimeout(timer); workspace.dispose(); } },
  );
  schedule();
}

export function deactivate(): void {}

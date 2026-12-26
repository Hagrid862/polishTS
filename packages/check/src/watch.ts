import * as fs from 'node:fs';
import * as path from 'node:path';
import type { PltsProject, PolishDiagnostic } from './project.js';

/** Zgłasza wynik od razu i po każdej zmianie w katalogu projektu. Zwraca funkcję kończącą. */
export function watch(project: PltsProject, onResult: (result: PolishDiagnostic[] | Error) => void): () => void {
  let timer: NodeJS.Timeout | undefined;
  const run = (): void => {
    try {
      project.refresh();
      onResult(project.diagnostics());
    } catch (error) {
      onResult(error as Error);
    }
  };
  const watcher = fs.watch(project.directory, { recursive: true }, (_event, name) => {
    if (name && name.split(path.sep).some((part) => part === 'node_modules' || part === '.git')) return;
    if (name && !/\.(?:pltsx?|[cm]?[tj]sx?|json)$/i.test(name)) return;
    clearTimeout(timer);
    timer = setTimeout(run, 100);
  });
  run();
  return () => {
    clearTimeout(timer);
    watcher.close();
  };
}

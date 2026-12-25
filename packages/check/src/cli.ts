#!/usr/bin/env node
import * as path from 'node:path';
import { parseArgs } from 'node:util';
import { isPolishFile, przetłumaczKomunikat } from '@polishts/core';
import { createProject, type PltsDiagnostic } from './project.js';
import { formatDiagnostic } from './frame.js';
import { watch } from './watch.js';

const HELP = `pltsc - sprawdzanie typów plików .plts i .pltsx

Użycie: pltsc [opcje] [pliki...]

  -p, --project <ścieżka>  katalog projektu lub plik tsconfig (domyślnie bieżący katalog)
  -w, --watch              sprawdzaj ponownie po każdej zmianie
      --locale <kod>       język komunikatów TypeScript (domyślnie pl; en przywraca angielski)
      --noEmit             ignorowane: pltsc nigdy niczego nie zapisuje
  -h, --help               ta pomoc
`;

function report(diagnostics: PltsDiagnostic[]): number {
  const color = Boolean(process.stdout.isTTY) && !process.env['NO_COLOR'];
  for (const diagnostic of diagnostics) console.log(`${formatDiagnostic(diagnostic, { color })}\n`);
  return diagnostics.filter((d) => d.category === 'error').length;
}

function main(): void {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      project: { type: 'string', short: 'p' },
      watch: { type: 'boolean', short: 'w' },
      locale: { type: 'string' },
      noEmit: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) {
    process.stdout.write(HELP);
    return;
  }
  const project = createProject({
    locale: values.locale,
    ...(values.project ? { project: values.project } : {}),
    ...(positionals.length ? { files: positionals.map((file) => path.resolve(file)) } : {}),
  });
  const summary = (errors: number): string => {
    const count = project.files().filter(isPolishFile).length;
    return `Błędy: ${errors}. Sprawdzone pliki PolishTS: ${count}.`;
  };

  if (values.watch) {
    watch(project, (result) => {
      if (process.stdout.isTTY) process.stdout.write('\x1bc');
      if (result instanceof Error) console.error(`pltsc: ${przetłumaczKomunikat(result.message)}`);
      else console.log(summary(report(result)));
      console.log('Czekam na zmiany...');
    });
    return;
  }
  const errors = report(project.diagnostics());
  console.log(summary(errors));
  process.exitCode = errors > 0 ? 1 : 0;
}

try {
  main();
} catch (error) {
  console.error(`pltsc: ${przetłumaczKomunikat((error as Error).message)}`);
  process.exitCode = 2;
}

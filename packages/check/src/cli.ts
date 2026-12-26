#!/usr/bin/env node
import * as path from 'node:path';
import { parseArgs } from 'node:util';
import { isPolishFile, przetłumaczKomunikat } from '@polishts/core';
import { createProject, type PltsDiagnostic } from './project.js';
import { formatDiagnostic } from './frame.js';
import { watch } from './watch.js';

/** Polskie nazwy flag; angielskie nadal działają. */
const FLAGI = {
  '--pomoc': '--help',
  '--projekt': '--project',
  '--obserwuj': '--watch',
  '--język': '--locale',
  '--bez-zapisu': '--noEmit',
} as const;

/** Zamienia polską flagę na angielską, także w postaci `--flaga=wartość`. */
function angielskaFlaga(argument: string): string {
  const [flaga = '', ...wartość] = argument.split('=');
  return Object.hasOwn(FLAGI, flaga) ? [FLAGI[flaga as keyof typeof FLAGI], ...wartość].join('=') : argument;
}

/** Komunikaty `parseArgs` wymieniają angielskie flagi; pokazujemy polskie. */
function zPolskimiFlagami(komunikat: string): string {
  return Object.entries(FLAGI)
    .reduce((tekst, [polska, angielska]) => tekst.replace(new RegExp(`${angielska}(?![\\p{L}-])`, 'gu'), polska), komunikat)
    .replaceAll('<value>', '<wartość>');
}

const HELP = `pltsc - sprawdzanie typów plików .plts i .pltsx

Użycie: pltsc [opcje] [pliki...]

  -p, --projekt <ścieżka>  katalog projektu lub plik tsconfig (domyślnie bieżący katalog)
  -w, --obserwuj           sprawdzaj ponownie po każdej zmianie
      --język <kod>        język komunikatów TypeScript (domyślnie pl; en przywraca angielski)
      --bez-zapisu         ignorowane: pltsc nigdy niczego nie zapisuje
  -h, --pomoc              ta pomoc
`;

function report(diagnostics: PltsDiagnostic[]): number {
  const color = Boolean(process.stdout.isTTY) && !process.env['NO_COLOR'];
  for (const diagnostic of diagnostics) console.log(`${formatDiagnostic(diagnostic, { color })}\n`);
  return diagnostics.filter((d) => d.category === 'error').length;
}

function main(): void {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2).map(angielskaFlaga),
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
  const { code, message } = error as NodeJS.ErrnoException;
  const komunikat = przetłumaczKomunikat(message);
  console.error(`pltsc: ${code?.startsWith('ERR_PARSE_ARGS') ? zPolskimiFlagami(komunikat) : komunikat}`);
  process.exitCode = 2;
}

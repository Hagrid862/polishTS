#!/usr/bin/env node
import * as fs from 'node:fs';
import * as path from 'node:path';
import { transpile, TranspileError } from './index.js';
import { translateProject, watchProject } from './project.js';
import { przetłumaczKomunikat } from './bledy.js';

/** Polskie nazwy flag; angielskie nadal działają. `--tsx` to nazwa formatu i zostaje bez zmian. */
const FLAGI = {
  '--pomoc': '--help',
  '--wyjście': '--out',
  '--wypisz': '--print',
  '--projekt': '--project',
  '--obserwuj': '--watch',
  '-w': '--watch',
  '--wejście-standardowe': '--stdin',
} as const;

/** Angielska postać flagi; każdy inny argument wraca bez zmian. */
const angielskaFlaga = (argument: string): string =>
  Object.hasOwn(FLAGI, argument) ? FLAGI[argument as keyof typeof FLAGI] : argument;

function showHelp(): void {
  console.log(`
PolishTS — tłumacz (plts)

Użycie:
  plts <wejście> [wyjście]
  plts <wejście> --wyjście <wyjście>
  plts <wejście> --wypisz
  plts <wejście.pltsx> [wyjście.tsx]
  plts <wejście> --tsx [--wyjście wyjście.tsx]
  plts --projekt [--obserwuj]
  plts --wejście-standardowe

Opcje:
  --wejście-standardowe  czytaj ze standardowego wejścia
  --wyjście <ścieżka>    zapisz pod podaną ścieżką (domyślnie nazwa wejścia w bieżącym katalogu)
  --wypisz               wypisz kod na standardowe wyjście zamiast do pliku
  --tsx                  parsuj jako TSX i zachowaj JSX
  --projekt              przetłumacz wszystkie pliki .plts/.pltsx projektu do ./pltsxGenerated
  -w, --obserwuj         z --projekt: tłumacz ponownie po każdej zmianie
  -h, --pomoc            ta pomoc

Przykłady:
  plts program.plts                zapisuje program.ts w bieżącym katalogu
  plts program.plts wynik.ts       zapisuje wynik.ts w bieżącym katalogu
  plts program.plts --wyjście wynik.ts
  plts program.plts --wypisz
  plts Aplikacja.pltsx --wyjście Aplikacja.tsx
  plts Aplikacja.plts --tsx --wyjście Aplikacja.tsx
  plts --projekt                   tłumaczy projekt do ./pltsxGenerated
  plts program.plts dist/wynik.ts  zapisuje dist/wynik.ts
  plts --wejście-standardowe < program.plts
`);
}

function formatError(error: unknown): string {
  if (error instanceof TranspileError) {
    return error.location
      ? `${error.message} (wiersz ${error.location.line}, kolumna ${error.location.column})`
      : error.message;
  }
  const e = error as NodeJS.ErrnoException;
  if (e?.code === 'ENOENT') return `nie znaleziono pliku: ${e.path ?? 'podana ścieżka'}`;
  if (e?.code === 'EACCES' || e?.code === 'EPERM' || e?.code === 'EISDIR') return `brak dostępu do pliku: ${e.path ?? 'podana ścieżka'}`;
  return e?.message ? przetłumaczKomunikat(e.message) : 'operacja się nie powiodła';
}

function fail(error: unknown): void {
  console.error(`Błąd: ${formatError(error)}`);
  process.exitCode = 1;
}

function main(): void {
  const podane = process.argv.slice(2);
  const args = podane.map(angielskaFlaga);
  const watchMode = args.includes('--watch');
  if (watchMode && !args.includes('--project')) {
    console.error('Błąd: --obserwuj działa tylko z --projekt');
    process.exitCode = 1;
    return;
  }
  if (args.includes('--help') || args.includes('-h')) {
    showHelp();
    return;
  }

  const stdinMode = args.includes('--stdin');
  const printMode = args.includes('--print');
  const tsxMode = args.includes('--tsx');
  const projectMode = args.includes('--project');
  let outputOption: string | undefined;
  const positional: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === '--stdin' || arg === '--print' || arg === '--tsx' || arg === '--project' || arg === '--watch') continue;
    if (arg === '--out') {
      const value = podane[++i];
      if (!value || value.startsWith('--')) {
        console.error('Błąd: --wyjście wymaga ścieżki wyjściowej');
        process.exitCode = 1;
        return;
      }
      if (outputOption !== undefined) {
        console.error('Błąd: --wyjście można podać tylko raz');
        process.exitCode = 1;
        return;
      }
      outputOption = value;
      continue;
    }
    if (arg.startsWith('-')) {
      console.error(`Błąd: nieznana opcja: ${arg}`);
      process.exitCode = 1;
      return;
    }
    positional.push(arg);
  }

  if (projectMode && (stdinMode || printMode || tsxMode || outputOption || positional.length > 0)) {
    console.error('Błąd: --projekt nie łączy się z plikiem, --wejście-standardowe, --wypisz, --tsx ani --wyjście');
    process.exitCode = 1;
    return;
  }

  if (projectMode && watchMode) {
    try {
      watchProject(process.cwd(), (outcome) => {
        if (outcome instanceof Error) console.error(`Błąd: ${formatError(outcome)}`);
        else console.log(`Przetłumaczono projekt: pliki PolishTS: ${outcome.sourceFiles}`);
      });
    } catch (error) {
      fail(error);
    }
    return;
  }

  if (projectMode) {
    try {
      const result = translateProject();
      const outputPath = path.relative(process.cwd(), result.outputDirectory) || '.';
      console.log(`Przetłumaczono projekt: pliki PolishTS: ${result.sourceFiles}, skopiowane: ${result.copiedFiles} -> ${outputPath}`);
    } catch (error) {
      fail(error);
    }
    return;
  }

  if (stdinMode && (positional.length || outputOption || printMode)) {
    console.error('Błąd: --wejście-standardowe nie łączy się z plikiem wejściowym, --wyjście ani --wypisz');
    process.exitCode = 1;
    return;
  }
  if (printMode && (outputOption || positional.length > 1)) {
    console.error('Błąd: --wypisz nie łączy się ze ścieżką wyjściową');
    process.exitCode = 1;
    return;
  }

  if (stdinMode) {
    let input = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk: string) => { input += chunk; });
    process.stdin.on('error', fail);
    process.stdin.on('end', () => {
      try {
        process.stdout.write(`${transpile(input, { jsx: tsxMode })}\n`);
      } catch (error) {
        fail(error);
      }
    });
    return;
  }

  const inputFile = positional[0];
  if (!inputFile) {
    console.error('Błąd: brak pliku wejściowego (--wejście-standardowe czyta standardowe wejście)');
    process.exitCode = 1;
    return;
  }

  try {
    const inputPath = path.resolve(inputFile);
    const source = fs.readFileSync(inputPath, 'utf8');
    const useTsx = tsxMode || path.extname(inputFile).toLowerCase() === '.pltsx';
    const output = transpile(source, { jsx: useTsx });
    const defaultOutputName = `${path.basename(inputFile, path.extname(inputFile))}.${useTsx ? 'tsx' : 'ts'}`;
    const legacyOutput = positional[1];
    if (legacyOutput && outputOption) {
      console.error('Błąd: ścieżkę wyjściową podaj pozycyjnie albo przez --wyjście, nie dwa razy');
      process.exitCode = 1;
      return;
    }
    if (positional.length > 2) {
      console.error('Błąd: za dużo argumentów');
      process.exitCode = 1;
      return;
    }
    if (printMode) {
      process.stdout.write(`${output}\n`);
      return;
    }
    const outputPath = path.resolve(outputOption ?? legacyOutput ?? defaultOutputName);
    if (fs.existsSync(outputPath)) {
      const [from, to] = [fs.statSync(inputPath), fs.statSync(outputPath)];
      if (from.dev === to.dev && from.ino === to.ino) {
        console.error('Błąd: wynik nadpisałby plik wejściowy; wybierz inną ścieżkę przez --wyjście');
        process.exitCode = 1;
        return;
      }
    }
    fs.writeFileSync(outputPath, output, 'utf8');
    console.log(`Przetłumaczono: ${inputFile} -> ${outputPath}`);
  } catch (error) {
    fail(error);
  }
}

main();

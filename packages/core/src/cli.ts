#!/usr/bin/env node
import * as fs from 'node:fs';
import * as path from 'node:path';
import { transpile, TranspileError } from './index.js';
import { translateProject, watchProject } from './project.js';
import { przetłumaczKomunikat } from './bledy.js';

function showHelp(): void {
  console.log(`
PolishTS — translator (plts)

Użycie:
  plts <wejście> [wyjście]
  plts <wejście> --out <wyjście>
  plts <wejście> --print
  plts <wejście.pltsx> [wyjście.tsx]
  plts <wejście> --tsx [--out wyjście.tsx]
  plts --project [--watch]
  plts --stdin

Opcje:
  --stdin    czytaj ze standardowego wejścia
  --out      zapisz pod podaną ścieżką (domyślnie nazwa wejścia w bieżącym katalogu)
  --print    wypisz kod na standardowe wyjście zamiast do pliku
  --tsx      parsuj jako TSX i zachowaj JSX
  --project  przetłumacz wszystkie pliki .plts/.pltsx projektu do ./pltsxGenerated
  --watch    z --project: tłumacz ponownie po każdej zmianie
  --help     ta pomoc

Przykłady:
  plts program.plts          zapisuje program.ts w bieżącym katalogu
  plts program.plts out.ts   zapisuje out.ts w bieżącym katalogu
  plts program.plts --out out.ts
  plts program.plts --print
  plts App.pltsx --out App.tsx
  plts App.plts --tsx --out App.tsx
  plts --project              tłumaczy projekt do ./pltsxGenerated
  plts program.plts dist/out.ts  zapisuje dist/out.ts
  plts --stdin < program.plts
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
  const args = process.argv.slice(2);
  const watchMode = args.includes('--watch');
  if (watchMode && !args.includes('--project')) {
    console.error('Błąd: --watch działa tylko z --project');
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
      const value = args[++i];
      if (!value || value.startsWith('--')) {
        console.error('Błąd: --out wymaga ścieżki wyjściowej');
        process.exitCode = 1;
        return;
      }
      if (outputOption !== undefined) {
        console.error('Błąd: --out można podać tylko raz');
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
    console.error('Błąd: --project nie łączy się z plikiem, --stdin, --print, --tsx ani --out');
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
    console.error('Błąd: --stdin nie łączy się z plikiem wejściowym, --out ani --print');
    process.exitCode = 1;
    return;
  }
  if (printMode && (outputOption || positional.length > 1)) {
    console.error('Błąd: --print nie łączy się ze ścieżką wyjściową');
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
    console.error('Błąd: brak pliku wejściowego (--stdin czyta standardowe wejście)');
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
      console.error('Błąd: ścieżkę wyjściową podaj pozycyjnie albo przez --out, nie dwa razy');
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
        console.error('Błąd: wynik nadpisałby plik wejściowy; wybierz inną ścieżkę przez --out');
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

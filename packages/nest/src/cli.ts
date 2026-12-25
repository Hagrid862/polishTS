#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { compile, withInlineMap } from './compile.js';
import { przetłumaczKomunikat } from '@polishts/core';

const HELP = `Użycie:
  pltsnest [opcje node] <plik.plts> [argumenty]   uruchom aplikację
  pltsnest buduj <źródło> <wyjście>                skompiluj .plts do .js`;

function files(entry: string, skip: string): string[] {
  if (!statSync(entry).isDirectory()) return entry.endsWith('.plts') ? [entry] : [];
  return readdirSync(entry)
    .filter((name) => name !== 'node_modules' && !name.startsWith('.'))
    .map((name) => path.join(entry, name))
    .filter((child) => path.resolve(child) !== skip)
    .flatMap((child) => files(child, skip));
}

function build(input: string, output: string): void {
  const root = statSync(input).isDirectory() ? input : path.dirname(input);
  const found = files(input, path.resolve(output));
  if (!found.length) throw new Error(`Brak plików .plts w ${input}`);
  for (const file of found) {
    const target = path.join(output, path.relative(root, file)).replace(/\.plts$/, '.js');
    mkdirSync(path.dirname(target), { recursive: true });
    const sourceName = path.relative(path.dirname(target), file).split(path.sep).join('/');
    writeFileSync(target, withInlineMap(compile(readFileSync(file, 'utf8'), path.resolve(file), { rewriteImports: true, sourceName })));
  }
}

const args = process.argv.slice(2);
if (!args.length || args[0] === '--help') {
  console.log(HELP);
  process.exit(args.length ? 0 : 1);
}
if (args[0] === 'buduj') {
  const [, input, output] = args;
  if (!input || !output) {
    console.error(HELP);
    process.exit(1);
  }
  try {
    build(input, output);
  } catch (error) {
    console.error(przetłumaczKomunikat((error as Error).message));
    process.exit(1);
  }
} else {
  const register = new URL('./register.js', import.meta.url).href;
  const child = spawn(process.execPath, ['--import', register, ...args], { stdio: 'inherit' });
  for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => child.kill(signal));
  child.on('exit', (code, signal) => {
    process.exitCode = code ?? (signal ? 1 : 0);
  });
}

#!/usr/bin/env node
import { spawn } from 'node:child_process';

/** Polskie nazwy flag; angielskie nadal działają. */
const FLAGI = {
  '--pomoc': '--help',
  '-h': '--help',
  '--obserwuj': '--watch',
  '-w': '--watch',
} as const;

const podane = process.argv.slice(2);
// Flagi tłumaczymy tylko przed uruchamianym plikiem: dalsze argumenty należą do programu.
const plik = podane.findIndex((argument) => argument === '--' || (!argument.startsWith('-') && /\.(?:pltsx?|[cm]?[jt]sx?)$/i.test(argument)));
const koniec = plik < 0 ? podane.length : plik;
const args = podane.map((argument, i) => (i < koniec && Object.hasOwn(FLAGI, argument) ? FLAGI[argument as keyof typeof FLAGI] : argument));

if (!args.length || args[0] === '--help') {
  console.log('Użycie: pltsn [opcje node] <plik.plts> [argumenty]\n\n  pltsn serwer.plts\n  pltsn --obserwuj serwer.plts\n\n  -w, --obserwuj  uruchamiaj ponownie po każdej zmianie\n  -h, --pomoc     ta pomoc');
  process.exit(args.length ? 0 : 1);
}
const register = new URL('./register.js', import.meta.url).href;
const child = spawn(process.execPath, ['--import', register, ...args], { stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => child.kill(signal));
child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});

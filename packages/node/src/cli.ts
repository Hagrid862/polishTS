#!/usr/bin/env node
import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
if (!args.length || args[0] === '--help') {
  console.log('Użycie: pltsn [opcje node] <plik.plts> [argumenty]\n\n  pltsn serwer.plts\n  pltsn --watch serwer.plts');
  process.exit(args.length ? 0 : 1);
}
const register = new URL('./register.js', import.meta.url).href;
const child = spawn(process.execPath, ['--import', register, ...args], { stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => child.kill(signal));
child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});

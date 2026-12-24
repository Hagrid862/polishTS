// Like ../../scripts/typecheck-examples.mjs, but with the decorator flags Nest needs and support for imports between .plts files.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { transpile } = await import('@polishts/core');
const tsc = createRequire(import.meta.url).resolve('typescript/bin/tsc');
const generated = [];
try {
  for (const file of readdirSync('test')) {
    if (!file.endsWith('.plts')) continue;
    const out = `test/__typecheck__${file.slice(0, -5)}.ts`;
    const code = transpile(readFileSync(`test/${file}`, 'utf8'));
    writeFileSync(out, code.replace(/(["'])\.\/([^"']+)\.plts\1/g, '$1./__typecheck__$2.js$1'));
    generated.push(out);
  }
  execFileSync(process.execPath, [tsc, '--noEmit', '--strict', '--target', 'es2022', '--module', 'nodenext', '--moduleResolution', 'nodenext', '--experimentalDecorators', '--emitDecoratorMetadata', '--types', 'node', '--skipLibCheck', ...generated], { stdio: 'inherit' });
} finally {
  for (const file of generated) rmSync(file, { force: true });
}

// Run from a package directory: translate test/*.plts(x) and type-check the result with tsc --strict.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const { transpile } = await import(new URL('../packages/core/dist/index.js', import.meta.url));
const tsc = path.join(path.dirname(createRequire(path.resolve('package.json')).resolve('typescript/package.json')), 'bin/tsc');
const generated = [];
try {
  for (const file of existsSync('test') ? readdirSync('test') : []) {
    const match = file.match(/^(.+)\.plts(x?)$/);
    if (!match) continue;
    const out = `test/__typecheck__${match[1]}.ts${match[2]}`;
    writeFileSync(out, transpile(readFileSync(`test/${file}`, 'utf8'), { jsx: Boolean(match[2]) }));
    generated.push(out);
  }
  if (generated.length) {
    execFileSync(process.execPath, [tsc, '--noEmit', '--strict', '--target', 'es2022', '--module', 'nodenext', '--moduleResolution', 'nodenext', '--jsx', 'react-jsx', '--types', 'node', '--skipLibCheck', ...generated], { stdio: 'inherit' });
  }
} finally {
  for (const file of generated) rmSync(file, { force: true });
}

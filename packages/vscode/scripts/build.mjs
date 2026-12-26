// Składa dist/extension/ (samodzielne rozszerzenie), a z flagą --vsix pakuje je.
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { writeGrammars } from './grammar.mjs';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'dist/extension');
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'lib'), { recursive: true });

await build({
  entryPoints: [join(root, 'src/extension.ts')],
  outfile: join(out, 'lib/extension.cjs'),
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node20',
  external: ['vscode'],
  minify: true,
  logLevel: 'warning',
});

// Dołączony TypeScript szuka plików lib.*.d.ts obok siebie.
const typescript = dirname(require.resolve('typescript'));
for (const file of readdirSync(typescript)) {
  if (/^lib.*\.d\.ts$/.test(file)) copyFileSync(join(typescript, file), join(out, 'lib', file));
}

writeGrammars(join(root, 'syntaxes'));
for (const item of ['syntaxes', 'snippets', 'language-configuration.json', 'README.md']) {
  cpSync(join(root, item), join(out, item), { recursive: true });
}
const license = join(root, '../../LICENSE');
if (existsSync(license)) copyFileSync(license, join(out, 'LICENSE'));

// vsce nie przyjmuje nazw paczek z zakresem, więc rozszerzenie dostaje własny manifest.
const source = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const manifest = {
  name: 'polishts',
  publisher: 'polishts',
  displayName: 'PolishTS',
  description: source.description,
  version: source.version,
  license: source.license,
  repository: source.repository,
  engines: { vscode: source.engines.vscode },
  categories: ['Programming Languages'],
  main: './lib/extension.cjs',
  contributes: source.contributes,
  capabilities: { untrustedWorkspaces: { supported: 'limited', description: 'Czyta tsconfig.json i pliki projektu; nie uruchamia kodu projektu.' }, virtualWorkspaces: false },
};
writeFileSync(join(out, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);

if (process.argv.includes('--vsix')) {
  const vsce = join(dirname(require.resolve('@vscode/vsce/package.json')), 'vsce');
  execFileSync(process.execPath, [vsce, 'package', '--no-dependencies', '--skip-license', '--out', join(root, 'polishts.vsix')], { cwd: out, stdio: 'inherit' });
}

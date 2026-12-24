import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';
import { compile, withInlineMap } from './compile.js';

process.setSourceMapsEnabled(true);

registerHooks({
  load(url, context, nextLoad) {
    if (!url.startsWith('file:') || !new URL(url).pathname.endsWith('.plts')) return nextLoad(url, context);
    const filename = fileURLToPath(url);
    const source = withInlineMap(compile(readFileSync(filename, 'utf8'), filename));
    return { format: 'module', shortCircuit: true, source };
  },
});

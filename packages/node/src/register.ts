import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';
import { isPolishFile, przetłumaczBłąd } from '@polishts/core';
import { compile } from './compile.js';

process.setSourceMapsEnabled(true);

// Działa, zanim Node wypisze nieobsłużony błąd, i nie zmienia tego, czy proces go przeżyje.
process.on('uncaughtExceptionMonitor', (błąd) => {
  przetłumaczBłąd(błąd);
});

registerHooks({
  load(url, context, nextLoad) {
    if (!url.startsWith('file:') || !isPolishFile(url)) return nextLoad(url, context);
    const filename = fileURLToPath(url);
    const { code, map } = compile(readFileSync(filename, 'utf8'), filename);
    const inline = Buffer.from(map).toString('base64');
    return { format: 'module', shortCircuit: true, source: `${code}\n//# sourceMappingURL=data:application/json;base64,${inline}` };
  },
});

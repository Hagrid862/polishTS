import assert from 'node:assert/strict';
import { readFile, readdir, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { build, createServer } from 'vite';
import { polishts } from '../dist/vite.js';

// Pożyczone z zależności deweloperskich rdzenia.
const { TraceMap, originalPositionFor } = createRequire(new URL('../../core/package.json', import.meta.url))('@jridgewell/trace-mapping');
const root = fileURLToPath(new URL('./aplikacja', import.meta.url));
const outDir = fileURLToPath(new URL('./aplikacja/dist', import.meta.url));
const config = { root, configFile: false as const, logLevel: 'silent' as const, plugins: [polishts()] };

describe('@polishts/react/vite', () => {
  after(() => rm(outDir, { recursive: true, force: true }));

  it('buduje aplikację, która importuje .pltsx i .plts', async () => {
    await build({ ...config, build: { outDir, sourcemap: true, minify: false } });
    const files = await readdir(`${outDir}/assets`);
    const js = await readFile(`${outDir}/assets/${files.find((file) => file.endsWith('.js'))}`, 'utf8');
    assert.match(js, /Witaj w aplikacji/);
    assert.doesNotMatch(js, /jsxDEV|importuj|zwróć/);
    const map = JSON.parse(await readFile(`${outDir}/assets/${files.find((file) => file.endsWith('.js.map'))}`, 'utf8'));
    const index = map.sources.findIndex((source: string) => source.endsWith('App.pltsx'));
    assert.match(map.sourcesContent[index], /eksportuj funkcja App/);
  });

  it('serwuje moduły z serwera deweloperskiego z mapami źródeł na polski tekst', async () => {
    delete process.env.NODE_ENV; // ustawione na "production" przez budowanie wyżej
    const server = await createServer({ ...config, server: { port: 0, watch: null } });
    try {
      await server.listen();
      const url = server.resolvedUrls!.local[0]!;
      // Wejściowy HTML pyta bez `?import`.
      const main = await fetch(`${url}main.pltsx`);
      assert.match(main.headers.get('content-type')!, /javascript/);
      assert.match(await main.text(), /\/App\.pltsx\?import/);

      const result = (await server.transformRequest('/App.pltsx'))!;
      assert.match(result.code, /jsxDEV/);
      assert.doesNotMatch(result.code, /eksportuj|zwróć/);
      const source = await readFile(`${root}/App.pltsx`, 'utf8');
      const line = source.split('\n').findIndex((text) => text.includes('Witaj w aplikacji')) + 1;
      const lines = result.code.split('\n');
      const generated = lines.findIndex((text) => text.includes('Witaj w aplikacji'));
      const position = originalPositionFor(new TraceMap(result.map), { line: generated + 1, column: lines[generated]!.indexOf('"Witaj') });
      assert.equal(position.line, line);

      const raw = await fetch(`${url}App.pltsx?raw&import`);
      assert.match(await raw.text(), /export default "/);
    } finally {
      // Vite zawiesza się, jeśli zamknąć go przed końcem pierwszej optymalizacji zależności.
      await server.waitForRequestsIdle();
      await server.close();
    }
  });
});

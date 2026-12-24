import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createServer, type AddressInfo } from 'node:net';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { DICTIONARY } from '@polishts/core';
import * as serwer from '@polishts/next/serwer';

const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1', NODE_ENV: 'production' as const };

/**
 * A throwaway copy of the fixture. It has to stay inside the package so `next` and `@polishts/next` resolve.
 * Turbopack needs a `.jsx` boundary for client components; webpack takes `'use client'` in `.pltsx` directly.
 */
function przygotuj(bundler: string): string {
  const projekt = fileURLToPath(new URL(`./.kopia-${bundler}/`, import.meta.url));
  rmSync(projekt, { recursive: true, force: true });
  cpSync(fileURLToPath(new URL('./fixture/', import.meta.url)), projekt, { recursive: true, filter: (plik) => path.basename(plik) !== '.next' });
  if (bundler === 'webpack') {
    const strona = path.join(projekt, 'app/page.pltsx');
    writeFileSync(strona, readFileSync(strona, 'utf8').replace('./licznik/Granica', './licznik/Licznik'));
    rmSync(path.join(projekt, 'app/licznik/Granica.jsx'));
  }
  return projekt;
}

async function wolnyPort(): Promise<number> {
  const gniazdo = createServer().listen(0);
  await once(gniazdo, 'listening');
  const { port } = gniazdo.address() as AddressInfo;
  gniazdo.close();
  return port;
}

async function poczekaj(adres: string): Promise<void> {
  for (let próba = 0; próba < 150; próba++) {
    if (await fetch(adres).then((o) => o.ok, () => false)) return;
    await new Promise((dalej) => setTimeout(dalej, 200));
  }
  throw new Error(`Serwer nie odpowiada: ${adres}`);
}

/** All the JavaScript sent to the browser. */
function kodKliencki(projekt: string): string {
  const katalog = path.join(projekt, '.next/static');
  return readdirSync(katalog, { recursive: true, encoding: 'utf8' })
    .filter((plik) => plik.endsWith('.js'))
    .map((plik) => readFileSync(path.join(katalog, plik), 'utf8'))
    .join('\n');
}

describe('@polishts/next/serwer', () => {
  it('does not export any name the translator would rewrite', () => {
    for (const nazwa of Object.keys(serwer)) assert.ok(!(nazwa in DICTIONARY), nazwa);
  });
});

for (const bundler of ['turbopack', 'webpack']) {
  describe(`next build --${bundler}`, { timeout: 240_000 }, () => {
    let projekt = '';
    after(() => rmSync(projekt, { recursive: true, force: true }));

    it('builds and serves an app written in PolishTS', async (t) => {
      projekt = przygotuj(bundler);
      const budowa = spawnSync(process.execPath, [next, 'build', `--${bundler}`], { cwd: projekt, env, encoding: 'utf8', timeout: 180_000 });
      assert.equal(budowa.status, 0, budowa.stdout + budowa.stderr);

      // 'use server' became a reference: the function body stays on the server.
      const klient = kodKliencki(projekt);
      assert.match(klient, /createServerReference/);
      assert.match(klient, /Stan: /);

      const port = await wolnyPort();
      const proces = spawn(process.execPath, [next, 'start', '-p', String(port)], { cwd: projekt, env, stdio: 'ignore' });
      t.after(async () => {
        proces.kill();
        await once(proces, 'exit');
      });
      const u = `http://localhost:${port}`;
      await poczekaj(u);

      const strona = await (await fetch(u)).text();
      assert.match(strona, /<h1>Dorośli: Ola<\/h1>/);
      assert.match(strona, /<button>Stan: 5<\/button>/);
      assert.match(strona, /<title>PolishTS<\/title>/);

      assert.deepEqual(await (await fetch(`${u}/api/osoby?imie=Jan`)).json(), { imie: 'Jan', wiek: 15 });
      assert.equal((await fetch(`${u}/api/osoby?imie=Ala`)).status, 404);
      const post = await fetch(`${u}/api/osoby`, { method: 'POST', body: '{"imie":"Ela","wiek":40}' });
      assert.deepEqual([post.status, post.headers.get('x-jezyk'), await post.json()], [201, 'pl', { imie: 'Ela', wiek: 40 }]);

      const stare = await fetch(`${u}/stare`, { redirect: 'manual' });
      assert.deepEqual([stare.status, stare.headers.get('location')], [307, '/']);
    });
  });
}

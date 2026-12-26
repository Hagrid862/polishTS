import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { utwórzSerwer } from '../src/index.js';

const run = (code: string) => spawnSync(process.execPath, ['--import', './dist/register.js', '--input-type=module', '-e', code], { encoding: 'utf8' });

describe('@polishts/node', () => {
  it('uruchamia moduł .plts korzystający z polskiego API', () => {
    const result = run("const m = await import('./test/example.plts'); console.log(JSON.stringify(await m.przykład()));");
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), { zapisane: 'cześć', status: 201 });
  });

  it('wskazuje w śladzie stosu wiersz polskiego kodu', () => {
    const result = run("(await import('./test/example.plts')).wybuch()");
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /example\.plts:26:/);
  });

  it('ma polecenie do uruchamiania z wiersza poleceń', () => {
    const result = spawnSync(process.execPath, ['dist/cli.js', 'test/example.plts'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  });

  it('pltsn przyjmuje polskie nazwy flag', () => {
    for (const flaga of ['--pomoc', '-h', '--help']) {
      const wynik = spawnSync(process.execPath, ['dist/cli.js', flaga], { encoding: 'utf8' });
      assert.equal(wynik.status, 0, wynik.stderr);
      assert.match(wynik.stdout, /--obserwuj/);
    }
  });

  it('pltsn --obserwuj włącza tryb obserwowania Node.js', async () => {
    const katalog = mkdtempSync(path.join(tmpdir(), 'pltsn-'));
    const plik = path.join(katalog, 'program.plts');
    // Argumenty po nazwie pliku trafiają do programu bez tłumaczenia.
    writeFileSync(plik, 'console.log(`argumenty: ${process.argv.slice(2)}`);\n');
    const proces = spawn(process.execPath, ['dist/cli.js', '--obserwuj', plik, '--pomoc']);
    let wyjście = '';
    proces.stdout.on('data', (d) => (wyjście += d));
    proces.stderr.on('data', (d) => (wyjście += d));
    try {
      // W trybie obserwowania Node po zakończeniu programu czeka dalej i o tym informuje.
      for (let próba = 0; !/Completed running/.test(wyjście); próba += 1) {
        assert.ok(próba < 100 && proces.exitCode === null, wyjście);
        await new Promise((r) => setTimeout(r, 100));
      }
      assert.match(wyjście, /argumenty: --pomoc/);
      assert.equal(proces.exitCode, null);
    } finally {
      const koniec = new Promise((r) => proces.once('exit', r));
      proces.kill('SIGTERM');
      await koniec;
      rmSync(katalog, { recursive: true, force: true });
    }
  });

  it('czyta ścieżkę zaczynającą się od dwóch ukośników jako ścieżkę', async () => {
    const serwer = utwórzSerwer((żądanie, odpowiedź) => odpowiedź.tekst(żądanie.adres.pathname));
    await new Promise<void>((resolve) => serwer.nasłuchuj(0, resolve));
    try {
      const { port } = serwer.address() as AddressInfo;
      for (const ścieżka of ['//admin/x', '//']) {
        const odpowiedź = await fetch(`http://localhost:${port}${ścieżka}`);
        assert.deepEqual([odpowiedź.status, await odpowiedź.text()], [200, ścieżka]);
      }
    } finally {
      serwer.zamknij();
    }
  });
});

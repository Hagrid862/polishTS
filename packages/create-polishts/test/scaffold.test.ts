import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { nazwaPaczki, SZABLONY, utwórzProjekt } from '../src/scaffold.js';

const PACZKA = fileURLToPath(new URL('..', import.meta.url));
const MONOREPO = path.resolve(PACZKA, '../..');
const CLI = path.join(PACZKA, 'dist/cli.js');
const TYMCZASOWY = mkdtempSync(path.join(tmpdir(), 'create-polishts-'));
after(() => rmSync(TYMCZASOWY, { recursive: true, force: true }));

const cli = (...argumenty: string[]) => spawnSync(process.execPath, [CLI, ...argumenty], { cwd: TYMCZASOWY, encoding: 'utf8' });
const manifest = (katalog: string) => JSON.parse(readFileSync(path.join(katalog, 'package.json'), 'utf8'));

describe('create-polishts', () => {
  for (const szablon of SZABLONY) {
    it(`tworzy szablon ${szablon}`, () => {
      const katalog = path.join(TYMCZASOWY, `zwykly-${szablon}`);
      const wynik = cli(katalog, '--szablon', szablon);
      assert.equal(wynik.status, 0, wynik.stderr);
      assert.match(wynik.stdout, /nie są jeszcze opublikowane/);
      assert.equal(manifest(katalog).name, `zwykly-${szablon}`);
      assert.equal(manifest(katalog).overrides, undefined);
      assert.ok(existsSync(path.join(katalog, '.gitignore')));
      assert.ok(!existsSync(path.join(katalog, '_gitignore')));
      assert.doesNotMatch(readFileSync(path.join(katalog, 'README.md'), 'utf8'), /\{\{/);
      const { scripts } = manifest(katalog);
      assert.equal(scripts['rozwój'], scripts.dev);
      assert.equal(scripts['uruchom'], scripts.start);
      assert.equal(scripts['zbuduj'], scripts.build);
      assert.equal(scripts['sprawdź'], 'pltsc');
    });
  }

  it('przyjmuje polskie i angielskie nazwy flag', () => {
    for (const flaga of ['--pomoc', '-h', '--help']) {
      const wynik = cli(flaga);
      assert.equal(wynik.status, 0, wynik.stderr);
      assert.match(wynik.stdout, /--lokalnie <ścieżka>/);
    }
    for (const flaga of [['--lokalnie', MONOREPO + '/brak'], [`--lokalnie=${MONOREPO}/brak`], ['--local', MONOREPO + '/brak']]) {
      assert.match(cli('y', '-s', 'node', ...flaga).stderr, /Brak paczki @polishts\//);
    }
    assert.match(cli('y', '--lokalnie').stderr, /--lokalnie <wartość>/);
    assert.match(cli('y', '--nieznana').stderr, /Nieznana opcja '--nieznana'\. Zobacz --pomoc\./);
  });

  it('tworzy poprawną nazwę paczki', () => {
    assert.equal(nazwaPaczki('/x/Żółta Łódź'), 'zolta-lodz');
    assert.equal(nazwaPaczki('/x/___'), 'projekt-polishts');
  });

  it('odmawia zapisu do niepustego katalogu i go nie rusza', () => {
    const katalog = path.join(TYMCZASOWY, 'zajety');
    mkdirSync(katalog);
    writeFileSync(path.join(katalog, 'plik'), '');
    assert.throws(() => utwórzProjekt({ katalog, szablon: 'node' }), /nie jest pusty/);
    assert.deepEqual(readdirSync(katalog), ['plik']);
  });

  it('niczego nie zapisuje przy błędnym --lokalnie', () => {
    const katalog = path.join(TYMCZASOWY, 'zly-local');
    const wynik = cli(katalog, '-s', 'node', '--lokalnie', TYMCZASOWY);
    assert.equal(wynik.status, 1);
    assert.match(wynik.stderr, /monorepo/);
    assert.ok(!existsSync(katalog));
  });

  it('odrzuca nieznany szablon i brak flag bez terminala', () => {
    assert.match(cli('x', '-s', 'vue').stderr, /Nieznany szablon/);
    assert.match(cli('x').stderr, /--szablon/);
  });
});

function uruchom(katalog: string, polecenie: string, ...argumenty: string[]): string {
  const wynik = spawnSync(polecenie, argumenty, { cwd: katalog, encoding: 'utf8', timeout: 300_000 });
  assert.equal(wynik.status, 0, `${polecenie} ${argumenty.join(' ')}\n${wynik.stdout}\n${wynik.stderr}`);
  return wynik.stdout;
}

const wolnyPort = () => new Promise<number>((resolve) => {
  const serwer = createServer().listen(0, () => {
    const { port } = serwer.address() as { port: number };
    serwer.close(() => resolve(port));
  });
});

/** Uruchamia długo działający skrypt npm, odpytuje go po HTTP i kończy całą grupę procesów. */
async function zSerwerem(katalog: string, argumenty: string[], port: number, sprawdź: (adres: string) => Promise<void>) {
  const proces = spawn('npm', argumenty, { cwd: katalog, env: { ...process.env, PORT: String(port) }, detached: true });
  let wyjście = '';
  proces.stdout.on('data', (d) => (wyjście += d));
  proces.stderr.on('data', (d) => (wyjście += d));
  try {
    const adres = `http://localhost:${port}`;
    for (let próba = 0; ; próba += 1) {
      try {
        await fetch(adres);
        break;
      } catch (błąd) {
        if (próba > 100 || proces.exitCode !== null) throw new Error(`Serwer nie wstał:\n${wyjście}`, { cause: błąd });
        await new Promise((r) => setTimeout(r, 200));
      }
    }
    await sprawdź(adres);
  } finally {
    if (proces.exitCode === null) process.kill(-proces.pid!, 'SIGTERM');
  }
}

describe('od początku do końca z --lokalnie', { skip: !process.env['POLISHTS_E2E'] || process.platform === 'win32' }, () => {
  for (const menedżer of ['npm', 'pnpm']) {
    for (const szablon of SZABLONY) {
      it(`${szablon} (${menedżer})`, async () => {
        const katalog = path.join(TYMCZASOWY, `${menedżer}-${szablon}`);
        const wynik = cli(katalog, '--szablon', szablon, '--lokalnie', MONOREPO);
        assert.equal(wynik.status, 0, wynik.stderr);
        uruchom(katalog, menedżer, 'install');
        uruchom(katalog, menedżer, 'run', 'sprawdź');

        // pltsc musi naprawdę zajrzeć do polskich plików.
        const zły = path.join(katalog, 'src/zly.plts');
        writeFileSync(zły, 'eksportuj stała x: liczba przypisz "tekst";\n');
        const błąd = spawnSync(menedżer, ['run', 'sprawdź'], { cwd: katalog, encoding: 'utf8' });
        assert.notEqual(błąd.status, 0);
        assert.match(błąd.stdout, /zly\.plts/);
        rmSync(zły);

        const port = await wolnyPort();
        if (szablon === 'react') {
          uruchom(katalog, menedżer, 'run', 'zbuduj');
          assert.ok(readdirSync(path.join(katalog, 'dist/assets')).some((p) => p.endsWith('.js')));
          await zSerwerem(katalog, ['run', 'rozwój', '--', '--port', String(port), '--strictPort'], port, async (adres) => {
            const moduł = await fetch(`${adres}/src/Aplikacja.pltsx`);
            assert.equal(moduł.status, 200);
            assert.match(await moduł.text(), /\$RefreshReg\$/);
          });
        } else {
          await zSerwerem(katalog, ['run', 'uruchom'], port, async (adres) => {
            if (szablon === 'node') {
              assert.deepEqual(await (await fetch(`${adres}/?imie=Ala`)).json(), { wiadomość: 'Cześć, Ala!' });
              return;
            }
            const post = (treść: object) => fetch(`${adres}/osoby`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(treść) });
            assert.equal((await post({ imie: 'Jan' })).status, 201);
            assert.equal((await post({})).status, 400);
            assert.deepEqual(await (await fetch(`${adres}/osoby`)).json(), ['Ala', 'Olek', 'Jan']);
          });
        }
      });
    }
  }
});

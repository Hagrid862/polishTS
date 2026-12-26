import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { describe, it } from 'node:test';

const cli = path.resolve('dist/cli.js');

function run(args: string[], cwd: string, input?: string) {
  return spawnSync(process.execPath, [cli, ...args], {
    cwd, input, encoding: 'utf8',
  });
}

describe('CLI', () => {
  it('buduje wykonywalny punkt wejścia CLI', () => {
    if (process.platform !== 'win32') {
      assert.notEqual(statSync(cli).mode & 0o111, 0);
      const result = spawnSync(cli, ['--help'], { encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      assert.match(result.stdout, /Użycie:/);
    }
  });

  it('wypisuje pomoc', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      const result = run(['--help'], dir);
      assert.equal(result.status, 0);
      assert.match(result.stdout, /Użycie:/);
      assert.equal(result.stderr, '');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('zgłasza brak wejścia niezerowym kodem', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      const result = run([], dir);
      assert.notEqual(result.status, 0);
      assert.equal(result.stdout, '');
      assert.match(result.stderr, /brak pliku wejściowego/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('nie nadpisuje własnego wejścia', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      writeFileSync(path.join(dir, 'x.ts'), 'stała a = 1;');
      const result = run(['x.ts'], dir);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /nadpisałby plik wejściowy/);
      assert.equal(readFileSync(path.join(dir, 'x.ts'), 'utf8'), 'stała a = 1;');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('czyta plik i zapisuje wynik', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      writeFileSync(path.join(dir, 'input.plts'), 'stała wynik przypisz 42');
      const result = run(['input.plts', 'out.ts'], dir);
      assert.equal(result.status, 0);
      assert.equal(result.stderr, '');
      assert.match(result.stdout, /Przetłumaczono:/);
      assert.equal(readFileSync(path.join(dir, 'out.ts'), 'utf8'), 'const wynik = 42;');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('domyślnie zapisuje wynik w bieżącym katalogu', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      const nested = path.join(dir, 'source');
      mkdirSync(nested);
      writeFileSync(path.join(nested, 'input.plts'), 'stała wynik przypisz 42');
      const result = run(['source/input.plts'], dir);
      assert.equal(result.status, 0);
      assert.equal(readFileSync(path.join(dir, 'input.ts'), 'utf8'), 'const wynik = 42;');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('rozpoznaje wejście .pltsx i zapisuje .tsx', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      writeFileSync(path.join(dir, 'App.pltsx'), 'eksportuj funkcja App() { zwróć <h1>Cześć</h1>; }');
      const result = run(['App.pltsx'], dir);
      assert.equal(result.status, 0, result.stderr);
      assert.equal(readFileSync(path.join(dir, 'App.tsx'), 'utf8'), 'export function App() {\n  return <h1>Cześć</h1>;\n}');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('włącza TSX na żądanie dla plików .plts', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      writeFileSync(path.join(dir, 'App.plts'), 'eksportuj funkcja App() { zwróć <h1>Cześć</h1>; }');
      const result = run(['App.plts', '--tsx'], dir);
      assert.equal(result.status, 0, result.stderr);
      assert.equal(readFileSync(path.join(dir, 'App.tsx'), 'utf8'), 'export function App() {\n  return <h1>Cześć</h1>;\n}');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('obsługuje --out i --print dla pliku', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      writeFileSync(path.join(dir, 'input.plts'), 'stała wynik przypisz 42');
      const written = run(['input.plts', '--out', 'chosen.ts'], dir);
      assert.equal(written.status, 0);
      assert.equal(readFileSync(path.join(dir, 'chosen.ts'), 'utf8'), 'const wynik = 42;');

      const printed = run(['input.plts', '--print'], dir);
      assert.equal(printed.status, 0);
      assert.equal(printed.stdout, 'const wynik = 42;\n');
      assert.equal(printed.stderr, '');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('w trybie standardowego wejścia wypisuje tylko kod', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      const result = run(['--stdin'], dir, 'stała wynik przypisz 42');
      assert.equal(result.status, 0);
      assert.equal(result.stdout, 'const wynik = 42;\n');
      assert.equal(result.stderr, '');
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('zgłasza błędne wejście na stderr z położeniem', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      const result = run(['--stdin'], dir, 'stała =');
      assert.notEqual(result.status, 0);
      assert.equal(result.stdout, '');
      assert.match(result.stderr, /wiersz 1, kolumna/);
      assert.doesNotMatch(result.stderr, /SyntaxError:/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('obsługuje błędy plików wejścia i wyjścia', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      const missing = run(['missing.plts'], dir);
      assert.notEqual(missing.status, 0);
      assert.match(missing.stderr, /nie znaleziono pliku/);

      writeFileSync(path.join(dir, 'input.plts'), 'stała wynik przypisz 42');
      const writeFailure = run(['input.plts', 'absent/out.ts'], dir);
      assert.notEqual(writeFailure.status, 0);
      assert.match(writeFailure.stderr, /nie znaleziono pliku|brak dostępu/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('przyjmuje polskie nazwy flag', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      writeFileSync(path.join(dir, 'wejscie.plts'), 'stała wynik przypisz 42');
      const written = run(['wejscie.plts', '--wyjście', 'wybrany.ts'], dir);
      assert.equal(written.status, 0, written.stderr);
      assert.equal(readFileSync(path.join(dir, 'wybrany.ts'), 'utf8'), 'const wynik = 42;');

      const printed = run(['wejscie.plts', '--wypisz'], dir);
      assert.equal(printed.stdout, 'const wynik = 42;\n', printed.stderr);

      const piped = run(['--wejście-standardowe'], dir, 'stała wynik przypisz 42');
      assert.equal(piped.stdout, 'const wynik = 42;\n', piped.stderr);

      for (const flaga of ['--pomoc', '-h']) assert.match(run([flaga], dir).stdout, /--wyjście <ścieżka>/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it('tłumaczy projekt po --projekt i pilnuje, z czym łączy się --obserwuj', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-'));
    try {
      mkdirSync(path.join(dir, 'src'));
      writeFileSync(path.join(dir, 'src/a.plts'), 'stała wynik przypisz 42');
      const project = run(['--projekt'], dir);
      assert.equal(project.status, 0, project.stderr);
      assert.equal(readFileSync(path.join(dir, 'pltsxGenerated/src/a.ts'), 'utf8'), 'const wynik = 42;');

      for (const flaga of ['--obserwuj', '-w', '--watch']) {
        assert.match(run([flaga], dir).stderr, /--obserwuj działa tylko z --projekt/);
      }
      assert.match(run(['--nieznana'], dir).stderr, /nieznana opcja: --nieznana/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

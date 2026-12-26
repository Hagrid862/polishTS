import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createProject, formatDiagnostic, positionToOffset, watch, type PltsDiagnostic, type PltsProject } from '../src/index.js';

function fixture(files: Record<string, string>): string {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'pltsc-')));
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
  return root;
}

const tsconfig = (extra: object = {}, include = ['src']) =>
  JSON.stringify({ compilerOptions: { strict: true, module: 'ESNext', moduleResolution: 'Bundler', types: [], ...extra }, include });

const PERSON = `eksportuj interfejs Osoba {
  imię: ciąg;
  wiek: liczba;
}

eksportuj funkcja powitaj(osoba: Osoba): ciąg {
  zwróć "Cześć, " + osoba.imię;
}
`;

/** Przesunięcie znaku `|` w oznaczonym tekście i tekst bez tego znaku. */
function cursor(marked: string): { text: string; offset: number } {
  const offset = marked.indexOf('|');
  return { offset, text: marked.slice(0, offset) + marked.slice(offset + 1) };
}

function at(diagnostics: PltsDiagnostic[]) {
  return diagnostics.map((d) => [d.code, path.basename(d.location!.file), d.location!.line, d.location!.column, d.location!.length]);
}

test('zgłasza błędy typów w wierszu i kolumnie polskiego kodu', () => {
  const root = fixture({
    'tsconfig.json': tsconfig(),
    'src/a.plts': `stała   x: liczba = 1;\n\n\n// komentarz\nstała wynik:    ciąg przypisz x;\njeżeli (prawda) {\n      zwróćmy(wynik);\n}\n`,
  });
  const diagnostics = createProject({ project: root }).diagnostics();
  assert.deepEqual(at(diagnostics), [
    [2322, 'a.plts', 5, 7, 5],
    [2304, 'a.plts', 7, 7, 7],
  ]);
  const frame = formatDiagnostic(diagnostics[0]!, { cwd: root });
  assert.match(frame, /^src\/a\.plts:5:7 - błąd TS2322/);
  assert.match(frame, /5 \| stała wynik: {4}ciąg przypisz x;\n {2}\| {7}\^{5}$/);
});

test('podaje diagnostykę TypeScript po polsku, a po angielsku tylko na życzenie', () => {
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/a.plts': 'stała a: liczba = "a";\n' });
  const messages = (locale?: string) => createProject({ project: root, locale }).diagnostics().map((d) => d.message);
  assert.deepEqual(messages(), ['Typu „string” nie można przypisać do typu „number”.']);
  assert.deepEqual(messages('en'), ["Type 'string' is not assignable to type 'number'."]);
  assert.deepEqual(messages('pl'), ['Typu „string” nie można przypisać do typu „number”.']);
});

test('trzyma ramkę błędu we właściwym miejscu po CR, CRLF i separatorach wierszy z Unicode', () => {
  const text = '// a\r// b\r\n// c\u2028// d\u2029stała x: liczba = "tekst";';
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/a.plts': text });
  const errors = createProject({ project: root }).diagnostics();
  assert.deepEqual(at(errors), [[2322, 'a.plts', 5, 7, 1]]);
  assert.match(formatDiagnostic(errors[0]!, { cwd: root }), /5 \| stała x:/);
  assert.equal(positionToOffset(text, 2, 99), text.indexOf('\r\n'));
});

test('śledzi importy między .plts, .pltsx, .ts i bibliotekami', () => {
  const root = fixture({
    'tsconfig.json': tsconfig({ jsx: 'preserve' }),
    'node_modules/lib/package.json': JSON.stringify({ name: 'lib', version: '1.0.0', types: 'index.d.ts' }),
    'node_modules/lib/index.d.ts': 'export declare function twice(n: number): number;',
    'src/osoba.plts': PERSON,
    'src/liczby.ts': 'export const siedem: number = 7;\n',
    'src/katalog/index.plts': 'eksportuj stała nazwa: ciąg przypisz "k";\n',
    'src/a.plts': `importuj { powitaj } z "./osoba.plts";
importuj { siedem } z "./liczby";
importuj { twice } z "lib";
importuj { nazwa } z "./katalog";
powitaj({ imię: nazwa, wiek: twice(siedem) });
`,
    'src/b.ts': `import { powitaj } from './osoba.js';\nimport { powitaj as p } from './osoba';\npowitaj(1);\np({ imię: 'a', wiek: 1 });\n`,
  });
  assert.deepEqual(at(createProject({ project: root }).diagnostics()), [[2345, 'b.ts', 3, 9, 1]]);
});

test('rozpoznaje jawne rozszerzenia w trybie NodeNext', () => {
  const root = fixture({
    'package.json': '{"type":"module"}',
    'tsconfig.json': tsconfig({ module: 'NodeNext', moduleResolution: 'NodeNext' }),
    'src/osoba.plts': PERSON,
    'src/a.plts': `importuj { powitaj } z "./osoba.plts";\nimportuj { powitaj jako p } z "./osoba.js";\npowitaj(1);\n`,
  });
  assert.deepEqual(at(createProject({ project: root }).diagnostics()), [[2345, 'a.plts', 3, 9, 1]]);
});

test('zgłasza błędy tłumaczenia bez błędów wtórnych w plikach importujących', () => {
  const root = fixture({
    'tsconfig.json': tsconfig(),
    'src/zly.plts': 'eksportuj stała a przypisz ;\n',
    'src/a.plts': 'importuj { a } z "./zly.plts";\nconsole.log(a);\n',
  });
  const diagnostics = createProject({ project: root }).diagnostics();
  assert.equal(diagnostics.length, 1, JSON.stringify(diagnostics));
  assert.equal(diagnostics[0]!.code, undefined);
  assert.equal(diagnostics[0]!.location!.line, 1);
});

test('działa bez tsconfig i z `include` wymieniającym tylko .ts', () => {
  const bad = 'stała x: liczba przypisz "a";\n';
  assert.equal(createProject({ project: fixture({ 'a.plts': bad }) }).diagnostics().length, 1);
  const root = fixture({ 'tsconfig.json': tsconfig({}, ['src/**/*.ts']), 'src/a.plts': bad });
  assert.deepEqual(at(createProject({ project: root }).diagnostics()), [[2322, 'a.plts', 1, 7, 1]]);
});

test('sprawdza JSX w .pltsx', () => {
  const root = fixture({
    'tsconfig.json': tsconfig({ jsx: 'preserve' }),
    'src/jsx.d.ts': 'declare namespace JSX { interface IntrinsicElements { p: { id?: string } } }\n',
    'src/a.pltsx': `funkcja A({ n }: { n: liczba }) {\n  zwróć <p id={n}>Liczba i tekst: {n}</p>;\n}\n`,
  });
  assert.deepEqual(at(createProject({ project: root }).diagnostics()), [[2322, 'a.pltsx', 2, 12, 2]]);
});

test('błąd typu polskiego atrybutu JSX jest na polskiej nazwie, a dymek pokazuje typ', () => {
  const źródło = `funkcja A() {\n  zwróć <p klasa="x" tytuł={1}>a</p>;\n}\n`;
  const root = fixture({
    'tsconfig.json': tsconfig({ jsx: 'preserve' }),
    'src/jsx.d.ts': 'declare namespace JSX { interface IntrinsicElements { p: { className?: string; title?: string } } }\n',
    'src/a.pltsx': źródło,
  });
  const project = createProject({ project: root });
  const kolumna = źródło.split('\n')[1]!.indexOf('tytuł') + 1;
  assert.deepEqual(at(project.diagnostics()), [[2322, 'a.pltsx', 2, kolumna, 'tytuł'.length]]);
  // Błąd ma dotyczyć typu, a nie nieznanej nazwy.
  assert.match(project.diagnostics()[0]!.message, /number/);
  const dymek = project.hover(path.join(root, 'src/a.pltsx'), źródło.indexOf('klasa') + 2)!;
  assert.match(dymek.text, /className\?: string/);
  assert.equal(dymek.location.length, 'klasa'.length);
});

function editor(marked: string): { project: PltsProject; file: string; offset: number } {
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/osoba.plts': PERSON, 'src/a.plts': '' });
  const file = path.join(root, 'src/a.plts');
  const { text, offset } = cursor(marked);
  const project = createProject({ project: root });
  project.setFile(file, text);
  return { project, file, offset };
}

test('pokazuje dymki nad nazwami i polskimi słowami kluczowymi', () => {
  const name = editor('importuj { powitaj } z "./osoba.plts";\n\nstała  tekst = powi|taj({ imię: "a", wiek: 1 });\n');
  const hover = name.project.hover(name.file, name.offset)!;
  assert.match(hover.text, /powitaj\(osoba: Osoba\): string/);
  assert.deepEqual([hover.location.line, hover.location.column, hover.location.length], [3, 16, 7]);
  const keyword = editor('st|ała a = 1;\n');
  assert.equal(keyword.project.hover(keyword.file, keyword.offset)!.text, 'stała → const');
});

test('uzupełnia składowe w niedokończonym kodzie', () => {
  for (const marked of [
    'importuj { Osoba } z "./osoba.plts";\nfunkcja f(o: Osoba) {\n  o.|\n}\nstała z1 = 1;\n',
    'importuj { Osoba } z "./osoba.plts";\nfunkcja f(o: Osoba) {\n  console.log(o.wi|',
  ]) {
    const { project, file, offset } = editor(marked);
    const result = project.completions(file, offset);
    assert.deepEqual(result.items.map((i) => i.label).sort(), ['imię', 'wiek'], marked);
  }
});

test('podpowiada polskie słowa kluczowe i nazwy z zasięgu, ale nie wewnątrz napisów', () => {
  const { project, file, offset } = editor('stała liczba1 = 1;\nfunkcja f() {\n  zw|\n}\n');
  const result = project.completions(file, offset);
  const labels = result.items.map((i) => i.label);
  assert.ok(labels.includes('zwróć') && labels.includes('liczba1'));
  assert.ok(!labels.includes('const'));
  assert.deepEqual([result.start, result.length], [offset - 2, 2]);
  const inString = editor('stała a = "zw|";\n');
  assert.ok(!inString.project.completions(inString.file, inString.offset).items.some((i) => i.kind === 'polish-keyword'));
});

test('przechodzi do definicji w innych plikach z przeliczonym położeniem', () => {
  const { project, file, offset } = editor('importuj { powitaj } z "./osoba.plts";\npowi|taj({ imię: "a", wiek: 1 });\n');
  const [definition] = project.definition(file, offset);
  assert.deepEqual([path.basename(definition!.file), definition!.line, definition!.column, definition!.length], ['osoba.plts', 6, 19, 7]);
});

test('używa niezapisanej treści i nie psuje plików importujących, gdy plik jest błędny', () => {
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/osoba.plts': PERSON, 'src/a.plts': 'importuj { powitaj } z "./osoba.plts";\npowitaj({ imię: "a", wiek: 1 });\n' });
  const project = createProject({ project: root });
  assert.deepEqual(project.diagnostics(), []);
  const other = path.join(root, 'src/osoba.plts');
  project.setFile(other, `${PERSON}stała =`);
  assert.equal(project.diagnostics().length, 1);
  project.setFile(other, PERSON.replace('wiek: liczba', 'wiek: ciąg'));
  assert.deepEqual(at(project.diagnostics()), [[2322, 'a.plts', 2, 22, 4]]);
  project.closeFile(other);
  assert.deepEqual(project.diagnostics(), []);
});

test('`watch` zgłasza wynik ponownie po zmianie', async () => {
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/a.plts': 'stała a: liczba = 1;\n' });
  const counts: number[] = [];
  let stop = () => {};
  await new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`timeout: ${counts}`)), 20_000);
    stop = watch(createProject({ project: root }), (result) => {
      if (result instanceof Error) return reject(result);
      counts.push(result.length);
      if (result.length > 0) {
        clearTimeout(timeout);
        resolve();
      }
    });
    // Dajemy obserwatorowi plików chwilę na start.
    setTimeout(() => fs.writeFileSync(path.join(root, 'src/nowy.plts'), 'stała b: liczba = "b";\n'), 300);
  }).finally(() => stop());
  assert.equal(counts[0], 0);
});

test('polecenie pltsc kończy się kodem 1 przy błędach i 0 bez nich', () => {
  const directory = fileURLToPath(new URL('..', import.meta.url));
  execFileSync('pnpm', ['run', 'build'], { cwd: directory, stdio: 'ignore' });
  const cli = path.join(directory, 'dist/cli.js');
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/a.plts': 'stała a: liczba = "a";\n' });
  const bad = spawnSync(process.execPath, [cli, '-p', root], { encoding: 'utf8', cwd: root });
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /src\/a\.plts:1:7 - błąd TS2322/);
  assert.match(bad.stdout, /Błędy: 1\. Sprawdzone pliki PolishTS: 1\./);
  assert.match(spawnSync(process.execPath, [cli, '--nieznane'], { encoding: 'utf8', cwd: root }).stderr, /pltsc: Nieznana opcja '--nieznane'/);
  fs.writeFileSync(path.join(root, 'src/a.plts'), 'stała a: liczba = 1;\n');
  assert.equal(spawnSync(process.execPath, [cli], { cwd: root }).status, 0);
});

test('pltsc przyjmuje polskie nazwy flag i opisuje dymek po polsku', () => {
  const directory = fileURLToPath(new URL('..', import.meta.url));
  const cli = path.join(directory, 'dist/cli.js');
  const root = fixture({ 'tsconfig.json': tsconfig(), 'src/a.plts': 'stała a: liczba = "a";\n' });
  const run = (...args: string[]) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', cwd: os.tmpdir(), env: { ...process.env, NO_COLOR: '1' } });
  assert.match(run('--projekt', root, '--bez-zapisu').stdout, /Błędy: 1\. Sprawdzone pliki PolishTS: 1\./);
  assert.match(run('--projekt', root, '--język=en').stdout, /is not assignable to/);
  assert.match(run('--projekt', root, '--język', 'pl').stdout, /nie można przypisać/);
  assert.match(run('--pomoc').stdout, /-w, --obserwuj/);
  const brak = run('--język');
  assert.equal(brak.status, 2);
  assert.match(brak.stderr, /--język <wartość>/);
});

test('dymek nazywa rodzaj symbolu po polsku', () => {
  const { project, file, offset } = editor('stała osoba = { imię: "a" };\nosoba.im|ię;\n');
  assert.match(project.hover(file, offset)!.text, /^\(właściwość\) /);
});

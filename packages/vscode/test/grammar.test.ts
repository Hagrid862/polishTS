import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DICTIONARY } from '@polishts/core';
// @ts-expect-error skrypt budujący w zwykłym JavaScripcie
import { patterns, words, writeGrammars } from '../scripts/grammar.mjs';

test('każde słowo słownika, które wymaga koloru, ma swój zakres', () => {
  const listed = Object.values(words() as Record<string, string[]>).flat();
  const expected = Object.keys(DICTIONARY).filter((word) => DICTIONARY[word] !== word);
  assert.deepEqual(listed.sort(), expected.sort());
  assert.equal((words() as Record<string, string[]>)['keyword.other'], undefined);
  assert.ok((patterns('plts') as unknown[]).length > 10);
});

const app = process.env['VSCODE_APP'] ?? '/Applications/Visual Studio Code.app/Contents';
const binary = ['MacOS/Code', 'MacOS/Electron'].map((p) => path.join(app, p)).find((p) => fs.existsSync(p));

function tokenize(language: 'plts' | 'pltsx', source: string): [string, string[]][] {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'plts-grammar-'));
  writeGrammars(directory);
  const file = path.join(directory, `a.${language}`);
  fs.writeFileSync(file, source);
  const runner = fileURLToPath(new URL('tokenize.cjs', import.meta.url));
  return JSON.parse(
    execFileSync(binary!, [runner, path.join(app, 'Resources/app'), directory, language, file], {
      encoding: 'utf8',
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
    }),
  );
}

function check(tokens: [string, string[]][], text: string, scope: RegExp, occurrence = 0): void {
  const found = tokens.filter(([value]) => value === text)[occurrence];
  assert.ok(found, `brak tokenu "${text}" nr ${occurrence}: ${JSON.stringify(tokens.map((t) => t[0]))}`);
  assert.match(found[1].join(' '), scope, `${text} nr ${occurrence}`);
}

const skip = binary ? false : 'brak zainstalowanego VS Code (ustaw VSCODE_APP)';

test('dzieli .plts na tokeny tokenizerem VS Code', { skip }, () => {
  const tokens = tokenize(
    'plts',
    `importuj { a } z "./a";
eksportuj asynchroniczna funkcja powitaj(imie: ciąg): liczba {
  jeżeli (imie równa "i" i a) {
    zwróć oczekuj nowy Promise(prawda);
  }
  // stała w komentarzu
  stała tekst = "zwróć";
  stała s = \`jeżeli \${a ? fałsz : pustka}\`;
  obiekt.klasa = { typ: 1 };
}
`,
  );
  check(tokens, 'importuj', /keyword\.control\.import\.plts/);
  check(tokens, 'z', /keyword\.control\.import\.plts/);
  check(tokens, 'eksportuj', /keyword\.control\.import/);
  check(tokens, 'asynchroniczna', /storage\.modifier/);
  check(tokens, 'funkcja', /storage\.type\.function/);
  check(tokens, 'powitaj', /entity\.name\.function/);
  check(tokens, 'ciąg', /support\.type\.primitive/);
  check(tokens, 'liczba', /support\.type\.primitive/);
  check(tokens, 'jeżeli', /keyword\.control\.flow/);
  check(tokens, 'równa', /keyword\.operator\.comparison/);
  check(tokens, 'i', /keyword\.operator\.logical/, 1);
  check(tokens, 'zwróć', /keyword\.control\.flow/);
  check(tokens, 'oczekuj', /keyword\.control\.flow/);
  check(tokens, 'nowy', /keyword\.operator\.new/);
  check(tokens, 'prawda', /constant\.language/);
  check(tokens, '// stała w komentarzu'.slice(2).trim(), /comment/);
  check(tokens, 'stała', /storage\.type/);
  check(tokens, 'fałsz', /constant\.language/);
  check(tokens, 'pustka', /constant\.language/);
  assert.ok(tokens.some(([value, scopes]) => value === 'zwróć' && scopes.join(' ').includes('string.quoted')));
  for (const [value, scopes] of tokens) {
    if (value === 'klasa' || value === 'typ') assert.doesNotMatch(scopes.join(' '), /storage|keyword/, value);
  }
});

test('w .pltsx koloruje kod w nawiasach klamrowych, a tekstu JSX nie', { skip }, () => {
  const tokens = tokenize(
    'pltsx',
    `funkcja A() {
  zwróć (
    <p title="stała">
      tekst i prawda
      {x ? prawda : fałsz}
    </p>
  );
}
`,
  );
  check(tokens, 'zwróć', /keyword\.control\.flow\.pltsx/);
  check(tokens, 'prawda', /constant\.language/, 0);
  check(tokens, 'fałsz', /constant\.language/);
  check(tokens, 'tekst i prawda', /meta\.jsx\.children/);
  check(tokens, 'stała', /string\.quoted/);
});

test('słowa dodane w 0.5 są kolorowane tylko tam, gdzie są słowami kluczowymi', { skip }, () => {
  const tokens = tokenize(
    'plts',
    `dla (stała k w obiekty) {}
klasa A { pobieracz nazwa() { zwróć nadklasa.nazwa } }
typ B = Rekord<ciąg, liczba>;
stała w = 1;
jest.fn(w, moduł.cel, globalny);
`,
  );
  check(tokens, 'w', /keyword\.operator\.expression/, 0);
  check(tokens, 'pobieracz', /storage\.modifier/);
  check(tokens, 'nadklasa', /variable\.language\.super/);
  check(tokens, 'Rekord', /support\.type\.builtin/);
  const keyword = /(?:storage\.modifier|keyword|variable\.language)[\w.]*\.plts/;
  for (const [value, scopes] of tokens.slice(tokens.findIndex(([value]) => value === 'jest') - 4)) {
    if (/^(?:w|jest|moduł|cel|globalny)$/.test(value)) assert.doesNotMatch(scopes.join(' '), keyword, value);
  }
});

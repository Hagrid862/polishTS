import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';
import { createProject, obserwuj, utwórzProjekt, watch } from '../src/index.js';

test('polskie nazwy API prowadzą do tego samego sprawdzania', (t) => {
  const katalog = fs.mkdtempSync(path.join(os.tmpdir(), 'plts-api-'));
  t.after(() => fs.rmSync(katalog, { recursive: true, force: true }));
  const plik = path.join(katalog, 'a.plts');
  fs.writeFileSync(plik, 'stała x: liczba = "a";\n');
  assert.equal(utwórzProjekt, createProject);
  assert.equal(obserwuj, watch);
  const projekt = utwórzProjekt({ project: katalog });
  t.after(() => projekt.zwolnij());
  assert.equal(projekt.katalog, projekt.directory);
  assert.deepEqual(projekt.pliki(), projekt.files());
  assert.deepEqual(projekt.diagnostyki(plik), projekt.diagnostics(plik));
  assert.match(projekt.diagnostyki(plik)[0]!.message, /nie można przypisać/i);
});

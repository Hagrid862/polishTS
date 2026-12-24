import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { Polecenie, program, utwórzArgument, utwórzPolecenie } from '../src/index.js';

const skrypt = `
const { uruchom } = await import('./test/przyklad.plts');
console.log(JSON.stringify([
  uruchom(['kup', 'kubek']),
  uruchom(['-g', 'k', 'kubek', '--ile', '3', '-r', 'S']),
  uruchom(['kup', 'kubek', '--ile', 'x']).at(-1),
  uruchom(['kup', 'kubek', '-r', 'XL']).at(-1),
  uruchom(['kup']).at(-1),
  uruchom(['--version']),
]));
`;

describe('@polishts/commander', () => {
  it('parses arguments in a CLI written in PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), [
      ['kubek x1 M'],
      ['KUBEK X3 S'],
      'commander.invalidArgument',
      'commander.invalidArgument',
      'commander.missingArgument',
      ['1.0.0', 'commander.version'],
    ]);
  });

  it('keeps Polish classes for subcommands and handles async actions', async () => {
    let wynik = '';
    const główne = utwórzPolecenie('x');
    const pod = główne.polecenie('pod').dodajArgument(utwórzArgument('[kto]').domyślnie('świat'));
    assert.ok(pod instanceof Polecenie);
    assert.ok(program instanceof Polecenie);
    pod.dodajHak('preAction', () => { wynik += '>'; }).akcja(async (kto: string) => { wynik += kto; });
    await główne.parsujAsynchronicznie(['pod'], { from: 'user' });
    assert.equal(wynik, '>świat');
    assert.equal(pod.nazwa(), 'pod');
    assert.match(główne.treśćPomocy(), /pod \[kto\]/);
  });
});

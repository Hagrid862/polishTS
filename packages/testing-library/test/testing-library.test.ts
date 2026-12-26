import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';

const skrypt = `
const { scenariusz } = await import('./test/przyklad.pltsx');
console.log(JSON.stringify(await scenariusz()));
`;

describe('@polishts/testing-library', () => {
  it('renderuje komponent .pltsx w jsdom i steruje nim', () => {
    const result = spawnSync(process.execPath, ['--import', 'global-jsdom/register', '--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), { przycisk: 'Kliknięto 2', powitanie: 'Cześć, Ola', brak: null, nagłówki: 1 });
  });
});

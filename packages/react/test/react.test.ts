import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { DICTIONARY } from '@polishts/core';
import * as dom from '../dist/dom.js';
import * as polski from '../dist/index.js';

const skrypt = `
const { createElement } = await import('react');
const { renderToStaticMarkup } = await import('react-dom/server');
const { default: Licznik } = await import('./test/Licznik.pltsx');
console.log(renderToStaticMarkup(createElement(Licznik, { start: 3, dzieci: 'koniec' })));
`;

describe('@polishts/react', () => {
  it('renderuje komponent .pltsx na serwerze', () => {
    const result = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(result.status, 0, result.stderr);
    const html = result.stdout.replaceAll('<!-- -->', '');
    assert.match(html, /<h1>cześć, Ola<\/h1>/);
    assert.match(html, /Licznik: 3, podwójnie: 6, kliknięcia: 0/);
    assert.match(html, /<em>dużo z i lub nie<\/em>/);
    assert.match(html, /<button>Dodaj<\/button>koniec$/m);
  });

  it('nie używa nazw, które tłumacz by podmienił', () => {
    for (const name of [...Object.keys(polski), ...Object.keys(dom)]) assert.ok(!Object.hasOwn(DICTIONARY, name), name);
  });

  it('nazywa każdy hook z przedrostkiem use', () => {
    const hooks = Object.entries(polski).filter(([, value]) => typeof value === 'function' && /^use(?:[A-Z]|$)/.test(value.name));
    for (const [name] of hooks) assert.match(name, /^use\p{Lu}/u);
  });

  it('wyjaśnia, że renderuj wymaga przeglądarki', () => {
    assert.throws(() => dom.renderuj(null), /przeglądarce/);
  });
});

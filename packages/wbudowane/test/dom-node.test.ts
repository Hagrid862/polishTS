import assert from 'node:assert/strict';
import { CELE as WYGENEROWANE } from '../src/gen-tabele-node.js';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { TABELE_DOM } from '../src/tabele-dom.js';
import '../src/node.js';
import { TABELE_NODE, ZOSTAJE_NODE } from '../src/tabele-node.js';

const uruchom = (skrypt: string): unknown => {
  const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 30000 });
  assert.equal(wynik.status, 0, wynik.stderr);
  return JSON.parse(wynik.stdout);
};

describe('@polishts/wbudowane/dom', () => {
  it('działa na prawdziwym DOM', () => {
    const wynik = uruchom(`
      const { JSDOM } = await import('jsdom');
      const { window } = new JSDOM('<body></body>', { url: 'http://localhost/' });
      for (const nazwa of Object.getOwnPropertyNames(window)) {
        if (!(nazwa in globalThis)) Object.defineProperty(globalThis, nazwa, { configurable: true, get: () => window[nazwa] });
      }
      // Node ma własne wersje tych obiektów; tu sprawdzamy te z DOM.
      for (const nazwa of ['Event', 'EventTarget', 'Storage', 'localStorage']) Object.defineProperty(globalThis, nazwa, { configurable: true, get: () => window[nazwa] });
      const { przykład } = await import('./test/dom.plts');
      console.log(JSON.stringify(przykład()));
    `);
    assert.deepEqual(wynik, { tekst: 'Kliknij', klasy: 'duży czerwony', atrybut: '1', kliknięcia: 1, pozycja: 0, zapisane: 'abc' });
  });

  it('nadaje polskie nazwy globalnym typom, zmiennym i przestrzeniom nazw', () => {
    const wynik = uruchom(`
      const { JSDOM } = await import('jsdom');
      const { window } = new JSDOM('', { url: 'http://localhost/' });
      for (const nazwa of Object.getOwnPropertyNames(window)) {
        if (!(nazwa in globalThis)) Object.defineProperty(globalThis, nazwa, { configurable: true, get: () => window[nazwa] });
      }
      Object.defineProperty(globalThis, 'FormData', { configurable: true, get: () => window.FormData });
      const { przykład } = await import('./test/globalne.plts');
      console.log(JSON.stringify(przykład()));
    `);
    assert.deepEqual(wynik, { a: '1', przerwany: false, znacznik: 'DIV', refleksja: true, nieLiczba: true });
  });

  it('nazywa tylko członków, których mają jego interfejsy', () => {
    const skrypt = `
      const { JSDOM } = await import('jsdom');
      const { window } = new JSDOM('', { url: 'http://localhost/' });
      const { TABELE_DOM } = await import('./dist/tabele-dom.js');
      const brakujące = [];
      for (const [nazwa, tabela] of Object.entries(TABELE_DOM)) {
        const prototyp = window[tabela.typ]?.prototype;
        for (const angielska of Object.values(tabela.aliasy)) {
          // Członkowie Window leżą na samym obiekcie, a jsdom nie ma API układu strony.
          if (nazwa !== 'okno' && !(angielska in prototyp)) brakujące.push(nazwa + '.' + angielska);
        }
      }
      console.log(JSON.stringify(brakujące));
    `;
    assert.deepEqual(uruchom(skrypt), ['element.scrollIntoView', 'element.scroll', 'element.scrollTo', 'element.scrollBy', 'elementHtml.innerText']);
  });
});

describe('@polishts/wbudowane/node', () => {
  it('nadaje polskie nazwy EventEmitter i Buffer, także nazwom zdarzeń', () => {
    const wynik = uruchom(`
      const { przykład } = await import('./test/node.plts');
      console.log(JSON.stringify(przykład()));
    `);
    assert.deepEqual(wynik, { zebrane: ['a', 'b'], liczba: 1, po: 0, bufor: Buffer.from('zażółć').toString('base64'), bajty: 2 });
  });

  it('nadaje polską nazwę każdemu członkowi, którego obejmuje', () => {
    const pominięte = new Set(['constructor', 'prototype', 'length', 'name', 'caller', 'arguments']);
    // Aliasy z gen-tabele: polskie nazwy (dodane do prototypów) i angielskie, które dzięki nim są pokryte.
    const wygenerowane = WYGENEROWANE.flatMap(([, napis]) => napis.split(' ').map((para) => para.split(':') as [string, string]));
    const dodane = new Set(wygenerowane.map(([polska]) => polska));
    const nazwane = new Set(wygenerowane.map(([, angielska]) => angielska));
    const brakujące: string[] = [];
    for (const [nazwa, tabela] of Object.entries(TABELE_NODE)) {
      const angielskie = new Set(Object.values(tabela.aliasy));
      const zostaje = new Set(Object.keys(ZOSTAJE_NODE[nazwa] ?? {}).flatMap((k) => k.split(' ')));
      for (const członek of Object.getOwnPropertyNames(tabela.obiekt())) {
        if (Object.hasOwn(tabela.aliasy, członek) || pominięte.has(członek) || dodane.has(członek)) continue;
        if (!angielskie.has(członek) && !nazwane.has(członek) && !zostaje.has(członek)) brakujące.push(`${nazwa}.${członek}`);
      }
    }
    assert.deepEqual(brakujące, []);
  });
});

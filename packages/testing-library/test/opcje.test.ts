import 'global-jsdom/register';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, useState } from 'react';
import {
  ekran,
  pobierzDomyślnyNormalizator,
  pobierzKonfigurację,
  pobierzSugerowaneZapytanie,
  poczekajNa,
  poszukajPoAtrybucie,
  posprzątaj,
  renderuj,
  renderujHook,
  sformatuj,
  użytkownik,
  sformatujDom,
  skonfiguruj,
  utwórzZdarzenie,
} from '../dist/index.js';

test('konfiguracja przyjmuje polskie klucze i oddaje polskie pola', () => {
  const przedtem = pobierzKonfigurację().atrybutIdentyfikatoraTestu;
  skonfiguruj({ atrybutIdentyfikatoraTestu: 'data-id' });
  assert.equal(pobierzKonfigurację().testIdAttribute, 'data-id');
  renderuj(createElement('b', { 'data-id': 'x' }, 'tak'));
  assert.equal(ekran.pobierzPoIdentyfikatorze('x').textContent, 'tak');
  skonfiguruj((obecna) => ({ limitCzasuNarzędziAsynchronicznych: obecna.limitCzasuNarzędziAsynchronicznych + 1 }));
  assert.equal(pobierzKonfigurację().limitCzasuNarzędziAsynchronicznych, 1001);
  skonfiguruj({ atrybutIdentyfikatoraTestu: przedtem, limitCzasuNarzędziAsynchronicznych: 1000 });
  posprzątaj();
});

test('renderowanie, hooki i czekanie z polskimi nazwami', async () => {
  const kontener = document.body.appendChild(document.createElement('section'));
  const Opakowanie = ({ children }: { children?: React.ReactNode }) => createElement('em', null, children);
  const widok = renderuj(createElement('p', null, 'treść'), { kontener, opakowanie: Opakowanie });
  assert.ok(widok.kontener === kontener);
  assert.ok(widok.elementBazowy === kontener);
  assert.equal(widok.jakoFragment().textContent, 'treść');
  assert.equal(kontener.innerHTML, '<em><p>treść</p></em>');
  assert.equal(widok.pobierzPoTekście('treść').tagName, 'P');

  const hook = renderujHook((start: number) => useState(start)[0], { właściwościPoczątkowe: 5 });
  assert.equal(hook.wynik.current, 5);
  hook.przerenderuj(7);
  hook.odmontuj();

  await assert.rejects(poczekajNa(() => assert.fail('jeszcze nie'), { limitCzasu: 30, odstępCzasu: 5, poLimicieCzasu: () => new Error('za długo') }), /za długo/);
  posprzątaj();
  kontener.remove();
});

test('dopasowanie, wydruk, zdarzenia i sugestie z polskimi kluczami', () => {
  const element = document.body.appendChild(document.createElement('div'));
  element.innerHTML = '<span data-x="Kawa z mlekiem"><button>Dodaj</button></span>';
  assert.ok(poszukajPoAtrybucie('data-x', element, 'kawa', { dokładnie: false }) === element.firstChild);
  assert.equal(poszukajPoAtrybucie('data-x', element, 'kawa'), null);
  assert.equal(pobierzDomyślnyNormalizator({ przytnij: false, scalajBiałeZnaki: false })(' a  b '), ' a  b ');

  assert.match(String(sformatujDom(element, 1000, { zwięźle: false, wcięcie: 4, podświetlaj: false })), /\n {4}<span/);

  const zdarzenie = utwórzZdarzenie('własne', element, { bubbles: true }, { domyślnaInicjalizacja: { cancelable: true } });
  assert.equal(zdarzenie.bubbles, true);
  assert.equal(typeof utwórzZdarzenie.click, 'function');

  const sugestia = pobierzSugerowaneZapytanie(element.querySelector('button')!, 'get')!;
  assert.equal(sugestia.nazwaZapytania, 'Role');
  assert.equal(sugestia.metodaZapytania, 'getByRole');
  assert.equal(sugestia.wariant, 'get');
  assert.equal(sugestia.argumentyZapytania[0], 'button');
  element.remove();
});

test('zapytania, sformatuj i użytkownik przyjmują opcje po polsku', async () => {
  const kliknięcia: string[] = [];
  renderuj(
    createElement('div', null,
      createElement('button', { onClick: () => kliknięcia.push('zapisz') }, 'Zapisz'),
      createElement('button', { hidden: true }, 'Ukryty'),
      createElement('h2', null, 'Tytuł'),
      createElement('span', { className: 'a' }, 'Tekst'),
      createElement('p', null, 'Tekst'),
      createElement('input', { type: 'range', 'aria-label': 'głośność', 'aria-valuenow': 3, defaultValue: 3 })),
  );
  const zapisz: HTMLElement = ekran.pobierzPoRoli('button', { nazwa: 'Zapisz' });
  assert.equal(zapisz.textContent, 'Zapisz');
  assert.equal(ekran.pobierzWszystkiePoRoli('button', { ukryte: true }).length, 2);
  assert.equal(ekran.poszukajPoRoli<HTMLHeadingElement>('heading', { poziom: 1 }), null);
  assert.equal(ekran.pobierzPoRoli('heading', { poziom: 2, nazwa: (nazwa) => nazwa.startsWith('Ty') }).textContent, 'Tytuł');
  assert.ok(ekran.pobierzPoRoli('slider', { wartość: { teraz: 3 } }).tagName === 'INPUT');
  assert.equal(ekran.poszukajPoRoli('slider', { wartość: { teraz: 4 } }), null);
  assert.equal(ekran.pobierzPoTekście('Tekst', { selektor: 'span' }).className, 'a');
  assert.equal(ekran.pobierzWszystkiePoTekście('Tek', { dokładnie: false }).length, 2);
  assert.equal((await ekran.znajdźPoTekście('Tek', { dokładnie: false, selektor: 'p' }, { limitCzasu: 100 })).tagName, 'P');
  await assert.rejects(ekran.znajdźPoTekście('brak', undefined, { limitCzasu: 10, poLimicieCzasu: () => new Error('po limicie') }), /po limicie/);

  const formatowane = sformatuj.format({ a: [1] }, { zwięźle: true });
  assert.equal(formatowane, '{"a": [1]}');
  assert.equal(sformatuj.default({ a: { b: 1 } }, { maksGłębia: 1, zwięźle: true }), '{"a": [Object]}');

  const u = użytkownik({ pomińNajechanie: true, sprawdzajZdarzeniaWskaźnika: 0, opóźnienie: null });
  zapisz.style.pointerEvents = 'none';
  await u.kliknij(zapisz);
  assert.deepEqual(kliknięcia, ['zapisz']);
  posprzątaj();
});

import './dom.js';
import assert from 'node:assert/strict';
import '@polishts/node/register';
import { describe, it } from 'node:test';
import { act, createElement, type ComponentType } from 'react';
import { useIdentyfikator, utwórzElement, utwórzReferencję } from '../dist/index.js';
import { renderuj, utwórzKorzeń, type Korzeń } from '../dist/dom.js';


describe('polskie atrybuty i pola', () => {
  it('działają w .pltsx: atrybuty, referencje, klasy, Zawieszenie i Profiler', async () => {
    const { Formularz } = (await import('./polskie.pltsx' as string)) as { Formularz: ComponentType<{ przyRenderowaniu: () => void }> };
    const element = document.createElement('div');
    let renderowania = 0;
    const korzeń = utwórzKorzeń(element);
    await act(async () => korzeń.renderuj(createElement(Formularz, { przyRenderowaniu: () => renderowania++ })));
    assert.equal(element.querySelector('form')!.className, 'f');
    assert.equal(element.querySelector('label')!.htmlFor, 'imie');
    assert.equal(element.querySelector('input')!.placeholder, 'np. Ola');
    assert.equal(element.querySelector('span')!.outerHTML, '<span class="s" title="t">x</span>');
    assert.equal(element.querySelector('em')!.className, 'k');
    assert.equal(element.querySelector('path')!.getAttribute('fill'), 'red');
    assert.equal(element.querySelector('svg')!.getAttribute('stroke-width'), '2');
    await act(async () => element.querySelector('button')!.click());
    await act(async () => element.querySelector('b')!.click());
    assert.equal(element.querySelector('b')!.textContent, 'Ola!: 1');
    assert.ok(renderowania >= 3);
    act(() => korzeń.odmontuj());
    assert.equal(element.innerHTML, '');
  });

  it('nie rusza atrybutów komponentów ani elementów niestandardowych', () => {
    const Karta = () => null;
    assert.deepEqual(utwórzElement(Karta as ComponentType<any>, { klasa: 'x' }).props, { klasa: 'x' });
    assert.deepEqual(utwórzElement('moj-element', { klasa: 'x' } as object).props, { klasa: 'x' });
  });

  it('utwórzReferencję i renderuj z polskimi opcjami', () => {
    const referencja = utwórzReferencję<number>();
    referencja.bieżąca = 4;
    assert.equal(referencja.current, 4);
    assert.ok(Object.isSealed(referencja));
    const element = document.body.appendChild(document.createElement('div'));
    const Pole = () => createElement('i', { id: useIdentyfikator() });
    let korzeń!: Korzeń;
    act(() => void (korzeń = renderuj(createElement(Pole), element, { przedrostekIdentyfikatorów: 'pl-' })));
    assert.match(element.querySelector('i')!.id, /pl-/);
    act(() => korzeń.odmontuj());
  });
});

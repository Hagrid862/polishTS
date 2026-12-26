import './dom.js';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { useFormularz, useTablicaPól, type Formularz, type TablicaPól } from '../dist/index.js';

const skrypt = `
const { przykład } = await import('./test/przyklad.pltsx');
console.log(JSON.stringify(przykład()));
`;

type Dane = { imię: string; tagi: { nazwa: string }[] };

describe('@polishts/react-hook-form', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    const html = JSON.parse(wynik.stdout);
    assert.match(html, /<input name="imię"/);
    assert.match(html, /<output>30<\/output>/);
    assert.match(html, /<data value="30"><\/data><b>Ola<\/b><i>0<\/i>/);
    assert.match(html, /name="tagi\.0\.nazwa"/);
  });

  it('waliduje, wysyła, resetuje i edytuje tablice pól', async () => {
    let formularz!: Formularz<Dane>;
    let tablica!: TablicaPól<Dane, 'tagi'>;
    const wysłane: Dane[] = [];
    let wyślij!: () => Promise<void>;
    function Widok() {
      formularz = useFormularz<Dane>({ wartościDomyślne: { imię: '', tagi: [] }, tryb: 'onSubmit' });
      tablica = useTablicaPól({ control: formularz.kontrolka, name: 'tagi' });
      wyślij = formularz.obsłużWysłanie((dane) => {
        wysłane.push(dane);
      });
      return createElement(
        'form',
        null,
        createElement('input', formularz.zarejestruj('imię', { required: 'Podaj imię' })),
        createElement('p', null, formularz.stanFormularza.błędy.imię?.message),
        createElement('em', null, `${formularz.formState.liczbaWysłań}:${formularz.stanFormularza.czyWysłanoPomyślnie}`),
        createElement('span', null, tablica.pola.map((p) => p.nazwa).join(',')),
      );
    }
    const element = document.createElement('div');
    const korzeń = createRoot(element);
    await act(async () => korzeń.render(createElement(Widok)));

    await act(() => wyślij());
    assert.equal(element.querySelector('p')!.textContent, 'Podaj imię');
    assert.equal(wysłane.length, 0);

    await act(async () => formularz.ustawWartość('imię', 'Jan'));
    await act(async () => tablica.dopisz([{ nazwa: 'b' }, { nazwa: 'c' }]));
    await act(async () => tablica.dopiszNaPoczątku({ nazwa: 'a' }));
    await act(async () => tablica.przenieś(2, 0));
    await act(async () => tablica.skasuj(1));
    assert.equal(element.querySelector('span')!.textContent, 'c,b');

    await act(() => wyślij());
    assert.deepEqual(wysłane, [{ imię: 'Jan', tagi: [{ nazwa: 'c' }, { nazwa: 'b' }] }]);
    assert.equal(element.querySelector('em')!.textContent, '2:true');

    await act(async () => formularz.zresetuj());
    assert.equal(formularz.pobierzWartości('imię'), '');
    await act(async () => formularz.ustawBłąd('imię', { message: 'zajęte' }));
    assert.equal(element.querySelector('p')!.textContent, 'zajęte');
    await act(async () => formularz.wyczyśćBłędy());
    assert.equal(element.querySelector('p')!.textContent, '');
    act(() => korzeń.unmount());
  });

  it('zachowuje typy nazw i wartości pól', () => {
    const sprawdzTypy = (formularz: Formularz<Dane>) => {
      const imię: string = formularz.pobierzWartości('imię');
      // @ts-expect-error nie ma takiego pola
      formularz.zarejestruj('nazwisko');
      // @ts-expect-error imię jest ciągiem
      formularz.ustawWartość('imię', 1);
      return imię;
    };
    assert.ok(sprawdzTypy);
  });
});

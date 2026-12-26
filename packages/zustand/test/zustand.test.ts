import './dom.js';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { połączStan, subskrypcjaZWyborem, useMagazyn, utwórzMagazyn, utwórzMagazynBezReacta } from '../dist/index.js';

const skrypt = `
const { przykład } = await import('./test/przyklad.pltsx');
console.log(JSON.stringify(przykład()));
`;

describe('@polishts/zustand', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    const { licznik, zapisane, html } = JSON.parse(wynik.stdout);
    assert.equal(licznik, 2);
    assert.equal(JSON.parse(zapisane).state.licznik, 2);
    assert.equal(html.replaceAll('<!-- -->', ''), '<p>Licznik: 0, krok: 2</p>');
  });

  it('renderuje komponenty ponownie po zmianie magazynu', async () => {
    const useLicznik = utwórzMagazyn(połączStan({ n: 0 }, (ustaw) => ({ dodaj: () => ustaw((s) => ({ n: s.n + 1 })) })));
    const osobny = utwórzMagazynBezReacta<{ tekst: string }>()(() => ({ tekst: 'a' }));
    function Widok() {
      const n = useLicznik((s) => s.n);
      const tekst = useMagazyn(osobny, (s) => s.tekst);
      return createElement('p', null, `${n}${tekst}`);
    }
    const element = document.createElement('div');
    const korzeń = createRoot(element);
    await act(async () => korzeń.render(createElement(Widok)));
    assert.equal(element.textContent, '0a');
    await act(async () => {
      useLicznik.pobierzStan().dodaj();
      osobny.ustawStan({ tekst: 'b' });
    });
    assert.equal(element.textContent, '1b');
    assert.equal(useLicznik.pobierzStanPoczątkowy().n, 0);
    act(() => korzeń.unmount());
  });

  it('zachowuje działanie i typy middleware’u', () => {
    const magazyn = utwórzMagazynBezReacta(subskrypcjaZWyborem(() => ({ a: 1, b: 1 })));
    const widziane: number[] = [];
    const przestań = magazyn.subskrybuj((s) => s.a, (a) => widziane.push(a));
    magazyn.ustawStan({ b: 2 });
    magazyn.ustawStan({ a: 5 });
    przestań();
    magazyn.ustawStan({ a: 6 });
    assert.deepEqual(widziane, [5]);
    const sprawdzTypy = () => {
      // @ts-expect-error nie ma takiego pola
      magazyn.ustawStan({ c: 1 });
      const n: string = 'x';
      // @ts-expect-error a jest liczbą
      magazyn.ustawStan({ a: n });
    };
    assert.ok(sprawdzTypy);
  });
});

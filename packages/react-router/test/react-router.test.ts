import './dom.js';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import {
  DostawcaTrasownika,
  dopasujŚcieżkę,
  przekieruj,
  useBłądTrasy,
  czyBłądOdpowiedzi,
  useDaneAkcji,
  useDaneŁadowarki,
  useNawigacja,
  utwórzTrasownikWPamięci,
  wygenerujŚcieżkę,
} from '../dist/index.js';

const skrypt = `
const { przykład } = await import('./test/przyklad.pltsx');
console.log(JSON.stringify(przykład()));
`;

describe('@polishts/react-router', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    const html = JSON.parse(wynik.stdout).replaceAll('<!-- -->', '');
    assert.match(html, /<main><a href="\/uzytkownik\/1"[^>]*>Profil<\/a><h1>Ola #1 posty<\/h1><\/main>/);
    assert.match(html, /<p>O nas<\/p>$/);
  });

  it('uruchamia ładowarki, akcje, przekierowania i nawigację', async () => {
    let przejdź!: ReturnType<typeof useNawigacja>;
    function Lista() {
      przejdź = useNawigacja();
      const dane = useDaneŁadowarki<() => string[]>();
      const zapisano = useDaneAkcji<() => string>();
      return createElement('p', null, `${dane.join(',')}|${zapisano ?? ''}`);
    }
    function Błąd() {
      const błąd = useBłądTrasy();
      return createElement('p', null, czyBłądOdpowiedzi(błąd) ? `błąd ${błąd.status}` : 'inny');
    }
    const lista: string[] = ['a'];
    const trasownik = utwórzTrasownikWPamięci([
      {
        path: '/',
        loader: () => [...lista],
        action: async () => {
          lista.push('b');
          return 'ok';
        },
        Component: Lista,
        ErrorBoundary: Błąd,
      },
      { path: '/stare', loader: () => przekieruj('/') },
    ]);
    const element = document.createElement('div');
    const korzeń = createRoot(element);
    const czekaj = () => new Promise((r) => setTimeout(r, 20));
    await act(async () => {
      korzeń.render(createElement(DostawcaTrasownika, { router: trasownik }));
      await czekaj();
    });
    assert.equal(element.textContent, 'a|');
    await act(async () => {
      await trasownik.navigate('/', { formMethod: 'post', formData: new FormData() });
    });
    assert.equal(element.textContent, 'a,b|ok');
    await act(async () => {
      await przejdź('/stare');
    });
    assert.equal(trasownik.state.location.pathname, '/');
    await act(async () => {
      await przejdź('/nie-ma');
    });
    assert.equal(element.textContent, 'błąd 404');
    act(() => korzeń.unmount());
    trasownik.dispose();
  });

  it('buduje i dopasowuje ścieżki z typowanymi parametrami', () => {
    assert.equal(wygenerujŚcieżkę('/u/:id', { id: '7' }), '/u/7');
    assert.equal(dopasujŚcieżkę('/u/:id', '/u/7')?.params.id, '7');
    const sprawdzTypy = () => {
      // @ts-expect-error brakuje parametru id
      wygenerujŚcieżkę('/u/:id', { nazwa: '7' });
    };
    assert.ok(sprawdzTypy);
  });
});

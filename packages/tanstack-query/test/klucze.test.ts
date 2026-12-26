import './dom.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { DostawcaKlientaZapytań, KlientZapytań, useMutacja, useZapytanie } from '../dist/index.js';

test('polskie klucze opcji i pola wyników wywołują ponowne renderowanie', async (t) => {
  const klient = new KlientZapytań();
  t.after(() => klient.wyczyść());
  let zapisz!: (nazwa: string) => Promise<string>;
  function Widok() {
    const zapytanie = useZapytanie({ kluczZapytania: ['x'], funkcjaZapytania: async () => 'kawa', ponawiaj: false });
    const mutacja = useMutacja({ funkcjaMutacji: async (nazwa: string) => nazwa.toUpperCase() });
    zapisz = mutacja.mutujAsynchronicznie;
    if (zapytanie.czySukces) {
      const dane: string = zapytanie.dane;
      return createElement('p', null, `${dane}|${mutacja.dane ?? ''}`);
    }
    return createElement('p', null, zapytanie.czyOczekuje ? 'ładowanie' : 'inny');
  }
  const element = document.createElement('div');
  const korzeń = createRoot(element);
  const czekaj = () => new Promise((ok) => setTimeout(ok, 30));
  await act(async () => {
    korzeń.render(createElement(DostawcaKlientaZapytań, { client: klient }, createElement(Widok)));
    await czekaj();
  });
  await act(czekaj);
  assert.equal(element.textContent, 'kawa|');
  await act(async () => {
    await zapisz('herbata');
    await czekaj();
  });
  await act(czekaj);
  assert.equal(element.textContent, 'kawa|HERBATA');
  act(() => korzeń.unmount());
  klient.wyczyść();
});

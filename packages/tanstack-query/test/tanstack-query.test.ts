import './dom.js';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import {
  DostawcaKlientaZapytań,
  KlientZapytań,
  opcjeZapytania,
  pomińZapytanie,
  useKlientZapytań,
  useMutacja,
  useZapytanie,
} from '../dist/index.js';

const skrypt = `
const { przykład } = await import('./test/przyklad.pltsx');
console.log(JSON.stringify(await przykład()));
`;

describe('@polishts/tanstack-query', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.equal(JSON.parse(wynik.stdout), 'kawa <ul><li>kawa</li></ul>');
  });

  it('pobiera, modyfikuje i unieważnia', async () => {
    const dane = ['a'];
    const opcje = opcjeZapytania({ queryKey: ['x'], queryFn: async () => dane.join('') });
    // Bez timerów sprzątania pamięci, które trzymałyby proces testów.
    const klient = new KlientZapytań({ defaultOptions: { queries: { gcTime: Infinity }, mutations: { gcTime: Infinity } } });
    let dodaj!: (litera: string) => Promise<number>;
    function Widok() {
      const k = useKlientZapytań();
      const { data } = useZapytanie(opcje);
      const pominięte = useZapytanie({ queryKey: ['nic'], queryFn: pomińZapytanie });
      const mutacja = useMutacja({
        mutationFn: async (litera: string) => dane.push(litera),
        onSuccess: () => k.unieważnijZapytania({ queryKey: opcje.queryKey }),
      });
      dodaj = mutacja.mutateAsync;
      return createElement('p', null, `${data ?? '...'} ${pominięte.fetchStatus}`);
    }
    const element = document.createElement('div');
    const korzeń = createRoot(element);
    // Osobny `act`: efekty (a więc pobieranie) ruszają dopiero po zakończeniu poprzedniego.
    const czekaj = () => act(() => new Promise<void>((r) => setTimeout(r, 30)));
    await act(async () => {
      korzeń.render(createElement(DostawcaKlientaZapytań, { client: klient }, createElement(Widok)));
    });
    await czekaj();
    assert.equal(element.textContent, 'a idle');
    await act(async () => {
      await dodaj('b');
    });
    await czekaj();
    assert.equal(element.textContent, 'ab idle');
    await act(async () => {
      klient.ustawDaneZapytania(opcje.queryKey, 'z pamięci');
    });
    await czekaj();
    assert.equal(element.textContent, 'z pamięci idle');
    assert.equal(klient.pobierzStanZapytania(opcje.queryKey)?.status, 'success');
    klient.skasujZapytania();
    assert.equal(klient.pobierzDaneZapytania(opcje.queryKey), undefined);
    act(() => korzeń.unmount());
    klient.wyczyść();
  });

  it('zachowuje typy danych klucza zapytania', () => {
    const opcje = opcjeZapytania({ queryKey: ['x'], queryFn: async () => 1 });
    const sprawdzTypy = (klient: KlientZapytań) => {
      const n: number | undefined = klient.pobierzDaneZapytania(opcje.queryKey);
      // @ts-expect-error dane są liczbą
      klient.ustawDaneZapytania(opcje.queryKey, 'tekst');
      return n;
    };
    assert.ok(sprawdzTypy);
  });
});

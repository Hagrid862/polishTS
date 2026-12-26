import './dom.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { act, createElement, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BłądAnulowania,
  DostawcaKlientaZapytań,
  GranicaNawodnienia,
  GranicaResetuBłędów,
  KlientZapytań,
  MenedżerSieci,
  ObserwatorMutacji,
  ObserwatorZapytania,
  PamięćZapytań,
  eksperymentalne_zapytanieStrumieniowane,
  menedżerFokusu,
  menedżerSieci,
  nawodnij,
  odwodnij,
  opcjeZapytania,
  opcjeZapytaniaNieskończonego,
  useStanMutacji,
  useZapytania,
  useZapytanieNieskończone,
  useZapytanieZawieszające,
} from '../dist/index.js';

// Bez timerów sprzątania pamięci, które trzymałyby proces testów.
const bezSprzątania = { opcjeDomyślne: { zapytania: { czasPrzechowywania: Infinity, ponawiaj: false }, mutacje: { czasPrzechowywania: Infinity } } };

test('metody klienta przyjmują polskie opcje i oddają polskie pola', async (t) => {
  const błędy: string[] = [];
  const pamięć = new PamięćZapytań({ przyBłędzie: (błąd) => błędy.push(błąd.message) });
  const klient = new KlientZapytań({ ...bezSprzątania, pamięćZapytań: pamięć });
  t.after(() => klient.wyczyść());

  assert.equal(klient.pobierzOpcjeDomyślne().zapytania?.gcTime, Infinity);
  const liczba: number = await klient.pobierzZapytanie({ kluczZapytania: ['a'], funkcjaZapytania: async () => 7 });
  assert.equal(liczba, 7);
  await assert.rejects(klient.pobierzZapytanie({ kluczZapytania: ['zły'], funkcjaZapytania: async () => Promise.reject(new Error('oj')) }), /oj/);
  assert.deepEqual(błędy, ['oj']);

  klient.ustawDaneZapytania(['a'], 8, { czasAktualizacji: 5 });
  const stan = klient.pobierzStanZapytania<number>(['a']);
  assert.equal(stan?.dane, 8);
  assert.equal(stan?.czasAktualizacjiDanych, 5);
  assert.equal(klient.pobierzDaneZapytań({ kluczZapytania: ['a'], dokładnie: true }).length, 1);

  const zapytanie = pamięć.znajdź({ kluczZapytania: ['a'] })!;
  assert.equal(zapytanie.stan.dane, 8);
  assert.equal(zapytanie.skrótZapytania, '["a"]');
  assert.equal(zapytanie.czyAktywne(), false);
  assert.equal(pamięć.pobierzWszystkie().length, 2);

  const strony = await klient.pobierzNieskończone({
    kluczZapytania: ['n'],
    funkcjaZapytania: async ({ pageParam }) => `s${pageParam}`,
    parametrPierwszejStrony: 0,
    parametrNastępnejStrony: (_, __, p) => p + 1,
    strony: 2,
  });
  assert.deepEqual(strony.strony, ['s0', 's1']);
  assert.deepEqual(strony.parametryStron, [0, 1]);

  await klient.unieważnijZapytania({ kluczZapytania: ['a'] }, { anulujTrwające: true });
  assert.equal(zapytanie.stan.czyUnieważnione, true);
  klient.skasujZapytania({ kluczZapytania: ['a'] });
  assert.equal(klient.pobierzDaneZapytania(['a']), undefined);
  assert.equal(klient.pobierzDaneZapytania(['zły']), undefined);
  assert.equal(pamięć.pobierzWszystkie().length, 2);
  assert.equal(new BłądAnulowania({ cicho: true }).cicho, true);
});

test('obserwatory i menedżery mają polskie metody', async (t) => {
  const klient = new KlientZapytań(bezSprzątania);
  t.after(() => klient.wyczyść());
  const obserwator = new ObserwatorZapytania(klient, { queryKey: ['o'], queryFn: async () => 1 });
  obserwator.ustawOpcje({ kluczZapytania: ['o'], funkcjaZapytania: async () => 2 });
  const odsubskrybuj = obserwator.subskrybuj(() => {});
  assert.equal(obserwator.maNasłuchujących(), true);
  assert.equal((await obserwator.odśwież({ anulujTrwające: true })).dane, 2);
  assert.equal(obserwator.pobierzBieżącyWynik().czySukces, true);
  odsubskrybuj();
  obserwator.zniszcz();

  const mutacja = new ObserwatorMutacji(klient, { mutationFn: async (n: number) => n * 2 });
  const wywołane: number[] = [];
  const stop = mutacja.subskrybuj(() => {});
  await mutacja.mutuj(3, { poSukcesie: (wynik: number) => wywołane.push(wynik) } as object);
  assert.deepEqual(wywołane, [6]);
  assert.equal(mutacja.pobierzBieżącyWynik().dane, 6);
  stop();

  const poprzedniFokus = menedżerFokusu.czyMaFokus();
  menedżerFokusu.ustawFokus(false);
  assert.equal(menedżerFokusu.isFocused(), false);
  menedżerFokusu.ustawFokus(poprzedniFokus);
  const sieć: MenedżerSieci = menedżerSieci;
  assert.equal(sieć.czyPołączony(), true);
});

test('strumieniowane zapytanie przyjmuje polskie klucze', async (t) => {
  const klient = new KlientZapytań(bezSprzątania);
  t.after(() => klient.wyczyść());
  const funkcjaZapytania = eksperymentalne_zapytanieStrumieniowane({
    funkcjaStrumienia: async function* () {
      yield 'a';
      yield 'b';
    },
    reduktor: (zebrane: string, fragment: string) => zebrane + fragment,
    wartośćPoczątkowa: '>',
  });
  assert.equal(await klient.pobierzZapytanie({ kluczZapytania: ['s'], funkcjaZapytania }), '>ab');
});

test('hooki, odwadnianie i komponenty z polskimi kluczami', async (t) => {
  const serwer = new KlientZapytań(bezSprzątania);
  const klient = new KlientZapytań(bezSprzątania);
  t.after(() => {
    serwer.wyczyść();
    klient.wyczyść();
  });
  await serwer.pobierzZapytanie({ kluczZapytania: ['z serwera'], funkcjaZapytania: async () => 'gotowe' });
  const odwodnione = odwodnij(serwer, { czyOdwadniaćZapytanie: () => true });
  assert.equal(odwodnione.zapytania[0]!.skrótZapytania, '["z serwera"]');
  nawodnij(klient, odwodnione, { opcjeDomyślne: { zapytania: { czasPrzechowywania: Infinity } } });
  assert.equal(klient.pobierzDaneZapytania(['z serwera']), 'gotowe');

  const nieskończone = opcjeZapytaniaNieskończonego({
    kluczZapytania: ['n'],
    funkcjaZapytania: async ({ pageParam }) => pageParam,
    parametrPierwszejStrony: 1,
    parametrNastępnejStrony: (ostatnia) => (ostatnia < 2 ? ostatnia + 1 : undefined),
  });
  const jeden = opcjeZapytania({ kluczZapytania: ['j'], funkcjaZapytania: async () => 'j' });
  assert.equal(jeden.kluczZapytania, jeden.queryKey);

  let następna!: () => Promise<unknown>;
  function Widok() {
    const zawieszone = useZapytanieZawieszające(jeden);
    const strony = useZapytanieNieskończone(nieskończone);
    const para = useZapytania({ zapytania: [{ kluczZapytania: ['p'], funkcjaZapytania: async () => 5 }], połącz: (wyniki) => wyniki[0].dane ?? 0 });
    const stany = useStanMutacji({ filtry: { kluczMutacji: ['m'] } });
    następna = strony.pobierzNastępnąStronę;
    return createElement('p', null, `${zawieszone.dane}|${strony.dane?.strony.join(',') ?? ''}|${String(strony.maNastępnąStronę)}|${para}|${stany.length}`);
  }
  const element = document.createElement('div');
  const korzeń = createRoot(element);
  const czekaj = () => act(() => new Promise<void>((r) => setTimeout(r, 30)));
  await act(async () => {
    korzeń.render(
      createElement(DostawcaKlientaZapytań, { klient },
        createElement(GranicaNawodnienia, { stan: odwodnione },
          createElement(GranicaResetuBłędów, {
            children: ({ czyZresetowano, zresetuj }) => {
              assert.equal(czyZresetowano(), false);
              assert.equal(typeof zresetuj, 'function');
              return createElement(Suspense, { fallback: '...' }, createElement(Widok));
            },
          }))),
    );
  });
  await czekaj();
  assert.equal(element.textContent, 'j|1|true|5|0');
  await act(async () => {
    await następna();
  });
  await czekaj();
  assert.equal(element.textContent, 'j|1,2|false|5|0');
  act(() => korzeń.unmount());
});

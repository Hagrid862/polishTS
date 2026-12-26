import './dom.js';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import {
  DostawcaTrasownika,
  Formularz,
  czyBłądOdpowiedzi,
  dopasujTrasy,
  dopasujŚcieżkę,
  parsujŚcieżkę,
  rozwiążŚcieżkę,
  usePobieracz,
  useNawigacja,
  useLokalizacja,
  utwórzCiasteczko,
  utwórzKontekstTrasownika,
  utwórzMagazynSesji,
  utwórzObsługęStatyczną,
  utwórzSesjeWCiasteczkach,
  utwórzTrasownikWPamięci,
  utwórzŚcieżkę,
  DostawcaKontekstuTrasownika,
} from '../dist/index.js';

const skrypt = `
const { przykładZObiektami, przykładZElementami } = await import('./test/polskie.pltsx');
console.log(JSON.stringify([przykładZObiektami(), przykładZElementami()]));
`;

const czekaj = () => new Promise((dalej) => setTimeout(dalej, 20));

describe('polskie nazwy w react-routerze', () => {
  it('komponenty i obiekty tras przyjmują polskie propsy', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    const [obiekty, elementy] = JSON.parse(wynik.stdout).map((html: string) => html.replaceAll('<!-- -->', ''));
    assert.match(obiekty, /<main class="układ">/);
    assert.match(obiekty, /<a class="menu" title="O nas" href="\/o-nas"[^>]*>O nas<\/a>/);
    assert.match(obiekty, /<a aria-current="page" class="aktywny" href="\/"[^>]*>Start<\/a>/);
    assert.match(obiekty, /<form class="formularz"[^>]*action="\/zapisz" method="post"><input required="" name="imię"\/><\/form>/);
    assert.match(obiekty, /<p>\/\?q=1<\/p><i>start<\/i>/);
    assert.match(elementy, /<a[^>]*href="\/sklep"[^>]*>wyżej<\/a>/);
  });

  it('nawigacja, pobieracz i stan trasownika mają polskie opcje i pola', async () => {
    let nawiguj!: ReturnType<typeof useNawigacja>;
    let lokalizacja!: ReturnType<typeof useLokalizacja>;
    let pobieracz!: ReturnType<typeof usePobieracz<string>>;
    const formularze: unknown[] = [];
    const nawigacje: unknown[] = [];
    function Strona() {
      nawiguj = useNawigacja();
      lokalizacja = useLokalizacja();
      pobieracz = usePobieracz<string>({ klucz: 'p' });
      formularze.push(pobieracz.Formularz);
      nawigacje.push(nawiguj);
      return createElement(pobieracz.Formularz, { akcja: '/', metoda: 'post', klasa: 'f' }, pobieracz.dane ?? 'brak');
    }
    const trasownik = utwórzTrasownikWPamięci([{
      ścieżka: '/',
      komponent: Strona,
      akcja: async ({ request }) => `zapisano ${(await request.formData()).get('imię')}`,
    }]);
    const element = document.createElement('div');
    const korzeń = createRoot(element);
    await act(async () => {
      korzeń.render(createElement(DostawcaTrasownika, { trasownik }));
      await czekaj();
    });
    assert.equal(element.querySelector('form')?.className, 'f');
    assert.equal(pobieracz.stan, 'idle');

    await act(async () => {
      await pobieracz.wyślij({ imię: 'Ola' }, { metoda: 'post', akcja: '/' });
      await czekaj();
    });
    assert.equal(pobieracz.dane, 'zapisano Ola');
    assert.equal(element.textContent, 'zapisano Ola');

    await act(async () => {
      await nawiguj({ ścieżka: '/', zapytanie: '?a=1' }, { stan: { z: 1 }, zastąp: true });
      await czekaj();
    });
    assert.equal(lokalizacja.zapytanie, '?a=1');
    assert.deepEqual(lokalizacja.stan, { z: 1 });
    assert.equal(trasownik.stan.lokalizacja.ścieżka, '/');
    assert.equal(trasownik.stan.akcjaHistorii, 'REPLACE');
    await act(async () => {
      await trasownik.nawiguj('/?b=2', { stan: 2 });
      await czekaj();
    });
    assert.equal(trasownik.stan.lokalizacja.stan, 2);
    // Kolejne rendery dostają te same opakowania, więc formularz się nie montuje od nowa.
    assert.equal(new Set(formularze).size, 1);
    assert.equal(new Set(nawigacje).size <= 2, true);
    assert.notEqual(pobieracz.Formularz, Formularz);
    act(() => korzeń.unmount());
    trasownik.zwolnij();
  });

  it('ścieżki i dopasowania', () => {
    const ścieżka = dopasujŚcieżkę({ ścieżka: '/Sklep/:nazwa', uwzględniajWielkośćLiter: true, doKońca: false }, '/Sklep/buty/1');
    assert.equal(ścieżka?.parametry.nazwa, 'buty');
    assert.equal(ścieżka?.podstawaŚcieżki, '/Sklep/buty');
    assert.equal(dopasujTrasy([{ ścieżka: '/a', identyfikator: 'a' }], { ścieżka: '/a' })?.[0]?.trasa.id, 'a');
    assert.equal(utwórzŚcieżkę({ ścieżka: '/a', zapytanie: 'x=1', fragment: 'y' }), '/a?x=1#y');
    assert.equal(parsujŚcieżkę('/a?x=1#y').fragment, '#y');
    assert.equal(rozwiążŚcieżkę('b', '/a').ścieżka, '/a/b');
  });

  it('ciasteczka i sesje', async () => {
    const ciasteczko = utwórzCiasteczko('motyw', { maksWiek: 60, tylkoHttp: true, taSamaWitryna: 'strict' });
    assert.equal(ciasteczko.nazwa, 'motyw');
    assert.equal(ciasteczko.czyPodpisane, false);
    const nagłówek = await ciasteczko.serializuj('ciemny', { bezpieczne: true });
    assert.match(nagłówek, /Max-Age=60.*HttpOnly.*Secure.*SameSite=Strict/);
    assert.equal(await ciasteczko.parsuj(nagłówek.split(';')[0]!), 'ciemny');

    const magazyn = utwórzSesjeWCiasteczkach({ ciasteczko: { nazwa: 's', sekrety: ['tajne'], maksWiek: 10 } });
    const sesja = await magazyn.pobierzSesję(null);
    sesja.ustaw('kto', 'Ola');
    sesja.ustawJednorazowo('komunikat', 'cześć');
    assert.equal(sesja.ma('kto'), true);
    const zapisana = await magazyn.zatwierdźSesję(sesja, { domena: 'przyklad.pl' });
    assert.match(zapisana, /^s=.*Domain=przyklad\.pl/);
    const odczytana = await magazyn.pobierzSesję(zapisana.split(';')[0]!);
    assert.equal(odczytana.pobierz('komunikat'), 'cześć');
    odczytana.skasuj('kto');
    assert.equal(odczytana.ma('kto'), false);
    assert.match(await magazyn.zniszczSesję(odczytana), /Expires=Thu, 01 Jan 1970/);

    const dane = new Map<string, object>();
    const własny = utwórzMagazynSesji({
      ciasteczko: utwórzCiasteczko('w', { maksWiek: 5 }),
      utwórzDane: async (d) => (dane.set('1', d), '1'),
      czytajDane: async (id) => dane.get(id) ?? null,
      zaktualizujDane: async (id, d) => void dane.set(id, d),
      skasujDane: async (id) => void dane.delete(id),
    });
    const nowa = await własny.pobierzSesję(null);
    nowa.ustaw('a', 1);
    assert.match(await własny.zatwierdźSesję(nowa), /^w=.*Max-Age=5/);
    assert.equal(dane.size, 1);
  });

  it('obsługa statyczna, konteksty i błędy', async () => {
    const kontekst = utwórzKontekstTrasownika('domyślna');
    assert.equal(kontekst.wartośćDomyślna, 'domyślna');
    const dostawca = new DostawcaKontekstuTrasownika();
    dostawca.ustaw(kontekst, 'inna');
    assert.equal(dostawca.pobierz(kontekst), 'inna');

    const obsługa = utwórzObsługęStatyczną([{ identyfikator: 'a', ścieżka: '/', ładowarka: () => 5, element: null }]);
    assert.equal(obsługa.trasyDanych[0]?.id, 'a');
    const wynik = await obsługa.odpytaj(new Request('http://localhost/'));
    assert.ok(!(wynik instanceof Response));
    assert.deepEqual((wynik as any).daneŁadowarek, { a: 5 });
    assert.equal((wynik as any).kodStatusu, 200);

    const błąd = (await obsługa.odpytaj(new Request('http://localhost/brak')) as any).błędy.a;
    assert.ok(czyBłądOdpowiedzi(błąd));
    assert.equal(błąd.status, 404);
    assert.equal(błąd.tekstStatusu, 'Not Found');
  });
});

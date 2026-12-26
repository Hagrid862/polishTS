import './dom.js';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { act, createElement, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  DostawcaFormularza,
  FormularzWysyłany,
  KomunikatBłędu,
  Kontroler,
  Obserwator,
  StanFormularzaKomponent,
  useFormularz,
  useKontroler,
  useObserwowanie,
  useStanFormularza,
  useTablicaPól,
  utwórzKontrolkęFormularza,
  type Formularz,
  type TablicaPól,
} from '../dist/index.js';

type Dane = { imię: string; wiek: number; tagi: { nazwa: string }[] };

async function renderuj(widok: () => ReactNode) {
  const element = document.createElement('div');
  document.body.append(element);
  const korzeń = createRoot(element);
  await act(async () => korzeń.render(createElement(widok)));
  return { element, posprzątaj: () => { act(() => korzeń.unmount()); element.remove(); } };
}

const tekst = (element: Element, wybór: string) => element.querySelector(wybór)!.textContent;

describe('polskie klucze opcji i pola wyników', () => {
  it('przyjmuje polskie reguły i opcje metod formularza', async () => {
    let formularz!: Formularz<Dane>;
    const wysłane: Dane[] = [];
    let wyślij!: () => Promise<void>;
    function Widok() {
      formularz = useFormularz<Dane>({ wartościDomyślne: { imię: '', wiek: 1, tagi: [] } });
      wyślij = formularz.obsłużWysłanie((dane) => void wysłane.push(dane));
      return createElement(
        'form',
        null,
        createElement('input', formularz.zarejestruj('imię', {
          wymagane: 'Podaj imię',
          minimalnaDługość: { wartość: 3, komunikat: 'Za krótkie' },
        })),
        createElement('p', null, formularz.stanFormularza.błędy.imię?.komunikat),
        createElement('em', null, formularz.stanFormularza.błędy.imię?.rodzaj),
        createElement('b', null, String(formularz.stanFormularza.czyZmieniony)),
      );
    }
    const { element, posprzątaj } = await renderuj(Widok);
    await act(() => wyślij());
    assert.equal(tekst(element, 'p'), 'Podaj imię');
    assert.equal(tekst(element, 'em'), 'required');
    await act(async () => formularz.ustawWartość('imię', 'Al', { zWalidacją: true, oznaczJakoZmienione: true }));
    assert.equal(tekst(element, 'p'), 'Za krótkie');
    assert.equal(tekst(element, 'b'), 'true');

    await act(async () => formularz.ustawBłąd('imię', { rodzaj: 'serwer', komunikat: 'zajęte' }, { ustawiajFokus: true }));
    assert.ok(document.activeElement === element.querySelector('input'));
    const stan = formularz.pobierzStanPola('imię');
    assert.equal(stan.błąd?.komunikat, 'zajęte');
    assert.equal(stan.błąd?.rodzaj, 'serwer');
    assert.equal(stan.czyNiepoprawny, true);
    assert.equal(stan.czyZmieniony, true);
    assert.equal(formularz.pobierzBłędy('imię')?.message, 'zajęte');
    assert.deepEqual(formularz.pobierzWartości(undefined, { zmienionePola: true }), { imię: 'Al' });

    await act(async () => formularz.zresetujPole('imię', { zachowajBłąd: true, wartośćDomyślna: 'Ewa' }));
    assert.equal(formularz.pobierzWartości('imię'), 'Ewa');
    assert.equal(tekst(element, 'p'), 'zajęte');
    await act(async () => formularz.zresetuj({ imię: 'Jan', wiek: 2, tagi: [] }, { zachowajWartościDomyślne: true }));
    assert.equal(formularz.formState.wartościDomyślne?.imię, 'Ewa');
    assert.equal(formularz.pobierzWartości('imię'), 'Jan');
    // Stabilna tożsamość, żeby polskie metody mogły stać w zależnościach efektów.
    assert.equal(formularz.zarejestruj, formularz.zarejestruj);
    posprzątaj();
  });

  it('subskrybuje i obserwuje zmiany po polsku', async () => {
    let formularz!: Formularz<Dane>;
    function Widok() {
      formularz = useFormularz<Dane>({ wartościDomyślne: { imię: 'a', wiek: 1, tagi: [] } });
      return createElement('input', formularz.zarejestruj('imię'));
    }
    const { posprzątaj } = await renderuj(Widok);
    const widziane: unknown[] = [];
    const anuluj = formularz.subskrybuj({
      nazwa: 'imię',
      stanFormularza: { wartości: true },
      funkcjaZwrotna: (dane) => widziane.push(dane.wartości.imię, dane.nazwa),
    });
    const obserwacja = formularz.obserwuj((wartości, informacja) => widziane.push(informacja.nazwa));
    await act(async () => formularz.ustawWartość('imię', 'b'));
    anuluj();
    obserwacja.anulujSubskrypcję();
    await act(async () => formularz.ustawWartość('imię', 'c'));
    assert.deepEqual(widziane.sort(), ['b', 'imię', 'imię']);
    posprzątaj();
  });

  it('obsługuje kontroler, obserwowanie, stan i komunikaty', async () => {
    let formularz!: Formularz<Dane>;
    let zmień!: (wartość: string) => void;
    function Pole() {
      const { pole, stanPola } = useKontroler({ kontrolka: formularz.kontrolka, nazwa: 'imię', reguły: { wymagane: 'Wymagane' } });
      const imię: string = pole.wartość;
      zmień = pole.przyZmianie;
      return createElement('i', null, `${imię}|${pole.nazwa}|${stanPola.błąd?.komunikat ?? ''}|${stanPola.czyZmieniony}`);
    }
    function Widok() {
      formularz = useFormularz<Dane>({ tryb: 'onChange', wartościDomyślne: { imię: 'a', wiek: 7, tagi: [] } });
      const wiek: number = useObserwowanie({ kontrolka: formularz.kontrolka, nazwa: 'wiek' });
      const podwojony: number = useObserwowanie({ kontrolka: formularz.kontrolka, nazwa: 'wiek', oblicz: (w) => w * 2 });
      const stan = useStanFormularza({ kontrolka: formularz.kontrolka });
      return createElement(
        DostawcaFormularza<Dane>,
        { ...formularz, children: null },
        createElement(Pole),
        createElement('u', null, `${wiek}|${podwojony}|${stan.czyZmieniony}`),
        createElement(Kontroler<Dane, 'wiek'>, {
          kontrolka: formularz.kontrolka,
          nazwa: 'wiek',
          renderuj: ({ pole, stanFormularza }) => createElement('s', null, `${pole.wartość}|${stanFormularza.liczbaWysłań}`),
        }),
        createElement(Obserwator as any, { kontrolka: formularz.kontrolka, nazwa: 'imię', renderuj: (w: string) => createElement('q', null, w) }),
        createElement(StanFormularzaKomponent<Dane>, {
          kontrolka: formularz.kontrolka,
          renderuj: (s) => createElement('b', null, String(s.czyPoprawny)),
        }),
        createElement(KomunikatBłędu<Dane>, {
          kontrolka: formularz.kontrolka,
          nazwa: 'imię',
          jako: 'mark',
          renderuj: ({ komunikat }) => `błąd: ${komunikat}`,
        }),
      ) as ReactNode;
    }
    const { element, posprzątaj } = await renderuj(Widok);
    assert.equal(tekst(element, 'i'), 'a|imię||false');
    assert.equal(tekst(element, 'u'), '7|14|false');
    assert.equal(tekst(element, 's'), '7|0');
    assert.equal(tekst(element, 'q'), 'a');
    await act(async () => zmień(''));
    assert.equal(tekst(element, 'i'), '|imię|Wymagane|true');
    assert.equal(tekst(element, 'u'), '7|14|true');
    assert.equal(tekst(element, 'b'), 'false');
    assert.equal(element.textContent!.includes('błąd: Wymagane'), true);
    posprzątaj();
  });

  it('przyjmuje opcje tablicy pól po polsku', async () => {
    let tablica!: TablicaPól<Dane, 'tagi'>;
    function Widok() {
      const formularz = useFormularz<Dane>({ wartościDomyślne: { imię: '', wiek: 1, tagi: [] } });
      tablica = useTablicaPól({ kontrolka: formularz.kontrolka, nazwa: 'tagi', nazwaKlucza: 'klucz' }) as unknown as TablicaPól<Dane, 'tagi'>;
      return createElement('form', null, ...tablica.pola.map((p, i) => createElement('input', { ...formularz.zarejestruj(`tagi.${i}.nazwa`), key: (p as any).klucz })));
    }
    const { element, posprzątaj } = await renderuj(Widok);
    await act(async () => tablica.dopisz({ nazwa: 'a' }, { ustawiajFokus: false }));
    await act(async () => tablica.dopisz({ nazwa: 'b' }, { indeksFokusu: 0 }));
    // Porównujemy numery, bo różnica węzłów jsdom w komunikacie asercji liczy się minutami.
    assert.equal([...element.querySelectorAll('input')].indexOf(document.activeElement as HTMLInputElement), 0);
    await act(async () => tablica.dodajNaPozycji(0, { nazwa: 'c' }, { ustawiajFokus: false }));
    assert.deepEqual([...element.querySelectorAll('input')].map((p) => p.value), ['c', 'a', 'b']);
    posprzątaj();
  });

  it('tworzy kontrolkę formularza i wysyła formularz z polskimi właściwościami', async () => {
    const { kontrolkaFormularza, pobierzWartości } = utwórzKontrolkęFormularza<Dane>({ wartościDomyślne: { imię: 'z', wiek: 1, tagi: [] } });
    const wysłane: string[] = [];
    function Widok() {
      const formularz = useFormularz<Dane>({ kontrolkaFormularza });
      return createElement(FormularzWysyłany<Dane>, {
        kontrolka: formularz.kontrolka,
        przyWysłaniu: ({ data }) => void wysłane.push(data.imię),
        renderuj: ({ wyślij }) => createElement('button', { type: 'button', onClick: () => wyślij() }, 'wyślij'),
      }) as ReactNode;
    }
    const { element, posprzątaj } = await renderuj(Widok);
    assert.equal(pobierzWartości('imię'), 'z');
    await act(async () => {
      element.querySelector('button')!.click();
      await new Promise((ok) => setTimeout(ok, 20));
    });
    assert.deepEqual(wysłane, ['z']);
    posprzątaj();
  });

  it('przekazuje do <form> atrybuty i zdarzenia pisane po polsku', async () => {
    const kliknięcia: string[] = [];
    function Widok() {
      const formularz = useFormularz<Dane>();
      return createElement(FormularzWysyłany<Dane>, {
        kontrolka: formularz.kontrolka,
        klasa: 'logowanie',
        tytuł: 'Logowanie',
        przyKliknięciu: () => void kliknięcia.push('form'),
      }) as ReactNode;
    }
    const { element, posprzątaj } = await renderuj(Widok);
    const form = element.querySelector('form')!;
    assert.equal(form.className, 'logowanie');
    assert.equal(form.title, 'Logowanie');
    await act(async () => form.click());
    assert.deepEqual(kliknięcia, ['form']);
    posprzątaj();
  });

  it('zachowuje typy przy polskich kluczach', () => {
    const sprawdzTypy = (formularz: Formularz<Dane>) => {
      // @ts-expect-error nie ma takiego pola
      formularz.zarejestruj('nazwisko', { wymagane: true });
      // @ts-expect-error imię jest ciągiem
      formularz.ustawWartość('imię', 1, { zWalidacją: true });
      // @ts-expect-error nie ma takiej opcji
      formularz.zresetuj(undefined, { zachowajWszystko: true });
      const wiek: number = formularz.obserwuj('wiek');
      return wiek;
    };
    assert.ok(sprawdzTypy);
  });
});

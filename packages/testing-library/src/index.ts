/** Testing Library (React) z polskimi zapytaniami i zdarzeniami. */
import {
  act,
  cleanup,
  configure,
  fireEvent,
  getConfig,
  render,
  renderHook,
  screen,
  waitFor,
  waitForElementToBeRemoved,
  within,
  type RenderHookOptions,
  type RenderHookResult,
  type RenderResult,
} from '@testing-library/react';
import { przełóż, spolszcz as dodajPolskiePola } from '@polishts/klucze';
import { userEvent } from '@testing-library/user-event';
import type { ReactNode } from 'react';
import {
  OPCJE_CZEKANIA,
  OPCJE_HOOKA,
  OPCJE_RENDEROWANIA,
  OPCJE_UŻYTKOWNIKA,
  OPCJE_ZAPYTAŃ_TEKSTOWYCH,
  SCHEMAT_ROLI,
  SCHEMAT_WYDRUKU,
  WYNIK_HOOKA,
  type OpcjeCzekania,
  type OpcjeHookaPoPolsku,
  type OpcjeRenderowaniaPoPolsku,
  type OpcjeUżytkownikaPoPolsku,
  type Pokaż,
  type ZapytaniePoPolsku,
  type WynikHooka,
} from './opcje.js';

const CECHY_BŁĘDÓW: Record<string, string> = {
  'the role': 'o roli',
  'the text': 'z tekstem',
  'the label text of': 'z etykietą',
  'the placeholder text of': 'z podpowiedzią',
  'the display value': 'z wartością',
  'the alt text': 'z tekstem zastępczym',
  'the title': 'z tytułem',
};

/** Pierwszy wiersz komunikatu Testing Library po polsku; drzewo DOM i lista ról zostają. */
export function przetłumaczBłądZapytania(komunikat: string): string {
  return komunikat
    .replace(/^Unable to find a label with the text of: (.*)/, 'Nie znaleziono etykiety z tekstem: $1')
    .replace(/^Unable to find an (?:accessible )?element with (the role|the text|the placeholder text of|the display value|the alt text|the title):? ([^\n]*?)(?=\. This could be|$)/m, (_, cecha: string, co: string) => `Nie znaleziono elementu ${CECHY_BŁĘDÓW[cecha]}: ${co}`)
    .replace(/^Unable to find an element by: (.*)/, 'Nie znaleziono elementu: $1')
    .replace(/^Found multiple elements with (the role|the text|the label text of|the placeholder text of|the display value|the alt text|the title):? ([^\n]*)/, (_, cecha: string, co: string) => `Znaleziono kilka elementów ${CECHY_BŁĘDÓW[cecha]}: ${co}`)
    .replace(/^Found multiple elements by: (.*)/, 'Znaleziono kilka elementów: $1')
    .replace(/\. This could be because the text is broken up by multiple elements\. In this case, you can provide a function for your text matcher to make your matcher more flexible\./, '. Tekst może być podzielony między kilka elementów; wtedy podaj funkcję dopasowującą.')
    .replace('(If this is intentional, then use the `*AllBy*` variant of the query (like `queryAllByText`, `getAllByText`, or `findAllByText`)).', '(Jeśli tak ma być, użyj zapytania `...Wszystkie...`, np. `pobierzWszystkiePoTekście`).');
}

const domyślnyBłąd = getConfig().getElementError;
configure({ getElementError: (komunikat, kontener) => domyślnyBłąd(komunikat && przetłumaczBłądZapytania(komunikat), kontener) });

/** @tłumaczy getByRole getByLabelText getByPlaceholderText getByText getByDisplayValue getByAltText getByTitle getByTestId getAllByRole getAllByLabelText getAllByPlaceholderText getAllByText getAllByDisplayValue getAllByAltText getAllByTitle getAllByTestId queryByRole queryByLabelText queryByPlaceholderText queryByText queryByDisplayValue queryByAltText queryByTitle queryByTestId queryAllByRole queryAllByLabelText queryAllByPlaceholderText queryAllByText queryAllByDisplayValue queryAllByAltText queryAllByTitle queryAllByTestId findByRole findByLabelText findByPlaceholderText findByText findByDisplayValue findByAltText findByTitle findByTestId findAllByRole findAllByLabelText findAllByPlaceholderText findAllByText findAllByDisplayValue findAllByAltText findAllByTitle findAllByTestId */
/** @tłumaczy screen within render renderHook userEvent fireEvent waitFor waitForElementToBeRemoved act cleanup */
const RODZAJE = {
  pobierz: 'getBy',
  pobierzWszystkie: 'getAllBy',
  poszukaj: 'queryBy',
  poszukajWszystkich: 'queryAllBy',
  znajdź: 'findBy',
  znajdźWszystkie: 'findAllBy',
} as const;

const CECHY = {
  PoRoli: 'Role',
  PoEtykiecie: 'LabelText',
  PoPodpowiedzi: 'PlaceholderText',
  PoTekście: 'Text',
  PoWartości: 'DisplayValue',
  PoTekścieZastępczym: 'AltText',
  PoTytule: 'Title',
  PoIdentyfikatorze: 'TestId',
} as const;

type Rodzaje = typeof RODZAJE;
type Cechy = typeof CECHY;
type Angielskie = `${Rodzaje[keyof Rodzaje]}${Cechy[keyof Cechy]}`;

/** `pobierzPoRoli` = getByRole, `znajdźWszystkiePoTekście` = findAllByText i tak dalej. */
/** `Queries`. @tłumaczy Queries */
export type Zapytania = {
  [K in `${keyof Rodzaje}|${keyof Cechy}` as K extends `${infer R}|${infer C}` ? `${R}${C}` : never]:
    K extends `${infer R extends keyof Rodzaje}|${infer C extends keyof Cechy}`
      ? (typeof screen)[`${Rodzaje[R]}${Cechy[C]}`] & ZapytaniePoPolsku<R, C>
      : never;
};

type Funkcja = (...argumenty: any[]) => any;

/** Drugi argument zapytania to opcje dopasowania, trzeci (w `znajdź…`) opcje czekania. */
const zPolskimiOpcjami = (zapytanie: Funkcja, opcjeDopasowania: Parameters<typeof przełóż>[1]): Funkcja =>
  (...argumenty) => zapytanie(...argumenty.map((a, i) => (i === 1 ? przełóż(a, opcjeDopasowania) : i === 2 ? przełóż(a, OPCJE_CZEKANIA) : a)));

function spolszcz(źródło: object): Zapytania {
  const wynik: Record<string, unknown> = {};
  for (const [rodzaj, kind] of Object.entries(RODZAJE)) {
    for (const [cecha, by] of Object.entries(CECHY)) {
      const zapytanie = (źródło as Record<string, Funkcja>)[kind + by]!;
      wynik[rodzaj + cecha] = zPolskimiOpcjami(zapytanie, cecha === 'PoRoli' ? SCHEMAT_ROLI : OPCJE_ZAPYTAŃ_TEKSTOWYCH);
    }
  }
  return wynik as Zapytania;
}

/** `debug` z polskimi kluczami opcji wydruku (trzeci argument). */
const pokażPrzez = (debug: (...argumenty: any[]) => void): Pokaż =>
  ((element?: unknown, maksDługość?: number, opcje?: object) => debug(element, maksDługość, przełóż(opcje, SCHEMAT_WYDRUKU))) as Pokaż;

/** Zapytania po całym dokumencie. */
export const ekran: Zapytania & { pokaż: Pokaż } = Object.assign(spolszcz(screen), {
  /** `screen.debug`. @tłumaczy debug */
  pokaż: pokażPrzez(screen.debug),
});

/** Zapytania ograniczone do jednego elementu. */
export function wewnątrz(element: HTMLElement): Zapytania {
  return spolszcz(within(element));
}

export type Wyrenderowane = Zapytania & {
  kontener: HTMLElement;
  elementBazowy: HTMLElement;
  odmontuj(): void;
  przerenderuj(element: ReactNode): void;
  jakoFragment(): DocumentFragment;
  pokaż: Pokaż;
  oryginał: RenderResult;
};

/** `render`; opcje po polsku (`opakowanie`, `kontener`) lub po angielsku. */
export function renderuj(element: ReactNode, opcje?: OpcjeRenderowaniaPoPolsku): Wyrenderowane {
  const wynik = render(element, przełóż(opcje, OPCJE_RENDEROWANIA));
  return Object.assign(spolszcz(wynik), {
    kontener: wynik.container,
    /** `baseElement`. @tłumaczy baseElement */
    elementBazowy: wynik.baseElement as HTMLElement,
    odmontuj: () => wynik.unmount(),
    przerenderuj: (nowy: ReactNode) => wynik.rerender(nowy),
    /** `asFragment`. @tłumaczy asFragment */
    jakoFragment: () => wynik.asFragment(),
    /** `debug`. @tłumaczy debug */
    pokaż: pokażPrzez(wynik.debug),
    oryginał: wynik,
  });
}

export interface Użytkownik {
  kliknij(element: Element): Promise<void>;
  kliknijDwukrotnie(element: Element): Promise<void>;
  wpisz(element: Element, tekst: string): Promise<void>;
  wyczyść(element: Element): Promise<void>;
  wybierz(element: Element, opcje: string | string[] | HTMLElement | HTMLElement[]): Promise<void>;
  odznacz(element: Element, opcje: string | string[] | HTMLElement | HTMLElement[]): Promise<void>;
  wgraj(element: HTMLElement, pliki: File | File[]): Promise<void>;
  najedź(element: Element): Promise<void>;
  zjedź(element: Element): Promise<void>;
  tabulator(opcje?: { shift?: boolean }): Promise<void>;
  /** userEvent.keyboard, np. "{Enter}" */
  klawiatura(tekst: string): Promise<void>;
}

/** Symulowany użytkownik (`userEvent.setup()`); na każdą akcję trzeba poczekać. */
export function użytkownik(opcje?: OpcjeUżytkownikaPoPolsku): Użytkownik {
  const u = userEvent.setup(przełóż(opcje, OPCJE_UŻYTKOWNIKA));
  return {
    kliknij: (e) => u.click(e),
    kliknijDwukrotnie: (e) => u.dblClick(e),
    wpisz: (e, tekst) => u.type(e, tekst),
    wyczyść: (e) => u.clear(e),
    wybierz: (e, o) => u.selectOptions(e, o),
    odznacz: (e, o) => u.deselectOptions(e, o),
    wgraj: (e, pliki) => u.upload(e, pliki),
    najedź: (e) => u.hover(e),
    zjedź: (e) => u.unhover(e),
    tabulator: (o) => u.tab(o),
    klawiatura: async (tekst) => void (await u.keyboard(tekst)),
  };
}

type Cel = Element | Window | Document | Node;

/** Pojedyncze zdarzenia DOM (`fireEvent`). Do zachowań użytkownika lepiej użyć {@link użytkownik}. */
export const zdarzenia = {
  kliknij: (cel: Cel, dane?: {}) => fireEvent.click(cel, dane),
  zmień: (cel: Cel, dane?: {}) => fireEvent.change(cel, dane),
  wprowadź: (cel: Cel, dane?: {}) => fireEvent.input(cel, dane),
  prześlij: (cel: Cel, dane?: {}) => fireEvent.submit(cel, dane),
  naciśnijKlawisz: (cel: Cel, dane?: {}) => fireEvent.keyDown(cel, dane),
  puśćKlawisz: (cel: Cel, dane?: {}) => fireEvent.keyUp(cel, dane),
  skup: (cel: Cel, dane?: {}) => fireEvent.focus(cel, dane),
  opuść: (cel: Cel, dane?: {}) => fireEvent.blur(cel, dane),
};

const zOpcjamiCzekania = (czekaj: Funkcja): Funkcja => (cel, opcje) => czekaj(cel, przełóż(opcje, OPCJE_CZEKANIA));

/** `waitFor`; opcje po polsku (`limitCzasu`, `odstępCzasu`) lub po angielsku. */
export const poczekajNa = zOpcjamiCzekania(waitFor as Funkcja) as typeof waitFor &
  (<T>(warunek: () => Promise<T> | T, opcje?: OpcjeCzekania) => Promise<T>);

/** `waitForElementToBeRemoved`. */
export const poczekajNaZniknięcie = zOpcjamiCzekania(waitForElementToBeRemoved as Funkcja) as typeof waitForElementToBeRemoved &
  (<T>(element: T | (() => T), opcje?: OpcjeCzekania) => Promise<void>);

export const działaj: typeof act = act;

/** `renderHook` z polskimi kluczami opcji i polami `wynik`, `przerenderuj`, `odmontuj`. */
export const renderujHook = ((hook: (właściwości: unknown) => unknown, opcje?: object) =>
  dodajPolskiePola(renderHook(hook, przełóż(opcje, OPCJE_HOOKA) as RenderHookOptions<unknown>), WYNIK_HOOKA)) as <R, W>(
  hook: (właściwościPoczątkowe: W) => R,
  opcje?: OpcjeHookaPoPolsku<W> | RenderHookOptions<W>,
) => WynikHooka<R, W> & RenderHookResult<R, W>;

/** Odmontowuje wszystko; w Jest i Vitest z globalnymi funkcjami dzieje się to samo, gdzie indziej wywołaj ręcznie. */
export const posprzątaj: typeof cleanup = cleanup;
export * from './reszta.js';
export type {
  KonfiguracjaZPolami,
  OpcjeCzekania,
  OpcjeHookaPoPolsku,
  OpcjeDopasowaniaPoPolsku,
  OpcjeRenderowaniaPoPolsku,
  OpcjeRoli,
  OpcjeUżytkownikaPoPolsku,
  OpcjeWydruku,
  OpcjeZapytańTekstowych,
  Pokaż,
  WynikHooka,
  ZmianaKonfiguracji,
} from './opcje.js';
// Jest tylko w deklaracjach Testing Library, więc polską nazwę ma sam typ.
export type { computeHeadingLevel as obliczPoziomNagłówka } from '@testing-library/react';
export type * from './typy-pl.js';

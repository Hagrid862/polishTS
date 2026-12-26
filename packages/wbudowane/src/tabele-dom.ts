import type { Aliasy } from './instalacja.js';
import type { Tabela } from './tabele.js';

const prototyp = (nazwa: string) => (): object | undefined => (globalThis as any)[nazwa]?.prototype;

// Członkowie domieszki `ParentNode`, wspólnej dla trzech interfejsów.
const rodzicielskie: Aliasy = {
  znajdź: 'querySelector', znajdźWszystkie: 'querySelectorAll', dołącz: 'append', dołączNaPoczątek: 'prepend',
  zastąpDzieci: 'replaceChildren', dzieci: 'children', liczbaDzieci: 'childElementCount',
  pierwszeDziecko: 'firstElementChild', ostatnieDziecko: 'lastElementChild',
};
const pole: Aliasy = { wartość: 'value', wyłączony: 'disabled', wymagany: 'required' };

const nasłuch = (opcje: string): string =>
  `<C extends EventTarget, K extends string>(this: C, rodzaj: K, nasłuch: ((this: C, zdarzenie: ZdarzenieDla<K, C>) => unknown) | EventListenerObject | null, opcje?: boolean | ${opcje} | polskie.We_${opcje}) => void`;

export const TABELE_DOM: Record<string, Tabela> = {
  // Przestarzałe `window.styleMedia`; jego prototyp nie ma globalnej nazwy.
  multimediaStylów: {
    typ: 'StyleMedia',
    częściowa: true,
    obiekt: () => {
      const multimedia = (globalThis as any).styleMedia;
      const prototypMultimediów = multimedia && Object.getPrototypeOf(multimedia);
      return prototypMultimediów === Object.prototype ? undefined : prototypMultimediów;
    },
    aliasy: { typ: 'type', dopasujNośnik: 'matchMedium' },
  },
  celZdarzeń: {
    typ: 'EventTarget',
    obiekt: prototyp('EventTarget'),
    aliasy: { dodajNasłuch: 'addEventListener', usuńNasłuch: 'removeEventListener', wyślijZdarzenie: 'dispatchEvent' },
    typy: { dodajNasłuch: nasłuch('AddEventListenerOptions'), usuńNasłuch: nasłuch('EventListenerOptions') },
  },
  węzeł: {
    typ: 'Node',
    obiekt: prototyp('Node'),
    stałe: ['rodzic', 'elementNadrzędny', 'węzłyPotomne', 'pierwszyWęzeł', 'ostatniWęzeł', 'następnyWęzeł', 'poprzedniWęzeł', 'nazwaWęzła', 'typWęzła', 'dokumentWłaściciela', 'jestPołączony'],
    aliasy: {
      tekst: 'textContent', dodajDziecko: 'appendChild', usuńDziecko: 'removeChild', zastąpDziecko: 'replaceChild',
      wstawPrzed: 'insertBefore', sklonuj: 'cloneNode', zawiera: 'contains', rodzic: 'parentNode',
      elementNadrzędny: 'parentElement', węzłyPotomne: 'childNodes', pierwszyWęzeł: 'firstChild',
      ostatniWęzeł: 'lastChild', następnyWęzeł: 'nextSibling', poprzedniWęzeł: 'previousSibling',
      nazwaWęzła: 'nodeName', typWęzła: 'nodeType', wartośćWęzła: 'nodeValue', maDzieci: 'hasChildNodes',
      dokumentWłaściciela: 'ownerDocument', jestPołączony: 'isConnected', znormalizuj: 'normalize',
      jestRówny: 'isEqualNode', jestTymSamym: 'isSameNode',
    },
  },
  element: {
    typ: 'Element',
    obiekt: prototyp('Element'),
    stałe: ['dzieci', 'liczbaDzieci', 'pierwszeDziecko', 'ostatnieDziecko', 'klasy', 'nazwaZnacznika', 'atrybuty', 'następnyElement', 'poprzedniElement'],
    aliasy: {
      ...rodzicielskie,
      pobierzAtrybut: 'getAttribute', ustawAtrybut: 'setAttribute', usuńAtrybut: 'removeAttribute',
      maAtrybut: 'hasAttribute', przełączAtrybut: 'toggleAttribute', atrybuty: 'attributes', klasy: 'classList',
      nazwaKlasy: 'className', wnętrzeHTML: 'innerHTML', całyHTML: 'outerHTML', usuń: 'remove', najbliższy: 'closest',
      pasuje: 'matches', przewińDoWidoku: 'scrollIntoView', prostokąt: 'getBoundingClientRect',
      nazwaZnacznika: 'tagName', wstawHTML: 'insertAdjacentHTML', wstawElement: 'insertAdjacentElement',
      wstawPrzedSobą: 'before', wstawPoSobie: 'after', zastąp: 'replaceWith', następnyElement: 'nextElementSibling',
      poprzedniElement: 'previousElementSibling', znajdźPoKlasie: 'getElementsByClassName',
      znajdźPoZnaczniku: 'getElementsByTagName', szerokośćKlienta: 'clientWidth', wysokośćKlienta: 'clientHeight',
      szerokośćPrzewijania: 'scrollWidth', wysokośćPrzewijania: 'scrollHeight', przewinięcieZGóry: 'scrollTop',
      przewinięcieZLewej: 'scrollLeft', przewiń: 'scroll', przewińDo: 'scrollTo', przewińO: 'scrollBy',
    },
  },
  elementHtml: {
    typ: 'HTMLElement',
    obiekt: prototyp('HTMLElement'),
    aliasy: {
      styl: 'style', dane: 'dataset', ukryty: 'hidden', ustawFokus: 'focus', usuńFokus: 'blur', kliknij: 'click',
      tekstWidoczny: 'innerText', tytuł: 'title', szerokość: 'offsetWidth', wysokość: 'offsetHeight',
    },
  },
  poleTekstowe: {
    typ: 'HTMLInputElement',
    obiekt: prototyp('HTMLInputElement'),
    aliasy: { ...pole, zaznaczony: 'checked', podpowiedź: 'placeholder', tylkoOdczyt: 'readOnly', zaznaczTekst: 'select', pliki: 'files' },
  },
  obszarTekstowy: {
    typ: 'HTMLTextAreaElement',
    obiekt: prototyp('HTMLTextAreaElement'),
    aliasy: { ...pole, podpowiedź: 'placeholder', tylkoOdczyt: 'readOnly', zaznaczTekst: 'select' },
  },
  listaWyboru: { typ: 'HTMLSelectElement', obiekt: prototyp('HTMLSelectElement'), aliasy: { ...pole, wybranyIndeks: 'selectedIndex', opcje: 'options' } },
  przycisk: { typ: 'HTMLButtonElement', obiekt: prototyp('HTMLButtonElement'), aliasy: { wartość: 'value', wyłączony: 'disabled' } },
  formularz: {
    typ: 'HTMLFormElement',
    obiekt: prototyp('HTMLFormElement'),
    aliasy: { wyślij: 'submit', zresetuj: 'reset', pola: 'elements', sprawdźPoprawność: 'checkValidity', poprośOWysłanie: 'requestSubmit' },
  },
  odnośnik: { typ: 'HTMLAnchorElement', obiekt: prototyp('HTMLAnchorElement'), aliasy: { adres: 'href' } },
  obraz: { typ: 'HTMLImageElement', obiekt: prototyp('HTMLImageElement'), aliasy: { źródło: 'src', opis: 'alt' } },
  klasy: {
    typ: 'DOMTokenList',
    obiekt: prototyp('DOMTokenList'),
    stałe: ['długość'],
    aliasy: { dodaj: 'add', usuń: 'remove', przełącz: 'toggle', zawiera: 'contains', zastąp: 'replace', długość: 'length' },
  },
  dokument: {
    typ: 'Document',
    obiekt: prototyp('Document'),
    stałe: ['dzieci', 'liczbaDzieci', 'pierwszeDziecko', 'ostatnieDziecko', 'nagłówekDokumentu', 'korzeń', 'aktywnyElement', 'adresUrl'],
    aliasy: {
      ...rodzicielskie,
      utwórzElement: 'createElement', utwórzElementNS: 'createElementNS', utwórzWęzełTekstowy: 'createTextNode',
      utwórzFragment: 'createDocumentFragment', znajdźPoId: 'getElementById', znajdźPoKlasie: 'getElementsByClassName',
      znajdźPoZnaczniku: 'getElementsByTagName', treść: 'body', nagłówekDokumentu: 'head', tytuł: 'title',
      korzeń: 'documentElement', aktywnyElement: 'activeElement', adresUrl: 'URL', ciasteczka: 'cookie',
    },
  },
  fragment: {
    typ: 'DocumentFragment',
    obiekt: prototyp('DocumentFragment'),
    stałe: ['dzieci', 'liczbaDzieci', 'pierwszeDziecko', 'ostatnieDziecko'],
    aliasy: { ...rodzicielskie },
  },
  zdarzenie: {
    typ: 'Event',
    obiekt: prototyp('Event'),
    stałe: ['cel', 'bieżącyCel', 'rodzajZdarzenia', 'domyślneZapobiegnięte'],
    aliasy: {
      zapobiegnijDomyślnemu: 'preventDefault', zatrzymajPropagację: 'stopPropagation',
      zatrzymajNatychmiast: 'stopImmediatePropagation', cel: 'target', bieżącyCel: 'currentTarget',
      rodzajZdarzenia: 'type', domyślneZapobiegnięte: 'defaultPrevented',
    },
  },
  klawiatura: {
    typ: 'KeyboardEvent',
    obiekt: prototyp('KeyboardEvent'),
    stałe: ['klawisz', 'kodKlawisza', 'zCtrl', 'zShift', 'zAlt', 'zMeta', 'powtórzony'],
    aliasy: { klawisz: 'key', kodKlawisza: 'code', zCtrl: 'ctrlKey', zShift: 'shiftKey', zAlt: 'altKey', zMeta: 'metaKey', powtórzony: 'repeat' },
  },
  mysz: {
    typ: 'MouseEvent',
    obiekt: prototyp('MouseEvent'),
    stałe: ['pozycjaX', 'pozycjaY', 'przycisk'],
    aliasy: { pozycjaX: 'clientX', pozycjaY: 'clientY', przycisk: 'button' },
  },
  pamięć: {
    typ: 'Storage',
    obiekt: prototyp('Storage'),
    stałe: ['rozmiar'],
    aliasy: { pobierz: 'getItem', ustaw: 'setItem', skasuj: 'removeItem', wyczyść: 'clear', klucz: 'key', rozmiar: 'length' },
  },
  okno: {
    typ: 'Window',
    obiekt: prototyp('Window'),
    aliasy: {
      powiadom: 'alert', potwierdź: 'confirm', zapytaj: 'prompt', następnaKlatka: 'requestAnimationFrame',
      anulujKlatkę: 'cancelAnimationFrame', lokalizacja: 'location', historia: 'history', nawigator: 'navigator',
      przewińDo: 'scrollTo', przewińO: 'scrollBy', obliczStyl: 'getComputedStyle', szerokośćOkna: 'innerWidth',
      wysokośćOkna: 'innerHeight', otwórz: 'open', zamknij: 'close', pamięćLokalna: 'localStorage', pamięćSesji: 'sessionStorage',
    },
  },
};

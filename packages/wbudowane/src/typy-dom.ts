// Plik generowany przez generuj.ts — nie edytuj ręcznie.
/// <reference lib="dom" preserve="true" />
import './typy.js';
import type { ZdarzenieDla } from './zdarzenia-dom.js';

declare global {
    interface StyleMedia {
      typ: StyleMedia['type'];
      dopasujNośnik: StyleMedia['matchMedium'];
    }

    interface EventTarget {
      dodajNasłuch: <C extends EventTarget, K extends string>(this: C, rodzaj: K, nasłuch: ((this: C, zdarzenie: ZdarzenieDla<K, C>) => unknown) | EventListenerObject | null, opcje?: boolean | AddEventListenerOptions | polskie.We_AddEventListenerOptions) => void;
      usuńNasłuch: <C extends EventTarget, K extends string>(this: C, rodzaj: K, nasłuch: ((this: C, zdarzenie: ZdarzenieDla<K, C>) => unknown) | EventListenerObject | null, opcje?: boolean | EventListenerOptions | polskie.We_EventListenerOptions) => void;
      wyślijZdarzenie: EventTarget['dispatchEvent'];
    }

    interface Node {
      tekst: Node['textContent'];
      dodajDziecko: Node['appendChild'];
      usuńDziecko: Node['removeChild'];
      zastąpDziecko: Node['replaceChild'];
      wstawPrzed: Node['insertBefore'];
      sklonuj: Node['cloneNode'];
      zawiera: Node['contains'];
      readonly rodzic: Node['parentNode'];
      readonly elementNadrzędny: Node['parentElement'];
      readonly węzłyPotomne: Node['childNodes'];
      readonly pierwszyWęzeł: Node['firstChild'];
      readonly ostatniWęzeł: Node['lastChild'];
      readonly następnyWęzeł: Node['nextSibling'];
      readonly poprzedniWęzeł: Node['previousSibling'];
      readonly nazwaWęzła: Node['nodeName'];
      readonly typWęzła: Node['nodeType'];
      wartośćWęzła: Node['nodeValue'];
      maDzieci: Node['hasChildNodes'];
      readonly dokumentWłaściciela: Node['ownerDocument'];
      readonly jestPołączony: Node['isConnected'];
      znormalizuj: Node['normalize'];
      jestRówny: Node['isEqualNode'];
      jestTymSamym: Node['isSameNode'];
    }

    interface Element {
      znajdź: Element['querySelector'];
      znajdźWszystkie: Element['querySelectorAll'];
      dołącz: Element['append'];
      dołączNaPoczątek: Element['prepend'];
      zastąpDzieci: Element['replaceChildren'];
      readonly dzieci: Element['children'];
      readonly liczbaDzieci: Element['childElementCount'];
      readonly pierwszeDziecko: Element['firstElementChild'];
      readonly ostatnieDziecko: Element['lastElementChild'];
      pobierzAtrybut: Element['getAttribute'];
      ustawAtrybut: Element['setAttribute'];
      usuńAtrybut: Element['removeAttribute'];
      maAtrybut: Element['hasAttribute'];
      przełączAtrybut: Element['toggleAttribute'];
      readonly atrybuty: Element['attributes'];
      readonly klasy: Element['classList'];
      nazwaKlasy: Element['className'];
      wnętrzeHTML: Element['innerHTML'];
      całyHTML: Element['outerHTML'];
      usuń: Element['remove'];
      najbliższy: Element['closest'];
      pasuje: Element['matches'];
      // @tłumaczy scrollIntoView
      przewińDoWidoku(arg?: boolean | (ScrollIntoViewOptions | polskie.We_ScrollIntoViewOptions)): void;
      prostokąt: Element['getBoundingClientRect'];
      readonly nazwaZnacznika: Element['tagName'];
      wstawHTML: Element['insertAdjacentHTML'];
      wstawElement: Element['insertAdjacentElement'];
      wstawPrzedSobą: Element['before'];
      wstawPoSobie: Element['after'];
      zastąp: Element['replaceWith'];
      readonly następnyElement: Element['nextElementSibling'];
      readonly poprzedniElement: Element['previousElementSibling'];
      znajdźPoKlasie: Element['getElementsByClassName'];
      znajdźPoZnaczniku: Element['getElementsByTagName'];
      szerokośćKlienta: Element['clientWidth'];
      wysokośćKlienta: Element['clientHeight'];
      szerokośćPrzewijania: Element['scrollWidth'];
      wysokośćPrzewijania: Element['scrollHeight'];
      przewinięcieZGóry: Element['scrollTop'];
      przewinięcieZLewej: Element['scrollLeft'];
      // @tłumaczy scroll
      przewiń(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
      przewiń(x: number, y: number): void;
      // @tłumaczy scrollTo
      przewińDo(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
      przewińDo(x: number, y: number): void;
      // @tłumaczy scrollBy
      przewińO(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
      przewińO(x: number, y: number): void;
    }

    interface HTMLElement {
      styl: HTMLElement['style'];
      dane: HTMLElement['dataset'];
      ukryty: HTMLElement['hidden'];
      // @tłumaczy focus
      ustawFokus(options?: (FocusOptions | polskie.We_FocusOptions)): void;
      usuńFokus: HTMLElement['blur'];
      kliknij: HTMLElement['click'];
      tekstWidoczny: HTMLElement['innerText'];
      tytuł: HTMLElement['title'];
      szerokość: HTMLElement['offsetWidth'];
      wysokość: HTMLElement['offsetHeight'];
    }

    interface HTMLInputElement {
      wartość: HTMLInputElement['value'];
      wyłączony: HTMLInputElement['disabled'];
      wymagany: HTMLInputElement['required'];
      zaznaczony: HTMLInputElement['checked'];
      podpowiedź: HTMLInputElement['placeholder'];
      tylkoOdczyt: HTMLInputElement['readOnly'];
      zaznaczTekst: HTMLInputElement['select'];
      pliki: HTMLInputElement['files'];
    }

    interface HTMLTextAreaElement {
      wartość: HTMLTextAreaElement['value'];
      wyłączony: HTMLTextAreaElement['disabled'];
      wymagany: HTMLTextAreaElement['required'];
      podpowiedź: HTMLTextAreaElement['placeholder'];
      tylkoOdczyt: HTMLTextAreaElement['readOnly'];
      zaznaczTekst: HTMLTextAreaElement['select'];
    }

    interface HTMLSelectElement {
      wartość: HTMLSelectElement['value'];
      wyłączony: HTMLSelectElement['disabled'];
      wymagany: HTMLSelectElement['required'];
      wybranyIndeks: HTMLSelectElement['selectedIndex'];
      opcje: HTMLSelectElement['options'];
    }

    interface HTMLButtonElement {
      wartość: HTMLButtonElement['value'];
      wyłączony: HTMLButtonElement['disabled'];
    }

    interface HTMLFormElement {
      wyślij: HTMLFormElement['submit'];
      zresetuj: HTMLFormElement['reset'];
      pola: HTMLFormElement['elements'];
      sprawdźPoprawność: HTMLFormElement['checkValidity'];
      poprośOWysłanie: HTMLFormElement['requestSubmit'];
    }

    interface HTMLAnchorElement {
      adres: HTMLAnchorElement['href'];
    }

    interface HTMLImageElement {
      źródło: HTMLImageElement['src'];
      opis: HTMLImageElement['alt'];
    }

    interface DOMTokenList {
      dodaj: DOMTokenList['add'];
      usuń: DOMTokenList['remove'];
      przełącz: DOMTokenList['toggle'];
      zawiera: DOMTokenList['contains'];
      zastąp: DOMTokenList['replace'];
      readonly długość: DOMTokenList['length'];
    }

    interface Document {
      znajdź: Document['querySelector'];
      znajdźWszystkie: Document['querySelectorAll'];
      dołącz: Document['append'];
      dołączNaPoczątek: Document['prepend'];
      zastąpDzieci: Document['replaceChildren'];
      readonly dzieci: Document['children'];
      readonly liczbaDzieci: Document['childElementCount'];
      readonly pierwszeDziecko: Document['firstElementChild'];
      readonly ostatnieDziecko: Document['lastElementChild'];
      // @tłumaczy createElement
      utwórzElement<K extends keyof HTMLElementTagNameMap>(tagName: K, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): HTMLElementTagNameMap[K];
      utwórzElement<K extends keyof HTMLElementDeprecatedTagNameMap>(tagName: K, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): HTMLElementDeprecatedTagNameMap[K];
      utwórzElement(tagName: string, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): HTMLElement;
      // @tłumaczy createElementNS
      utwórzElementNS(namespaceURI: "http://www.w3.org/1999/xhtml", qualifiedName: string): HTMLElement;
      utwórzElementNS<K extends keyof SVGElementTagNameMap>(namespaceURI: "http://www.w3.org/2000/svg", qualifiedName: K): SVGElementTagNameMap[K];
      utwórzElementNS(namespaceURI: "http://www.w3.org/2000/svg", qualifiedName: string): SVGElement;
      utwórzElementNS<K extends keyof MathMLElementTagNameMap>(namespaceURI: "http://www.w3.org/1998/Math/MathML", qualifiedName: K): MathMLElementTagNameMap[K];
      utwórzElementNS(namespaceURI: "http://www.w3.org/1998/Math/MathML", qualifiedName: string): MathMLElement;
      utwórzElementNS(namespaceURI: string | null, qualifiedName: string, options?: (ElementCreationOptions | polskie.We_ElementCreationOptions)): Element;
      utwórzElementNS(namespace: string | null, qualifiedName: string, options?: string | (ElementCreationOptions | polskie.We_ElementCreationOptions)): Element;
      utwórzWęzełTekstowy: Document['createTextNode'];
      utwórzFragment: Document['createDocumentFragment'];
      znajdźPoId: Document['getElementById'];
      znajdźPoKlasie: Document['getElementsByClassName'];
      znajdźPoZnaczniku: Document['getElementsByTagName'];
      treść: Document['body'];
      readonly nagłówekDokumentu: Document['head'];
      tytuł: Document['title'];
      readonly korzeń: Document['documentElement'];
      readonly aktywnyElement: Document['activeElement'];
      readonly adresUrl: Document['URL'];
      ciasteczka: Document['cookie'];
    }

    interface DocumentFragment {
      znajdź: DocumentFragment['querySelector'];
      znajdźWszystkie: DocumentFragment['querySelectorAll'];
      dołącz: DocumentFragment['append'];
      dołączNaPoczątek: DocumentFragment['prepend'];
      zastąpDzieci: DocumentFragment['replaceChildren'];
      readonly dzieci: DocumentFragment['children'];
      readonly liczbaDzieci: DocumentFragment['childElementCount'];
      readonly pierwszeDziecko: DocumentFragment['firstElementChild'];
      readonly ostatnieDziecko: DocumentFragment['lastElementChild'];
    }

    interface Event {
      zapobiegnijDomyślnemu: Event['preventDefault'];
      zatrzymajPropagację: Event['stopPropagation'];
      zatrzymajNatychmiast: Event['stopImmediatePropagation'];
      readonly cel: Event['target'];
      readonly bieżącyCel: Event['currentTarget'];
      readonly rodzajZdarzenia: Event['type'];
      readonly domyślneZapobiegnięte: Event['defaultPrevented'];
    }

    interface KeyboardEvent {
      readonly klawisz: KeyboardEvent['key'];
      readonly kodKlawisza: KeyboardEvent['code'];
      readonly zCtrl: KeyboardEvent['ctrlKey'];
      readonly zShift: KeyboardEvent['shiftKey'];
      readonly zAlt: KeyboardEvent['altKey'];
      readonly zMeta: KeyboardEvent['metaKey'];
      readonly powtórzony: KeyboardEvent['repeat'];
    }

    interface MouseEvent {
      readonly pozycjaX: MouseEvent['clientX'];
      readonly pozycjaY: MouseEvent['clientY'];
      readonly przycisk: MouseEvent['button'];
    }

    interface Storage {
      pobierz: Storage['getItem'];
      ustaw: Storage['setItem'];
      skasuj: Storage['removeItem'];
      wyczyść: Storage['clear'];
      klucz: Storage['key'];
      readonly rozmiar: Storage['length'];
    }

    interface Window {
      powiadom: Window['alert'];
      potwierdź: Window['confirm'];
      zapytaj: Window['prompt'];
      następnaKlatka: Window['requestAnimationFrame'];
      anulujKlatkę: Window['cancelAnimationFrame'];
      lokalizacja: Window['location'];
      historia: Window['history'];
      nawigator: Window['navigator'];
      // @tłumaczy scrollTo
      przewińDo(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
      przewińDo(x: number, y: number): void;
      // @tłumaczy scrollBy
      przewińO(options?: (ScrollToOptions | polskie.We_ScrollToOptions)): void;
      przewińO(x: number, y: number): void;
      obliczStyl: Window['getComputedStyle'];
      szerokośćOkna: Window['innerWidth'];
      wysokośćOkna: Window['innerHeight'];
      otwórz: Window['open'];
      zamknij: Window['close'];
      pamięćLokalna: Window['localStorage'];
      pamięćSesji: Window['sessionStorage'];
    }
}

export {};

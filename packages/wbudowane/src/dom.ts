/** Polskie nazwy codziennej części DOM. Działa w przeglądarce; poza nią niczego nie instaluje. */
import './typy-dom.js';
import './gen-typy-dom.js';
import { GLOBALNE_OPCJE, KSZTAŁTY, RĘCZNE_OPCJE, SKŁADOWE_OPCJI } from './gen-opcje-dom.js';
import { CELE, ZMIENNE } from './gen-tabele-dom.js';
import { zainstaluj, zainstalujMetodę, zainstalujOpakowania, zainstalujWygenerowane } from './instalacja.js';
import { wejście, zainstalujRęczne, zarejestrujGlobalne, zarejestrujKształty } from './opcje.js';
import { TABELE_DOM } from './tabele-dom.js';
import { przełóżZdarzenie, ZDARZENIA_DOM } from './zdarzenia.js';

export * from './index.js';
export { ZDARZENIA_DOM };
export type { ZdarzenieDla } from './zdarzenia-dom.js';

const cel = (globalThis as any).EventTarget?.prototype;
for (const [polska, angielska] of [['dodajNasłuch', 'addEventListener'], ['usuńNasłuch', 'removeEventListener']] as const) {
  zainstalujMetodę(cel, polska, function (this: any, rodzaj: unknown, nasłuch: unknown, ...reszta: unknown[]) {
    const opcje = reszta.map((o) => wejście(o, 'AddEventListenerOptions'));
    const angielskie = przełóżZdarzenie(ZDARZENIA_DOM, rodzaj);
    this[angielska](angielskie, nasłuch, ...opcje);
    // Własne zdarzenie może nazywać się po polsku (`zmiana`), więc słuchamy obu nazw.
    if (angielskie !== rodzaj) this[angielska](rodzaj, nasłuch, ...opcje);
  });
}
zarejestrujKształty(KSZTAŁTY);
zarejestrujGlobalne(GLOBALNE_OPCJE);
for (const tabela of Object.values(TABELE_DOM)) {
  zainstalujRęczne(tabela.obiekt(), tabela.aliasy, tabela.typ, RĘCZNE_OPCJE);
  zainstaluj(tabela.obiekt(), tabela.aliasy);
}
zainstalujOpakowania(SKŁADOWE_OPCJI);
zainstalujWygenerowane(CELE, ZMIENNE);

export const dokument: Document = (globalThis as any).document;
export const okno: Window = (globalThis as any).window;

/** Polskie nazwy codziennej części DOM. Działa w przeglądarce; poza nią niczego nie instaluje. */
import './typy-dom.js';
import { zainstaluj, zainstalujMetodę } from './instalacja.js';
import { TABELE_DOM } from './tabele-dom.js';
import { przełóżZdarzenie, ZDARZENIA_DOM } from './zdarzenia.js';

export * from './index.js';
export { ZDARZENIA_DOM };
export type { ZdarzenieDla } from './zdarzenia-dom.js';

const cel = (globalThis as any).EventTarget?.prototype;
for (const [polska, angielska] of [['dodajNasłuch', 'addEventListener'], ['usuńNasłuch', 'removeEventListener']] as const) {
  zainstalujMetodę(cel, polska, function (this: any, rodzaj: unknown, ...reszta: unknown[]) {
    return this[angielska](przełóżZdarzenie(ZDARZENIA_DOM, rodzaj), ...reszta);
  });
}
for (const tabela of Object.values(TABELE_DOM)) zainstaluj(tabela.obiekt(), tabela.aliasy);

export const dokument: Document = (globalThis as any).document;
export const okno: Window = (globalThis as any).window;

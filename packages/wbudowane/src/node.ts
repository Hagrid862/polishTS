/** Polskie nazwy dla `EventEmitter` i `Buffer`. Pliki, ścieżki i proces są w `@polishts/node`. */
import './typy-node.js';
import './gen-typy-node.js';
import { GLOBALNE_OPCJE, KSZTAŁTY, RĘCZNE_OPCJE, SKŁADOWE_OPCJI } from './gen-opcje-node.js';
import { CELE, ZMIENNE } from './gen-tabele-node.js';
import { Buffer } from 'node:buffer';
import { EventEmitter } from 'node:events';
import { Duplex } from 'node:stream';
import { zainstaluj, zainstalujMetodę, zainstalujOpakowania, zainstalujWygenerowane } from './instalacja.js';
import { zainstalujRęczne, zarejestrujGlobalne, zarejestrujKształty } from './opcje.js';
import { TABELE_NODE, TABELE_STRUMIENI } from './tabele-node.js';
import { przełóżZdarzenie, ZDARZENIA_NODE } from './zdarzenia.js';

export * from './index.js';
export { ZDARZENIA_NODE };

// Te metody przyjmują najpierw nazwę zdarzenia, więc polską można po drodze przełożyć.
const zNazwąZdarzenia = ['na', 'raz', 'wyłącz', 'emituj', 'dodajNasłuch', 'usuńNasłuch', 'dodajNaPoczątek', 'razNaPoczątek', 'liczbaNasłuchów', 'nasłuchy', 'surowe', 'usuńWszystkieNasłuchy'];
for (const polska of zNazwąZdarzenia) {
  const angielska = TABELE_NODE['emiter']!.aliasy[polska]!;
  zainstalujMetodę(EventEmitter.prototype, polska, function (this: any, ...argumenty: unknown[]) {
    // `usuńWszystkieNasłuchy()` wywołane bez nazwy musi zostać bez niej.
    if (argumenty.length) argumenty[0] = przełóżZdarzenie(ZDARZENIA_NODE, argumenty[0]);
    return this[angielska](...argumenty);
  });
}
zarejestrujKształty(KSZTAŁTY);
zarejestrujGlobalne(GLOBALNE_OPCJE);
for (const tabela of [...Object.values(TABELE_NODE), ...Object.values(TABELE_STRUMIENI)]) {
  zainstalujRęczne(tabela.obiekt(), tabela.aliasy, tabela.typ, RĘCZNE_OPCJE);
  zainstaluj(tabela.obiekt(), tabela.aliasy);
}
zainstalujOpakowania(SKŁADOWE_OPCJI);
zainstaluj(Duplex.prototype, TABELE_STRUMIENI['strumieńZapisu']!.aliasy);

// Pola błędów systemowych Node.js. Na `Error.prototype`, bo te błędy nie mają własnej klasy.
const BŁĄD_SYSTEMOWY = { numerBłędu: 'errno', kod: 'code', ścieżkaPliku: 'path', wywołanieSystemowe: 'syscall' };
for (const [polska, angielska] of Object.entries(BŁĄD_SYSTEMOWY)) {
  if (Object.hasOwn(Error.prototype, polska)) continue;
  Object.defineProperty(Error.prototype, polska, {
    configurable: true,
    enumerable: false,
    get(this: Record<string, unknown>) {
      return this[angielska];
    },
    set(this: Record<string, unknown>, wartość: unknown) {
      // Własna klasa błędu przypisująca `ścieżkaPliku` dostaje pole o tej nazwie, nie `path`.
      if (Object.hasOwn(this, angielska)) this[angielska] = wartość;
      else Object.defineProperty(this, polska, { configurable: true, enumerable: true, writable: true, value: wartość });
    },
  });
}
zainstalujWygenerowane(CELE, ZMIENNE);

export const Bufor = Buffer;
export type Bufor = Buffer;
export const Emiter = EventEmitter;
export type Emiter = EventEmitter;

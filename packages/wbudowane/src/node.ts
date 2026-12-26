/** Polskie nazwy dla `EventEmitter` i `Buffer`. Pliki, ścieżki i proces są w `@polishts/node`. */
import './typy-node.js';
import './gen-typy-node.js';
import { CELE, ZMIENNE } from './gen-tabele-node.js';
import { Buffer } from 'node:buffer';
import { EventEmitter } from 'node:events';
import { zainstaluj, zainstalujMetodę, zainstalujWygenerowane } from './instalacja.js';
import { TABELE_NODE } from './tabele-node.js';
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
for (const tabela of Object.values(TABELE_NODE)) zainstaluj(tabela.obiekt(), tabela.aliasy);
zainstalujWygenerowane(CELE, ZMIENNE);

export const Bufor = Buffer;
export type Bufor = Buffer;
export const Emiter = EventEmitter;
export type Emiter = EventEmitter;

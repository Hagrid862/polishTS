/**
 * Polskie nazwy wbudowanych API JavaScriptu. `import '@polishts/wbudowane'` dodaje
 * niewyliczalne aliasy do prototypów; eksporty to te same obiekty pod polskimi nazwami.
 */
import './typy.js';
import './gen-typy-es.js';
import type { TypyGlobalne } from './gen-sygnatury.js';
import { GLOBALNE_OPCJE, KSZTAŁTY, RĘCZNE_OPCJE, SKŁADOWE_OPCJI } from './gen-opcje-es.js';
import { CELE, ZMIENNE } from './gen-tabele-es.js';
import { zainstaluj, zainstalujOpakowania, zainstalujWygenerowane } from './instalacja.js';
import { globalna, zainstalujRęczne, zarejestrujGlobalne, zarejestrujKształty } from './opcje.js';
import { TABELE } from './tabele.js';

// Opakowania idą pierwsze: zwykły alias nie nadpisuje tego, co już jest.
zarejestrujKształty(KSZTAŁTY);
zarejestrujGlobalne(GLOBALNE_OPCJE);
for (const tabela of Object.values(TABELE)) {
  zainstalujRęczne(tabela.obiekt(), tabela.aliasy, tabela.typ, RĘCZNE_OPCJE);
  zainstaluj(tabela.obiekt(), tabela.aliasy);
}
zainstalujOpakowania(SKŁADOWE_OPCJI);
zainstalujWygenerowane(CELE, ZMIENNE);

export const Tablica = Array;
export type Tablica<T> = T[];
export const Ciąg = String;
export const Liczba = Number;
export const Logiczna = Boolean;
export const DużaLiczba = BigInt;
export const Symbole = Symbol;
export const Obiekt = Object;
export const Matematyka = Math;
export const Json = JSON;
export const Obietnica = Promise;
export type Obietnica<T> = Promise<T>;
export const Mapa = Map;
export type Mapa<K, V> = Map<K, V>;
export const Zbiór = Set;
export type Zbiór<T> = Set<T>;
export const SłabaMapa = WeakMap;
export type SłabaMapa<K extends WeakKey, V> = WeakMap<K, V>;
export const SłabyZbiór = WeakSet;
export type SłabyZbiór<T extends WeakKey> = WeakSet<T>;
export const Data = Date;
export type Data = Date;
export const Wyrażenie = RegExp;
export type Wyrażenie = RegExp;
export const Błąd = globalna('Error') as TypyGlobalne['Error'];
export type Błąd = Error;
export const BłądTypu = globalna('TypeError') as TypyGlobalne['TypeError'];
export const BłądZakresu = globalna('RangeError') as TypyGlobalne['RangeError'];
export const BłądSkładni = globalna('SyntaxError') as TypyGlobalne['SyntaxError'];
export const BłądOdwołania = globalna('ReferenceError') as TypyGlobalne['ReferenceError'];
export const BłądURI = globalna('URIError') as TypyGlobalne['URIError'];
export const BłądZbiorczy = globalna('AggregateError') as TypyGlobalne['AggregateError'];
export const Funkcja = Function;
export const AdresURL = URL;
export type AdresURL = URL;
export const ParametryURL = URLSearchParams;
export type ParametryURL = URLSearchParams;
export const Przerywacz = AbortController;
export type Przerywacz = AbortController;

export const konsola = console;

// Opakowania zamiast referencji, żeby działały też sztuczne timery zainstalowane później.
const wywołaj = (nazwa: string) => (...argumenty: unknown[]): any => globalna(nazwa)(...argumenty);

export const ustawLimitCzasu: typeof setTimeout = wywołaj('setTimeout') as typeof setTimeout;
export const wyczyśćLimitCzasu: typeof clearTimeout = wywołaj('clearTimeout');
export const ustawInterwał: typeof setInterval = wywołaj('setInterval') as typeof setInterval;
export const wyczyśćInterwał: typeof clearInterval = wywołaj('clearInterval');
export const dodajMikrozadanie: typeof queueMicrotask = wywołaj('queueMicrotask');
export const sklonuj: TypyGlobalne['structuredClone'] = wywołaj('structuredClone');
export const pobierz: TypyGlobalne['fetch'] = wywołaj('fetch');
export const zakodujURI: typeof encodeURI = wywołaj('encodeURI');
export const odkodujURI: typeof decodeURI = wywołaj('decodeURI');
export const zakodujSkładnikURI: typeof encodeURIComponent = wywołaj('encodeURIComponent');
export const odkodujSkładnikURI: typeof decodeURIComponent = wywołaj('decodeURIComponent');
export const naBase64: typeof btoa = wywołaj('btoa');
export const zBase64: typeof atob = wywołaj('atob');

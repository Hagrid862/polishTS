/**
 * Domyślny eksport: ten sam obiekt `_` co w lodash-es, z typami polskich nazw. Polskie nazwy dopisuje
 * mu `lancuch.ts`, więc działają też na `_` zaimportowanym wprost z lodash-es.
 */
import type { LoDashStatic } from 'lodash';
// @ts-expect-error @types/lodash-es nie opisują domyślnego eksportu.
import domyślny from 'lodash-es';
import './lancuch.js';
import type { MetodyWspólne } from './lancuch.js';
import type { dławij, odbij, skróć, szablon, ustawieniaSzablonów, zapamiętaj } from './opcje.js';

/** `_` z polskimi nazwami funkcji; typ każdej to typ angielskiej, a tam, gdzie są opcje, z polskimi kluczami. */
export interface PolskiLodash extends LoDashStatic, MetodyWspólne {
  odbij: typeof odbij;
  dławij: typeof dławij;
  skróć: typeof skróć;
  szablon: typeof szablon;
  zapamiętaj: typeof zapamiętaj;
  ustawieniaSzablonów: typeof ustawieniaSzablonów;
  WERSJA: Pole<this, 'VERSION'>;
}
type Pole<T, K extends string> = T extends { [P in K]: infer W } ? W : never;

export default domyślny as PolskiLodash;

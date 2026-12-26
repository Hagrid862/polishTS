/** Pozostałe narzędzia Testing Library pod polskimi nazwami, z polskimi kluczami opcji i wyników. */
import { przełóż, spolszcz, zKluczami, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import {
  configure,
  createEvent,
  getConfig,
  getDefaultNormalizer,
  getSuggestedQuery,
  logDOM,
  logRoles,
  prettyDOM,
  prettyFormat,
  queryAllByAttribute,
  queryByAttribute,
  type Config,
} from '@testing-library/react';
import {
  KONFIGURACJA,
  OPCJE_DOPASOWANIA,
  OPCJE_NORMALIZATORA,
  OPCJE_RÓL,
  SCHEMAT_WYDRUKU,
  OPCJE_ZDARZENIA,
  SUGESTIA,
  type KonfiguracjaZPolami,
  type OpcjeWydruku,
  type ZmianaKonfiguracji,
} from './opcje.js';

export {
  buildQueries as budujZapytania,
  getElementError as utwórzBłądElementu,
  getNodeText as pobierzTekstWęzła,
  getQueriesForElement as pobierzZapytaniaElementu,
  getRoles as pobierzRole,
  isInaccessible as czyNiedostępny,
  queries as zapytania,
  queryHelpers as pomocnicyZapytań,
} from '@testing-library/react';

/** `configure`. @tłumaczy configure */
export const skonfiguruj = (zmiana: ZmianaKonfiguracji | ((konfiguracja: KonfiguracjaZPolami) => ZmianaKonfiguracji)): void =>
  configure(
    typeof zmiana === 'function'
      ? (obecna: Config) => przełóż(zmiana(spolszcz(obecna, KONFIGURACJA) as KonfiguracjaZPolami), KONFIGURACJA)
      : przełóż(zmiana, KONFIGURACJA),
  );

/** `getConfig`. @tłumaczy getConfig */
export const pobierzKonfigurację = (): KonfiguracjaZPolami => spolszcz(getConfig(), KONFIGURACJA) as KonfiguracjaZPolami;

type Funkcja = (...argumenty: any[]) => any;
const opakuj = <F>(funkcja: F, opis: Parameters<typeof zKluczami>[1]): F => zKluczami(funkcja as Funkcja, opis) as F;

type OpcjeZdarzenia = ZPolskimi<NonNullable<Parameters<typeof createEvent>[3]>, typeof OPCJE_ZDARZENIA>;

/** `createEvent`; `utwórzZdarzenie.click(…)` i pozostałe skróty zostają. @tłumaczy createEvent */
export const utwórzZdarzenie = opakuj(createEvent, { argumenty: [undefined, undefined, undefined, OPCJE_ZDARZENIA] }) as typeof createEvent &
  ((nazwa: string, węzeł: Parameters<typeof createEvent>[1], inicjalizacja?: {}, opcje?: OpcjeZdarzenia) => Event);

type OpcjeDopasowania = ZPolskimi<NonNullable<Parameters<typeof queryByAttribute>[3]>, typeof OPCJE_DOPASOWANIA>;
type ArgumentyAtrybutu = [atrybut: string, kontener: HTMLElement, wartość: Parameters<typeof queryByAttribute>[2], opcje?: OpcjeDopasowania];
const DOPASOWANIE = { argumenty: [undefined, undefined, undefined, OPCJE_DOPASOWANIA] };

/** `queryByAttribute`. @tłumaczy queryByAttribute */
export const poszukajPoAtrybucie = opakuj(queryByAttribute, DOPASOWANIE) as typeof queryByAttribute &
  ((...argumenty: ArgumentyAtrybutu) => HTMLElement | null);

/** `queryAllByAttribute`. @tłumaczy queryAllByAttribute */
export const poszukajWszystkichPoAtrybucie = opakuj(queryAllByAttribute, DOPASOWANIE) as typeof queryAllByAttribute &
  ((...argumenty: ArgumentyAtrybutu) => HTMLElement[]);

type OpcjeNormalizatora = ZPolskimi<NonNullable<Parameters<typeof getDefaultNormalizer>[0]>, typeof OPCJE_NORMALIZATORA>;

/** `getDefaultNormalizer`. @tłumaczy getDefaultNormalizer */
export const pobierzDomyślnyNormalizator = opakuj(getDefaultNormalizer, { argumenty: [OPCJE_NORMALIZATORA] }) as typeof getDefaultNormalizer &
  ((opcje?: OpcjeNormalizatora) => ReturnType<typeof getDefaultNormalizer>);

const WYDRUK = { argumenty: [undefined, undefined, SCHEMAT_WYDRUKU] };

const formatuj = opakuj(prettyFormat.format, { argumenty: [undefined, SCHEMAT_WYDRUKU] }) as typeof prettyFormat.format &
  ((wartość: unknown, opcje?: OpcjeWydruku) => string);

/** `prettyFormat` z opcjami po polsku. @tłumaczy prettyFormat */
export const sformatuj: Omit<typeof prettyFormat, 'format' | 'default'> & { format: typeof formatuj; default: typeof formatuj } = {
  ...prettyFormat,
  format: formatuj,
  default: formatuj,
};

/** `prettyDOM`. @tłumaczy prettyDOM */
export const sformatujDom = opakuj(prettyDOM, WYDRUK) as typeof prettyDOM &
  ((węzeł?: Parameters<typeof prettyDOM>[0], maksDługość?: number, opcje?: OpcjeWydruku) => string | false);

/** `logDOM`. @tłumaczy logDOM */
export const wypiszDom = opakuj(logDOM, WYDRUK) as typeof logDOM &
  ((węzeł?: Parameters<typeof logDOM>[0], maksDługość?: number, opcje?: OpcjeWydruku) => void);

type OpcjeRól = ZPolskimi<NonNullable<Parameters<typeof logRoles>[1]>, typeof OPCJE_RÓL>;

/** `logRoles`. @tłumaczy logRoles */
export const wypiszRole = opakuj(logRoles, { argumenty: [undefined, OPCJE_RÓL] }) as typeof logRoles &
  ((kontener: HTMLElement, opcje?: OpcjeRól) => string);

type Sugestia = ZPolami<NonNullable<ReturnType<typeof getSuggestedQuery>>, typeof SUGESTIA>;

/** `getSuggestedQuery`. @tłumaczy getSuggestedQuery */
export const pobierzSugerowaneZapytanie = opakuj(getSuggestedQuery, { wynik: SUGESTIA }) as (
  ...argumenty: Parameters<typeof getSuggestedQuery>
) => Sugestia | undefined;

/** Polskie klucze opcji Expressa i bibliotek, których używa. Angielskie nadal działają. */
import express, { type Request, type Response } from 'express';
import { zKluczami, type ZPolskimi } from '@polishts/klucze';

/** Opcje wspólne dla parserów treści. */
const PARSER = {
  rozpakowuj: 'inflate',
  typ: 'type',
  zweryfikuj: 'verify',
} as const;

const OPCJE_JSON = {
  rozpakowuj: 'inflate',
  typ: 'type',
  zweryfikuj: 'verify',
  funkcjaOdtwarzająca: 'reviver',
  ścisły: 'strict',
} as const;

const OPCJE_TEKSTU = {
  rozpakowuj: 'inflate',
  typ: 'type',
  zweryfikuj: 'verify',
  domyślnyZestawZnaków: 'defaultCharset',
} as const;

const OPCJE_FORMULARZA = {
  rozpakowuj: 'inflate',
  typ: 'type',
  zweryfikuj: 'verify',
  domyślnyZestawZnaków: 'defaultCharset',
  rozszerzone: 'extended',
  wartownikZestawuZnaków: 'charsetSentinel',
  interpretujEncjeLiczbowe: 'interpretNumericEntities',
  limitParametrów: 'parameterLimit',
  głębia: 'depth',
} as const;

/** Opcje wysyłania plików (`send`). */
const WYSYŁANIE = {
  akceptujZakresy: 'acceptRanges',
  sterowaniePamięciąPodręczną: 'cacheControl',
  plikiUkryte: 'dotfiles',
  rozszerzenia: 'extensions',
  niezmienne: 'immutable',
  plikIndeksowy: 'index',
  ostatniaModyfikacja: 'lastModified',
  maksWiek: 'maxAge',
} as const;

export const OPCJE_PLIKU = {
  akceptujZakresy: 'acceptRanges',
  sterowaniePamięciąPodręczną: 'cacheControl',
  plikiUkryte: 'dotfiles',
  rozszerzenia: 'extensions',
  niezmienne: 'immutable',
  plikIndeksowy: 'index',
  ostatniaModyfikacja: 'lastModified',
  maksWiek: 'maxAge',
  nagłówki: 'headers',
  katalogGłówny: 'root',
  początekZakresu: 'start',
  koniecZakresu: 'end',
} as const;

const OPCJE_STATYCZNE = {
  akceptujZakresy: 'acceptRanges',
  sterowaniePamięciąPodręczną: 'cacheControl',
  plikiUkryte: 'dotfiles',
  rozszerzenia: 'extensions',
  niezmienne: 'immutable',
  plikIndeksowy: 'index',
  ostatniaModyfikacja: 'lastModified',
  maksWiek: 'maxAge',
  przepuszczaj: 'fallthrough',
  przekierowanie: 'redirect',
  ustawNagłówki: 'setHeaders',
} as const;

export const OPCJE_ZAKRESU = { połącz: 'combine' } as const;

export const OPCJE_TRASOWNIKA = {
  rozróżniajWielkośćLiter: 'caseSensitive',
  scalajParametry: 'mergeParams',
  ścisły: 'strict',
} as const;

type Opcje<F extends (...argumenty: any[]) => any, N extends number = 0> = NonNullable<Parameters<F>[N]>;

export type OpcjeParsowaniaJson = ZPolskimi<Opcje<typeof express.json>, typeof OPCJE_JSON>;
export type OpcjeParsowaniaTekstu = ZPolskimi<Opcje<typeof express.text>, typeof OPCJE_TEKSTU>;
export type OpcjeParsowaniaSurowego = ZPolskimi<Opcje<typeof express.raw>, typeof PARSER>;
export type OpcjeParsowaniaFormularza = ZPolskimi<Opcje<typeof express.urlencoded>, typeof OPCJE_FORMULARZA>;
export type OpcjePlikówStatycznych = ZPolskimi<Opcje<typeof express.static, 1>, typeof OPCJE_STATYCZNE>;
/** @tłumaczy RouterOptions */
export type OpcjeTrasownika = ZPolskimi<express.RouterOptions, typeof OPCJE_TRASOWNIKA>;
export type OpcjeWysyłaniaPliku = ZPolskimi<Opcje<Response['sendFile'] extends { (p: string, o: infer O, ...r: any[]): void } ? (o: O) => void : never>, typeof OPCJE_PLIKU>;
export type OpcjeZakresu = ZPolskimi<Opcje<Request['range'], 1>, typeof OPCJE_ZAKRESU>;

type Parser<O> = (opcje?: O) => express.RequestHandler;

/** `express.json`. @tłumaczy json */
export const parsujJson = zKluczami(express.json, { argumenty: [OPCJE_JSON] }) as Parser<OpcjeParsowaniaJson>;
/** `express.urlencoded`. @tłumaczy urlencoded */
export const parsujFormularz = zKluczami(express.urlencoded, { argumenty: [OPCJE_FORMULARZA] }) as Parser<OpcjeParsowaniaFormularza>;
/** `express.text`. @tłumaczy text */
export const parsujTekst = zKluczami(express.text, { argumenty: [OPCJE_TEKSTU] }) as Parser<OpcjeParsowaniaTekstu>;
/** `express.raw`. @tłumaczy raw */
export const parsujSurowe = zKluczami(express.raw, { argumenty: [PARSER] }) as Parser<OpcjeParsowaniaSurowego>;
/** `express.static`. @tłumaczy static */
export const statyczne = zKluczami(express.static, { argumenty: [undefined, OPCJE_STATYCZNE] }) as (katalog: string, opcje?: OpcjePlikówStatycznych) => express.RequestHandler;

/** Nazwy ustawień `app.set` po polsku. `etag` i `x-powered-by` to nazwy nagłówków HTTP. */
export const USTAWIENIA = {
  'rozróżnianie wielkości liter w trasach': 'case sensitive routing',
  'ścisłe trasy': 'strict routing',
  'środowisko': 'env',
  'parser zapytania': 'query parser',
  'przesunięcie subdomen': 'subdomain offset',
  'ufaj pośrednikowi': 'trust proxy',
  'katalog szablonów': 'views',
  'pamięć podręczna szablonów': 'view cache',
  'silnik szablonów': 'view engine',
  'nazwa funkcji zwrotnej jsonp': 'jsonp callback name',
  'kodowanie json': 'json escape',
  'funkcja zamieniająca json': 'json replacer',
  'wcięcia json': 'json spaces',
} as const;

/** Nazwa ustawienia: polska, angielska albo własna. */
export type Ustawienie = keyof typeof USTAWIENIA | (string & {});

export const angielskieUstawienie = (nazwa: unknown): string =>
  (typeof nazwa === 'string' && Object.hasOwn(USTAWIENIA, nazwa) ? USTAWIENIA[nazwa as keyof typeof USTAWIENIA] : nazwa) as string;

/** Zod 4 z polskimi nazwami. Każdy schemat to zwykły schemat zoda, więc typy i biblioteki działają dalej. */
import * as z from 'zod';
import { zainstalujMetody } from './metody.js';
import { ustawPolskieBłędy } from './bledy.js';
import { zPolskimiParametrami } from './budowniczowie.js';

zainstalujMetody();
// Sam import włącza polskie komunikaty; `wyłączPolskieBłędy()` przywraca poprzednie.
ustawPolskieBłędy();

export { ustawPolskieBłędy, wyłączPolskieBłędy } from './bledy.js';
export type { Wynik } from './metody.js';

/** Budowniczowie schematów: `schemat.obiekt({ imie: schemat.ciąg() })`. */
export const schemat = zPolskimiParametrami({
  ciąg: z.string,
  liczba: z.number,
  całkowita: z.int,
  dużaLiczba: z.bigint,
  logiczna: z.boolean,
  data: z.date,
  symbol: z.symbol,
  pustka: z.null,
  nieokreślony: z.undefined,
  nic: z.void,
  dowolny: z.any,
  nieznany: z.unknown,
  nigdy: z.never,

  obiekt: z.object,
  obiektŚcisły: z.strictObject,
  obiektLuźny: z.looseObject,
  tablica: z.array,
  krotka: z.tuple,
  słownik: z.record,
  mapa: z.map,
  zbiór: z.set,
  unia: z.union,
  uniaRozróżniana: z.discriminatedUnion,
  przecięcie: z.intersection,
  wyliczenie: z.enum,
  literał: z.literal,
  opcjonalny: z.optional,
  dopuszczaPustkę: z.nullable,
  leniwy: z.lazy,
  instancja: z.instanceof,
  własny: z.custom,

  funkcja: z.function,
  plik: z.file,
  nieLiczba: z.nan,
  wyliczenieNatywne: z.nativeEnum,
  obietnica: z.promise,
  szablonCiągu: z.templateLiteral,
  logicznaZCiągu: z.stringbool,
  unikalnaUnia: z.xor,
  słownikCzęściowy: z.partialRecord,
  słownikLuźny: z.looseRecord,
  klucze: z.keyof,
  przekształć: z.transform,
  wstępniePrzetwórz: z.preprocess,
  całkowita32: z.int32,
  całkowitaBezZnaku32: z.uint32,
  całkowita64: z.int64,
  całkowitaBezZnaku64: z.uint64,
  zmiennoprzecinkowa32: z.float32,
  zmiennoprzecinkowa64: z.float64,
  kartaPłatnicza: z.creditCard,
  kodWaluty: z.currencyCode,
  skrótKryptograficzny: z.hash,
  nazwaHosta: z.hostname,
  adresHttp: z.httpUrl,
  czasIso: z.iso.time,
  czasTrwaniaIso: z.iso.duration,

  email: z.email,
  adresEmail: z.email,
  adresUrl: z.url,
  uuid: z.uuid,
  dataIso: z.iso.date,
  dataCzasIso: z.iso.datetime,

  /** Najpierw konwertuje dane wejściowe, jak `z.coerce`. */
  wymuś: {
    ciąg: z.coerce.string,
    liczba: z.coerce.number,
    logiczna: z.coerce.boolean,
    data: z.coerce.date,
    dużaLiczba: z.coerce.bigint,
  },
});

/** @tłumaczy infer
 * Typ sparsowanej wartości (`z.infer`): `Wywnioskuj<typeof Osoba>`. */
export type Wywnioskuj<T> = z.output<T>;
/** Typ przyjmowany na wejściu (`z.input`). */
export type WywnioskujWejście<T> = z.input<T>;
/** `Schema`. @tłumaczy Schema */
export type Schemat<Wyjście = unknown, Wejście = unknown> = z.ZodType<Wyjście, Wejście>;

export {
  ZodError as BłądWalidacji,
  prettifyError as czytelnyBłąd,
  treeifyError as drzewoBłędów,
  // Symbole typów dla `brand` i rejestrów (`z.registry<{ opis: z.$wyjście }>()`).
  $brand as $marka,
  $input as $wejście,
  $output as $wyjście,
} from 'zod';
export * from './reszta.js';
export * from './dodatki.js';
export type { BudowniczowiePoPolsku } from './budowniczowie.js';
export type { PoPolsku } from './parametry.js';
export type * from './typy-pl.js';

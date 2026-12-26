/** Polskie klucze parametrów w budowniczych `schemat.*`. */
import { zKluczami } from '@polishts/klucze';
import type * as z from 'zod';
import type * as core from 'zod/v4/core';
import { PARAMETRY, type PoPolsku } from './parametry.js';
import { zKontekstem, type KontekstSprawdzenia } from './sprawdzenia.js';

/** Którymi argumentami są parametry; budowniczowie spoza listy ich nie mają. */
const POZYCJE: Record<string, readonly number[]> = {};
for (const [pozycje, nazwy] of [
  [[0], 'ciąg liczba całkowita dużaLiczba logiczna data symbol pustka nieokreślony nic nigdy plik nieLiczba logicznaZCiągu całkowita32 całkowitaBezZnaku32 całkowita64 całkowitaBezZnaku64 zmiennoprzecinkowa32 zmiennoprzecinkowa64 kartaPłatnicza kodWaluty nazwaHosta adresHttp czasIso czasTrwaniaIso email adresEmail adresUrl uuid dataIso dataCzasIso'],
  [[1], 'obiekt obiektŚcisły obiektLuźny tablica unia wyliczenie literał instancja własny wyliczenieNatywne szablonCiągu unikalnaUnia zbiór skrótKryptograficzny'],
  [[2], 'słownik mapa uniaRozróżniana słownikCzęściowy słownikLuźny'],
  // `krotka(elementy, parametry)` albo `krotka(elementy, reszta, parametry)`; schematu `reszta` nic nie przekłada.
  [[1, 2], 'krotka'],
] as const) {
  for (const nazwa of nazwy.split(' ')) POZYCJE[nazwa] = pozycje;
}

type Funkcja = (...argumenty: any[]) => any;

function opakuj(funkcja: Funkcja, pozycje: readonly number[]): Funkcja {
  const argumenty = Array.from({ length: Math.max(...pozycje) + 1 }, (_, i) => (pozycje.includes(i) ? PARAMETRY : undefined));
  return zKluczami(funkcja, { argumenty });
}

/** Te dwa oddają funkcji kontekst, więc ich typ zastępuje oryginalny, zamiast go rozszerzać. */
type Zastąpione = 'przekształć' | 'wstępniePrzetwórz';

export function zPolskimiParametrami<T extends object>(budowniczowie: T): Omit<T, Zastąpione> & BudowniczowiePoPolsku {
  const tabela = budowniczowie as Record<string, any>;
  for (const [nazwa, pozycje] of Object.entries(POZYCJE)) tabela[nazwa] = opakuj(tabela[nazwa], pozycje);
  for (const nazwa of Object.keys(tabela.wymuś)) tabela.wymuś[nazwa] = opakuj(tabela.wymuś[nazwa], [0]);
  const { przekształć, wstępniePrzetwórz } = tabela;
  tabela.przekształć = (funkcja: Funkcja) => przekształć(zKontekstem(funkcja));
  tabela.wstępniePrzetwórz = (funkcja: Funkcja, schemat: unknown) => wstępniePrzetwórz(zKontekstem(funkcja), schemat);
  return tabela as unknown as Omit<T, Zastąpione> & BudowniczowiePoPolsku;
}

type Proste<P, W> = (parametry: PoPolsku<P>) => W;
type Kształt = core.$ZodLooseShape;
type Typ = core.SomeType;
type Krotka = readonly [Typ, ...Typ[]];

/** Dodatkowe sygnatury: te same budowniczowie z parametrami po polsku. */
export interface BudowniczowiePoPolsku {
  ciąg: Proste<core.$ZodStringParams, z.ZodString>;
  liczba: Proste<core.$ZodNumberParams, z.ZodNumber>;
  całkowita: Proste<core.$ZodCheckNumberFormatParams, z.ZodInt>;
  dużaLiczba: Proste<core.$ZodBigIntParams, z.ZodBigInt>;
  logiczna: Proste<core.$ZodBooleanParams, z.ZodBoolean>;
  data: Proste<core.$ZodDateParams, z.ZodDate>;
  symbol: Proste<core.$ZodSymbolParams, z.ZodSymbol>;
  pustka: Proste<core.$ZodNullParams, z.ZodNull>;
  nieokreślony: Proste<core.$ZodUndefinedParams, z.ZodUndefined>;
  nic: Proste<core.$ZodVoidParams, z.ZodVoid>;
  nigdy: Proste<core.$ZodNeverParams, z.ZodNever>;
  plik: Proste<core.$ZodFileParams, z.ZodFile>;
  nieLiczba: Proste<core.$ZodNaNParams, z.ZodNaN>;
  logicznaZCiągu: Proste<core.$ZodStringBoolParams, z.ZodCodec<z.ZodString, z.ZodBoolean>>;
  całkowita32: Proste<core.$ZodCheckNumberFormatParams, z.ZodInt32>;
  całkowitaBezZnaku32: Proste<core.$ZodCheckNumberFormatParams, z.ZodUInt32>;
  całkowita64: Proste<core.$ZodBigIntFormatParams, z.ZodBigIntFormat>;
  całkowitaBezZnaku64: Proste<core.$ZodBigIntFormatParams, z.ZodBigIntFormat>;
  zmiennoprzecinkowa32: Proste<core.$ZodCheckNumberFormatParams, z.ZodFloat32>;
  zmiennoprzecinkowa64: Proste<core.$ZodCheckNumberFormatParams, z.ZodFloat64>;
  kartaPłatnicza: Proste<core.$ZodCreditCardParams, z.ZodCreditCard>;
  kodWaluty: Proste<core.$ZodStringFormatParams, ReturnType<typeof z.currencyCode>>;
  nazwaHosta: Proste<core.$ZodStringFormatParams, ReturnType<typeof z.hostname>>;
  adresHttp: Proste<core.$ZodURLParams, z.ZodURL>;
  czasIso: Proste<core.$ZodISOTimeParams, z.ZodISOTime>;
  czasTrwaniaIso: Proste<core.$ZodISODurationParams, z.ZodISODuration>;
  email: Proste<core.$ZodEmailParams, z.ZodEmail>;
  adresEmail: Proste<core.$ZodEmailParams, z.ZodEmail>;
  adresUrl: Proste<core.$ZodURLParams, z.ZodURL>;
  uuid: Proste<core.$ZodUUIDParams, z.ZodUUID>;
  dataIso: Proste<core.$ZodISODateParams, z.ZodISODate>;
  dataCzasIso: Proste<core.$ZodISODateTimeParams, z.ZodISODateTime>;
  skrótKryptograficzny: <A extends core.util.HashAlgorithm, E extends core.util.HashEncoding = 'hex'>(
    algorytm: A,
    parametry: PoPolsku<core.$ZodStringFormatParams> & { enc?: E; kodowanie?: E },
  ) => z.ZodCustomStringFormat<`${A}_${E}`>;

  obiekt: <T extends Kształt>(kształt: T, parametry: PoPolsku<core.$ZodObjectParams>) => z.ZodObject<core.util.Writeable<T>, core.$strip>;
  obiektŚcisły: <T extends Kształt>(kształt: T, parametry: PoPolsku<core.$ZodObjectParams>) => z.ZodObject<core.util.Writeable<T>, core.$strict>;
  obiektLuźny: <T extends Kształt>(kształt: T, parametry: PoPolsku<core.$ZodObjectParams>) => z.ZodObject<core.util.Writeable<T>, core.$loose>;
  tablica: <T extends Typ>(element: T, parametry: PoPolsku<core.$ZodArrayParams>) => z.ZodArray<T>;
  krotka: (<T extends Krotka>(elementy: T, parametry: PoPolsku<core.$ZodTupleParams>) => z.ZodTuple<T, null>)
    & (<T extends Krotka, R extends Typ>(elementy: T, reszta: R, parametry: PoPolsku<core.$ZodTupleParams>) => z.ZodTuple<T, R>);
  słownik: <K extends core.$ZodRecordKey, V extends Typ>(klucz: K, wartość: V, parametry: PoPolsku<core.$ZodRecordParams>) => z.ZodRecord<K, V>;
  słownikCzęściowy: <K extends core.$ZodRecordKey, V extends Typ>(klucz: K, wartość: V, parametry: PoPolsku<core.$ZodRecordParams>) => z.ZodRecord<K & core.$partial, V>;
  słownikLuźny: <K extends core.$ZodRecordKey, V extends Typ>(klucz: K, wartość: V, parametry: PoPolsku<core.$ZodRecordParams>) => z.ZodRecord<K, V>;
  mapa: <K extends Typ, V extends Typ>(klucz: K, wartość: V, parametry: PoPolsku<core.$ZodMapParams>) => z.ZodMap<K, V>;
  zbiór: <V extends Typ>(wartość: V, parametry: PoPolsku<core.$ZodSetParams>) => z.ZodSet<V>;
  unia: <const T extends readonly Typ[]>(opcje: T, parametry: PoPolsku<core.$ZodUnionParams>) => z.ZodUnion<T>;
  unikalnaUnia: <const T extends readonly Typ[]>(opcje: T, parametry: PoPolsku<core.$ZodXorParams>) => z.ZodXor<T>;
  uniaRozróżniana: <T extends readonly [core.$ZodTypeDiscriminable, ...core.$ZodTypeDiscriminable[]], D extends string>(
    pole: D,
    opcje: T,
    parametry: PoPolsku<core.$ZodDiscriminatedUnionParams>,
  ) => z.ZodDiscriminatedUnion<T, D>;
  wyliczenie: (<const T extends readonly string[]>(wartości: T, parametry: PoPolsku<core.$ZodEnumParams>) => z.ZodEnum<core.util.ToEnum<T[number]>>)
    & (<const T extends core.util.EnumLike>(wartości: T, parametry: PoPolsku<core.$ZodEnumParams>) => z.ZodEnum<T>);
  wyliczenieNatywne: <T extends core.util.EnumLike>(wartości: T, parametry: PoPolsku<core.$ZodEnumParams>) => z.ZodEnum<T>;
  literał: <const T extends core.util.Literal>(wartość: T, parametry: PoPolsku<core.$ZodLiteralParams>) => z.ZodLiteral<T>;
  instancja: <T extends typeof core.util.Class>(klasa: T, parametry: PoPolsku<core.$ZodCustomParams>) => z.ZodCustom<InstanceType<T>, InstanceType<T>>;
  własny: <O>(warunek: ((dane: unknown) => unknown) | undefined, parametry: PoPolsku<core.$ZodCustomParams>) => z.ZodCustom<O, O>;
  szablonCiągu: <const P extends core.$ZodTemplateLiteralPart[]>(
    części: P,
    parametry: PoPolsku<core.$ZodTemplateLiteralParams>,
  ) => z.ZodTemplateLiteral<core.$PartsToTemplateLiteral<P>>;

  przekształć: <W = unknown, A = unknown>(funkcja: (wartość: A, kontekst: KontekstSprawdzenia<A>) => W) => z.ZodTransform<Awaited<W>, A>;
  wstępniePrzetwórz: <A, U extends Typ, B = unknown>(funkcja: (wartość: B, kontekst: KontekstSprawdzenia) => A, schemat: U) => z.ZodPreprocess<U>;

  wymuś: {
    ciąg: Proste<core.$ZodStringParams, z.ZodCoercedString>;
    liczba: Proste<core.$ZodNumberParams, z.ZodCoercedNumber>;
    logiczna: Proste<core.$ZodBooleanParams, z.ZodCoercedBoolean>;
    data: Proste<core.$ZodDateParams, z.ZodCoercedDate>;
    dużaLiczba: Proste<core.$ZodBigIntParams, z.ZodCoercedBigInt>;
  };
}

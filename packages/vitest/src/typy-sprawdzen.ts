/** Polskie nazwy `expectTypeOf` (`sprawdźTypy(x).jestCiągiem()`). Sprawdza je kompilator, jak angielskie. */
import { expectTypeOf } from 'vitest';

export const SPRAWDZENIA_TYPÓW = {
  nie: 'not',
  rozwiązana: 'resolves',
  jestDowolny: 'toBeAny',
  jestNieznany: 'toBeUnknown',
  jestNigdy: 'toBeNever',
  jestFunkcją: 'toBeFunction',
  jestObiektem: 'toBeObject',
  jestTablicą: 'toBeArray',
  jestLiczbą: 'toBeNumber',
  jestCiągiem: 'toBeString',
  jestLogiczny: 'toBeBoolean',
  jestBezWartości: 'toBeVoid',
  jestSymbolem: 'toBeSymbol',
  jestPustką: 'toBeNull',
  jestNieokreślony: 'toBeUndefined',
  możeByćPustką: 'toBeNullable',
  jestBigInt: 'toBeBigInt',
  możnaWywołaćZ: 'toBeCallableWith',
  możnaUtworzyćZ: 'toBeConstructibleWith',
  równyTypowi: 'toEqualTypeOf',
  rozszerza: 'toExtend',
  pasujeDoTypu: 'toMatchTypeOf',
  pasujeDoTypuObiektu: 'toMatchObjectType',
  maWłaściwość: 'toHaveProperty',
  zOznaczeniami: 'branded',
  odwzoruj: 'map',
  wyodrębnij: 'extract',
  wyklucz: 'exclude',
  wybrane: 'pick',
  pomiń: 'omit',
  parametr: 'parameter',
  parametry: 'parameters',
  parametryKonstruktora: 'constructorParameters',
  parametrTen: 'thisParameter',
  instancja: 'instance',
  typZwracany: 'returns',
  elementy: 'items',
  zawęża: 'guards',
  zapewnia: 'asserts',
} as const;

declare module 'expect-type' {
  interface BaseExpectTypeOf<Actual, Options> {
    jestDowolny: this['toBeAny'];
    jestNieznany: this['toBeUnknown'];
    jestNigdy: this['toBeNever'];
    jestFunkcją: this['toBeFunction'];
    jestObiektem: this['toBeObject'];
    jestTablicą: this['toBeArray'];
    jestLiczbą: this['toBeNumber'];
    jestCiągiem: this['toBeString'];
    jestLogiczny: this['toBeBoolean'];
    jestBezWartości: this['toBeVoid'];
    jestSymbolem: this['toBeSymbol'];
    jestPustką: this['toBeNull'];
    jestNieokreślony: this['toBeUndefined'];
    możeByćPustką: this['toBeNullable'];
    jestBigInt: this['toBeBigInt'];
    możnaWywołaćZ: this['toBeCallableWith'];
    możnaUtworzyćZ: this['toBeConstructibleWith'];
    odwzoruj: this['map'];
    wyodrębnij: this['extract'];
    wyklucz: this['exclude'];
    wybrane: this['pick'];
    pomiń: this['omit'];
    parametr: this['parameter'];
    parametry: this['parameters'];
    parametryKonstruktora: this['constructorParameters'];
    parametrTen: this['thisParameter'];
    instancja: this['instance'];
    typZwracany: this['returns'];
    rozwiązana: this['resolves'];
    elementy: this['items'];
    zawęża: this['guards'];
    zapewnia: this['asserts'];
  }
  interface PositiveExpectTypeOf<Actual> {
    nie: this['not'];
    równyTypowi: this['toEqualTypeOf'];
    rozszerza: this['toExtend'];
    pasujeDoTypu: this['toMatchTypeOf'];
    pasujeDoTypuObiektu: this['toMatchObjectType'];
    maWłaściwość: this['toHaveProperty'];
    zOznaczeniami: this['branded'];
  }
  interface Branded<Actual, Options> {
    równyTypowi: this['toEqualTypeOf'];
  }
  interface NegativeExpectTypeOf<Actual> {
    równyTypowi: this['toEqualTypeOf'];
    rozszerza: this['toExtend'];
    pasujeDoTypu: this['toMatchTypeOf'];
    pasujeDoTypuObiektu: this['toMatchObjectType'];
    maWłaściwość: this['toHaveProperty'];
  }
}

/** Czy to wynik `expectTypeOf` (albo jego gałąź `.branded`). */
const sprawdzenie = (wartość: unknown): wartość is Record<PropertyKey, unknown> =>
  !!wartość && typeof wartość === 'object' && typeof (wartość as { toEqualTypeOf?: unknown }).toEqualTypeOf === 'function';

/** Gettery `.returns`, `.parameters`… tworzą nowe obiekty, więc polskie nazwy dokłada pośrednik na każdym poziomie. */
function poPolsku(wartość: unknown): unknown {
  if (!sprawdzenie(wartość)) return wartość;
  return new Proxy(wartość, {
    get(cel, pole) {
      const angielskie = typeof pole === 'string' && Object.hasOwn(SPRAWDZENIA_TYPÓW, pole)
        ? SPRAWDZENIA_TYPÓW[pole as keyof typeof SPRAWDZENIA_TYPÓW]
        : pole;
      const składowa = cel[angielskie];
      if (typeof składowa !== 'function') return poPolsku(składowa);
      return (...argumenty: unknown[]) => poPolsku(składowa.apply(cel, argumenty));
    },
  });
}

/** `expectTypeOf` z polskimi nazwami. @tłumaczy expectTypeOf */
export const sprawdźTypy = ((...argumenty: unknown[]) => poPolsku((expectTypeOf as (...a: unknown[]) => unknown)(...argumenty))) as typeof expectTypeOf;

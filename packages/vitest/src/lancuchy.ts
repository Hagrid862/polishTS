/**
 * Polskie łańcuchy Chai: `expect(x).aby.być.równy(y)`, `expect(x).nie.być.pusty`. To aliasy na
 * prototypie asercji, więc zachowują się dokładnie jak angielskie (`równy` to `equal`, czyli `===`;
 * głębokie porównanie to `głębokoRówny` albo `głęboko.równy`).
 */
import { fileURLToPath } from 'node:url';
import { chai } from 'vitest';

/** Polska nazwa → nazwa w Chai i Vitest. */
export const ŁAŃCUCHY = {
  // Słowa łączące
  aby: 'to',
  być: 'be',
  zostało: 'been',
  jest: 'is',
  który: 'that',
  co: 'which',
  oraz: 'and',
  ma: 'has',
  mieć: 'have',
  z: 'with',
  przy: 'at',
  spośród: 'of',
  teSame: 'same',
  ale: 'but',
  czy: 'does',
  sam: 'itself',
  // Modyfikatory
  nie: 'not',
  głęboko: 'deep',
  zagnieżdżone: 'nested',
  własne: 'own',
  uporządkowane: 'ordered',
  wszystkie: 'all',
  dowolne: 'any',
  rozwiązana: 'resolves',
  odrzucona: 'rejects',
  // Asercje bez argumentów
  prawdziwy: 'ok',
  prawdą: 'true',
  fałszem: 'false',
  pustką: 'null',
  nieokreślony: 'undefined',
  nieLiczbą: 'NaN',
  istnieć: 'exist',
  pusty: 'empty',
  argumentami: 'arguments',
  skończony: 'finite',
  rozszerzalny: 'extensible',
  zapieczętowany: 'sealed',
  zamrożony: 'frozen',
  // Porównania
  typu: 'a',
  instancją: 'instanceOf',
  równy: 'equal',
  głębokoRówny: 'eql',
  większyNiż: 'above',
  mniejszyNiż: 'below',
  przynajmniej: 'least',
  najwyżej: 'most',
  większyLubRówny: 'gte',
  mniejszyLubRówny: 'lte',
  wPrzedziale: 'within',
  bliski: 'closeTo',
  około: 'approximately',
  jednymZ: 'oneOf',
  // Zawartość
  zawiera: 'include',
  zawieraPodzbiór: 'containSubset',
  ciąg: 'string',
  pasuje: 'match',
  długość: 'length',
  właściwość: 'property',
  własnąWłaściwość: 'ownProperty',
  deskryptorWłasnejWłaściwości: 'ownPropertyDescriptor',
  klucz: 'key',
  klucze: 'keys',
  elementy: 'members',
  // Zachowanie
  rzuca: 'throws',
  odpowiadaNa: 'respondTo',
  spełnia: 'satisfy',
  zmienia: 'change',
  zwiększa: 'increase',
  zmniejsza: 'decrease',
  o: 'by',
  // Przestarzałe nazwy z czasów Jest: to samo słowo co w dopasowaniach `sprawdź`.
  wywołana: 'toBeCalled',
  wywołanaRazy: 'toBeCalledTimes',
  wywołanaZ: 'toBeCalledWith',
  ostatnioWywołanaZ: 'lastCalledWith',
  zaKtórymśRazemZ: 'nthCalledWith',
  zwróciła: 'toReturn',
  zwróciłaRazy: 'toReturnTimes',
  zwróciłaWartość: 'toReturnWith',
  ostatnioZwróciła: 'lastReturnedWith',
  zaKtórymśRazemZwróciła: 'nthReturnedWith',
  pasujeDoMigawki: 'matchSnapshot',
} as const;

const SAM = fileURLToPath(new URL('.', import.meta.url));

/**
 * Synonimy z Chai mają jedną polską nazwę.
 * @tłumaczy Arguments an eq equals eqls gt greaterThan lt lessThan greaterThanOrEqual lessThanOrEqual includes contain contains matches lengthOf
 * @tłumaczy instanceof haveOwnProperty haveOwnPropertyDescriptor throw Throw toThrowError respondsTo satisfies changes increases decreases
 */
export function zainstalujŁańcuchy(): void {
  for (const [polska, angielska] of Object.entries(ŁAŃCUCHY)) {
    Object.defineProperty(chai.Assertion.prototype, polska, {
      configurable: true,
      get(this: Record<string, unknown>) {
        try {
          return this[angielska];
        } catch (błąd) {
          // Asercje-właściwości (`prawdą`) rzucają już tutaj; porażka ma wskazywać test.
          if (błąd instanceof Error && błąd.stack) {
            błąd.stack = błąd.stack.split('\n').filter((linia) => !linia.includes(SAM)).join('\n');
          }
          throw błąd;
        }
      },
    });
  }
}

declare global {
  namespace Chai {
    interface Assertion {
      aby: this['to'];
      być: this['be'];
      zostało: this['been'];
      jest: this['is'];
      który: this['that'];
      co: this['which'];
      oraz: this['and'];
      ma: this['has'];
      mieć: this['have'];
      z: this['with'];
      przy: this['at'];
      spośród: this['of'];
      teSame: this['same'];
      ale: this['but'];
      czy: this['does'];
      sam: this['itself'];
      nie: this['not'];
      głęboko: this['deep'];
      zagnieżdżone: this['nested'];
      własne: this['own'];
      uporządkowane: this['ordered'];
      wszystkie: this['all'];
      dowolne: this['any'];
      prawdziwy: this['ok'];
      prawdą: this['true'];
      fałszem: this['false'];
      pustką: this['null'];
      nieokreślony: this['undefined'];
      nieLiczbą: this['NaN'];
      istnieć: this['exist'];
      pusty: this['empty'];
      argumentami: this['arguments'];
      skończony: this['finite'];
      rozszerzalny: this['extensible'];
      zapieczętowany: this['sealed'];
      zamrożony: this['frozen'];
      typu: this['a'];
      instancją: this['instanceOf'];
      równy: this['equal'];
      głębokoRówny: this['eql'];
      większyNiż: this['above'];
      mniejszyNiż: this['below'];
      przynajmniej: this['least'];
      najwyżej: this['most'];
      większyLubRówny: this['gte'];
      mniejszyLubRówny: this['lte'];
      wPrzedziale: this['within'];
      bliski: this['closeTo'];
      około: this['approximately'];
      jednymZ: this['oneOf'];
      zawiera: this['include'];
      zawieraPodzbiór: this['containSubset'];
      ciąg: this['string'];
      pasuje: this['match'];
      długość: this['length'];
      właściwość: this['property'];
      własnąWłaściwość: this['ownProperty'];
      deskryptorWłasnejWłaściwości: this['ownPropertyDescriptor'];
      klucz: this['key'];
      klucze: this['keys'];
      elementy: this['members'];
      rzuca: this['throws'];
      odpowiadaNa: this['respondTo'];
      spełnia: this['satisfy'];
      zmienia: this['change'];
      zwiększa: this['increase'];
      zmniejsza: this['decrease'];
    }

    // Węższe typy Chai po modyfikatorach (`głęboko.równy`, `zawiera.klucze`).
    interface Deep {
      być: this['be'];
      równy: this['equal'];
      zawiera: this['include'];
      właściwość: this['property'];
      uporządkowane: this['ordered'];
      zagnieżdżone: this['nested'];
      własne: this['own'];
      jednymZ: this['oneOf'];
    }
    interface KeyFilter {
      klucze: this['keys'];
      elementy: this['members'];
    }
    interface Include {
      klucze: this['keys'];
      elementy: this['members'];
      głęboko: this['deep'];
      uporządkowane: this['ordered'];
      wszystkie: this['all'];
      dowolne: this['any'];
      jednymZ: this['oneOf'];
    }
    interface Nested {
      zawiera: this['include'];
      właściwość: this['property'];
      elementy: this['members'];
    }
    interface Own {
      zawiera: this['include'];
      właściwość: this['property'];
    }
    interface Ordered {
      elementy: this['members'];
    }
    interface Length {
      większyNiż: this['above'];
      mniejszyNiż: this['below'];
      przynajmniej: this['least'];
      najwyżej: this['most'];
      większyLubRówny: this['gte'];
      mniejszyLubRówny: this['lte'];
      wPrzedziale: this['within'];
    }
    interface DeltaAssertion {
      o: this['by'];
    }
  }
}

declare module 'vitest' {
  interface Assertion<T = any> {
    rozwiązana: this['resolves'];
    odrzucona: this['rejects'];
    wywołana: this['toBeCalled'];
    wywołanaRazy: this['toBeCalledTimes'];
    wywołanaZ: this['toBeCalledWith'];
    ostatnioWywołanaZ: this['lastCalledWith'];
    zaKtórymśRazemZ: this['nthCalledWith'];
    zwróciła: this['toReturn'];
    zwróciłaRazy: this['toReturnTimes'];
    zwróciłaWartość: this['toReturnWith'];
    ostatnioZwróciła: this['lastReturnedWith'];
    zaKtórymśRazemZwróciła: this['nthReturnedWith'];
    pasujeDoMigawki: this['matchSnapshot'];
  }
}

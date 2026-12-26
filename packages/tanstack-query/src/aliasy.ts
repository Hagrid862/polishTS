/** Polskie metody i pola na prototypach klas TanStack Query. */
import type { Schemat, Tabela } from '@polishts/klucze';
import { przełóż } from './kontekst.js';

/** Jak przełożyć argumenty polskiej metody i co zrobić z jej wynikiem. */
export interface Przekład {
  argumenty?: readonly (Schemat | Tabela | undefined)[];
  wynik?: (wynik: any) => unknown;
}

/**
 * Metoda `polska` woła `angielska` na tym samym obiekcie, więc nadpisania w podklasach działają.
 * Pola są getterami (i setterami), bo klasy ustawiają je dopiero na instancji.
 */
export function aliasy(
  klasa: object,
  metody: Readonly<Record<string, string>>,
  pola: Readonly<Record<string, string>> = {},
  przekłady: Readonly<Record<string, Przekład>> = {},
): void {
  const prototyp = klasa as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(metody)) {
    const { argumenty: opisy, wynik } = przekłady[polska] ?? {};
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      writable: true,
      value: function (this: any, ...argumenty: unknown[]) {
        const angielskie = opisy ? argumenty.map((a, i) => (opisy[i] ? przełóż(a, opisy[i]!) : a)) : argumenty;
        const zwrócone = this[angielska](...angielskie);
        if (!wynik) return zwrócone;
        return zwrócone instanceof Promise ? zwrócone.then(wynik) : wynik(zwrócone);
      },
    });
  }
  for (const [polska, angielska] of Object.entries(pola)) {
    const przekształć = przekłady[polska]?.wynik;
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      get(this: any) {
        return przekształć ? przekształć(this[angielska]) : this[angielska];
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
}

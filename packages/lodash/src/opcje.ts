/**
 * Funkcje lodasha, które przyjmują opcje albo oddają obiekt z polami: działają z polskimi i
 * angielskimi nazwami.
 *
 * @tłumaczy debounce throttle truncate template memoize templateSettings DebounceSettings ThrottleSettings
 */
import { spolszcz, zKluczami, type ZPolskimi } from '@polishts/klucze';
import {
  debounce,
  memoize,
  template,
  templateSettings,
  throttle,
  truncate,
  type DebouncedFunc,
  type DebounceSettings,
  type ThrottleSettings,
} from 'lodash-es';

export const KLUCZE_ODBICIA = { naPoczątku: 'leading', naKońcu: 'trailing', maksymalneOczekiwanie: 'maxWait' } as const;
export const KLUCZE_DŁAWIENIA = { naPoczątku: 'leading', naKońcu: 'trailing' } as const;
export const KLUCZE_SKRACANIA = { długość: 'length', zakończenie: 'omission' } as const;
export const KLUCZE_USTAWIEŃ_SZABLONÓW = {
  kodowanie: 'escape', obliczanie: 'evaluate', interpolacja: 'interpolate', importy: 'imports', zmienna: 'variable',
} as const;
export const KLUCZE_SZABLONU = {
  kodowanie: 'escape', obliczanie: 'evaluate', interpolacja: 'interpolate', importy: 'imports', zmienna: 'variable',
  adresŹródła: 'sourceURL',
} as const;
export const POLA_ODROCZONEJ = { anuluj: 'cancel', opróżnij: 'flush' } as const;

type Funkcja = (...args: any) => any;
type Zapisywalne<T> = { -readonly [K in keyof T]: T[K] };
type Opcje<F extends Funkcja, N extends number> = NonNullable<Parameters<F>[N]>;

export type OpcjeOdbicia = ZPolskimi<DebounceSettings, typeof KLUCZE_ODBICIA>;
export type OpcjeDławienia = ZPolskimi<ThrottleSettings, typeof KLUCZE_DŁAWIENIA>;
export type OpcjeSkracania = ZPolskimi<Opcje<typeof truncate, 1>, typeof KLUCZE_SKRACANIA>;
export type OpcjeSzablonu = ZPolskimi<Opcje<typeof template, 1>, typeof KLUCZE_SZABLONU>;

/** Polskie metody funkcji zwracanej przez `odbij` i `dławij`. */
export interface PolaOdroczonej<F extends Funkcja> {
  anuluj(): void;
  opróżnij(): ReturnType<F> | undefined;
}
type Odroczona<F extends Funkcja> = DebouncedFunc<F> & PolaOdroczonej<F>;
/** Z wywołaniem na początku wynik jest dostępny od razu. */
type OdroczonaOdPoczątku<F extends Funkcja> = Odroczona<F> & {
  (...args: Parameters<F>): ReturnType<F>;
  flush(): ReturnType<F>;
  opróżnij(): ReturnType<F>;
};
type OdPoczątku = { leading: true } | { naPoczątku: true };

interface Odbij {
  <F extends Funkcja>(funkcja: F, czekaj: number | undefined, opcje: OpcjeOdbicia & OdPoczątku): OdroczonaOdPoczątku<F>;
  <F extends Funkcja>(funkcja: F, czekaj?: number, opcje?: OpcjeOdbicia): Odroczona<F>;
}
interface Dław {
  <F extends Funkcja>(funkcja: F, czekaj?: number, opcje?: OpcjeDławienia & OdPoczątku): OdroczonaOdPoczątku<F>;
  <F extends Funkcja>(funkcja: F, czekaj?: number, opcje?: OpcjeDławienia): Odroczona<F>;
}
type PamięćWyników = ReturnType<typeof memoize<Funkcja>>['cache'];
interface Zapamiętaj {
  <F extends Funkcja>(funkcja: F, klucz?: (...args: Parameters<F>) => any): ReturnType<typeof memoize<F>> & { pamięćPodręczna: PamięćWyników };
  Cache: typeof memoize.Cache;
}

export const odbij = /* @__PURE__ */ zKluczami(debounce, { argumenty: [undefined, undefined, KLUCZE_ODBICIA], wynik: POLA_ODROCZONEJ }) as unknown as Odbij;
export const dławij = /* @__PURE__ */ zKluczami(throttle, { argumenty: [undefined, undefined, KLUCZE_DŁAWIENIA], wynik: POLA_ODROCZONEJ }) as unknown as Dław;
export const zapamiętaj = /* @__PURE__ */ zKluczami(memoize, { wynik: { pamięćPodręczna: 'cache' } }) as unknown as Zapamiętaj;
export const skróć = /* @__PURE__ */ zKluczami(truncate, { argumenty: [undefined, KLUCZE_SKRACANIA] }) as (napis?: string, opcje?: OpcjeSkracania) => string;
export const szablon = /* @__PURE__ */ zKluczami(template, { argumenty: [undefined, KLUCZE_SZABLONU] }) as (napis?: string, opcje?: OpcjeSzablonu) => ReturnType<typeof template>;
/** Ten sam obiekt co `templateSettings`, z polskimi nazwami pól. */
export const ustawieniaSzablonów = /* @__PURE__ */ spolszcz(templateSettings, KLUCZE_USTAWIEŃ_SZABLONÓW) as Zapisywalne<ZPolskimi<typeof templateSettings, typeof KLUCZE_USTAWIEŃ_SZABLONÓW>>;

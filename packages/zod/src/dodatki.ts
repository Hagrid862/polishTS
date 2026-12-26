/** Polskie nazwy w błędach, rejestrach, wynikach i narzędziach zoda. */
import { przełóż, spolszcz, type Przełożone, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import * as z from 'zod';
import type * as core from 'zod/v4/core';
import { KONFIGURACJA, PARAMETRY_JSON, PARAMETRY_Z_JSON, PROBLEM, SPŁASZCZONY, type PoPolsku } from './parametry.js';

/** Problem walidacji z polskimi polami `komunikat`, `ścieżka` i `kod`. */
export type Problem = ZPolami<core.$ZodIssue, typeof PROBLEM>;
export type NowyProblem = Parameters<z.ZodError['addIssue']>[0] | Przełożone<core.$ZodIssue, typeof PROBLEM>;
export type Spłaszczony<T, U = string> = ZPolami<core.$ZodFlattenedError<T, U>, typeof SPŁASZCZONY>;

declare module 'zod' {
  interface ZodError<T> {
    dodajProblem(problem: NowyProblem): void;
    dodajProblemy(problemy: NowyProblem | NowyProblem[]): void;
    spłaszcz(): Spłaszczony<T>;
    spłaszcz<U>(przekształcenie: (problem: core.$ZodIssue) => U): Spłaszczony<T, U>;
    /** `isEmpty` */
    readonly czyPusty: boolean;
    /** `issues` */
    readonly problemy: Problem[];
  }
}

const problemy = (lista: unknown) => przełóż(lista, PROBLEM) as any;

/** `error.flatten()`, `error.isEmpty` i `error.issues` pod polskimi nazwami. @tłumaczy flatten isEmpty issues */
// Błędy z `parse` mają własny prototyp, inny niż `ZodRealError.prototype`; zna go tylko gotowy obiekt.
for (const prototyp of [z.ZodError.prototype, Object.getPrototypeOf(new z.ZodRealError([])) as object]) {
  Object.defineProperties(prototyp, {
    dodajProblem: {
      configurable: true,
      writable: true,
      value(this: z.ZodError, problem: unknown) {
        this.addIssue(problemy(problem));
      },
    },
    dodajProblemy: {
      configurable: true,
      writable: true,
      value(this: z.ZodError, lista: unknown) {
        this.addIssues(problemy(lista));
      },
    },
    spłaszcz: {
      configurable: true,
      writable: true,
      value(this: z.ZodError, ...argumenty: []) {
        return spolszcz(this.flatten(...argumenty), SPŁASZCZONY);
      },
    },
    czyPusty: {
      configurable: true,
      get(this: z.ZodError) {
        return this.isEmpty;
      },
    },
    problemy: {
      configurable: true,
      get(this: z.ZodError) {
        for (const problem of this.issues) spolszcz(problem, PROBLEM);
        return this.issues;
      },
    },
  });
}

declare module 'zod/v4/core' {
  interface ZodCompileUnsupportedError {
    /** `islandable` */
    readonly czyMożnaWydzielić: this['islandable'];
  }
}

Object.defineProperty(z.ZodCompileUnsupportedError.prototype, 'czyMożnaWydzielić', {
  configurable: true,
  get(this: z.ZodCompileUnsupportedError) {
    return this.islandable;
  },
});

/** `flattenError`. @tłumaczy flattenError */
export const spłaszczBłąd = ((błąd: core.$ZodError, przekształcenie?: (problem: core.$ZodIssue) => unknown) =>
  spolszcz(z.flattenError(błąd, przekształcenie), SPŁASZCZONY)) as {
  <T>(błąd: core.$ZodError<T>): Spłaszczony<T>;
  <T, U>(błąd: core.$ZodError<T>, przekształcenie: (problem: core.$ZodIssue) => U): Spłaszczony<T, U>;
} & typeof z.flattenError;

export type ParametryJson = ZPolskimi<core.ToJSONSchemaParams, typeof PARAMETRY_JSON>;
type Schematy = { schemas: Record<string, core.ZodStandardJSONSchemaPayload<core.$ZodType>> };
type ParametryRejestru = ZPolskimi<NonNullable<Parameters<typeof z.core.toJSONSchema>[1]> & { uri?: (id: string) => string }, typeof PARAMETRY_JSON>;

/** `toJSONSchema`. @tłumaczy toJSONSchema */
export const doSchematuJson = ((schemat: any, parametry?: object) => {
  const wynik = z.toJSONSchema(schemat, przełóż(parametry, PARAMETRY_JSON) as core.ToJSONSchemaParams);
  return 'schemas' in wynik ? spolszcz(wynik, { schematy: 'schemas' }) : wynik;
}) as {
  (rejestr: core.$ZodRegistry<{ id?: string | undefined }>, parametry?: ParametryRejestru): Schematy & { readonly schematy: Schematy['schemas'] };
  <T extends core.$ZodType>(schemat: T, parametry?: ParametryJson): core.ZodStandardJSONSchemaPayload<T>;
} & typeof z.toJSONSchema;

/** `fromJSONSchema`. @tłumaczy fromJSONSchema */
export const zeSchematuJson = (
  schemat: Parameters<typeof z.fromJSONSchema>[0],
  parametry?: ZPolskimi<NonNullable<Parameters<typeof z.fromJSONSchema>[1]>, typeof PARAMETRY_Z_JSON>,
): z.ZodType => z.fromJSONSchema(schemat, przełóż(parametry, PARAMETRY_Z_JSON));

/** `config`; wynik to wspólna konfiguracja zoda, także z polskimi polami. @tłumaczy config */
export const konfigurujZoda = (zmiana?: PoPolsku<Partial<core.$ZodConfig>, typeof KONFIGURACJA>): ZPolami<core.$ZodConfig, typeof KONFIGURACJA> =>
  spolszcz(z.config(przełóż(zmiana, KONFIGURACJA)), KONFIGURACJA) as ZPolami<core.$ZodConfig, typeof KONFIGURACJA>;

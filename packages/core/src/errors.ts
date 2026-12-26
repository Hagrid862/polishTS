import { przełóż, spolszcz, type Przełożone, type ZPolami } from '@polishts/klucze';
import { OPCJE_BŁĘDU, POLA_POŁOŻENIA } from './polskie.js';

export interface SourceLocation {
  line: number;
  column: number;
}

export type TranspileErrorKind = 'parse' | 'transform';

type TranspileErrorOptions = { kind: TranspileErrorKind; location?: SourceLocation; cause?: unknown };

/** Błąd parsowania lub przekształcania źródła PolishTS, przeznaczony dla użytkownika. */
export class TranspileError extends Error {
  readonly kind: TranspileErrorKind;
  readonly location?: ZPolami<SourceLocation, typeof POLA_POŁOŻENIA>;
  override readonly cause?: unknown;

  constructor(
    message: string,
    options:
      | TranspileErrorOptions
      | Przełożone<Omit<TranspileErrorOptions, 'location'> & { location?: Przełożone<SourceLocation, typeof POLA_POŁOŻENIA> }, typeof OPCJE_BŁĘDU>,
  ) {
    super(message);
    this.name = 'TranspileError';
    const opcje = przełóż(options, { klucze: OPCJE_BŁĘDU, wewnątrz: { location: { klucze: POLA_POŁOŻENIA } } }) as TranspileErrorOptions;
    this.kind = opcje.kind;
    if (opcje.location) {
      const { line, column } = opcje.location;
      this.location = spolszcz({ line, column }, POLA_POŁOŻENIA) as ZPolami<SourceLocation, typeof POLA_POŁOŻENIA>;
    }
    if ('cause' in opcje) this.cause = opcje.cause;
  }

  // Polskie nazwy pól.
  // @tłumaczy kind location cause
  get rodzaj(): TranspileErrorKind {
    return this.kind;
  }

  get położenie(): ZPolami<SourceLocation, typeof POLA_POŁOŻENIA> | undefined {
    return this.location;
  }

  get przyczyna(): unknown {
    return this.cause;
  }
}

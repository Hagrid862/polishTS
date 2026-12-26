/**
 * react-hook-form z polskimi nazwami. Hooki zwracają te same obiekty co biblioteka,
 * z dodanymi polskimi nazwami metod i pól; opcje można pisać po polsku.
 */
import { przełóż, spolszcz, zKluczami, type ZPolami } from '@polishts/klucze';
import {
  createFormControl,
  useFieldArray,
  useForm,
  useFormContext,
  type Control,
  type DeepPartial,
  type DefaultValues,
  type ErrorOption,
  type FieldArrayPath,
  type FieldErrors,
  type FieldPath,
  type FieldPathError,
  type FieldPathValue,
  type FieldPathValues,
  type FieldValues,
  type FormState,
  type ReadFormState,
  type ResetFieldConfig,
  type SetFocusOptions,
  type SetValueConfig,
  type TriggerConfig,
  type UseFieldArrayAppend,
  type UseFieldArrayProps,
  type UseFieldArrayReturn,
  type UseFormGetErrors,
  type UseFormGetValues,
  type UseFormProps,
  type UseFormRegisterReturn,
  type UseFormReset,
  type UseFormResetDefaultValues,
  type UseFormReturn,
  type UseFormSetError,
  type UseFormSetValues,
  type UseFormTrigger,
  type UseFormUnregister,
  type UseFormWatch,
  type WatchObserver,
} from 'react-hook-form';
import {
  OPCJE_ZMIANY,
  POLA_BŁĘDU,
  REGUŁY,
  SCHEMAT_OPCJI,
  SCHEMAT_POLA,
  SCHEMAT_REGUŁ,
  STAN,
  STAN_POLA,
  SUBSKRYPCJA,
  ZACHOWAJ,
  ZDARZENIE,
  dodajAliasy,
  spolszczBłędy,
  spolszczStan,
  type Funkcja,
  type StanFormularza,
  type BłądPola,
  type OpcjeZachowania,
  type Polskie,
  type Reguły,
  type ZdarzenieZPolami,
  type ZKomunikatami,
} from './klucze.js';

const METODY_FORMULARZA = {
  zarejestruj: 'register',
  wyrejestruj: 'unregister',
  obsłużWysłanie: 'handleSubmit',
  obserwuj: 'watch',
  pobierzWartości: 'getValues',
  pobierzStanPola: 'getFieldState',
  ustawWartość: 'setValue',
  ustawBłąd: 'setError',
  wyczyśćBłędy: 'clearErrors',
  zresetuj: 'reset',
  zresetujPole: 'resetField',
  ustawFokus: 'setFocus',
  zwaliduj: 'trigger',
  kontrolka: 'control',
  stanFormularza: 'formState',
  pobierzBłędy: 'getErrors',
  zresetujWartościDomyślne: 'resetDefaultValues',
  ustawWartości: 'setValues',
  subskrybuj: 'subscribe',
} as const;

const METODY_TABLICY = {
  pola: 'fields',
  dopisz: 'append',
  dopiszNaPoczątku: 'prepend',
  dodajNaPozycji: 'insert',
  skasuj: 'remove',
  popraw: 'update',
  zastąp: 'replace',
  przenieś: 'move',
  zamień: 'swap',
} as const;

type Spolszczone<T, Tabela extends Record<string, keyof T>> = T & { readonly [N in keyof Tabela]: T[Tabela[N]] };

type Drugi<F extends (...argumenty: any[]) => any> = NonNullable<Parameters<F>[1]>;
type ZPolskimiOpcjami<T, M extends Readonly<Record<string, string>>> = T & Polskie<T, M>;
type KonfiguracjaWartości = ZPolskimiOpcjami<{ dirtyFields?: boolean; touchedFields?: boolean }, typeof STAN>;

type StanJednegoPola<Pola extends FieldValues, N extends FieldPath<Pola>> = ZPolami<
  { invalid: boolean; isDirty: boolean; isTouched: boolean; isValidating: boolean },
  typeof STAN_POLA
> & { error?: FieldPathError<Pola, N>; readonly błąd: ZKomunikatami<FieldPathError<Pola, N>> | undefined };

type DaneSubskrypcji<Pola extends FieldValues> = ZdarzenieZPolami<Partial<FormState<Pola>> & { values: Pola; name?: string; type?: string }>;
type FunkcjaSubskrypcji<Pola extends FieldValues> = (dane: DaneSubskrypcji<Pola>) => void;

export type OpcjeSubskrypcji<Pola extends FieldValues, Nazwy extends readonly FieldPath<Pola>[] = readonly FieldPath<Pola>[]> = (
  | { callback: FunkcjaSubskrypcji<Pola>; funkcjaZwrotna?: never }
  | { funkcjaZwrotna: FunkcjaSubskrypcji<Pola>; callback?: never }
) & {
  name?: readonly [...Nazwy] | Nazwy[number];
  nazwa?: readonly [...Nazwy] | Nazwy[number];
  formState?: ZPolskimiOpcjami<Partial<ReadFormState>, typeof ZDARZENIE>;
  stanFormularza?: ZPolskimiOpcjami<Partial<ReadFormState>, typeof ZDARZENIE>;
  exact?: boolean;
  dokładnie?: boolean;
};

/** Metody pod polskimi nazwami, które przyjmują opcje po polsku lub po angielsku. */
export interface MetodyZPolskimiKluczami<Pola extends FieldValues> {
  zarejestruj<N extends FieldPath<Pola> = FieldPath<Pola>>(name: N, opcje?: Reguły<Pola, N>): UseFormRegisterReturn<N>;
  wyrejestruj(name?: Parameters<UseFormUnregister<Pola>>[0], opcje?: ZPolskimiOpcjami<Drugi<UseFormUnregister<Pola>>, typeof ZACHOWAJ>): void;
  zresetuj(values?: Parameters<UseFormReset<Pola>>[0], opcje?: OpcjeZachowania): void;
  zresetujPole<N extends FieldPath<Pola> = FieldPath<Pola>>(name: N, opcje?: ZPolskimiOpcjami<ResetFieldConfig<Pola, N>, typeof ZACHOWAJ>): void;
  ustawWartość<N extends FieldPath<Pola> = FieldPath<Pola>>(name: N, value: FieldPathValue<Pola, N>, opcje?: ZPolskimiOpcjami<SetValueConfig, typeof OPCJE_ZMIANY>): void;
  ustawWartości(value: Parameters<UseFormSetValues<Pola>>[0], opcje?: ZPolskimiOpcjami<SetValueConfig, typeof OPCJE_ZMIANY>): void;
  ustawBłąd(
    name: Parameters<UseFormSetError<Pola>>[0],
    błąd: ZPolskimiOpcjami<ErrorOption, typeof POLA_BŁĘDU>,
    opcje?: ZPolskimiOpcjami<{ shouldFocus?: boolean }, typeof OPCJE_ZMIANY>,
  ): void;
  zwaliduj(name?: Parameters<UseFormTrigger<Pola>>[0], opcje?: ZPolskimiOpcjami<TriggerConfig, typeof OPCJE_ZMIANY>): Promise<boolean>;
  ustawFokus<N extends FieldPath<Pola> = FieldPath<Pola>>(name: N, opcje?: ZPolskimiOpcjami<SetFocusOptions, typeof OPCJE_ZMIANY>): void;
  zresetujWartościDomyślne(values: Parameters<UseFormResetDefaultValues<Pola>>[0], opcje?: ZPolskimiOpcjami<Drugi<UseFormResetDefaultValues<Pola>>, typeof ZACHOWAJ>): void;
  pobierzStanPola<N extends FieldPath<Pola>>(name: N, formState?: FormState<Pola>): StanJednegoPola<Pola, N>;
  subskrybuj<Nazwy extends readonly FieldPath<Pola>[]>(opcje: OpcjeSubskrypcji<Pola, Nazwy>): () => void;
  pobierzWartości: {
    (name: undefined, opcje: KonfiguracjaWartości): Pola;
    <N extends FieldPath<Pola>>(name: N, opcje: KonfiguracjaWartości): FieldPathValue<Pola, N>;
    <Nazwy extends FieldPath<Pola>[]>(names: readonly [...Nazwy], opcje: KonfiguracjaWartości): [...FieldPathValues<Pola, Nazwy>];
  } & UseFormGetValues<Pola>;
  pobierzBłędy: { (name?: undefined): ZKomunikatami<FieldErrors<Pola>> } & UseFormGetErrors<Pola>;
  obserwuj: {
    (
      callback: (value: Parameters<WatchObserver<Pola>>[0], info: ZdarzenieZPolami<Parameters<WatchObserver<Pola>>[1]>) => void,
      defaultValues?: DeepPartial<Pola>,
    ): { unsubscribe: () => void; readonly anulujSubskrypcję: () => void };
  } & UseFormWatch<Pola>;
}

type MetodyBezOpcji = Pick<typeof METODY_FORMULARZA, 'obsłużWysłanie' | 'wyczyśćBłędy' | 'kontrolka'>;

export type Formularz<
  Pola extends FieldValues = FieldValues,
  Kontekst = any,
  Wynik = Pola,
> = Spolszczone<UseFormReturn<Pola, Kontekst, Wynik>, MetodyBezOpcji> & MetodyZPolskimiKluczami<Pola> & {
  readonly formState: StanFormularza<Pola>;
  readonly stanFormularza: StanFormularza<Pola>;
};

/** Opcje `useFormularz` z kluczami po angielsku lub po polsku. */
export interface OpcjeZPolskimiKluczami<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola> extends UseFormProps<Pola, Kontekst, Wynik> {
  tryb?: UseFormProps<Pola, Kontekst, Wynik>['mode'];
  trybPonownejWalidacji?: UseFormProps<Pola, Kontekst, Wynik>['reValidateMode'];
  wartości?: UseFormProps<Pola, Kontekst, Wynik>['values'];
  błędy?: UseFormProps<Pola, Kontekst, Wynik>['errors'];
  opcjeResetu?: OpcjeZachowania;
  walidator?: UseFormProps<Pola, Kontekst, Wynik>['resolver'];
  waliduj?: UseFormProps<Pola, Kontekst, Wynik>['validate'];
  kontekst?: UseFormProps<Pola, Kontekst, Wynik>['context'];
  ustawiajFokusNaBłędzie?: UseFormProps<Pola, Kontekst, Wynik>['shouldFocusError'];
  wyrejestrujUsunięte?: UseFormProps<Pola, Kontekst, Wynik>['shouldUnregister'];
  walidacjaPrzeglądarki?: UseFormProps<Pola, Kontekst, Wynik>['shouldUseNativeValidation'];
  progresywnie?: UseFormProps<Pola, Kontekst, Wynik>['progressive'];
  trybKryteriów?: UseFormProps<Pola, Kontekst, Wynik>['criteriaMode'];
  opóźnienieBłędu?: UseFormProps<Pola, Kontekst, Wynik>['delayError'];
  wyłączony?: UseFormProps<Pola, Kontekst, Wynik>['disabled'];
  kontrolkaFormularza?: UseFormProps<Pola, Kontekst, Wynik>['formControl'];
  wartościDomyślne?: DefaultValues<Pola> | ((dane?: unknown) => Promise<Pola>);
}

type ElementyTablicy<Pola extends FieldValues, Nazwa extends FieldArrayPath<Pola>> = Parameters<UseFieldArrayAppend<Pola, Nazwa>>[0];
type OpcjeFokusu = ZPolskimiOpcjami<Drugi<UseFieldArrayAppend<FieldValues>>, typeof OPCJE_ZMIANY>;

export type TablicaPól<
  Pola extends FieldValues = FieldValues,
  Nazwa extends FieldArrayPath<Pola> = FieldArrayPath<Pola>,
  Klucz extends string = 'id',
> = Spolszczone<UseFieldArrayReturn<Pola, Nazwa, Klucz>, Omit<typeof METODY_TABLICY, 'dopisz' | 'dopiszNaPoczątku' | 'dodajNaPozycji'>> & {
  dopisz(value: ElementyTablicy<Pola, Nazwa>, opcje?: OpcjeFokusu): void;
  dopiszNaPoczątku(value: ElementyTablicy<Pola, Nazwa>, opcje?: OpcjeFokusu): void;
  dodajNaPozycji(index: number, value: ElementyTablicy<Pola, Nazwa>, opcje?: OpcjeFokusu): void;
};

type RegułyTablicy<R> = R & {
  [K in keyof typeof REGUŁY as (typeof REGUŁY)[K] extends keyof R ? K : never]?:
    R[(typeof REGUŁY)[K] & keyof R] extends infer W ? (W extends { value: infer A; message: infer B } ? W | { wartość: A; komunikat: B } : W) : never;
};

/** Opcje `useTablicaPól` z kluczami po angielsku lub po polsku. */
export type OpcjeTablicyPól<
  Pola extends FieldValues = FieldValues,
  Nazwa extends FieldArrayPath<Pola> = FieldArrayPath<Pola>,
  Klucz extends string = 'id',
  Wynik = Pola,
> = ({ name: Nazwa; nazwa?: never } | { nazwa: Nazwa; name?: never }) & {
  keyName?: Klucz;
  nazwaKlucza?: Klucz;
  control?: Control<Pola, any, Wynik>;
  kontrolka?: Control<Pola, any, Wynik>;
  rules?: RegułyTablicy<NonNullable<UseFieldArrayProps<Pola, Nazwa>['rules']>>;
  reguły?: RegułyTablicy<NonNullable<UseFieldArrayProps<Pola, Nazwa>['rules']>>;
  shouldUnregister?: boolean;
  wyrejestrujUsunięte?: boolean;
  disabled?: boolean;
  wyłączony?: boolean;
};

/** Wywołuje funkcję użytkownika z danymi zdarzenia, które mają też polskie pola. */
const zeZdarzeniem = (funkcja: unknown, który: number): unknown =>
  typeof funkcja !== 'function' ? funkcja : (...argumenty: unknown[]) => {
    spolszcz(argumenty[który], ZDARZENIE);
    return funkcja(...argumenty);
  };

/** Metody, których opcje trzeba przełożyć (albo dopisać pola do wyniku). */
const OPAKOWANIA: Record<string, (funkcja: Funkcja) => Funkcja> = {
  zarejestruj: (f) => zKluczami(f, { argumenty: [undefined, SCHEMAT_REGUŁ] }),
  wyrejestruj: (f) => zKluczami(f, { argumenty: [undefined, ZACHOWAJ] }),
  zresetuj: (f) => zKluczami(f, { argumenty: [undefined, ZACHOWAJ] }),
  zresetujPole: (f) => zKluczami(f, { argumenty: [undefined, ZACHOWAJ] }),
  zresetujWartościDomyślne: (f) => zKluczami(f, { argumenty: [undefined, ZACHOWAJ] }),
  ustawWartość: (f) => zKluczami(f, { argumenty: [undefined, undefined, OPCJE_ZMIANY] }),
  ustawWartości: (f) => zKluczami(f, { argumenty: [undefined, OPCJE_ZMIANY] }),
  ustawBłąd: (f) => zKluczami(f, { argumenty: [undefined, POLA_BŁĘDU, OPCJE_ZMIANY] }),
  zwaliduj: (f) => zKluczami(f, { argumenty: [undefined, OPCJE_ZMIANY] }),
  ustawFokus: (f) => zKluczami(f, { argumenty: [undefined, OPCJE_ZMIANY] }),
  pobierzWartości: (f) => zKluczami(f, { argumenty: [undefined, STAN] }),
  pobierzStanPola: (f) => (...argumenty) => {
    const stan = f(...argumenty);
    spolszczBłędy(stan.error);
    return spolszcz(stan, STAN_POLA);
  },
  pobierzBłędy: (f) => (...argumenty) => spolszczBłędy(f(...argumenty)),
  obserwuj: (f) => (pierwszy, ...reszta) => {
    if (typeof pierwszy !== 'function') return f(pierwszy, ...reszta);
    return spolszcz(f(zeZdarzeniem(pierwszy, 1), ...reszta), { anulujSubskrypcję: 'unsubscribe' });
  },
  subskrybuj: (f) => (opcje) => {
    const angielskie = przełóż(opcje, { klucze: SUBSKRYPCJA, wewnątrz: { formState: { klucze: ZDARZENIE } } }) as { callback: unknown };
    return f({ ...angielskie, callback: zeZdarzeniem(angielskie.callback, 0) });
  },
  dopisz: (f) => zKluczami(f, { argumenty: [undefined, OPCJE_ZMIANY] }),
  dopiszNaPoczątku: (f) => zKluczami(f, { argumenty: [undefined, OPCJE_ZMIANY] }),
  dodajNaPozycji: (f) => zKluczami(f, { argumenty: [undefined, undefined, OPCJE_ZMIANY] }),
};

/** `formState` to nowy obiekt po każdej zmianie, więc polskie pola dostaje przy odczycie. */
function spolszczFormularz(formularz: object): any {
  const wynik = dodajAliasy(formularz, METODY_FORMULARZA, OPAKOWANIA);
  Object.defineProperty(wynik, 'stanFormularza', { get: () => spolszczStan((formularz as any).formState), enumerable: true, configurable: true });
  const opis = Object.getOwnPropertyDescriptor(formularz, 'formState');
  if (opis && 'value' in opis && opis.configurable) {
    let stan = opis.value as object;
    // react-hook-form przypisuje `formState` przy każdym renderze.
    Object.defineProperty(formularz, 'formState', { get: () => spolszczStan(stan), set: (nowy: object) => { stan = nowy; }, enumerable: true, configurable: true });
  }
  return wynik;
}

/** `useForm`. */
export function useFormularz<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola>(
  opcje?: OpcjeZPolskimiKluczami<Pola, Kontekst, Wynik>,
): Formularz<Pola, Kontekst, Wynik> {
  return spolszczFormularz(useForm<Pola, Kontekst, Wynik>(opcje && przełóż(opcje, SCHEMAT_OPCJI)));
}

/** `useFormContext`: formularz przekazany przez `DostawcaFormularza`. */
export function useKontekstFormularza<Pola extends FieldValues, Kontekst = any, Wynik = Pola>(): Formularz<Pola, Kontekst, Wynik> {
  return spolszczFormularz(useFormContext<Pola, Kontekst, Wynik>());
}

export type KontrolkaFormularza<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola> =
  ReturnType<typeof createFormControl<Pola, Kontekst, Wynik>> & MetodyZPolskimiKluczami<Pola>
  & Spolszczone<UseFormReturn<Pola, Kontekst, Wynik>, MetodyBezOpcji>
  & { readonly kontrolkaFormularza: ReturnType<typeof createFormControl<Pola, Kontekst, Wynik>>['formControl'] };

/** `createFormControl`: formularz poza komponentem, do `useFormularz({ kontrolkaFormularza })`. @tłumaczy createFormControl */
export function utwórzKontrolkęFormularza<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola>(
  opcje?: OpcjeZPolskimiKluczami<Pola, Kontekst, Wynik>,
): KontrolkaFormularza<Pola, Kontekst, Wynik> {
  const wynik = createFormControl<Pola, Kontekst, Wynik>(opcje && przełóż(opcje, SCHEMAT_OPCJI));
  dodajAliasy(wynik, METODY_FORMULARZA, OPAKOWANIA);
  return spolszcz(wynik, { kontrolkaFormularza: 'formControl' }) as KontrolkaFormularza<Pola, Kontekst, Wynik>;
}

/** `useFieldArray`: lista pól z `dopisz`, `skasuj`, `przenieś`… */
export function useTablicaPól<
  Pola extends FieldValues = FieldValues,
  Nazwa extends FieldArrayPath<Pola> = FieldArrayPath<Pola>,
  Klucz extends string = 'id',
  Wynik = Pola,
>(opcje: OpcjeTablicyPól<Pola, Nazwa, Klucz, Wynik>): TablicaPól<Pola, Nazwa, Klucz> {
  const angielskie = przełóż(opcje, SCHEMAT_POLA) as unknown as UseFieldArrayProps<Pola, Nazwa, Klucz, Wynik>;
  return dodajAliasy(useFieldArray(angielskie), METODY_TABLICY, OPAKOWANIA);
}

export { FormProvider as DostawcaFormularza } from 'react-hook-form';

export type {
  Control as Kontrolka,
  FieldArray as ElementTablicyPól,
  FieldErrors as BłędyPól,
  FieldValues as WartościPól,
  SubmitErrorHandler as ObsługaBłędnegoWysłania,
  SubmitHandler as ObsługaWysłania,
  UseFormProps as OpcjeFormularza,
} from 'react-hook-form';
export type { BłądPola, OpcjeZachowania, Reguły, StanFormularza, ZKomunikatami } from './klucze.js';
export * from './komponenty.js';
export * from './reszta.js';
export type * from './typy-pl.js';

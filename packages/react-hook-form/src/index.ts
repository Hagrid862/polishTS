/**
 * react-hook-form z polskimi nazwami. Hooki zwracają te same obiekty co biblioteka,
 * z dodanymi polskimi nazwami metod.
 */
import {
  useFieldArray,
  useForm,
  useFormContext,
  type Control,

  type FieldArrayPath,
  type FieldValues,
  type UseFieldArrayProps,
  type UseFieldArrayReturn,
  type UseFormProps,
  type UseFormReturn,
} from 'react-hook-form';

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

export type Formularz<
  Pola extends FieldValues = FieldValues,
  Kontekst = any,
  Wynik = Pola,
> = Spolszczone<UseFormReturn<Pola, Kontekst, Wynik>, typeof METODY_FORMULARZA>;

export type TablicaPól<
  Pola extends FieldValues = FieldValues,
  Nazwa extends FieldArrayPath<Pola> = FieldArrayPath<Pola>,
  Klucz extends string = 'id',
> = Spolszczone<UseFieldArrayReturn<Pola, Nazwa, Klucz>, typeof METODY_TABLICY>;

/** Gettery, bo `formState` i `fields` zmieniają się między renderami tego samego obiektu. */
function spolszcz<T extends object>(cel: T, tabela: Record<string, string>): any {
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (!Object.hasOwn(cel, polska)) {
      Object.defineProperty(cel, polska, { get: () => (cel as any)[angielska], enumerable: true, configurable: true });
    }
  }
  return cel;
}

/** `useForm`. */
export function useFormularz<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola>(
  opcje?: UseFormProps<Pola, Kontekst, Wynik>,
): Formularz<Pola, Kontekst, Wynik> {
  return spolszcz(useForm<Pola, Kontekst, Wynik>(opcje), METODY_FORMULARZA);
}

/** `useFormContext`: formularz przekazany przez `DostawcaFormularza`. */
export function useKontekstFormularza<Pola extends FieldValues, Kontekst = any, Wynik = Pola>(): Formularz<Pola, Kontekst, Wynik> {
  return spolszcz(useFormContext<Pola, Kontekst, Wynik>(), METODY_FORMULARZA);
}

/** `useFieldArray`: lista pól z `dopisz`, `skasuj`, `przenieś`… */
export function useTablicaPól<
  Pola extends FieldValues = FieldValues,
  Nazwa extends FieldArrayPath<Pola> = FieldArrayPath<Pola>,
  Klucz extends string = 'id',
  Wynik = Pola,
>(opcje: UseFieldArrayProps<Pola, Nazwa, Klucz, Wynik> & { control?: Control<Pola, any, Wynik> }): TablicaPól<Pola, Nazwa, Klucz> {
  return spolszcz(useFieldArray(opcje), METODY_TABLICY);
}

export {
  Controller as Kontroler,
  Form as FormularzWysyłany,
  FormProvider as DostawcaFormularza,
  useController as useKontroler,
  useFormState as useStanFormularza,
  useWatch as useObserwowanie,
} from 'react-hook-form';

export type {
  Control as Kontrolka,
  FieldArray as ElementTablicyPól,
  FieldErrors as BłędyPól,
  FieldValues as WartościPól,
  SubmitErrorHandler as ObsługaBłędnegoWysłania,
  SubmitHandler as ObsługaWysłania,
  UseFormProps as OpcjeFormularza,
} from 'react-hook-form';

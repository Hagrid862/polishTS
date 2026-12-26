/**
 * react-hook-form z polskimi nazwami. Hooki zwracają te same obiekty co biblioteka,
 * z dodanymi polskimi nazwami metod.
 */
import {
  useFieldArray,
  useForm,
  useFormContext,
  type Control,
  type DefaultValues,
  type FormState,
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

/** Pola `formState` po polsku. */
const STAN = {
  wartościDomyślne: 'defaultValues',
  zmienionePola: 'dirtyFields',
  wyłączony: 'disabled',
  błędy: 'errors',
  czyZmieniony: 'isDirty',
  czyŁadowanie: 'isLoading',
  czyGotowy: 'isReady',
  czyWysłanoPomyślnie: 'isSubmitSuccessful',
  czyWysłany: 'isSubmitted',
  czyWysyłanie: 'isSubmitting',
  czyPoprawny: 'isValid',
  czyWalidowany: 'isValidating',
  liczbaWysłań: 'submitCount',
  dotkniętePola: 'touchedFields',
  walidowanePola: 'validatingFields',
} as const;

/** Klucze opcji `useFormularz`. */
const OPCJE = {
  tryb: 'mode',
  trybPonownejWalidacji: 'reValidateMode',
  wartościDomyślne: 'defaultValues',
  wartości: 'values',
  błędy: 'errors',
  opcjeResetu: 'resetOptions',
  walidator: 'resolver',
  kontekst: 'context',
  ustawiajFokusNaBłędzie: 'shouldFocusError',
  wyrejestrujUsunięte: 'shouldUnregister',
  walidacjaPrzeglądarki: 'shouldUseNativeValidation',
  progresywnie: 'progressive',
  trybKryteriów: 'criteriaMode',
  opóźnienieBłędu: 'delayError',
  wyłączony: 'disabled',
} as const;

type Spolszczone<T, Tabela extends Record<string, keyof T>> = T & { readonly [N in keyof Tabela]: T[Tabela[N]] };

export type Formularz<
  Pola extends FieldValues = FieldValues,
  Kontekst = any,
  Wynik = Pola,
> = Spolszczone<UseFormReturn<Pola, Kontekst, Wynik>, typeof METODY_FORMULARZA> & {
  readonly formState: StanFormularza<Pola>;
  readonly stanFormularza: StanFormularza<Pola>;
};

export type StanFormularza<Pola extends FieldValues = FieldValues> = Spolszczone<FormState<Pola>, typeof STAN>;

/** Opcje `useFormularz` z kluczami po angielsku lub po polsku. */
export interface OpcjeZPolskimiKluczami<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola> extends UseFormProps<Pola, Kontekst, Wynik> {
  tryb?: UseFormProps<Pola, Kontekst, Wynik>['mode'];
  trybPonownejWalidacji?: UseFormProps<Pola, Kontekst, Wynik>['reValidateMode'];
  wartości?: UseFormProps<Pola, Kontekst, Wynik>['values'];
  błędy?: UseFormProps<Pola, Kontekst, Wynik>['errors'];
  opcjeResetu?: UseFormProps<Pola, Kontekst, Wynik>['resetOptions'];
  walidator?: UseFormProps<Pola, Kontekst, Wynik>['resolver'];
  kontekst?: UseFormProps<Pola, Kontekst, Wynik>['context'];
  ustawiajFokusNaBłędzie?: UseFormProps<Pola, Kontekst, Wynik>['shouldFocusError'];
  wyrejestrujUsunięte?: UseFormProps<Pola, Kontekst, Wynik>['shouldUnregister'];
  walidacjaPrzeglądarki?: UseFormProps<Pola, Kontekst, Wynik>['shouldUseNativeValidation'];
  progresywnie?: UseFormProps<Pola, Kontekst, Wynik>['progressive'];
  trybKryteriów?: UseFormProps<Pola, Kontekst, Wynik>['criteriaMode'];
  opóźnienieBłędu?: UseFormProps<Pola, Kontekst, Wynik>['delayError'];
  wyłączony?: UseFormProps<Pola, Kontekst, Wynik>['disabled'];
  wartościDomyślne?: DefaultValues<Pola> | ((dane?: unknown) => Promise<Pola>);
}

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

/** Kopia opcji z angielskimi kluczami. */
function przełóż<T extends object>(opcje: T): T {
  const kopia = { ...opcje } as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(OPCJE)) {
    if (!(polska in kopia)) continue;
    kopia[angielska] ??= kopia[polska];
    delete kopia[polska];
  }
  return kopia as T;
}

/** `formState` to nowy obiekt po każdej zmianie, więc polskie pola dostaje przy odczycie. */
function spolszczFormularz(formularz: object): any {
  const wynik = spolszcz(formularz, METODY_FORMULARZA);
  Object.defineProperty(wynik, 'stanFormularza', { get: () => spolszcz((formularz as any).formState, STAN), enumerable: true, configurable: true });
  const opis = Object.getOwnPropertyDescriptor(formularz, 'formState');
  if (opis && 'value' in opis && opis.configurable) {
    let stan = opis.value as object;
    // react-hook-form przypisuje `formState` przy każdym renderze.
    Object.defineProperty(formularz, 'formState', { get: () => spolszcz(stan, STAN), set: (nowy: object) => { stan = nowy; }, enumerable: true, configurable: true });
  }
  return wynik;
}

/** `useForm`. */
export function useFormularz<Pola extends FieldValues = FieldValues, Kontekst = any, Wynik = Pola>(
  opcje?: OpcjeZPolskimiKluczami<Pola, Kontekst, Wynik>,
): Formularz<Pola, Kontekst, Wynik> {
  return spolszczFormularz(useForm<Pola, Kontekst, Wynik>(opcje && przełóż(opcje)));
}

/** `useFormContext`: formularz przekazany przez `DostawcaFormularza`. */
export function useKontekstFormularza<Pola extends FieldValues, Kontekst = any, Wynik = Pola>(): Formularz<Pola, Kontekst, Wynik> {
  return spolszczFormularz(useFormContext<Pola, Kontekst, Wynik>());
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
export * from './reszta.js';
export type * from './typy-pl.js';

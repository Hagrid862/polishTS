/** Tabele polskich kluczy opcji i pól wyników oraz typy, które je opisują. Angielskie też działają. */
import { przełóż, spolszcz, type Schemat } from '@polishts/klucze';
import type {
  Control,
  DeepPartial,
  FieldError,
  FieldErrors,
  FieldPath,
  FieldPathValue,
  FieldValues,
  FormState,
  KeepStateOptions,
  RegisterOptions,
} from 'react-hook-form';

/** Reguła z komunikatem: `{ wartość: 2, komunikat: 'Za krótkie' }`. */
export const OPCJE_REGUŁY = { wartość: 'value', komunikat: 'message' } as const;

/** Opcje `zarejestruj` i `reguły` kontrolera. */
export const REGUŁY = {
  wymagane: 'required',
  minimum: 'min',
  maksimum: 'max',
  minimalnaDługość: 'minLength',
  maksymalnaDługość: 'maxLength',
  wzorzec: 'pattern',
  waliduj: 'validate',
  wartość: 'value',
  wartośćJako: 'setValueAs',
  wartośćJakoLiczba: 'valueAsNumber',
  wartośćJakoData: 'valueAsDate',
  wyrejestrujUsunięte: 'shouldUnregister',
  przyZmianie: 'onChange',
  przyUtracieFokusu: 'onBlur',
  wyłączony: 'disabled',
  zależności: 'deps',
} as const;

/** Reguły razem z `{ wartość, komunikat }`; nazwy własnych funkcji w `waliduj` zostają. */
export const SCHEMAT_REGUŁ: Schemat = {
  klucze: REGUŁY,
  wewnątrz: Object.fromEntries(['required', 'min', 'max', 'minLength', 'maxLength', 'pattern'].map((k) => [k, { klucze: OPCJE_REGUŁY }])),
};

/** Co zachować przy `zresetuj`, `zresetujPole`, `wyrejestruj` i `zresetujWartościDomyślne`. */
export const ZACHOWAJ = {
  zachowajZmienioneWartości: 'keepDirtyValues',
  zachowajBłędy: 'keepErrors',
  zachowajZmiany: 'keepDirty',
  zachowajWartości: 'keepValues',
  zachowajWartościDomyślne: 'keepDefaultValues',
  zachowajStanWysłania: 'keepIsSubmitted',
  zachowajPomyślneWysłanie: 'keepIsSubmitSuccessful',
  zachowajDotknięte: 'keepTouched',
  zachowajStanWalidacji: 'keepIsValidating',
  zachowajPoprawność: 'keepIsValid',
  zachowajLiczbęWysłań: 'keepSubmitCount',
  zachowajReferencjePól: 'keepFieldsRef',
  zachowajWartość: 'keepValue',
  zachowajWartośćDomyślną: 'keepDefaultValue',
  zachowajBłąd: 'keepError',
  wartośćDomyślna: 'defaultValue',
} as const;

/** Opcje `ustawWartość`, `zwaliduj`, `ustawBłąd`, `ustawFokus` i dodawania do tablicy pól. */
export const OPCJE_ZMIANY = {
  zWalidacją: 'shouldValidate',
  oznaczJakoZmienione: 'shouldDirty',
  oznaczJakoDotknięte: 'shouldTouch',
  opóźnienieBłędu: 'delayError',
  ustawiajFokus: 'shouldFocus',
  zaznaczTekst: 'shouldSelect',
  indeksFokusu: 'focusIndex',
  nazwaFokusu: 'focusName',
} as const;

/** Błąd przekazywany do `ustawBłąd` i odczytywany z `błędy`. */
export const POLA_BŁĘDU = { komunikat: 'message', rodzaj: 'type', rodzaje: 'types' } as const;

/** Pola `formState` po polsku. */
export const STAN = {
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

/** Klucze opcji `useFormularz` i `utwórzKontrolkęFormularza`. */
export const OPCJE = {
  tryb: 'mode',
  trybPonownejWalidacji: 'reValidateMode',
  wartościDomyślne: 'defaultValues',
  wartości: 'values',
  błędy: 'errors',
  opcjeResetu: 'resetOptions',
  walidator: 'resolver',
  waliduj: 'validate',
  kontekst: 'context',
  ustawiajFokusNaBłędzie: 'shouldFocusError',
  wyrejestrujUsunięte: 'shouldUnregister',
  walidacjaPrzeglądarki: 'shouldUseNativeValidation',
  progresywnie: 'progressive',
  trybKryteriów: 'criteriaMode',
  opóźnienieBłędu: 'delayError',
  wyłączony: 'disabled',
  kontrolkaFormularza: 'formControl',
} as const;

export const SCHEMAT_OPCJI: Schemat = { klucze: OPCJE, wewnątrz: { resetOptions: { klucze: ZACHOWAJ } } };

/** Opcje hooków i komponentów czytających formularz. */
export const OPCJE_POLA = {
  nazwa: 'name',
  nazwy: 'names',
  kontrolka: 'control',
  wartośćDomyślna: 'defaultValue',
  wyłączony: 'disabled',
  dokładnie: 'exact',
  oblicz: 'compute',
  reguły: 'rules',
  wyrejestrujUsunięte: 'shouldUnregister',
  nazwaKlucza: 'keyName',
  renderuj: 'render',
  jako: 'as',
} as const;

export const SCHEMAT_POLA: Schemat = { klucze: OPCJE_POLA, wewnątrz: { rules: SCHEMAT_REGUŁ } };

/** Opcje `subskrybuj`; `stanFormularza` wskazuje śledzone pola. */
export const SUBSKRYPCJA = {
  nazwa: 'name',
  stanFormularza: 'formState',
  funkcjaZwrotna: 'callback',
  dokładnie: 'exact',
} as const;

/** To, co dostaje funkcja w `subskrybuj` i `obserwuj`. */
export const ZDARZENIE = { ...STAN, wartości: 'values', nazwa: 'name', rodzaj: 'type' } as const;

/** Pola `field` z kontrolera. `ref` zostaje: tej nazwy szuka React. */
export const POLE = {
  przyZmianie: 'onChange',
  przyUtracieFokusu: 'onBlur',
  wartość: 'value',
  wyłączony: 'disabled',
  nazwa: 'name',
} as const;

export const STAN_POLA = {
  czyNiepoprawny: 'invalid',
  czyDotknięty: 'isTouched',
  czyZmieniony: 'isDirty',
  czyWalidowany: 'isValidating',
  błąd: 'error',
} as const;

export const WYNIK_KONTROLERA = { pole: 'field', stanPola: 'fieldState', stanFormularza: 'formState' } as const;

/** Własne właściwości `FormularzWysyłany`; atrybuty HTML po polsku przekłada `ATRYBUTY` z `@polishts/core`. */
export const OPCJE_WYSYŁANIA = {
  kontrolka: 'control',
  renderuj: 'render',
  nagłówki: 'headers',
  przyWysłaniu: 'onSubmit',
  przyBłędzie: 'onError',
  poSukcesie: 'onSuccess',
  sprawdźStatus: 'validateStatus',
} as const;

type Tabela = Readonly<Record<string, string>>;

/** Dodatkowe polskie klucze obok angielskich, z ich typami. */
export type Polskie<T, M extends Tabela> = { [N in keyof M as M[N] extends keyof T ? N : never]?: T[M[N] & keyof T] };

type ZKomunikatemReguły<R> = R extends { value: infer W; message: infer K } ? R | { wartość: W; komunikat: K } : R;

/** Reguły walidacji z kluczami po angielsku lub po polsku. */
export type Reguły<P extends FieldValues = FieldValues, N extends FieldPath<P> = FieldPath<P>> = RegisterOptions<P, N> & {
  [K in keyof typeof REGUŁY]?: ZKomunikatemReguły<RegisterOptions<P, N>[(typeof REGUŁY)[K]]>;
};

export type OpcjeZachowania = KeepStateOptions & Polskie<KeepStateOptions, typeof ZACHOWAJ>;

/** @tłumaczy FieldError */
export type BłądPola = {
  readonly komunikat?: FieldError['message'];
  readonly rodzaj?: FieldError['type'];
  readonly rodzaje?: FieldError['types'];
};

/** Błąd (albo drzewo błędów) z polskimi nazwami `komunikat`, `rodzaj`, `rodzaje`. */
export type ZKomunikatami<E> = E extends object
  ? E extends (...argumenty: any[]) => unknown
    ? E
    : { [K in keyof E]: K extends 'ref' | 'types' ? E[K] : ZKomunikatami<E[K]> } & Omit<BłądPola, keyof E>
  : E;

export type ZdarzenieZPolami<D> = D & { readonly [N in keyof typeof ZDARZENIE as (typeof ZDARZENIE)[N] extends keyof D ? N : never]: D[(typeof ZDARZENIE)[N] & keyof D] };

export type WartośćDomyślnaPola<P extends FieldValues, N extends FieldPath<P>> = FieldPathValue<P, N>;
export type Kontrolki<P extends FieldValues, W> = { control?: Control<P, any, W>; kontrolka?: Control<P, any, W> };
export type WartościPoczątkowe<P> = DeepPartial<P>;

/** Obiekt błędu albo całe drzewo; dopisuje polskie nazwy tam, gdzie jest błąd (`type` to ciąg). */
export function spolszczBłędy<E>(błędy: E, odwiedzone = new Set<unknown>()): E {
  if (!błędy || typeof błędy !== 'object' || odwiedzone.has(błędy)) return błędy;
  odwiedzone.add(błędy);
  const obiekt = błędy as Record<string, unknown>;
  for (const [klucz, wartość] of Object.entries(obiekt)) {
    if (klucz !== 'ref' && klucz !== 'types') spolszczBłędy(wartość, odwiedzone);
  }
  if (typeof obiekt['type'] === 'string' || typeof obiekt['message'] === 'string') spolszcz(obiekt, POLA_BŁĘDU);
  return błędy;
}

export const przełóżReguły = <T>(reguły: T): T => przełóż(reguły, SCHEMAT_REGUŁ);

/** `formState` z polskimi polami; `błędy` mają też `komunikat` i `rodzaj`. */
export type StanFormularza<Pola extends FieldValues = FieldValues> = FormState<Pola> & {
  readonly [N in Exclude<keyof typeof STAN, 'błędy'>]: FormState<Pola>[(typeof STAN)[N]];
} & { readonly błędy: ZKomunikatami<FieldErrors<Pola>> };

export type Funkcja = (...argumenty: any[]) => any;

/** Jedno opakowanie na funkcję, żeby polska metoda była stabilna między renderami. */
const opakowane = new WeakMap<Funkcja, Funkcja>();

/** Gettery, bo `formState` i `fields` zmieniają się między renderami tego samego obiektu. */
export function dodajAliasy<T extends object>(cel: T, tabela: Tabela, opakowania: Readonly<Record<string, (funkcja: Funkcja) => Funkcja>> = {}): any {
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (Object.hasOwn(cel, polska)) continue;
    const opakuj = opakowania[polska];
    Object.defineProperty(cel, polska, {
      get: () => {
        const wartość = (cel as any)[angielska];
        if (!opakuj || typeof wartość !== 'function') return wartość;
        let wynik = opakowane.get(wartość);
        if (!wynik) opakowane.set(wartość, (wynik = opakuj(wartość)));
        return wynik;
      },
      enumerable: true,
      configurable: true,
    });
  }
  return cel;
}

/** Polskie pola `formState`; `błędy` przy odczycie dostają `komunikat` i `rodzaj`. */
export function spolszczStan<T>(stan: T): any {
  if (!stan || typeof stan !== 'object') return stan;
  if (!Object.hasOwn(stan, 'błędy')) {
    Object.defineProperty(stan, 'błędy', { get: () => spolszczBłędy((stan as any).errors), enumerable: true, configurable: true });
  }
  return dodajAliasy(stan, STAN);
}

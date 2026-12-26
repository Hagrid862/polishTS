/**
 * Komponenty i hooki czytające formularz, z polskimi kluczami. Każdy robi to samo co oryginał:
 * przekłada właściwości i dopisuje polskie pola temu, co dostaje funkcja renderująca.
 */
import { ATRYBUTY, type Atrybuty } from '@polishts/core/atrybuty';
import { przełóż, spolszcz, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import {
  ErrorMessage,
  Form,
  FormState as FormStateKomponent,
  useController,
  useFormState,
  useWatch,
  Watch,
  type Control,
  type ControllerFieldState,
  type ControllerRenderProps,
  type DeepPartialSkipArrayKey,
  type ErrorMessageProps,
  type FieldPath,
  type FieldPathValue,
  type FieldPathValues,
  type FieldValues,
  type FormProps,
  type UseControllerProps,
  type UseFormStateProps,
  type WatchName,
  type WatchRenderValue,
  type WatchValue,
} from 'react-hook-form';
import { createElement, type ReactElement, type ReactNode } from 'react';
import {
  OPCJE_WYSYŁANIA,
  POLE,
  SCHEMAT_POLA,
  STAN_POLA,
  WYNIK_KONTROLERA,
  spolszczBłędy,
  spolszczStan,
  type Reguły,
  type StanFormularza,
  type ZKomunikatami,
} from './klucze.js';

export type StanPola = ZPolami<ControllerFieldState, typeof STAN_POLA> & {
  readonly błąd: ZKomunikatami<ControllerFieldState['error']>;
};

/** Wynik `useKontroler` i argument `renderuj` kontrolera. */
export type WynikKontrolera<Pola extends FieldValues = FieldValues, Nazwa extends FieldPath<Pola> = FieldPath<Pola>> = {
  field: ZPolami<ControllerRenderProps<Pola, Nazwa>, typeof POLE>;
  fieldState: StanPola;
  formState: StanFormularza<Pola>;
  readonly pole: ZPolami<ControllerRenderProps<Pola, Nazwa>, typeof POLE>;
  readonly stanPola: StanPola;
  readonly stanFormularza: StanFormularza<Pola>;
};

type RegułyKontrolera<Pola extends FieldValues, Nazwa extends FieldPath<Pola>> = Omit<
  Reguły<Pola, Nazwa>,
  'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled' | 'wartośćJakoLiczba' | 'wartośćJakoData' | 'wartośćJako' | 'wyłączony'
>;

/** Opcje kontrolera z kluczami po angielsku lub po polsku. */
export type OpcjeKontrolera<Pola extends FieldValues = FieldValues, Nazwa extends FieldPath<Pola> = FieldPath<Pola>, Wynik = Pola> = (
  | { name: Nazwa; nazwa?: never }
  | { nazwa: Nazwa; name?: never }
) & {
  control?: Control<Pola, any, Wynik>;
  kontrolka?: Control<Pola, any, Wynik>;
  rules?: RegułyKontrolera<Pola, Nazwa>;
  reguły?: RegułyKontrolera<Pola, Nazwa>;
  shouldUnregister?: boolean;
  wyrejestrujUsunięte?: boolean;
  defaultValue?: FieldPathValue<Pola, Nazwa>;
  wartośćDomyślna?: FieldPathValue<Pola, Nazwa>;
  disabled?: boolean;
  wyłączony?: boolean;
  exact?: boolean;
  dokładnie?: boolean;
};

/** `useController`. @tłumaczy useController */
export function useKontroler<Pola extends FieldValues = FieldValues, Nazwa extends FieldPath<Pola> = FieldPath<Pola>, Wynik = Pola>(
  opcje: OpcjeKontrolera<Pola, Nazwa, Wynik>,
): WynikKontrolera<Pola, Nazwa> {
  const wynik = useController(przełóż(opcje, SCHEMAT_POLA) as unknown as UseControllerProps<Pola, Nazwa, Wynik>);
  spolszcz(wynik.field, POLE);
  spolszczBłędy(wynik.fieldState.error);
  spolszcz(wynik.fieldState, STAN_POLA);
  spolszczStan(wynik.formState);
  return spolszcz(wynik, WYNIK_KONTROLERA) as unknown as WynikKontrolera<Pola, Nazwa>;
}

type Renderowanie<A, R> = { render: (argument: A) => R; renderuj?: never } | { renderuj: (argument: A) => R; render?: never };

/** `Controller`. @tłumaczy Controller */
export function Kontroler<Pola extends FieldValues = FieldValues, Nazwa extends FieldPath<Pola> = FieldPath<Pola>, Wynik = Pola>(
  właściwości: OpcjeKontrolera<Pola, Nazwa, Wynik> & Renderowanie<WynikKontrolera<Pola, Nazwa>, ReactElement>,
): ReactElement {
  const { render, renderuj, ...opcje } = właściwości;
  return (render ?? renderuj!)(useKontroler(opcje as unknown as OpcjeKontrolera<Pola, Nazwa, Wynik>));
}

type NazwyPól<Pola extends FieldValues> = UseFormStateProps<Pola, any>['name'];

/** Opcje `useStanFormularza` z kluczami po angielsku lub po polsku. */
export type OpcjeStanu<Pola extends FieldValues = FieldValues, Wynik = Pola> = {
  control?: Control<Pola, any, Wynik>;
  kontrolka?: Control<Pola, any, Wynik>;
  disabled?: boolean;
  wyłączony?: boolean;
  name?: NazwyPól<Pola>;
  nazwa?: NazwyPól<Pola>;
  exact?: boolean;
  dokładnie?: boolean;
};

/** `useFormState`. @tłumaczy useFormState */
export function useStanFormularza<Pola extends FieldValues = FieldValues, Wynik = Pola>(opcje?: OpcjeStanu<Pola, Wynik>): StanFormularza<Pola> {
  return spolszczStan(useFormState<Pola, Wynik>(opcje && (przełóż(opcje, SCHEMAT_POLA) as UseFormStateProps<Pola, Wynik>)));
}

type Nazwa<P extends FieldValues> = FieldPath<P>;
type Wspólne<P extends FieldValues, W> = {
  control?: Control<P, any, W>;
  kontrolka?: Control<P, any, W>;
  disabled?: boolean;
  wyłączony?: boolean;
  exact?: boolean;
  dokładnie?: boolean;
};

/** `useWatch` z opcjami po polsku; typy wartości jak w oryginale. */
export interface UseObserwowanie {
  <P extends FieldValues = FieldValues, N extends Nazwa<P> = Nazwa<P>, W = P>(
    opcje: Wspólne<P, W> & { nazwa: N; wartośćDomyślna?: FieldPathValue<P, N>; oblicz?: undefined },
  ): FieldPathValue<P, N>;
  <P extends FieldValues = FieldValues, N extends Nazwa<P> = Nazwa<P>, W = P, C = unknown>(
    opcje: Wspólne<P, W> & { nazwa: N; wartośćDomyślna?: FieldPathValue<P, N>; oblicz: (wartość: FieldPathValue<P, N>) => C },
  ): C;
  <P extends FieldValues = FieldValues, Ns extends readonly Nazwa<P>[] = readonly Nazwa<P>[], W = P>(
    opcje: Wspólne<P, W> & { nazwa: readonly [...Ns]; wartośćDomyślna?: DeepPartialSkipArrayKey<P>; oblicz?: undefined },
  ): FieldPathValues<P, Ns>;
  <P extends FieldValues = FieldValues, Ns extends readonly Nazwa<P>[] = readonly Nazwa<P>[], W = P, C = unknown>(
    opcje: Wspólne<P, W> & { nazwa: readonly [...Ns]; wartośćDomyślna?: DeepPartialSkipArrayKey<P>; oblicz: (wartość: FieldPathValues<P, Ns>) => C },
  ): C;
  <P extends FieldValues = FieldValues, W = P>(
    opcje: Wspólne<P, W> & { nazwa?: undefined; wartośćDomyślna?: DeepPartialSkipArrayKey<P>; oblicz?: undefined },
  ): DeepPartialSkipArrayKey<P>;
  <P extends FieldValues = FieldValues, W = P, C = unknown>(
    opcje: Wspólne<P, W> & { nazwa?: undefined; wartośćDomyślna?: DeepPartialSkipArrayKey<P>; oblicz: (wartości: P) => C },
  ): C;
}

/** `useWatch`. @tłumaczy useWatch */
export const useObserwowanie = ((opcje?: object) =>
  (useWatch as (opcje?: object) => unknown)(opcje && przełóż(opcje, SCHEMAT_POLA))) as UseObserwowanie & typeof useWatch;

type PolskieObserwowanie = <N extends WatchName<P>, P extends FieldValues = FieldValues, W = P, C = undefined>(
  właściwości: Wspólne<P, W> & {
    nazwa?: N;
    nazwy?: N;
    wartośćDomyślna?: unknown;
    oblicz?: (wartość: WatchValue<N, P>) => C;
    renderuj: (wartość: WatchRenderValue<N, P, C>) => ReactNode | ReactNode[];
  },
) => ReactNode;

/** `Watch`. @tłumaczy Watch */
export const Obserwator = ((właściwości: object) =>
  createElement(Watch, przełóż(właściwości, SCHEMAT_POLA) as any)) as unknown as typeof Watch & PolskieObserwowanie;

type WłaściwościStanu<Pola extends FieldValues, Wynik> = OpcjeStanu<Pola, Wynik> & Renderowanie<StanFormularza<Pola>, ReactNode>;

/** `FormState`. @tłumaczy FormState */
export function StanFormularzaKomponent<Pola extends FieldValues = FieldValues, Wynik = Pola>(właściwości: WłaściwościStanu<Pola, Wynik>): ReactNode {
  const { render, renderuj, ...opcje } = właściwości;
  return createElement(FormStateKomponent<Pola, Wynik>, {
    ...(przełóż(opcje, SCHEMAT_POLA) as UseFormStateProps<Pola, Wynik>),
    render: (stan) => (render ?? renderuj!)(spolszczStan(stan)),
  });
}

/** `FormStateSubscribe`, starsza nazwa `FormState`. @tłumaczy FormStateSubscribe */
export const SubskrypcjaStanuFormularza = StanFormularzaKomponent;

const KOMUNIKATY = { komunikat: 'message', komunikaty: 'messages' } as const;
type DaneKomunikatu = ZPolami<Parameters<NonNullable<ErrorMessageProps['render']>>[0], typeof KOMUNIKATY>;

export type WłaściwościKomunikatu<Pola extends FieldValues = FieldValues> = (
  | { name: ErrorMessageProps<Pola>['name']; nazwa?: never }
  | { nazwa: ErrorMessageProps<Pola>['name']; name?: never }
) & {
  as?: ErrorMessageProps['as'];
  jako?: ErrorMessageProps['as'];
  control?: Control<Pola>;
  kontrolka?: Control<Pola>;
  render?: (dane: DaneKomunikatu) => ReactNode;
  renderuj?: (dane: DaneKomunikatu) => ReactNode;
};

/** `ErrorMessage`. @tłumaczy ErrorMessage */
export function KomunikatBłędu<Pola extends FieldValues = FieldValues>(właściwości: WłaściwościKomunikatu<Pola>): ReactElement {
  const angielskie = przełóż(właściwości, SCHEMAT_POLA) as unknown as ErrorMessageProps<Pola>;
  const render = angielskie.render as ((dane: DaneKomunikatu) => ReactNode) | undefined;
  return createElement(ErrorMessage<Pola>, render ? { ...angielskie, render: (dane) => render(spolszcz(dane, KOMUNIKATY) as DaneKomunikatu) } : angielskie);
}

type ŚrodekFormularza = Parameters<NonNullable<FormProps<FieldValues>['render']>>[0];
type RenderFormularza = (argument: ŚrodekFormularza & { readonly wyślij: ŚrodekFormularza['submit'] }) => ReactNode | ReactNode[];

/** Właściwości `FormularzWysyłany`. */
export type WłaściwościWysyłania<Pola extends FieldValues = FieldValues, Wynik = Pola> = ZPolskimi<Omit<FormProps<Pola, Wynik>, 'render'>, Atrybuty> & {
  render?: RenderFormularza;
  renderuj?: RenderFormularza;
  kontrolka?: FormProps<Pola, Wynik>['control'];
  nagłówki?: FormProps<Pola, Wynik>['headers'];
  przyWysłaniu?: FormProps<Pola, Wynik>['onSubmit'];
  przyBłędzie?: FormProps<Pola, Wynik>['onError'];
  poSukcesie?: FormProps<Pola, Wynik>['onSuccess'];
  sprawdźStatus?: FormProps<Pola, Wynik>['validateStatus'];
};

/** `Form`. @tłumaczy Form */
export function FormularzWysyłany<Pola extends FieldValues = FieldValues, Wynik = Pola>(właściwości: WłaściwościWysyłania<Pola, Wynik>): ReactNode {
  // Opcje `Form`, a potem atrybuty i zdarzenia `<form>` pod polskimi nazwami z `.pltsx` (`klasa`, `przyKliknięciu`).
  const angielskie = przełóż(przełóż(właściwości, OPCJE_WYSYŁANIA), ATRYBUTY) as unknown as Omit<FormProps<Pola, Wynik>, 'render'> & { render?: RenderFormularza };
  const { render } = angielskie;
  return createElement(Form<Pola, Wynik>, (render
    ? { ...angielskie, render: (argument: ŚrodekFormularza) => render(spolszcz(argument, { wyślij: 'submit' }) as Parameters<RenderFormularza>[0]) }
    : angielskie) as FormProps<Pola, Wynik>);
}

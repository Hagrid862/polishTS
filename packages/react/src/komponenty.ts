/**
 * Wbudowane komponenty Reacta z polskimi propsami. React rozpoznaje je po symbolu, którego nie da
 * się rozszerzyć, więc to cienkie komponenty funkcyjne: tłumaczą propsy i oddają je dalej.
 */
import {
  Activity,
  Profiler as ProfilerReacta,
  Suspense,
  ViewTransition,
  createElement,
  type ComponentProps,
  type ProfilerProps,
  type ReactNode,
  type SuspenseProps,
} from 'react';
import { przełóż, type ZPolskimi } from '@polishts/klucze';

export const PROPSY_ZAWIESZENIA = { wartośćZastępcza: 'fallback', nazwa: 'name', dzieci: 'children' } as const;

export const PROPSY_AKTYWNOŚCI = { tryb: 'mode', nazwa: 'name', dzieci: 'children' } as const;

export const PROPSY_PRZEJŚCIA = {
  nazwa: 'name',
  dzieci: 'children',
  domyślny: 'default',
  animacjaWejścia: 'enter',
  animacjaWyjścia: 'exit',
  animacjaAktualizacji: 'update',
  animacjaWspółdzielona: 'share',
  przyRozpoczęciuWyświetlania: 'onEnter',
  przyKońcuWyświetlania: 'onExit',
  przyAktualizacji: 'onUpdate',
  przyWspółdzieleniu: 'onShare',
} as const;

export const PROPSY_PROFILERA = { przyRenderowaniu: 'onRender', dzieci: 'children' } as const;

/** `Suspense`: `<Zawieszenie wartośćZastępcza={<p>…</p>}>`. @tłumaczy Suspense */
export function Zawieszenie(właściwości: ZPolskimi<SuspenseProps, typeof PROPSY_ZAWIESZENIA>): ReactNode {
  return createElement(Suspense, przełóż(właściwości, PROPSY_ZAWIESZENIA));
}

/** `Activity`: `<Aktywność tryb="hidden">`. @tłumaczy Activity */
export function Aktywność(właściwości: ZPolskimi<ComponentProps<typeof Activity>, typeof PROPSY_AKTYWNOŚCI>): ReactNode {
  return createElement(Activity, przełóż(właściwości, PROPSY_AKTYWNOŚCI));
}

/** `ViewTransition`. @tłumaczy ViewTransition */
export function PrzejścieWidoku(właściwości: ZPolskimi<ComponentProps<typeof ViewTransition>, typeof PROPSY_PRZEJŚCIA>): ReactNode {
  return createElement(ViewTransition, przełóż(właściwości, PROPSY_PRZEJŚCIA));
}

type WłaściwościProfilera = Omit<ProfilerProps, 'onRender'> & (
  | { onRender: ProfilerProps['onRender']; przyRenderowaniu?: undefined }
  | { przyRenderowaniu: ProfilerProps['onRender']; onRender?: undefined }
);

export function Profiler(właściwości: WłaściwościProfilera): ReactNode {
  return createElement(ProfilerReacta, przełóż(właściwości, PROPSY_PROFILERA) as ProfilerProps);
}

/** Browser helpers. Kept apart from the main entry so that it never pulls in react-dom. */
import type { ReactNode } from 'react';
import { createRoot, hydrateRoot, type HydrationOptions, type Root, type RootOptions } from 'react-dom/client';

export { createPortal as utwórzPortal, flushSync as wykonajNatychmiast } from 'react-dom';
export { useFormStatus as useStatusFormularza } from 'react-dom';
export {
  preconnect as połączZWyprzedzeniem,
  prefetchDNS as rozwiążDnsZWyprzedzeniem,
  preinit as zainicjujZWyprzedzeniem,
  preinitModule as zainicjujModułZWyprzedzeniem,
  preload as załadujZWyprzedzeniem,
  preloadModule as załadujModułZWyprzedzeniem,
  requestFormReset as poprośOResetFormularza,
  unstable_batchedUpdates as niestabilneŁączoneAktualizacje,
  useFormState as useStanFormularzaReacta,
  browser as przeglądarka,
  version as wersjaReactDom,
} from 'react-dom';
export { createRoot as utwórzKorzeń, type Root as Korzeń } from 'react-dom/client';

const korzenie = new WeakMap<Element, Root>();

function znajdź(kontener: Element | string): Element {
  if (typeof document === 'undefined') throw new Error('renderuj i nawodnij działają tylko w przeglądarce; na serwerze użyj react-dom/server');
  const element = typeof kontener === 'string' ? document.querySelector(kontener) : kontener;
  if (!element) throw new Error(`Nie znaleziono elementu: ${String(kontener)}`);
  return element;
}

/** Renders into an element or CSS selector. Calling it again for the same element reuses its root. */
export function renderuj(węzeł: ReactNode, kontener: Element | string = '#root', opcje?: RootOptions): Root {
  const element = znajdź(kontener);
  let korzeń = korzenie.get(element);
  if (!korzeń) korzenie.set(element, (korzeń = createRoot(element, opcje)));
  korzeń.render(węzeł);
  return korzeń;
}

/** @tłumaczy hydrateRoot */
/** `hydrateRoot` for markup rendered on the server. */
export function nawodnij(węzeł: ReactNode, kontener: Element | string = '#root', opcje?: HydrationOptions): Root {
  const element = znajdź(kontener);
  const korzeń = hydrateRoot(element, węzeł, opcje);
  korzenie.set(element, korzeń);
  return korzeń;
}

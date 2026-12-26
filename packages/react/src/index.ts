/** React z polskimi nazwami. Zwykłe re-eksporty, więc zachowanie i typy są te z Reacta. */

// Hooki. Każda nazwa zachowuje przedrostek `use`, więc reguły hooków (i ich linter) nadal obowiązują.
export {
  use as useZasób,
  useActionState as useStanAkcji,
  useCallback as useZapamiętanaFunkcja,
  useContext as useKontekst,
  useDebugValue as useWartośćDebugowania,
  useDeferredValue as useOdroczonaWartość,
  useEffect as useEfekt,
  useId as useIdentyfikator,
  useImperativeHandle as useUchwytImperatywny,
  useInsertionEffect as useEfektWstawiania,
  useLayoutEffect as useEfektUkładu,
  useMemo as useZapamiętane,
  useOptimistic as useOptymistycznyStan,
  useReducer as useReduktor,
  useRef as useReferencja,
  useState as useStan,
  useSyncExternalStore as useZewnętrznyMagazyn,
  useTransition as usePrzejście,
} from 'react';

export {
  Children as Dzieci,
  Component as Komponent,
  Fragment,
  Profiler,
  PureComponent as CzystyKomponent,
  StrictMode as TrybŚcisły,
  Suspense as Zawieszenie,
  cloneElement as sklonujElement,
  createContext as utwórzKontekst,
  createElement as utwórzElement,
  createRef as utwórzReferencję,
  forwardRef as przekażReferencję,
  isValidElement as czyElement,
  lazy as leniwy,
  memo as zapamiętaj,
  startTransition as rozpocznijPrzejście,
} from 'react';

export type {
  ComponentProps as WłaściwościKomponentu,
  Context as Kontekst,
  Dispatch as Wysyłka,
  FC as KomponentFunkcyjny,
  PropsWithChildren as ZDziećmi,
  ReactElement as ElementReacta,
  ReactNode as Węzeł,
  RefObject as Referencja,
  SetStateAction as ZmianaStanu,
} from 'react';
export * from './reszta.js';
export { version as wersjaReacta } from 'react';
export type * from './typy-pl.js';

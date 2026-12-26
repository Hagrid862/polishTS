/** Polskie klucze opcji i pola wyników Testing Library: `{ polska: 'angielska' }`. Angielskie też działają. */
import type { ZPolami, ZPolskimi } from '@polishts/klucze';
import type { Config, RenderHookOptions, RenderHookResult, RenderOptions, RenderResult, prettyDOM, waitFor } from '@testing-library/react';

export const KONFIGURACJA = {
  atrybutIdentyfikatoraTestu: 'testIdAttribute',
  limitCzasuNarzędziAsynchronicznych: 'asyncUtilTimeout',
  opakowanieAsynchroniczne: 'asyncWrapper',
  opakowanieZdarzeń: 'eventWrapper',
  niestabilne_opakowaniePrzesuwaniaZegarów: 'unstable_advanceTimersWrapper',
  obliczonyStylObsługujePseudoelementy: 'computedStyleSupportsPseudoElements',
  domyślnieUkryte: 'defaultHidden',
  domyślniePomijane: 'defaultIgnore',
  pokazujOryginalnyŚladStosu: 'showOriginalStackTrace',
  rzucajSugestie: 'throwSuggestions',
  utwórzBłądElementu: 'getElementError',
  trybŚcisłyReacta: 'reactStrictMode',
} as const;

export const OPCJE_RENDEROWANIA = {
  kontener: 'container',
  elementBazowy: 'baseElement',
  nawodnij: 'hydrate',
  starszyKorzeń: 'legacyRoot',
  zapytania: 'queries',
  opakowanie: 'wrapper',
  trybŚcisłyReacta: 'reactStrictMode',
  przyPrzechwyconymBłędzie: 'onCaughtError',
  przyNaprawialnymBłędzie: 'onRecoverableError',
  przyNieprzechwyconymBłędzie: 'onUncaughtError',
} as const;

export const OPCJE_WŁAŚCIWOŚCI_HOOKA = { właściwościPoczątkowe: 'initialProps' } as const;
export const OPCJE_HOOKA = { ...OPCJE_RENDEROWANIA, ...OPCJE_WŁAŚCIWOŚCI_HOOKA } as const;
export const WYNIK_HOOKA = { wynik: 'result', przerenderuj: 'rerender', odmontuj: 'unmount' } as const;

export const OPCJE_CZEKANIA = {
  kontener: 'container',
  limitCzasu: 'timeout',
  odstępCzasu: 'interval',
  poLimicieCzasu: 'onTimeout',
  opcjeObserwatoraMutacji: 'mutationObserverOptions',
} as const;

export const OPCJE_NORMALIZATORA = { przytnij: 'trim', scalajBiałeZnaki: 'collapseWhitespace' } as const;
const OPCJE_WYSZUKIWANIA = { dokładnie: 'exact', normalizator: 'normalizer', sugeruj: 'suggest' } as const;
export const OPCJE_DOPASOWANIA = { ...OPCJE_NORMALIZATORA, ...OPCJE_WYSZUKIWANIA } as const;

/** Opcje `sformatujDom`, `wypiszDom` i `pokaż`. */
export const OPCJE_WYDRUKU = {
  filtrWęzłów: 'filterNode',
  wywołujToJSON: 'callToJSON',
  porównajKlucze: 'compareKeys',
  zabezpieczWyrażeniaRegularne: 'escapeRegex',
  zabezpieczCiągi: 'escapeString',
  podświetlaj: 'highlight',
  wcięcie: 'indent',
  maksGłębia: 'maxDepth',
  zwięźle: 'min',
  wtyczki: 'plugins',
  wypisujPodstawowyPrototyp: 'printBasicPrototype',
  wypisujNazwyFunkcji: 'printFunctionName',
  motyw: 'theme',
} as const;

export const OPCJE_RÓL = { ukryte: 'hidden' } as const;
export const OPCJE_ZDARZENIA = { domyślnaInicjalizacja: 'defaultInit' } as const;

/** Wynik `pobierzSugerowaneZapytanie`. */
export const SUGESTIA = {
  nazwaZapytania: 'queryName',
  metodaZapytania: 'queryMethod',
  argumentyZapytania: 'queryArgs',
  wariant: 'variant',
  ostrzeżenie: 'warning',
} as const;

export type KonfiguracjaZPolami = ZPolami<Config, typeof KONFIGURACJA>;
export type ZmianaKonfiguracji = ZPolskimi<Partial<Config>, typeof KONFIGURACJA>;
export type OpcjeRenderowaniaPoPolsku = ZPolskimi<RenderOptions, typeof OPCJE_RENDEROWANIA>;
export type OpcjeHookaPoPolsku<W> = ZPolskimi<RenderHookOptions<W>, typeof OPCJE_HOOKA>;
export type WynikHooka<R, W> = ZPolami<RenderHookResult<R, W>, typeof WYNIK_HOOKA>;
export type OpcjeCzekania = ZPolskimi<NonNullable<Parameters<typeof waitFor>[1]>, typeof OPCJE_CZEKANIA>;
export type OpcjeWydruku = ZPolskimi<NonNullable<Parameters<typeof prettyDOM>[2]>, typeof OPCJE_WYDRUKU>;
export type Pokaż = RenderResult['debug'] &
  ((element?: Parameters<RenderResult['debug']>[0], maksDługość?: number, opcje?: OpcjeWydruku) => void);

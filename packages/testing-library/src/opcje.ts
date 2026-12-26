/** Polskie klucze opcji i pola wyników Testing Library: `{ polska: 'angielska' }`. Angielskie też działają. */
import type { ZPolami, ZPolskimi } from '@polishts/klucze';
import type {
  ByRoleMatcher,
  ByRoleOptions,
  Config,
  Matcher,
  MatcherOptions,
  RenderHookOptions,
  RenderHookResult,
  RenderOptions,
  RenderResult,
  SelectorMatcherOptions,
  prettyDOM,
  waitFor,
} from '@testing-library/react';
import type { Options } from '@testing-library/user-event';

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

/** Kolory opcji wydruku `motyw`. */
export const KOLORY_MOTYWU = { komentarz: 'comment', treść: 'content', właściwość: 'prop', znacznik: 'tag', wartość: 'value' } as const;
export const SCHEMAT_WYDRUKU = { klucze: OPCJE_WYDRUKU, wewnątrz: { theme: { klucze: KOLORY_MOTYWU } } };

export const OPCJE_RÓL = { ukryte: 'hidden' } as const;

/** Opcje zapytań `…PoRoli`. */
export const OPCJE_ROLI = {
  nazwa: 'name',
  opis: 'description',
  ukryte: 'hidden',
  zaznaczone: 'checked',
  wybrane: 'selected',
  wciśnięte: 'pressed',
  zajęte: 'busy',
  rozwinięte: 'expanded',
  bieżące: 'current',
  poziom: 'level',
  wartość: 'value',
  rolyZapasowe: 'queryFallbacks',
  sugeruj: 'suggest',
} as const;
/** Pola opcji `wartość` w zapytaniach po roli. */
export const OPCJE_WARTOŚCI_ROLI = { teraz: 'now', minimum: 'min', maksimum: 'max', tekst: 'text' } as const;
export const SCHEMAT_ROLI = { klucze: OPCJE_ROLI, wewnątrz: { value: { klucze: OPCJE_WARTOŚCI_ROLI } } };

/** Opcje zapytań po tekście i etykiecie, których nie mają pozostałe. */
export const OPCJE_SELEKTORA = { selektor: 'selector', pomijaj: 'ignore' } as const;
export const OPCJE_ZAPYTAŃ_TEKSTOWYCH = { ...OPCJE_DOPASOWANIA, ...OPCJE_SELEKTORA } as const;

/** Opcje `użytkownik` (`userEvent.setup`). */
export const OPCJE_UŻYTKOWNIKA = {
  przesuwajZegary: 'advanceTimers',
  uwzględniajAccept: 'applyAccept',
  autoModyfikuj: 'autoModify',
  opóźnienie: 'delay',
  dokument: 'document',
  mapaKlawiatury: 'keyboardMap',
  mapaWskaźnika: 'pointerMap',
  sprawdzajZdarzeniaWskaźnika: 'pointerEventsCheck',
  pomińAutomatyczneDomknięcie: 'skipAutoClose',
  pomińKliknięcie: 'skipClick',
  pomińNajechanie: 'skipHover',
  zapisujDoSchowka: 'writeToClipboard',
} as const;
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
type Wydruk = NonNullable<Parameters<typeof prettyDOM>[2]>;
export type OpcjeWydruku = Omit<ZPolskimi<Wydruk, typeof OPCJE_WYDRUKU>, 'motyw'> & {
  motyw?: ZPolskimi<NonNullable<Wydruk['theme']>, typeof KOLORY_MOTYWU> | undefined;
};

export type OpcjeRoli = Omit<ZPolskimi<ByRoleOptions, typeof OPCJE_ROLI>, 'wartość'> & {
  wartość?: ZPolskimi<NonNullable<ByRoleOptions['value']>, typeof OPCJE_WARTOŚCI_ROLI> | undefined;
};
export type OpcjeDopasowaniaPoPolsku = ZPolskimi<MatcherOptions, typeof OPCJE_DOPASOWANIA>;
export type OpcjeZapytańTekstowych = ZPolskimi<SelectorMatcherOptions, typeof OPCJE_ZAPYTAŃ_TEKSTOWYCH>;
export type OpcjeUżytkownikaPoPolsku = ZPolskimi<Options, typeof OPCJE_UŻYTKOWNIKA>;

type Dopasowanie<C> = C extends 'PoRoli' ? ByRoleMatcher : Matcher;
type OpcjeZapytania<C> = C extends 'PoRoli' ? OpcjeRoli : C extends 'PoTekście' | 'PoEtykiecie' ? OpcjeZapytańTekstowych : OpcjeDopasowaniaPoPolsku;

/** Wywołanie zapytania z polskimi kluczami; `opcje` są tu wymagane, żeby krótsze sprawdzał typ z biblioteki. */
export type ZapytaniePoPolsku<R, C> = R extends 'pobierz'
  ? <T extends HTMLElement = HTMLElement>(dopasowanie: Dopasowanie<C>, opcje: OpcjeZapytania<C>) => T
  : R extends 'poszukaj'
    ? <T extends HTMLElement = HTMLElement>(dopasowanie: Dopasowanie<C>, opcje: OpcjeZapytania<C>) => T | null
    : R extends 'pobierzWszystkie' | 'poszukajWszystkich'
      ? <T extends HTMLElement = HTMLElement>(dopasowanie: Dopasowanie<C>, opcje: OpcjeZapytania<C>) => T[]
      : R extends 'znajdź'
        ? <T extends HTMLElement = HTMLElement>(dopasowanie: Dopasowanie<C>, opcje: OpcjeZapytania<C> | undefined, czekanie?: OpcjeCzekania) => Promise<T>
        : <T extends HTMLElement = HTMLElement>(dopasowanie: Dopasowanie<C>, opcje: OpcjeZapytania<C> | undefined, czekanie?: OpcjeCzekania) => Promise<T[]>;
export type Pokaż = RenderResult['debug'] &
  ((element?: Parameters<RenderResult['debug']>[0], maksDługość?: number, opcje?: OpcjeWydruku) => void);

/**
 * Hooki i funkcje react-routera, które przyjmują polskie opcje i zwracają polskie pola. Hooki
 * pamiętają opakowania, więc zwracane funkcje i obiekty zmieniają tożsamość tak jak w bibliotece.
 */
import {
  RouterContextProvider,
  createContext,
  createCookie,
  createCookieSessionStorage,
  createMemorySessionStorage,
  createPath,
  createSession,
  createSessionStorage,
  isCookie,
  isRouteErrorResponse,
  matchPath,
  matchRoutes,
  parsePath,
  resolvePath,
  unstable_usePrompt,
  unstable_useRouterState,
  useBeforeUnload,
  useBlocker,
  useFetcher,
  useFetchers,
  useFormAction,
  useHref,
  useLinkClickHandler,
  useLocation,
  useMatch,
  useMatches,
  useNavigate,
  useNavigation,
  useResolvedPath,
  useRevalidator,
  useRouteError,
  useSearchParams,
  useSubmit,
  useViewTransitionState,
  type Blocker,
  type BlockerFunction,
  type Cookie,
  type Location,
  type NavigateFunction,
  type NavigateOptions,
  type ParamParseKey,
  type Path,
  type PathMatch,
  type PathPattern,
  type RouteMatch,
  type RouteObject,
  type Session,
  type SessionStorage,
  type SubmitFunction,
  type SubmitOptions,
  type SubmitTarget,
  type To,
} from 'react-router';
import { przełóż, spolszcz, zKluczami, type OpisFunkcji, type Przełożone, type ZPolami, type ZPolskimi } from '@polishts/klucze';
import { opakujFormularz, type Formularz } from './komponenty.js';
import {
  ARGUMENTY_BLOKADY,
  OPCJE_CIASTECZKA,
  OPCJE_MAGAZYNU_SESJI,
  OPCJE_NAWIGACJI,
  OPCJE_PYTANIA,
  OPCJE_RESETU,
  OPCJE_WYSYŁANIA,
  POLA_BLOKADY,
  POLA_BŁĘDU,
  POLA_CIASTECZKA,
  POLA_DOPASOWANIA,
  POLA_KONTEKSTU_TRASOWNIKA,
  POLA_LOKALIZACJI,
  POLA_MAGAZYNU_SESJI,
  POLA_NAWIGACJI,
  POLA_ODŚWIEŻANIA,
  POLA_POBIERACZA,
  POLA_SESJI,
  POLA_STANU_NIESTABILNEGO,
  POLA_WARTOŚCI_KONTEKSTU,
  POLA_WZORCA,
  WZORZEC,
  ŚCIEŻKA,
} from './klucze.js';
import { naTrasy, type ObiektTrasyPl } from './trasy.js';

const pamięć = new WeakMap<object, unknown>();

/** Jedno opakowanie na obiekt, żeby kolejne rendery dostawały to samo. */
function raz<T extends object, W>(obiekt: T, utwórz: (obiekt: T) => W): W {
  let wynik = pamięć.get(obiekt) as W | undefined;
  if (wynik === undefined) pamięć.set(obiekt, (wynik = utwórz(obiekt)));
  return wynik;
}

const zOpcjami = <F extends (...argumenty: any[]) => any>(funkcja: F, argumenty: OpisFunkcji['argumenty']): F =>
  raz(funkcja, (f) => zKluczami(f, { argumenty: argumenty! }));

type Opcje<O> = ZPolskimi<O, typeof OPCJE_NAWIGACJI>;
/** `To` z polskimi polami ścieżki: `{ ścieżka, zapytanie, fragment }`. */
export type Cel = To | ZPolskimi<Partial<Path>, typeof ŚCIEŻKA>;
type Lokalizacja = ZPolami<Location, typeof POLA_LOKALIZACJI>;

const cel = <T>(wartość: T): any => przełóż(wartość, ŚCIEŻKA);

/* Nawigacja i formularze. */

export type FunkcjaNawigacjiPl = NavigateFunction & ((cel: Cel | number, opcje?: Opcje<NavigateOptions>) => void | Promise<void>);

/** `useNavigate`. @tłumaczy useNavigate */
export function useNawigacja(): FunkcjaNawigacjiPl {
  return zOpcjami(useNavigate(), [ŚCIEŻKA, OPCJE_NAWIGACJI]) as FunkcjaNawigacjiPl;
}

export type FunkcjaWysyłaniaPl = SubmitFunction
  & ((cel: SubmitTarget, opcje?: ZPolskimi<SubmitOptions, typeof OPCJE_WYSYŁANIA>) => Promise<void>);

/** `useSubmit`. @tłumaczy useSubmit */
export function useWysyłanie(): FunkcjaWysyłaniaPl {
  return zOpcjami(useSubmit(), [undefined, OPCJE_WYSYŁANIA]) as FunkcjaWysyłaniaPl;
}

/** `useSearchParams`; ustawianie przyjmuje polskie opcje nawigacji. @tłumaczy useSearchParams */
export function useParametryZapytania(
  domyślne?: Parameters<typeof useSearchParams>[0],
): [URLSearchParams, (następne: Parameters<ReturnType<typeof useSearchParams>[1]>[0], opcje?: Opcje<NavigateOptions>) => void] {
  const [parametry, ustaw] = useSearchParams(domyślne);
  return [parametry, zOpcjami(ustaw, [undefined, OPCJE_NAWIGACJI])];
}

/** `useHref`. @tłumaczy useHref */
export function useAdres(do_: Cel, opcje?: Opcje<NonNullable<Parameters<typeof useHref>[1]>>): string {
  return useHref(cel(do_), przełóż(opcje, OPCJE_NAWIGACJI));
}

/** `useResolvedPath`. @tłumaczy useResolvedPath */
export function useRozwiązanaŚcieżka(
  do_: Cel,
  opcje?: Opcje<NonNullable<Parameters<typeof useResolvedPath>[1]>>,
): ZPolami<Path, typeof ŚCIEŻKA> {
  return spolszcz(useResolvedPath(cel(do_), przełóż(opcje, OPCJE_NAWIGACJI)), ŚCIEŻKA) as ZPolami<Path, typeof ŚCIEŻKA>;
}

/** `useFormAction`. @tłumaczy useFormAction */
export function useAkcjaFormularza(akcja?: string, opcje?: Opcje<NonNullable<Parameters<typeof useFormAction>[1]>>): string {
  return useFormAction(akcja, przełóż(opcje, OPCJE_NAWIGACJI));
}

/** `useViewTransitionState`. @tłumaczy useViewTransitionState */
export function useStanPrzejściaWidoku(
  do_: Cel,
  opcje?: Opcje<NonNullable<Parameters<typeof useViewTransitionState>[1]>>,
): boolean {
  return useViewTransitionState(cel(do_), przełóż(opcje, OPCJE_NAWIGACJI));
}

/** `useLinkClickHandler`. @tłumaczy useLinkClickHandler */
export function useKliknięcieOdnośnika<E extends Element = HTMLAnchorElement>(
  do_: Cel,
  opcje?: Opcje<NonNullable<Parameters<typeof useLinkClickHandler>[1]>>,
): ReturnType<typeof useLinkClickHandler<E>> {
  return useLinkClickHandler<E>(cel(do_), przełóż(opcje, OPCJE_NAWIGACJI));
}

/** `useBeforeUnload`. @tłumaczy useBeforeUnload */
export function usePrzedOpuszczeniem(
  obsługa: Parameters<typeof useBeforeUnload>[0],
  opcje?: Opcje<NonNullable<Parameters<typeof useBeforeUnload>[1]>>,
): void {
  useBeforeUnload(obsługa, przełóż(opcje, OPCJE_NAWIGACJI));
}

/* Stan trasownika. */

/** `useLocation`; `.ścieżka`, `.zapytanie`, `.fragment`, `.stan`, `.klucz`. @tłumaczy useLocation */
export function useLokalizacja(): Lokalizacja {
  return spolszcz(useLocation(), POLA_LOKALIZACJI) as Lokalizacja;
}

type Nawigacja = ReturnType<typeof useNavigation>;
type PolaFormularza = typeof import('./klucze.js').POLA_POBIERACZA;

/** `useNavigation`. @tłumaczy useNavigation */
export function useStanNawigacji(): ZPolami<Nawigacja, PolaFormularza> & { readonly lokalizacja: Lokalizacja | undefined } {
  return spolszcz(useNavigation(), POLA_NAWIGACJI) as ReturnType<typeof useStanNawigacji>;
}

type Pobieracz<T> = ReturnType<typeof useFetcher<T>>;
export type PobieraczPl<T = any> = ZPolami<Pobieracz<T>, PolaFormularza> & {
  readonly Formularz: typeof Formularz;
  wyślij: FunkcjaWysyłaniaPl;
  załaduj(adres: string, opcje?: Opcje<NonNullable<Parameters<Pobieracz<T>['load']>[1]>>): Promise<void>;
  zresetuj(opcje?: ZPolskimi<NonNullable<Parameters<Pobieracz<T>['reset']>[0]>, typeof OPCJE_RESETU>): void;
};

function spolszczPobieracz(pobieracz: any): any {
  if (!('wyślij' in pobieracz) && typeof pobieracz.submit === 'function') {
    pobieracz.submit = zOpcjami(pobieracz.submit, [undefined, OPCJE_WYSYŁANIA]);
    pobieracz.load = zOpcjami(pobieracz.load, [undefined, OPCJE_NAWIGACJI]);
    pobieracz.reset = zOpcjami(pobieracz.reset, [OPCJE_RESETU]);
    Object.defineProperty(pobieracz, 'Formularz', {
      configurable: true,
      get: () => raz(pobieracz.Form as object, (formularz) => opakujFormularz(formularz)),
    });
  }
  return spolszcz(pobieracz, POLA_POBIERACZA);
}

/** `useFetcher`. @tłumaczy useFetcher */
export function usePobieracz<T = any>(opcje?: ZPolskimi<NonNullable<Parameters<typeof useFetcher>[0]>, { klucz: 'key' }>): PobieraczPl<T> {
  return spolszczPobieracz(useFetcher<T>(przełóż(opcje, { klucz: 'key' })));
}

/** `useFetchers`. @tłumaczy useFetchers */
export function usePobieracze(): ZPolami<ReturnType<typeof useFetchers>[number], PolaFormularza>[] {
  const pobieracze = useFetchers();
  for (const pobieracz of pobieracze) spolszcz(pobieracz, POLA_POBIERACZA);
  return pobieracze as ReturnType<typeof usePobieracze>;
}

type ArgumentyBlokadyPl = ZPolami<Parameters<BlockerFunction>[0], typeof ARGUMENTY_BLOKADY> & {
  readonly bieżącaLokalizacja: Lokalizacja;
  readonly następnaLokalizacja: Lokalizacja;
};
export type BlokadaPl = ZPolami<Blocker, typeof POLA_BLOKADY>;

/** `useBlocker`. @tłumaczy useBlocker */
export function useBlokada(czyBlokować: boolean | ((argumenty: ArgumentyBlokadyPl) => boolean)): BlokadaPl {
  const warunek = typeof czyBlokować === 'function'
    ? raz(czyBlokować, (f): BlockerFunction => (argumenty) => {
      spolszcz(argumenty.currentLocation, POLA_LOKALIZACJI);
      spolszcz(argumenty.nextLocation, POLA_LOKALIZACJI);
      return f(spolszcz(argumenty, ARGUMENTY_BLOKADY) as ArgumentyBlokadyPl);
    })
    : czyBlokować;
  // Bezczynna blokada jest zamrożona i dostaje pośrednika, pamiętanego dla zachowania tożsamości.
  return raz(useBlocker(warunek), (blokada) => spolszcz(blokada, POLA_BLOKADY)) as BlokadaPl;
}

/** `useRevalidator`. @tłumaczy useRevalidator */
export function useOdświeżanie(): ZPolami<ReturnType<typeof useRevalidator>, typeof POLA_ODŚWIEŻANIA> {
  return spolszcz(useRevalidator(), POLA_ODŚWIEŻANIA) as ReturnType<typeof useOdświeżanie>;
}

/** `useMatches`. @tłumaczy useMatches */
export function useDopasowania(): ZPolami<ReturnType<typeof useMatches>[number], typeof POLA_DOPASOWANIA>[] {
  const dopasowania = useMatches();
  for (const dopasowanie of dopasowania) spolszcz(dopasowanie, POLA_DOPASOWANIA);
  return dopasowania as ReturnType<typeof useDopasowania>;
}

type Wzorzec<Ś extends string> = Ś | PathPattern<Ś> | Przełożone<PathPattern<Ś>, typeof WZORZEC>;
type Dopasowanie<K extends string> = ZPolami<PathMatch<K>, typeof POLA_WZORCA>;

/** `useMatch`. @tłumaczy useMatch */
export function useDopasowanie<Ś extends string>(wzorzec: Wzorzec<Ś>): Dopasowanie<ParamParseKey<Ś>> | null {
  return spolszcz(useMatch<Ś>(przełóż(wzorzec, WZORZEC) as Ś), POLA_WZORCA) as Dopasowanie<ParamParseKey<Ś>> | null;
}

/** `matchPath`. @tłumaczy matchPath */
export function dopasujŚcieżkę<Ś extends string>(wzorzec: Wzorzec<Ś>, ścieżka: string): Dopasowanie<ParamParseKey<Ś>> | null {
  return spolszcz(matchPath<Ś>(przełóż(wzorzec, WZORZEC) as Ś, ścieżka), POLA_WZORCA) as Dopasowanie<ParamParseKey<Ś>> | null;
}

/** `matchRoutes`. @tłumaczy matchRoutes */
export function dopasujTrasy<R extends RouteObject = RouteObject>(
  trasy: R[] | ObiektTrasyPl[],
  lokalizacja: Partial<Location> | Cel,
  ścieżkaBazowa?: string,
): ZPolami<RouteMatch<string, R>, typeof POLA_WZORCA>[] | null {
  const wynik = matchRoutes(naTrasy(trasy as ObiektTrasyPl[]) as R[], cel(lokalizacja), ścieżkaBazowa);
  wynik?.forEach((dopasowanie) => spolszcz(dopasowanie, POLA_WZORCA));
  return wynik as ReturnType<typeof dopasujTrasy<R>>;
}

/** `createPath`. @tłumaczy createPath */
export function utwórzŚcieżkę(części: ZPolskimi<Partial<Path>, typeof ŚCIEŻKA>): string {
  return createPath(cel(części));
}

/** `parsePath`. @tłumaczy parsePath */
export function parsujŚcieżkę(ścieżka: string): ZPolami<Partial<Path>, typeof ŚCIEŻKA> {
  return spolszcz(parsePath(ścieżka), ŚCIEŻKA) as ZPolami<Partial<Path>, typeof ŚCIEŻKA>;
}

/** `resolvePath`. @tłumaczy resolvePath */
export function rozwiążŚcieżkę(do_: Cel, odŚcieżki?: string): ZPolami<Path, typeof ŚCIEŻKA> {
  return spolszcz(resolvePath(cel(do_), odŚcieżki), ŚCIEŻKA) as ZPolami<Path, typeof ŚCIEŻKA>;
}

/* Błędy. */

type OdpowiedźZBłędem = typeof isRouteErrorResponse extends (błąd: any) => błąd is infer R ? R : never;
export type OdpowiedźZBłędemPl = ZPolami<OdpowiedźZBłędem, typeof POLA_BŁĘDU>;

/** `useRouteError`. @tłumaczy useRouteError */
export function useBłądTrasy(): unknown {
  const błąd = useRouteError();
  return isRouteErrorResponse(błąd) ? spolszcz(błąd, POLA_BŁĘDU) : błąd;
}

/** `isRouteErrorResponse`; rozpoznana odpowiedź ma też `tekstStatusu` i `dane`. @tłumaczy isRouteErrorResponse */
export function czyBłądOdpowiedzi(błąd: unknown): błąd is OdpowiedźZBłędemPl {
  if (!isRouteErrorResponse(błąd)) return false;
  spolszcz(błąd, POLA_BŁĘDU);
  return true;
}

/* Ciasteczka i sesje. */

type OpcjeCiasteczkaPl<O> = ZPolskimi<O, typeof OPCJE_CIASTECZKA>;
export type CiasteczkoPl = ZPolami<Cookie, typeof POLA_CIASTECZKA> & {
  parsuj(nagłówek: string | null, opcje?: OpcjeCiasteczkaPl<NonNullable<Parameters<Cookie['parse']>[1]>>): Promise<any>;
  serializuj(wartość: any, opcje?: OpcjeCiasteczkaPl<NonNullable<Parameters<Cookie['serialize']>[1]>>): Promise<string>;
};

/** `createCookie`. @tłumaczy createCookie */
export function utwórzCiasteczko(nazwa: string, opcje?: OpcjeCiasteczkaPl<NonNullable<Parameters<typeof createCookie>[1]>>): CiasteczkoPl {
  const ciasteczko = createCookie(nazwa, przełóż(opcje, OPCJE_CIASTECZKA)) as any;
  ciasteczko.parse = zKluczami(ciasteczko.parse, { argumenty: [undefined, OPCJE_CIASTECZKA] });
  ciasteczko.serialize = zKluczami(ciasteczko.serialize, { argumenty: [undefined, OPCJE_CIASTECZKA] });
  return spolszcz(ciasteczko, { ...POLA_CIASTECZKA, ...({ parsuj: 'parse', serializuj: 'serialize' } as const) }) as CiasteczkoPl;
}

export type SesjaPl<D = any, F = D> = ZPolami<Session<D, F>, typeof POLA_SESJI>;
export type MagazynSesjiPl<D = any, F = D> = Omit<SessionStorage<D, F>, 'getSession' | 'commitSession' | 'destroySession'> & {
  getSession(...argumenty: Parameters<SessionStorage<D, F>['getSession']>): Promise<SesjaPl<D, F>>;
  commitSession(sesja: Session<D, F>, opcje?: OpcjeCiasteczkaPl<NonNullable<Parameters<SessionStorage<D, F>['commitSession']>[1]>>): Promise<string>;
  destroySession(sesja: Session<D, F>, opcje?: OpcjeCiasteczkaPl<NonNullable<Parameters<SessionStorage<D, F>['destroySession']>[1]>>): Promise<string>;
  pobierzSesję: MagazynSesjiPl<D, F>['getSession'];
  zatwierdźSesję: MagazynSesjiPl<D, F>['commitSession'];
  zniszczSesję: MagazynSesjiPl<D, F>['destroySession'];
};

const spolszczSesję = <S>(sesja: S): any => spolszcz(sesja, POLA_SESJI);

function spolszczMagazyn(magazyn: any): any {
  const { getSession, commitSession, destroySession } = magazyn;
  return spolszcz({
    ...magazyn,
    getSession: async (...argumenty: unknown[]) => spolszczSesję(await getSession(...argumenty)),
    commitSession: zKluczami(commitSession, { argumenty: [undefined, OPCJE_CIASTECZKA] }),
    destroySession: zKluczami(destroySession, { argumenty: [undefined, OPCJE_CIASTECZKA] }),
  }, POLA_MAGAZYNU_SESJI);
}

/** Opcje magazynu; gotowe ciasteczko z `createCookie` zostaje nietknięte. */
function opcjeMagazynu(opcje: any): any {
  const przełożone = przełóż(opcje, OPCJE_MAGAZYNU_SESJI) as any;
  const ciasteczko = przełożone?.cookie;
  if (!ciasteczko || isCookie(ciasteczko)) return przełożone;
  const angielskie = przełóż(ciasteczko, { nazwa: 'name', ...OPCJE_CIASTECZKA });
  return angielskie === ciasteczko ? przełożone : { ...przełożone, cookie: angielskie };
}

type CiasteczkoMagazynu = Cookie | OpcjeCiasteczkaPl<NonNullable<Parameters<typeof createCookie>[1]> & { name?: string; nazwa?: string }>;
/** Opcje magazynu z ciasteczkiem pod `cookie` albo `ciasteczko`; funkcje po angielsku albo po polsku. */
type OpcjeMagazynu<O> = (Omit<O, 'cookie'> | Przełożone<Omit<O, 'cookie'>, typeof OPCJE_MAGAZYNU_SESJI>)
  & { cookie?: CiasteczkoMagazynu; ciasteczko?: CiasteczkoMagazynu };

/** `createSession`. @tłumaczy createSession */
export function utwórzSesję<D = any, F = D>(...argumenty: Parameters<typeof createSession<D, F>>): SesjaPl<D, F> {
  return spolszczSesję(createSession<D, F>(...argumenty));
}

/** `createSessionStorage`. @tłumaczy createSessionStorage */
export function utwórzMagazynSesji<D = any, F = D>(
  opcje: OpcjeMagazynu<Parameters<typeof createSessionStorage<D, F>>[0]>,
): MagazynSesjiPl<D, F> {
  return spolszczMagazyn(createSessionStorage<D, F>(opcjeMagazynu(opcje)));
}

/** `createCookieSessionStorage`. @tłumaczy createCookieSessionStorage */
export function utwórzSesjeWCiasteczkach<D = any, F = D>(
  opcje?: OpcjeMagazynu<NonNullable<Parameters<typeof createCookieSessionStorage>[0]>>,
): MagazynSesjiPl<D, F> {
  return spolszczMagazyn(createCookieSessionStorage<D, F>(opcjeMagazynu(opcje)));
}

/** `createMemorySessionStorage`. @tłumaczy createMemorySessionStorage */
export function utwórzSesjeWPamięci<D = any, F = D>(
  opcje?: OpcjeMagazynu<NonNullable<Parameters<typeof createMemorySessionStorage>[0]>>,
): MagazynSesjiPl<D, F> {
  return spolszczMagazyn(createMemorySessionStorage<D, F>(opcjeMagazynu(opcje)));
}

/* Konteksty trasownika. */

/** `createContext` z react-routera. @tłumaczy createContext */
export function utwórzKontekstTrasownika<T>(wartośćDomyślna?: T): ZPolami<ReturnType<typeof createContext<T>>, typeof POLA_WARTOŚCI_KONTEKSTU> {
  return spolszcz(createContext<T>(wartośćDomyślna), POLA_WARTOŚCI_KONTEKSTU) as ReturnType<typeof utwórzKontekstTrasownika<T>>;
}

declare module 'react-router' {
  interface RouterContextProvider {
    pobierz: RouterContextProvider['get'];
    ustaw: RouterContextProvider['set'];
  }
}

spolszcz(RouterContextProvider.prototype, POLA_KONTEKSTU_TRASOWNIKA);

/* Eksperymentalne. */

/** `unstable_usePrompt` z kluczami `kiedy` i `komunikat`. @tłumaczy unstable_usePrompt */
export function niestabilne_usePytanie(opcje: ZPolskimi<Parameters<typeof unstable_usePrompt>[0], typeof OPCJE_PYTANIA>): void {
  unstable_usePrompt(przełóż(opcje, OPCJE_PYTANIA));
}

type StanNiestabilny = ReturnType<typeof unstable_useRouterState>;

/** `unstable_useRouterState`. @tłumaczy unstable_useRouterState */
export function niestabilne_useStanTrasownika(): ZPolami<StanNiestabilny, typeof POLA_STANU_NIESTABILNEGO> {
  return spolszcz(unstable_useRouterState(), POLA_STANU_NIESTABILNEGO) as ReturnType<typeof niestabilne_useStanTrasownika>;
}

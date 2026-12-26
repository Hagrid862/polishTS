/** Hooki i pomocniki `next/navigation` pod polskimi nazwami; działa po stronie klienta i serwera. */
import { spolszcz, type ZPolami } from '@polishts/klucze';
import { ReadonlyURLSearchParams, useRouter, useSearchParams } from 'next/navigation';

const METODY_TRASOWNIKA = {
  wstecz: 'back',
  naprzód: 'forward',
  odśwież: 'refresh',
  przejdź: 'push',
  zastąp: 'replace',
  pobierzZWyprzedzeniem: 'prefetch',
  eksperymentalniePrzejdźGestem: 'experimental_gesturePush',
  eksperymentalniePrzygotuj: 'experimental_prepare',
  identyfikatorPamięciWstecz: 'bfcacheId',
} as const;

const METODY_PARAMETRÓW = {
  dopisz: 'append',
  skasuj: 'delete',
  ustaw: 'set',
  sortuj: 'sort',
  pobierz: 'get',
  pobierzWszystkie: 'getAll',
  ma: 'has',
} as const;

/** Trasownik App Routera z polskimi nazwami metod. */
export type Trasownik = ZPolami<ReturnType<typeof useRouter>, typeof METODY_TRASOWNIKA>;
/** Wynik `useParametryZapytania`: `pobierz`, `pobierzWszystkie`, `ma`; zapis zgłasza błąd. */
export type ParametryZapytaniaNext = ZPolami<ReadonlyURLSearchParams, typeof METODY_PARAMETRÓW>;

// Klasa nadpisuje metody zapisu, więc polskie nazwy trafiają też na nią.
spolszcz(ReadonlyURLSearchParams.prototype, METODY_PARAMETRÓW);

/** @tłumaczy useRouter */
/** `useRouter` z `next/navigation`. */
export function useTrasownik(): Trasownik {
  return spolszcz(useRouter(), METODY_TRASOWNIKA) as Trasownik;
}

/** @tłumaczy useSearchParams */
/** `useSearchParams` z `next/navigation`. */
export function useParametryZapytania(): ParametryZapytaniaNext {
  return useSearchParams() as ParametryZapytaniaNext;
}

export {
  ReadonlyURLSearchParams as ParametryAdresuTylkoDoOdczytu,
  RedirectType as RodzajPrzekierowania,
  ServerInsertedHTMLContext as KontekstHtmlSerwera,
  forbidden as zabronione,
  notFound as nieZnaleziono,
  permanentRedirect as przekierujNaStałe,
  redirect as przekieruj,
  unauthorized as nieuwierzytelnione,
  unstable_isUnrecognizedActionError as niestabilnyCzyNierozpoznanaAkcja,
  unstable_rethrow as niestabilniePonów,
  useParams as useParametry,
  usePathname as useŚcieżka,
  useSelectedLayoutSegment as useWybranySegmentUkładu,
  useSelectedLayoutSegments as useWybraneSegmentyUkładu,
  useServerInsertedHTML as useHtmlZSerwera,
} from 'next/navigation';

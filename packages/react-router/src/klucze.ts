/**
 * Polskie klucze opcji i pola wyników react-routera: `{ polska: 'angielska' }`. Obiekty tras mają
 * własną tabelę w `trasy.ts`, a propsy komponentów w `komponenty.ts`.
 */
import type { Schemat } from '@polishts/klucze';

export const ŚCIEŻKA = { ścieżka: 'pathname', zapytanie: 'search', fragment: 'hash' } as const;

export const POLA_LOKALIZACJI = {
  ścieżka: 'pathname',
  zapytanie: 'search',
  fragment: 'hash',
  stan: 'state',
  klucz: 'key',
  maska: 'mask',
} as const;

export const OPCJE_NAWIGACJI = {
  zastąp: 'replace',
  stan: 'state',
  bezResetuPrzewijania: 'preventScrollReset',
  względem: 'relative',
  natychmiast: 'flushSync',
  przejścieWidoku: 'viewTransition',
  maska: 'mask',
  domyślnieOdśwież: 'defaultShouldRevalidate',
  cel: 'target',
  przechwytywanie: 'capture',
} as const;

export const OPCJE_WYSYŁANIA = {
  metoda: 'method',
  akcja: 'action',
  kodowanie: 'encType',
  kluczPobieracza: 'fetcherKey',
  nawiguj: 'navigate',
  zastąp: 'replace',
  stan: 'state',
  bezResetuPrzewijania: 'preventScrollReset',
  względem: 'relative',
  natychmiast: 'flushSync',
  przejścieWidoku: 'viewTransition',
  domyślnieOdśwież: 'defaultShouldRevalidate',
} as const;

const POLA_FORMULARZA = {
  stan: 'state',
  metodaFormularza: 'formMethod',
  akcjaFormularza: 'formAction',
  kodowanieFormularza: 'formEncType',
  daneFormularza: 'formData',
  daneJson: 'json',
  tekst: 'text',
} as const;

export const POLA_NAWIGACJI: Schemat = {
  klucze: { ...POLA_FORMULARZA, lokalizacja: 'location' },
  wewnątrz: { location: { klucze: POLA_LOKALIZACJI } },
};

export const POLA_POBIERACZA = {
  ...POLA_FORMULARZA,
  ...({ dane: 'data', wyślij: 'submit', załaduj: 'load', zresetuj: 'reset' } as const),
};

export const OPCJE_RESETU = { powód: 'reason' } as const;

export const POLA_BLOKADY = {
  stan: 'state',
  przepuść: 'proceed',
  zresetuj: 'reset',
  lokalizacja: 'location',
} as const;

export const ARGUMENTY_BLOKADY = {
  bieżącaLokalizacja: 'currentLocation',
  następnaLokalizacja: 'nextLocation',
  akcjaHistorii: 'historyAction',
} as const;

export const POLA_ODŚWIEŻANIA = { stan: 'state', odśwież: 'revalidate' } as const;

export const POLA_DOPASOWANIA = {
  identyfikator: 'id',
  ścieżka: 'pathname',
  parametry: 'params',
  dane: 'data',
  daneŁadowarki: 'loaderData',
  uchwyt: 'handle',
} as const;

export const WZORZEC = { ścieżka: 'path', uwzględniajWielkośćLiter: 'caseSensitive', doKońca: 'end' } as const;

export const POLA_WZORCA = {
  parametry: 'params',
  ścieżka: 'pathname',
  podstawaŚcieżki: 'pathnameBase',
  wzorzec: 'pattern',
  trasa: 'route',
} as const;

export const POLA_BŁĘDU = { tekstStatusu: 'statusText', dane: 'data', błąd: 'error' } as const;

export const OPCJE_CIASTECZKA = {
  domena: 'domain',
  wygasa: 'expires',
  tylkoHttp: 'httpOnly',
  maksWiek: 'maxAge',
  partycjonowane: 'partitioned',
  priorytet: 'priority',
  taSamaWitryna: 'sameSite',
  bezpieczne: 'secure',
  sekrety: 'secrets',
  ścieżka: 'path',
  zakoduj: 'encode',
  zdekoduj: 'decode',
} as const;

export const POLA_CIASTECZKA = { nazwa: 'name', czyPodpisane: 'isSigned', wygasa: 'expires' } as const;

export const OPCJE_MAGAZYNU_SESJI = {
  ciasteczko: 'cookie',
  utwórzDane: 'createData',
  czytajDane: 'readData',
  zaktualizujDane: 'updateData',
  skasujDane: 'deleteData',
} as const;

export const POLA_SESJI = {
  dane: 'data',
  identyfikator: 'id',
  ma: 'has',
  ustaw: 'set',
  ustawJednorazowo: 'flash',
  pobierz: 'get',
  skasuj: 'unset',
} as const;

export const POLA_MAGAZYNU_SESJI = {
  pobierzSesję: 'getSession',
  zatwierdźSesję: 'commitSession',
  zniszczSesję: 'destroySession',
} as const;

export const POLA_KONTEKSTU_TRASOWNIKA = { pobierz: 'get', ustaw: 'set' } as const;

export const POLA_WARTOŚCI_KONTEKSTU = { wartośćDomyślna: 'defaultValue' } as const;

const DANE_TRAS = { daneŁadowarek: 'loaderData', daneAkcji: 'actionData', błędy: 'errors' } as const;

export const OPCJE_TRASOWNIKA: Schemat = {
  klucze: {
    ...({
      ścieżkaBazowa: 'basename',
      przyszłeFunkcje: 'future',
      daneNawodnienia: 'hydrationData',
      strategiaDanych: 'dataStrategy',
      uzupełniajTrasyPrzyNawigacji: 'patchRoutesOnNavigation',
      okno: 'window',
      pobierzKontekst: 'getContext',
      instrumentacje: 'instrumentations',
      początkoweWpisy: 'initialEntries',
      początkowyIndeks: 'initialIndex',
      odwzorujWłaściwościTrasy: 'mapRouteProperties',
    } as const),
  },
  wewnątrz: { hydrationData: { klucze: DANE_TRAS } },
};

export const POLA_STANU: Schemat = {
  klucze: {
    ...DANE_TRAS,
    ...({
      dopasowania: 'matches',
      lokalizacja: 'location',
      nawigacja: 'navigation',
      pobieracze: 'fetchers',
      blokady: 'blockers',
      akcjaHistorii: 'historyAction',
    } as const),
  },
  wewnątrz: { location: { klucze: POLA_LOKALIZACJI }, navigation: POLA_NAWIGACJI },
};

export const POLA_TRASOWNIKA = {
  zasubskrybuj: 'subscribe',
  zwolnij: 'dispose',
  odśwież: 'revalidate',
  utwórzAdres: 'createHref',
  utwórzURL: 'createURL',
  zakodujLokalizację: 'encodeLocation',
  pobierzPobieracz: 'getFetcher',
  skasujPobieracz: 'deleteFetcher',
  zresetujPobieracz: 'resetFetcher',
  pobierzBlokadę: 'getBlocker',
  skasujBlokadę: 'deleteBlocker',
  włączPrzywracaniePrzewijania: 'enableScrollRestoration',
  zainicjalizuj: 'initialize',
  uzupełnijTrasy: 'patchRoutes',
  gałęzie: 'branches',
  trasy: 'routes',
  ścieżkaBazowa: 'basename',
  przyszłeFunkcje: 'future',
  okno: 'window',
} as const;

export const POLA_STATYCZNEJ_OBSŁUGI = {
  trasyDanych: 'dataRoutes',
  odpytaj: 'query',
  odpytajTrasę: 'queryRoute',
} as const;

export const OPCJE_ODPYTANIA = { kontekstŻądania: 'requestContext' } as const;

export const POLA_KONTEKSTU_STATYCZNEGO = {
  ...DANE_TRAS,
  ...({
    nagłówkiŁadowarek: 'loaderHeaders',
    nagłówkiAkcji: 'actionHeaders',
    dopasowania: 'matches',
    kodStatusu: 'statusCode',
    lokalizacja: 'location',
  } as const),
};

export const POLA_STANU_NIESTABILNEGO = { aktywny: 'active', oczekujący: 'pending' } as const;

export const OPCJE_PYTANIA = { kiedy: 'when', komunikat: 'message' } as const;

/**
 * Polskie pola i metody obiektów z `next/server`. Next sam tworzy żądanie, więc nazwy trafiają
 * na prototypy (niewyliczalne). `adresNext` i `ciasteczka` przekładają także zwracany obiekt.
 * Działa po zaimportowaniu `@polishts/next/serwer`.
 */
import { spolszcz, type ZPolami } from '@polishts/klucze';
import { NextRequest, NextResponse } from 'next/server';
import { NextFetchEvent } from 'next/dist/server/web/spec-extension/fetch-event';

const POLA_ADRESU = {
  adres: 'href',
  protokół: 'protocol',
  użytkownik: 'username',
  hasło: 'password',
  nazwaHosta: 'hostname',
  ścieżka: 'pathname',
  zapytanie: 'search',
  fragment: 'hash',
} as const;

const METODY_CIASTECZEK = {
  pobierz: 'get',
  pobierzWszystkie: 'getAll',
  ma: 'has',
  ustaw: 'set',
  skasuj: 'delete',
  wyczyść: 'clear',
} as const;

const POLA_ŻĄDANIA = { adres: 'url', adresNext: 'nextUrl', ciasteczka: 'cookies', sygnał: 'signal', agent: 'ua', strona: 'page' } as const;

const POLA_ZDARZENIA = {
  poczekajAż: 'waitUntil',
  przepuśćPrzyWyjątku: 'passThroughOnException',
  stronaŹródłowa: 'sourcePage',
  żądanie: 'request',
  odpowiedz: 'respondWith',
} as const;

/** `NextURL` z polskimi nazwami części adresu (można je też przypisywać). */
export type AdresNext = NextRequest['nextUrl'] & { -readonly [N in keyof typeof POLA_ADRESU]: string };
/** Ciasteczka żądania z polskimi nazwami metod. */
export type CiasteczkaŻądania = ZPolami<NextRequest['cookies'], typeof METODY_CIASTECZEK>;
/** Ciasteczka odpowiedzi z polskimi nazwami metod. */
export type CiasteczkaOdpowiedzi = ZPolami<NextResponse['cookies'], typeof METODY_CIASTECZEK>;

declare module 'next/dist/server/web/spec-extension/request' {
  interface NextRequest {
    readonly adres: string;
    readonly adresNext: AdresNext;
    readonly ciasteczka: CiasteczkaŻądania;
    readonly sygnał: AbortSignal;
    /** Usunięte z Next; czytanie zgłasza błąd, tak jak `ua`. */
    readonly agent: void;
    /** Usunięte z Next; czytanie zgłasza błąd, tak jak `page`. */
    readonly strona: void;
  }
}
declare module 'next/dist/server/web/spec-extension/response' {
  interface NextResponse<Body> {
    readonly ciasteczka: CiasteczkaOdpowiedzi;
  }
}
declare module 'next/dist/server/web/spec-extension/fetch-event' {
  interface NextFetchEvent {
    poczekajAż: NextFetchEvent['waitUntil'];
    przepuśćPrzyWyjątku: NextFetchEvent['passThroughOnException'];
    readonly stronaŹródłowa: string;
    /** Usunięte z Next; czytanie zgłasza błąd, tak jak `request`. */
    readonly żądanie: void;
    odpowiedz: NextFetchEvent['respondWith'];
  }
}

/** Dodaje do prototypu akcesor czytający angielskie pole i przekładający jego wartość. */
function pole(cel: object, polska: string, angielska: string, tabela: Record<string, string>): void {
  if (polska in cel) return;
  Object.defineProperty(cel, polska, {
    configurable: true,
    enumerable: false,
    get(this: Record<string, unknown>) {
      return spolszcz(this[angielska], tabela);
    },
  });
}

// `Request.prototype`, bo środowisko Next ma własną kopię klasy `NextRequest`.
const { adresNext, ciasteczka, ...pozostałe } = POLA_ŻĄDANIA;
pole(Request.prototype, 'adresNext', adresNext, POLA_ADRESU);
pole(Request.prototype, 'ciasteczka', ciasteczka, METODY_CIASTECZEK);
spolszcz(Request.prototype, pozostałe);
pole(Response.prototype, 'ciasteczka', 'cookies', METODY_CIASTECZEK);
spolszcz(NextFetchEvent.prototype, POLA_ZDARZENIA);

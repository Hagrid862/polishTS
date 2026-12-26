/** Express z polskimi nazwami metod. Pod spodem pozostaje zwykły Express. */
import { createRequire } from 'node:module';
import express, { type Express, type NextFunction, type Request, type Response, type Router } from 'express';
import { przełóż } from '@polishts/klucze';
import {
  angielskieUstawienie,
  OPCJE_PLIKU,
  OPCJE_TRASOWNIKA,
  OPCJE_ZAKRESU,
  type OpcjeTrasownika,
  type OpcjeWysyłaniaPliku,
  type OpcjeZakresu,
  type Ustawienie,
} from './opcje.js';

/** Pozostałe składowe aplikacji: polska nazwa → angielska. */
const APLIKACJA = {
  pobierzWersję: 'checkout',
  połączHttp: 'connect',
  kopiuj: 'copy',
  pobierzNagłówki: 'head',
  powiąż: 'link',
  zablokuj: 'lock',
  wyszukajUsługi: 'm-search',
  scal: 'merge',
  utwórzAktywność: 'mkactivity',
  utwórzKolekcję: 'mkcol',
  przenieśZasób: 'move',
  powiadom: 'notify',
  opcje: 'options',
  pobierzWłaściwości: 'propfind',
  poprawWłaściwości: 'proppatch',
  wyczyśćPamięć: 'purge',
  raportuj: 'report',
  wyszukaj: 'search',
  subskrybuj: 'subscribe',
  śledź: 'trace',
  odwiąż: 'unlink',
  odblokuj: 'unlock',
  odsubskrybuj: 'unsubscribe',
  domyślnaKonfiguracja: 'defaultConfiguration',
  wyłącz: 'disable',
  czyWyłączone: 'disabled',
  włącz: 'enable',
  czyWłączone: 'enabled',
  silnikSzablonów: 'engine',
  zainicjuj: 'init',
  zmienneLokalne: 'locals',
  mapaŚcieżek: 'map',
  ścieżkaMontowania: 'mountpath',
  na: 'on',
  parametr: 'param',
  ścieżkaAplikacji: 'path',
  renderuj: 'render',
  zasób: 'resource',
  trasa: 'route',
  trasownik: 'router',
  trasy: 'routes',
  ustaw: 'set',
  ustawienia: 'settings',
  stosWarstw: 'stack',
} as const;

const TRASOWNIK = {
  pobierzWersję: 'checkout',
  połączHttp: 'connect',
  kopiuj: 'copy',
  pobierzNagłówki: 'head',
  powiąż: 'link',
  zablokuj: 'lock',
  wyszukajUsługi: 'm-search',
  scal: 'merge',
  utwórzAktywność: 'mkactivity',
  utwórzKolekcję: 'mkcol',
  przenieśZasób: 'move',
  powiadom: 'notify',
  opcje: 'options',
  pobierzWłaściwości: 'propfind',
  poprawWłaściwości: 'proppatch',
  wyczyśćPamięć: 'purge',
  raportuj: 'report',
  wyszukaj: 'search',
  subskrybuj: 'subscribe',
  śledź: 'trace',
  odwiąż: 'unlink',
  odblokuj: 'unlock',
  odsubskrybuj: 'unsubscribe',
  parametr: 'param',
  trasa: 'route',
  stosWarstw: 'stack',
} as const;

const ŻĄDANIE_RESZTA = {
  zaakceptowane: 'accepted',
  akceptuje: 'accepts',
  akceptujeZestawyZnaków: 'acceptsCharsets',
  akceptujeKodowania: 'acceptsEncodings',
  akceptujeJęzyki: 'acceptsLanguages',
  aplikacja: 'app',
  adresBazowy: 'baseUrl',
  ciasteczka: 'cookies',
  świeże: 'fresh',
  pobierzNagłówek: 'header',
  nazwaHosta: 'hostname',
  adresyIp: 'ips',
  czyTypu: 'is',
  dalej: 'next',
  pierwotnyAdres: 'originalUrl',
  protokół: 'protocol',
  zakres: 'range',
  odpowiedź: 'res',
  trasa: 'route',
  bezpieczne: 'secure',
  podpisaneCiasteczka: 'signedCookies',
  nieświeże: 'stale',
  subdomeny: 'subdomains',
  adres: 'url',
} as const;

const ODPOWIEDŹ_RESZTA = {
  aplikacja: 'app',
  dopisz: 'append',
  załącznik: 'attachment',
  zestawZnaków: 'charset',
  skasujCiasteczko: 'clearCookie',
  typTreści: 'contentType',
  ciasteczko: 'cookie',
  pobierzPlik: 'download',
  formatuj: 'format',
  nagłówek: 'header',
  nagłówkiWysłane: 'headersSent',
  odnośniki: 'links',
  zmienneLokalne: 'locals',
  lokalizacja: 'location',
  renderuj: 'render',
  żądanie: 'req',
  wyślijPlik: 'sendFile',
  wyślijStatus: 'sendStatus',
  typ: 'type',
  różnicujWg: 'vary',
} as const;

type Aliasy<T, Tabela extends Record<string, string>> = {
  [N in keyof Tabela]: Tabela[N] extends keyof T ? T[Tabela[N]] : never;
};

/** Klucze opcji ciasteczka. */
const OPCJE_CIASTECZKA = {
  maksWiek: 'maxAge',
  tylkoHttp: 'httpOnly',
  bezpieczne: 'secure',
  taSamaWitryna: 'sameSite',
  ścieżka: 'path',
  wygasa: 'expires',
  domena: 'domain',
  podpisane: 'signed',
  zakoduj: 'encode',
  partycjonowane: 'partitioned',
  priorytet: 'priority',
} as const;

type OpcjeCiasteczkaPl = express.CookieOptions & { [N in keyof typeof OPCJE_CIASTECZKA]?: express.CookieOptions[(typeof OPCJE_CIASTECZKA)[N]] };

export interface Żądanie extends Request, Omit<Aliasy<Request, typeof ŻĄDANIE_RESZTA>, 'zakres'> {
  zakres(rozmiar: number, opcje?: OpcjeZakresu): ReturnType<Request['range']>;
  readonly parametry: Record<string, string>;
  readonly zapytanie: Request['query'];
  readonly treść: any;
  readonly metoda: string;
  readonly ścieżka: string;
  nagłówek(nazwa: string): string | undefined;
}

type PoPliku = (błąd: Error) => void;

export interface Odpowiedź extends Response, Omit<Aliasy<Response, typeof ODPOWIEDŹ_RESZTA>, 'ciasteczko' | 'skasujCiasteczko' | 'wyślijPlik' | 'pobierzPlik'> {
  skasujCiasteczko(nazwa: string, opcje?: OpcjeCiasteczkaPl): this;
  wyślijPlik(ścieżka: string, poWysłaniu?: PoPliku): void;
  wyślijPlik(ścieżka: string, opcje: OpcjeWysyłaniaPliku, poWysłaniu?: PoPliku): void;
  pobierzPlik(ścieżka: string, poWysłaniu?: PoPliku): void;
  pobierzPlik(ścieżka: string, nazwaPliku: string, poWysłaniu?: PoPliku): void;
  pobierzPlik(ścieżka: string, nazwaPliku: string, opcje: OpcjeWysyłaniaPliku, poWysłaniu?: PoPliku): void;
  ciasteczko(nazwa: string, wartość: unknown, opcje?: OpcjeCiasteczkaPl): this;
  wyślij(treść?: unknown): this;
  przekieruj(adres: string, kod?: number): void;
  zakończ(): this;
  ustawNagłówek(nazwa: string, wartość: string): this;
}

export type Dalej = NextFunction;
/** `Handler`. @tłumaczy Handler */
export type Obsługa = (żądanie: Żądanie, odpowiedź: Odpowiedź, dalej: Dalej) => unknown;
export type ObsługaBłędu = (błąd: any, żądanie: Żądanie, odpowiedź: Odpowiedź, dalej: Dalej) => unknown;

type Ścieżka = string | RegExp | (string | RegExp)[];

export interface MetodyPolskie {
  /** GET */
  pobierz(ścieżka: Ścieżka, ...obsługi: Obsługa[]): this;
  /** POST */
  dodaj(ścieżka: Ścieżka, ...obsługi: Obsługa[]): this;
  /** PUT */
  zastąp(ścieżka: Ścieżka, ...obsługi: Obsługa[]): this;
  /** PATCH */
  popraw(ścieżka: Ścieżka, ...obsługi: Obsługa[]): this;
  /** DELETE */
  skasuj(ścieżka: Ścieżka, ...obsługi: Obsługa[]): this;
  wszystkie(ścieżka: Ścieżka, ...obsługi: Obsługa[]): this;
  użyj(...obsługi: (Ścieżka | Obsługa | ObsługaBłędu | Router | express.RequestHandler)[]): this;
}

/** Ustawienia aplikacji; nazwy także po polsku (`silnik szablonów` to `view engine`). */
export interface UstawieniaPolskie {
  /** `app.get(nazwa)`: z jednym napisem `pobierz` czyta ustawienie zamiast rejestrować trasę. */
  pobierz(ustawienie: Ustawienie): any;
  /** `app.set` */
  ustaw(ustawienie: Ustawienie, wartość: unknown): this;
  ustaw(ustawienie: Ustawienie): any;
  włącz(ustawienie: Ustawienie): this;
  wyłącz(ustawienie: Ustawienie): this;
  czyWłączone(ustawienie: Ustawienie): boolean;
  czyWyłączone(ustawienie: Ustawienie): boolean;
}

/** `Application`. @tłumaczy Application */
export type Aplikacja = Express & UstawieniaPolskie & MetodyPolskie
  & Omit<Aliasy<Express, typeof APLIKACJA>, keyof UstawieniaPolskie> & { nasłuchuj: Express['listen'] };
export type Trasownik = Router & MetodyPolskie & Aliasy<Router, typeof TRASOWNIK>;

const METODY = {
  pobierz: 'get',
  dodaj: 'post',
  zastąp: 'put',
  popraw: 'patch',
  skasuj: 'delete',
  wszystkie: 'all',
  użyj: 'use',
} as const;

function spolszcz<T extends object>(cel: T): T & MetodyPolskie {
  const dowolny = cel as any;
  for (const [polska, angielska] of Object.entries(METODY)) {
    dowolny[polska] = (...argumenty: unknown[]) => {
      dowolny[angielska](...argumenty);
      return cel;
    };
  }
  return dowolny;
}

/** Gettery i settery pod polskimi nazwami; funkcje są wiązane z obiektem, na którym je czytamy. */
function aliasy(cel: object, tabela: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(cel, polska, {
      configurable: true,
      get(this: any) {
        const wartość = this[angielska];
        return typeof wartość === 'function' ? wartość.bind(this) : wartość;
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
}

function pola(cel: object, gettery: Record<string, (this: any) => unknown>): void {
  for (const [nazwa, get] of Object.entries(gettery)) Object.defineProperty(cel, nazwa, { get, configurable: true });
}

function zOpcjami(cel: object, polska: string, angielska: string, tabela: Record<string, string>): void {
  Object.defineProperty(cel, polska, {
    configurable: true,
    writable: true,
    value(this: any, ...argumenty: unknown[]) {
      return this[angielska](...argumenty.map((argument) => przełóż(argument, tabela)));
    },
  });
}

type KońcowaObsługa = (
  żądanie: unknown,
  odpowiedź: unknown,
  opcje: { env: string; onerror: (błąd: Error) => void },
) => (błąd?: unknown) => void;

// Ten sam `finalhandler`, którego używa zainstalowany Express.
const końcowa = createRequire(createRequire(import.meta.url).resolve('express'))('finalhandler') as KońcowaObsługa;

const znaki: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Domyślna strona 404 po polsku. Błędy (500) nadal obsługuje `finalhandler`. */
function polskie404(aplikacja: any): void {
  const obsłuż = aplikacja.handle;
  aplikacja.handle = function (this: any, req: any, res: any, dalej?: NextFunction) {
    // Zamontowana aplikacja dostaje `dalej` od rodzica i nie odpowiada sama.
    if (dalej) return obsłuż.call(this, req, res, dalej);
    return obsłuż.call(this, req, res, (błąd?: unknown) => {
      if (błąd || res.headersSent) {
        const env: string = this.get('env');
        return końcowa(req, res, { env, onerror: (e) => void (env !== 'test' && console.error(e.stack || String(e))) })(błąd);
      }
      const ścieżka = String(req.originalUrl ?? req.url).split('?')[0]!.replace(/[&<>"']/g, (znak) => znaki[znak]!);
      const strona = `<!DOCTYPE html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n<title>Błąd</title>\n</head>\n<body>\n<pre>Nie znaleziono: ${req.method} ${ścieżka}</pre>\n</body>\n</html>\n`;
      res.statusCode = 404;
      res.setHeader('Content-Security-Policy', "default-src 'none'");
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Content-Length', Buffer.byteLength(strona));
      res.end(req.method === 'HEAD' ? undefined : strona);
    });
  };
}

/** `ustaw`, `włącz` itd. oraz `pobierz` z jednym argumentem przyjmują polskie nazwy ustawień. */
function polskieUstawienia(aplikacja: any): void {
  for (const [polska, angielska] of Object.entries({ ustaw: 'set', włącz: 'enable', wyłącz: 'disable', czyWłączone: 'enabled', czyWyłączone: 'disabled' })) {
    Object.defineProperty(aplikacja, polska, {
      configurable: true,
      writable: true,
      value(this: any, nazwa: unknown, ...reszta: unknown[]) {
        return this[angielska](angielskieUstawienie(nazwa), ...reszta);
      },
    });
  }
  const trasa = aplikacja.pobierz;
  aplikacja.pobierz = (...argumenty: unknown[]) =>
    argumenty.length === 1 ? aplikacja.set(angielskieUstawienie(argumenty[0])) : trasa(...argumenty);
}

/** @tłumaczy application request response body params method query path */
export function utwórzAplikację(): Aplikacja {
  const aplikacja = express();
  polskie404(aplikacja);
  pola(aplikacja.request, {
    parametry() { return this.params; },
    zapytanie() { return this.query; },
    treść() { return this.body; },
    metoda() { return this.method; },
    ścieżka() { return this.path; },
  });
  Object.assign(aplikacja.request, {
    nagłówek(this: Request, nazwa: string) { return this.get(nazwa); },
  });
  Object.assign(aplikacja.response, {
    wyślij(this: Response, treść?: unknown) { return this.send(treść); },
    przekieruj(this: Response, adres: string, kod = 302) { this.redirect(kod, adres); },
    zakończ(this: Response) { return this.end(); },
    ustawNagłówek(this: Response, nazwa: string, wartość: string) { return this.set(nazwa, wartość); },
  });
  aliasy(aplikacja, APLIKACJA);
  aliasy(aplikacja.request, ŻĄDANIE_RESZTA);
  aliasy(aplikacja.response, ODPOWIEDŹ_RESZTA);
  // Metody, których opcje można pisać po polsku. Reszta argumentów (napisy, funkcje) przechodzi bez zmian.
  zOpcjami(aplikacja.response, 'ciasteczko', 'cookie', OPCJE_CIASTECZKA);
  zOpcjami(aplikacja.response, 'skasujCiasteczko', 'clearCookie', OPCJE_CIASTECZKA);
  zOpcjami(aplikacja.response, 'wyślijPlik', 'sendFile', OPCJE_PLIKU);
  zOpcjami(aplikacja.response, 'pobierzPlik', 'download', OPCJE_PLIKU);
  zOpcjami(aplikacja.request, 'zakres', 'range', OPCJE_ZAKRESU);
  const polska = spolszcz(aplikacja) as unknown as Aplikacja;
  polskieUstawienia(aplikacja);
  polska.nasłuchuj = aplikacja.listen.bind(aplikacja);
  return polska;
}

export function utwórzTrasownik(opcje?: OpcjeTrasownika): Trasownik {
  const trasownik = express.Router(przełóż(opcje, OPCJE_TRASOWNIKA));
  aliasy(trasownik, TRASOWNIK);
  return spolszcz(trasownik) as unknown as Trasownik;
}

export {
  parsujJson,
  parsujFormularz,
  parsujTekst,
  parsujSurowe,
  statyczne,
  type OpcjeParsowaniaJson,
  type OpcjeParsowaniaFormularza,
  type OpcjeParsowaniaTekstu,
  type OpcjeParsowaniaSurowego,
  type OpcjePlikówStatycznych,
  type OpcjeTrasownika,
  type OpcjeWysyłaniaPliku,
  type OpcjeZakresu,
  type Ustawienie,
} from './opcje.js';
export * from './reszta.js';
export {
  application as prototypAplikacji,
  request as prototypŻądania,
  response as prototypOdpowiedzi,
} from 'express';
export type * from './typy-pl.js';

/**
 * Oprogramowanie pośrednie Hono z polskimi nazwami i polskimi kluczami opcji (`@polishts/hono/middleware`).
 * To te same funkcje co w `hono/cors`, `hono/jwt` itd.; angielskie klucze nadal działają.
 */
import type { MiddlewareHandler, Env } from 'hono';
import { basicAuth } from 'hono/basic-auth';
import { bearerAuth } from 'hono/bearer-auth';
import { bodyLimit } from 'hono/body-limit';
import { cache } from 'hono/cache';
import { compress, COMPRESSIBLE_CONTENT_TYPE_REGEX } from 'hono/compress';
import { cors as corsHono } from 'hono/cors';
import { csrf as csrfHono } from 'hono/csrf';
import { etag as etagHono, RETAINED_304_HEADERS } from 'hono/etag';
import { ipRestriction } from 'hono/ip-restriction';
import { jwk as jwkHono } from 'hono/jwk';
import { AlgorithmTypes, decode, jwt as jwtHono, verifyWithJwks } from 'hono/jwt';
import { detectFromCookie, detectFromHeader, detectFromPath, detectFromQuery, languageDetector } from 'hono/language';
import { methodNotAllowed } from 'hono/method-not-allowed';
import { methodOverride } from 'hono/method-override';
import { poweredBy } from 'hono/powered-by';
import { prettyJSON } from 'hono/pretty-json';
import { requestId } from 'hono/request-id';
import { secureHeaders } from 'hono/secure-headers';
import { timing } from 'hono/timing';
import { appendTrailingSlash, trimTrailingSlash } from 'hono/trailing-slash';
import { przełóż, zKluczami, type Przełożone, type ZPolami } from '@polishts/klucze';
// Polskie nazwy składowych `Context` i `HonoRequest`, które dostają funkcje z opcji.
import './index.js';

/** Opcje po angielsku albo z polskimi kluczami. */
type Opcje<T, M extends Readonly<Record<string, string>>> = T | Przełożone<T, M>;
/** Zmienia typy wybranych pól (zagnieżdżone obiekty z polskimi kluczami). */
type Podmień<T, P> = T extends unknown ? { [K in keyof T]: K extends keyof P ? P[K] : T[K] } : never;
type Argument<F extends (...argumenty: any[]) => unknown, N extends number = 0> = NonNullable<Parameters<F>[N]>;

const CORS = {
  pochodzenie: 'origin',
  dozwoloneMetody: 'allowMethods',
  dozwoloneNagłówki: 'allowHeaders',
  maksWiek: 'maxAge',
  poświadczenia: 'credentials',
  udostępnianeNagłówki: 'exposeHeaders',
} as const;

/** `cors` @tłumaczy cors */
export const cors = zKluczami(corsHono, { argumenty: [CORS] }) as (opcje?: Opcje<Argument<typeof corsHono>, typeof CORS>) => MiddlewareHandler;

const UŻYTKOWNIK = { użytkownik: 'username', hasło: 'password' } as const;
const BASIC = {
  użytkownik: 'username',
  hasło: 'password',
  zweryfikujUżytkownika: 'verifyUser',
  obszar: 'realm',
  funkcjaSkrótu: 'hashFunction',
  komunikatNiepoprawnegoUżytkownika: 'invalidUserMessage',
  poUwierzytelnieniu: 'onAuthSuccess',
} as const;

type Użytkownik = Opcje<{ username: string; password: string }, typeof UŻYTKOWNIK>;

/** `basicAuth` @tłumaczy basicAuth */
export const uwierzytelnienieBasic = ((opcje: object, ...użytkownicy: object[]) =>
  basicAuth(przełóż(opcje, BASIC) as Argument<typeof basicAuth>, ...(przełóż(użytkownicy, UŻYTKOWNIK) as { username: string; password: string }[]))) as (
  opcje: Opcje<Argument<typeof basicAuth>, typeof BASIC>,
  ...użytkownicy: Użytkownik[]
) => MiddlewareHandler;

const ODPOWIEDŹ_BŁĘDU = { nagłówekWwwAuthenticate: 'wwwAuthenticateHeader', komunikat: 'message' } as const;
const BEARER = {
  żeton: 'token',
  zweryfikujŻeton: 'verifyToken',
  obszar: 'realm',
  przedrostek: 'prefix',
  nazwaNagłówka: 'headerName',
  funkcjaSkrótu: 'hashFunction',
  komunikatBrakuNagłówka: 'noAuthenticationHeaderMessage',
  brakNagłówka: 'noAuthenticationHeader',
  komunikatBłędnegoNagłówka: 'invalidAuthenticationHeaderMessage',
  błędnyNagłówek: 'invalidAuthenticationHeader',
  komunikatBłędnegoŻetonu: 'invalidTokenMessage',
  błędnyŻeton: 'invalidToken',
} as const;

type OpcjeBearer<E extends Env> = Argument<typeof bearerAuth<E>>;
type OdpowiedźBłędu = Opcje<NonNullable<Extract<OpcjeBearer<Env>, { token: unknown }>['invalidToken']>, typeof ODPOWIEDŹ_BŁĘDU>;
type OpcjeBearerPolskie<E extends Env> = Przełożone<
  Podmień<OpcjeBearer<E>, { noAuthenticationHeader?: OdpowiedźBłędu; invalidAuthenticationHeader?: OdpowiedźBłędu; invalidToken?: OdpowiedźBłędu }>,
  typeof BEARER
>;

const schematBearer = {
  klucze: BEARER,
  wewnątrz: {
    noAuthenticationHeader: { klucze: ODPOWIEDŹ_BŁĘDU },
    invalidAuthenticationHeader: { klucze: ODPOWIEDŹ_BŁĘDU },
    invalidToken: { klucze: ODPOWIEDŹ_BŁĘDU },
  },
};

/** `bearerAuth` @tłumaczy bearerAuth */
export const uwierzytelnienieBearer = zKluczami(bearerAuth, { argumenty: [schematBearer] }) as <E extends Env = Env>(
  opcje: OpcjeBearer<E> | OpcjeBearerPolskie<E>,
) => MiddlewareHandler<E>;

const LIMIT_TREŚCI = { maksRozmiar: 'maxSize', przyBłędzie: 'onError' } as const;

/** `bodyLimit` @tłumaczy bodyLimit */
export const limitTreści = zKluczami(bodyLimit, { argumenty: [LIMIT_TREŚCI] }) as (
  opcje: Opcje<Argument<typeof bodyLimit>, typeof LIMIT_TREŚCI>,
) => MiddlewareHandler;

const PAMIĘĆ = {
  nazwaPamięci: 'cacheName',
  czekaj: 'wait',
  sterowaniePamięciąPodręczną: 'cacheControl',
  różnicujWg: 'vary',
  generatorKluczy: 'keyGenerator',
  maksRozmiarTreściZapytania: 'maxQueryBodySize',
  kodyDoZapamiętania: 'cacheableStatusCodes',
  przyBrakuPamięci: 'onCacheNotAvailable',
} as const;

/** `cache` @tłumaczy cache */
export const pamięćPodręczna = zKluczami(cache, { argumenty: [PAMIĘĆ] }) as (opcje: Opcje<Argument<typeof cache>, typeof PAMIĘĆ>) => MiddlewareHandler;

const KOMPRESJA = { kodowanie: 'encoding', próg: 'threshold', filtrTypuTreści: 'contentTypeFilter' } as const;

/** `compress` @tłumaczy compress */
export const kompresja = zKluczami(compress, { argumenty: [KOMPRESJA] }) as (opcje?: Opcje<Argument<typeof compress>, typeof KOMPRESJA>) => MiddlewareHandler;

const CSRF = { pochodzenie: 'origin' } as const;

/** `csrf`; `secFetchSite` to nazwa nagłówka `Sec-Fetch-Site`. @tłumaczy csrf */
export const csrf = zKluczami(csrfHono, { argumenty: [CSRF] }) as (opcje?: Opcje<Argument<typeof csrfHono>, typeof CSRF>) => MiddlewareHandler;

const ETAG = { zachowaneNagłówki: 'retainedHeaders', słaby: 'weak', generujSkrót: 'generateDigest' } as const;

/** `etag` @tłumaczy etag */
export const etag = zKluczami(etagHono, { argumenty: [ETAG] }) as (opcje?: Opcje<Argument<typeof etagHono>, typeof ETAG>) => MiddlewareHandler;

const OGRANICZENIE_IP = { listaBlokowanych: 'denyList', listaDozwolonych: 'allowList' } as const;

/** `ipRestriction` @tłumaczy ipRestriction */
export const ograniczenieIp = zKluczami(ipRestriction, { argumenty: [undefined, OGRANICZENIE_IP] }) as (
  pobierzIp: Argument<typeof ipRestriction>,
  reguły: Opcje<Argument<typeof ipRestriction, 1>, typeof OGRANICZENIE_IP>,
  przyBłędzie?: Parameters<typeof ipRestriction>[2],
) => MiddlewareHandler;

const CIASTECZKO_JWT = { klucz: 'key', sekret: 'secret', opcjePrzedrostka: 'prefixOptions' } as const;
const JWT = {
  sekret: 'secret',
  ciasteczko: 'cookie',
  nazwaNagłówka: 'headerName',
  obszar: 'realm',
  weryfikacja: 'verification',
} as const;
const JWK = {
  klucze: 'keys',
  zezwólAnonimowym: 'allow_anon',
  ciasteczko: 'cookie',
  nazwaNagłówka: 'headerName',
  obszar: 'realm',
  weryfikacja: 'verification',
} as const;
const zCiasteczkiem = { cookie: { klucze: CIASTECZKO_JWT } };

type CiasteczkoJwt = Opcje<Exclude<NonNullable<Argument<typeof jwtHono>['cookie']>, string>, typeof CIASTECZKO_JWT>;

/** `jwt`; `alg` i pola tokenu (`exp`, `iss`…) to nazwy standardu JWT. @tłumaczy jwt */
export const jwt = zKluczami(jwtHono, { argumenty: [{ klucze: JWT, wewnątrz: zCiasteczkiem }] }) as (
  opcje: Argument<typeof jwtHono> | Przełożone<Podmień<Argument<typeof jwtHono>, { cookie?: string | CiasteczkoJwt }>, typeof JWT>,
) => MiddlewareHandler;

/** `jwk` @tłumaczy jwk */
export const jwk = zKluczami(jwkHono, { argumenty: [{ klucze: JWK, wewnątrz: zCiasteczkiem }] }) as (
  opcje: Argument<typeof jwkHono> | Przełożone<Podmień<Argument<typeof jwkHono>, { cookie?: string | CiasteczkoJwt }>, typeof JWK>,
  init?: Parameters<typeof jwkHono>[1],
) => MiddlewareHandler;

const WERYFIKACJA_JWKS = { klucze: 'keys', weryfikacja: 'verification', dozwoloneAlgorytmy: 'allowedAlgorithms' } as const;

/** `verifyWithJwks` @tłumaczy verifyWithJwks */
export const zweryfikujZJwks = zKluczami(verifyWithJwks, { argumenty: [undefined, WERYFIKACJA_JWKS] }) as (
  token: string,
  opcje: Opcje<Argument<typeof verifyWithJwks, 1>, typeof WERYFIKACJA_JWKS>,
  init?: Parameters<typeof verifyWithJwks>[2],
) => ReturnType<typeof verifyWithJwks>;

const TOKEN = { nagłówek: 'header', ładunek: 'payload' } as const;

/** `decode`: nagłówek i ładunek tokenu, bez sprawdzania podpisu. @tłumaczy decode */
export const odkoduj = zKluczami(decode, { wynik: TOKEN }) as (token: string) => ZPolami<ReturnType<typeof decode>, typeof TOKEN>;

const CZYTELNY_JSON = { wcięcie: 'space', parametrZapytania: 'query', wymuś: 'force' } as const;

/** `prettyJSON` @tłumaczy prettyJSON */
export const czytelnyJson = zKluczami(prettyJSON, { argumenty: [CZYTELNY_JSON] }) as (
  opcje?: Opcje<Argument<typeof prettyJSON>, typeof CZYTELNY_JSON>,
) => MiddlewareHandler;

const IDENTYFIKATOR = { limitDługości: 'limitLength', nazwaNagłówka: 'headerName' } as const;

/** `requestId` @tłumaczy requestId */
export const identyfikatorŻądania = zKluczami(requestId, { argumenty: [IDENTYFIKATOR] }) as (
  opcje?: Opcje<Argument<typeof requestId>, typeof IDENTYFIKATOR>,
) => MiddlewareHandler;

/** Pozostałe opcje `secureHeaders` to nazwy nagłówków HTTP i dyrektyw CSP. */
const BEZPIECZNE_NAGŁÓWKI = { usuńNagłówekPoweredBy: 'removePoweredBy', nadpisuj: 'overwrite' } as const;

/** `secureHeaders` @tłumaczy secureHeaders */
export const bezpieczneNagłówki = zKluczami(secureHeaders, { argumenty: [BEZPIECZNE_NAGŁÓWKI] }) as (
  opcje?: Opcje<Argument<typeof secureHeaders>, typeof BEZPIECZNE_NAGŁÓWKI>,
) => MiddlewareHandler;

const POMIAR = {
  łącznie: 'total',
  włączone: 'enabled',
  opisŁącznego: 'totalDescription',
  kończAutomatycznie: 'autoEnd',
  dlaInnychPochodzeń: 'crossOrigin',
} as const;

/** `timing` @tłumaczy timing */
export const pomiarCzasu = zKluczami(timing, { argumenty: [POMIAR] }) as (opcje?: Opcje<Argument<typeof timing>, typeof POMIAR>) => MiddlewareHandler;

const UKOŚNIK = { zawszePrzekierowuj: 'alwaysRedirect', pomiń: 'skip' } as const;

/** `trimTrailingSlash` @tłumaczy trimTrailingSlash */
export const przytnijUkośnikNaKońcu = zKluczami(trimTrailingSlash, { argumenty: [UKOŚNIK] }) as (
  opcje?: Opcje<Argument<typeof trimTrailingSlash>, typeof UKOŚNIK>,
) => MiddlewareHandler;

/** `appendTrailingSlash` @tłumaczy appendTrailingSlash */
export const dodajUkośnikNaKońcu = zKluczami(appendTrailingSlash, { argumenty: [UKOŚNIK] }) as (
  opcje?: Opcje<Argument<typeof appendTrailingSlash>, typeof UKOŚNIK>,
) => MiddlewareHandler;

const NADPISANIE = { aplikacja: 'app', formularz: 'form', nagłówek: 'header', zapytanie: 'query' } as const;

/** `methodOverride` @tłumaczy methodOverride */
export const nadpisanieMetody = zKluczami(methodOverride, { argumenty: [NADPISANIE] }) as (
  opcje: Opcje<Argument<typeof methodOverride>, typeof NADPISANIE>,
) => MiddlewareHandler;

const NIEDOZWOLONA = { aplikacja: 'app', przyNiedozwolonejMetodzie: 'onMethodNotAllowed' } as const;

/** `methodNotAllowed` @tłumaczy methodNotAllowed */
export const niedozwolonaMetoda = zKluczami(methodNotAllowed, { argumenty: [NIEDOZWOLONA] }) as <E extends Env = Env>(
  opcje: Opcje<Argument<typeof methodNotAllowed<E>>, typeof NIEDOZWOLONA>,
) => MiddlewareHandler<E>;

const NAPĘD = { nazwaSerwera: 'serverName' } as const;

/** `poweredBy` @tłumaczy poweredBy */
export const nagłówekPoweredBy = zKluczami(poweredBy, { argumenty: [NAPĘD] }) as (opcje?: Opcje<Argument<typeof poweredBy>, typeof NAPĘD>) => MiddlewareHandler;

const CIASTECZKO_JĘZYKA = {
  domena: 'domain',
  ścieżka: 'path',
  taSamaWitryna: 'sameSite',
  bezpieczne: 'secure',
  maksWiek: 'maxAge',
  tylkoHttp: 'httpOnly',
} as const;

const JĘZYK = {
  kolejność: 'order',
  parametrZapytania: 'lookupQueryString',
  nazwaCiasteczka: 'lookupCookie',
  indeksSegmentuŚcieżki: 'lookupFromPathIndex',
  nazwaNagłówka: 'lookupFromHeaderKey',
  zapamiętywanie: 'caches',
  opcjeCiasteczka: 'cookieOptions',
  ignorujWielkośćLiter: 'ignoreCase',
  językZapasowy: 'fallbackLanguage',
  obsługiwaneJęzyki: 'supportedLanguages',
  przekształćWykrytyJęzyk: 'convertDetectedLanguage',
  debuguj: 'debug',
} as const;

const schematJęzyka = { klucze: JĘZYK, wewnątrz: { cookieOptions: { klucze: CIASTECZKO_JĘZYKA } } };

type OpcjeJęzyka = Argument<typeof detectFromQuery, 1>;
type OpcjeJęzykaPolskie = Przełożone<
  Podmień<OpcjeJęzyka, { cookieOptions?: Opcje<NonNullable<OpcjeJęzyka['cookieOptions']>, typeof CIASTECZKO_JĘZYKA> }>,
  typeof JĘZYK
>;

/** `languageDetector` @tłumaczy languageDetector */
export const wykrywanieJęzyka = zKluczami(languageDetector, { argumenty: [schematJęzyka] }) as (
  opcje: Partial<OpcjeJęzyka> | Partial<OpcjeJęzykaPolskie>,
) => MiddlewareHandler;

type Wykrywacz = (kontekst: Parameters<typeof detectFromQuery>[0], opcje: OpcjeJęzyka | OpcjeJęzykaPolskie) => string | undefined;
const wykrywacz = (funkcja: typeof detectFromQuery): Wykrywacz => zKluczami(funkcja, { argumenty: [undefined, schematJęzyka] }) as Wykrywacz;

/** `detectFromQuery` @tłumaczy detectFromQuery */
export const wykryjZZapytania = wykrywacz(detectFromQuery);
/** `detectFromCookie` @tłumaczy detectFromCookie */
export const wykryjZCiasteczka = wykrywacz(detectFromCookie);
/** `detectFromHeader` @tłumaczy detectFromHeader */
export const wykryjZNagłówka = wykrywacz(detectFromHeader);
/** `detectFromPath` @tłumaczy detectFromPath */
export const wykryjZeŚcieżki = wykrywacz(detectFromPath);

export {
  AlgorithmTypes as TypyAlgorytmów,
  COMPRESSIBLE_CONTENT_TYPE_REGEX as WZORZEC_TYPÓW_DO_KOMPRESJI,
  RETAINED_304_HEADERS as NAGŁÓWKI_ZACHOWYWANE_304,
};
export { some as któryś, every as każdy, except as oprócz } from 'hono/combine';
export { contextStorage as magazynKontekstu, getContext as pobierzKontekst, tryGetContext as poszukajKontekstu } from 'hono/context-storage';
export { sign as podpisz, verify as zweryfikuj } from 'hono/jwt';
export { logger as dziennik } from 'hono/logger';
export { NONCE } from 'hono/secure-headers';
export { timeout as limitCzasu } from 'hono/timeout';
export { setMetric as ustawMetrykę, startTime as rozpocznijPomiar, endTime as zakończPomiar, wrapTime as zmierzCzas } from 'hono/timing';
export type { IPRestrictionRule as RegułaOgraniczeniaIp, IPRestrictionRules as RegułyOgraniczeniaIp } from 'hono/ip-restriction';
export type { JwtVariables as ZmienneJwt } from 'hono/jwt';
export type {
  CacheType as MiejsceZapamiętaniaJęzyka,
  DetectorOptions as OpcjeWykrywaniaJęzyka,
  DetectorType as ŹródłoJęzyka,
  LanguageVariables as ZmienneJęzyka,
} from 'hono/language';
export type { RequestIdVariables as ZmienneIdentyfikatoraŻądania } from 'hono/request-id';
export type {
  ContentSecurityPolicyOptionHandler as ObsługaPolitykiBezpieczeństwaTreści,
  SecureHeadersVariables as ZmienneBezpiecznychNagłówków,
} from 'hono/secure-headers';
export type { HTTPExceptionFunction as FunkcjaWyjątkuHttp } from 'hono/timeout';
export type { TimingVariables as ZmiennePomiaruCzasu } from 'hono/timing';

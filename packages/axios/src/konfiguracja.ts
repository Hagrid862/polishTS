/** Polskie nazwy opcji żądania. Angielskie nadal działają; gdy są obie, wygrywa polska. */
import type {
  AxiosBasicCredentials,
  AxiosInterceptorOptions,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
  RawAxiosRequestHeaders,
} from 'axios';
import { przełóż, type ZPolskimi } from '@polishts/klucze';
import {
  SERIALIZATOR,
  SERIALIZATOR_PARAMETRÓW,
  type OpcjeSerializatoraFormularza,
  type OpcjeSerializatoraParametrów,
} from './naglowki.js';

/** Klasy i `fetch`, które dostaje adapter (`env`). */
const ŚRODOWISKO = { DaneFormularza: 'FormData', pobierzZasób: 'fetch', ŻądanieHttp: 'Request', OdpowiedźHttp: 'Response' } as const;

export interface PolskieOpcje<D = any> {
  adres?: AxiosRequestConfig['url'];
  adresBazowy?: AxiosRequestConfig['baseURL'];
  metoda?: AxiosRequestConfig['method'];
  nagłówki?: AxiosRequestConfig['headers'];
  parametry?: AxiosRequestConfig['params'];
  dane?: D;
  limitCzasu?: AxiosRequestConfig['timeout'];
  uwierzytelnienie?: AxiosBasicCredentials | { użytkownik: string; hasło: string };
  typOdpowiedzi?: AxiosRequestConfig['responseType'];
  sygnał?: AxiosRequestConfig['signal'];
  sprawdźStatus?: AxiosRequestConfig['validateStatus'];
  maksPrzekierowań?: AxiosRequestConfig['maxRedirects'];
  zPoświadczeniami?: AxiosRequestConfig['withCredentials'];
  przyPostępieWysyłania?: AxiosRequestConfig['onUploadProgress'];
  przyPostępiePobierania?: AxiosRequestConfig['onDownloadProgress'];
  zezwólNaAdresyBezwzględne?: AxiosRequestConfig['allowAbsoluteUrls'];
  dozwoloneŚcieżkiGniazd?: AxiosRequestConfig['allowedSocketPaths'];
  przedPrzekierowaniem?: AxiosRequestConfig['beforeRedirect'];
  tokenAnulowania?: AxiosRequestConfig['cancelToken'];
  dekompresja?: AxiosRequestConfig['decompress'];
  środowisko?: ZPolskimi<NonNullable<AxiosRequestConfig['env']>, typeof ŚRODOWISKO>;
  rodzinaAdresów?: AxiosRequestConfig['family'];
  opcjeFetch?: AxiosRequestConfig['fetchOptions'];
  politykaNagłówkówFormularza?: AxiosRequestConfig['formDataHeaderPolicy'];
  serializatorFormularza?: OpcjeSerializatoraFormularza;
  opcjeHttp2?: AxiosRequestConfig['http2Options'];
  agentHttp?: AxiosRequestConfig['httpAgent'];
  wersjaHttp?: AxiosRequestConfig['httpVersion'];
  agentHttps?: AxiosRequestConfig['httpsAgent'];
  niebezpiecznyParserHttp?: AxiosRequestConfig['insecureHTTPParser'];
  rozwiązywanieNazw?: AxiosRequestConfig['lookup'];
  maksDługośćTreści?: AxiosRequestConfig['maxBodyLength'];
  maksDługośćZawartości?: AxiosRequestConfig['maxContentLength'];
  maksPrędkość?: AxiosRequestConfig['maxRate'];
  serializatorParametrów?: OpcjeSerializatoraParametrów | AxiosRequestConfig['paramsSerializer'];
  parsujZFunkcjąOdtwarzającą?: AxiosRequestConfig['parseReviver'];
  pośrednikSieciowy?: AxiosRequestConfig['proxy'];
  ukrywane?: AxiosRequestConfig['redact'];
  kodowanieOdpowiedzi?: AxiosRequestConfig['responseEncoding'];
  wrażliweNagłówki?: AxiosRequestConfig['sensitiveHeaders'];
  serializujOdpowiedźBłędu?: AxiosRequestConfig['serializeErrorResponse'];
  ścieżkaGniazda?: AxiosRequestConfig['socketPath'];
  komunikatLimituCzasu?: AxiosRequestConfig['timeoutErrorMessage'];
  przekształćŻądanie?: AxiosRequestConfig['transformRequest'];
  przekształćOdpowiedź?: AxiosRequestConfig['transformResponse'];
  ustawieniaPrzejściowe?: AxiosRequestConfig['transitional'];
  zTokenemXsrf?: AxiosRequestConfig['withXSRFToken'];
  nazwaCiasteczkaXsrf?: AxiosRequestConfig['xsrfCookieName'];
  nazwaNagłówkaXsrf?: AxiosRequestConfig['xsrfHeaderName'];
}

export type Konfiguracja<D = any> = AxiosRequestConfig<D> & PolskieOpcje<D>;

const OPCJE = {
  adres: 'url',
  adresBazowy: 'baseURL',
  metoda: 'method',
  nagłówki: 'headers',
  parametry: 'params',
  dane: 'data',
  limitCzasu: 'timeout',
  uwierzytelnienie: 'auth',
  typOdpowiedzi: 'responseType',
  sygnał: 'signal',
  sprawdźStatus: 'validateStatus',
  maksPrzekierowań: 'maxRedirects',
  zPoświadczeniami: 'withCredentials',
  przyPostępieWysyłania: 'onUploadProgress',
  przyPostępiePobierania: 'onDownloadProgress',
  zezwólNaAdresyBezwzględne: 'allowAbsoluteUrls',
  dozwoloneŚcieżkiGniazd: 'allowedSocketPaths',
  przedPrzekierowaniem: 'beforeRedirect',
  tokenAnulowania: 'cancelToken',
  dekompresja: 'decompress',
  środowisko: 'env',
  rodzinaAdresów: 'family',
  opcjeFetch: 'fetchOptions',
  politykaNagłówkówFormularza: 'formDataHeaderPolicy',
  serializatorFormularza: 'formSerializer',
  opcjeHttp2: 'http2Options',
  agentHttp: 'httpAgent',
  wersjaHttp: 'httpVersion',
  agentHttps: 'httpsAgent',
  niebezpiecznyParserHttp: 'insecureHTTPParser',
  rozwiązywanieNazw: 'lookup',
  maksDługośćTreści: 'maxBodyLength',
  maksDługośćZawartości: 'maxContentLength',
  maksPrędkość: 'maxRate',
  serializatorParametrów: 'paramsSerializer',
  parsujZFunkcjąOdtwarzającą: 'parseReviver',
  pośrednikSieciowy: 'proxy',
  ukrywane: 'redact',
  kodowanieOdpowiedzi: 'responseEncoding',
  wrażliweNagłówki: 'sensitiveHeaders',
  serializujOdpowiedźBłędu: 'serializeErrorResponse',
  ścieżkaGniazda: 'socketPath',
  komunikatLimituCzasu: 'timeoutErrorMessage',
  przekształćŻądanie: 'transformRequest',
  przekształćOdpowiedź: 'transformResponse',
  ustawieniaPrzejściowe: 'transitional',
  zTokenemXsrf: 'withXSRFToken',
  nazwaCiasteczkaXsrf: 'xsrfCookieName',
  nazwaNagłówkaXsrf: 'xsrfHeaderName',
} as const;

/** Zamienia konfigurację z polskimi kluczami na zwykłą konfigurację axiosa. */
export function naKonfiguracjęAxios<D = any>(konfiguracja: Konfiguracja<D> = {}): AxiosRequestConfig<D> {
  const wynik: Record<string, unknown> = { ...konfiguracja };
  for (const [polska, angielska] of Object.entries(OPCJE)) {
    if (!(polska in wynik)) continue;
    if (wynik[polska] !== undefined) wynik[angielska] = wynik[polska];
    delete wynik[polska];
  }
  const auth = wynik['auth'] as { użytkownik?: string; hasło?: string } | undefined;
  if (auth?.użytkownik !== undefined) wynik['auth'] = { username: auth.użytkownik, password: auth.hasło };
  if (wynik['env']) wynik['env'] = przełóż(wynik['env'], ŚRODOWISKO);
  if (wynik['formSerializer']) wynik['formSerializer'] = przełóż(wynik['formSerializer'], SERIALIZATOR);
  if (wynik['paramsSerializer']) wynik['paramsSerializer'] = przełóż(wynik['paramsSerializer'], SERIALIZATOR_PARAMETRÓW);
  return wynik as AxiosRequestConfig<D>;
}

/** Konfiguracja widziana w przechwytywaczach, odpowiedziach i błędach: te same pola także po polsku. */
export type KonfiguracjaWewnętrzna<D = any> = InternalAxiosRequestConfig<D> &
  Omit<PolskieOpcje<D>, 'nagłówki'> & { nagłówki: InternalAxiosRequestConfig<D>['headers'] };

/** Grupy domyślnych nagłówków: `domyślne.nagłówki.wspólne` to `defaults.headers.common`. */
const GRUPY_NAGŁÓWKÓW = {
  wspólne: 'common',
  pobierz: 'get',
  dodaj: 'post',
  zastąp: 'put',
  popraw: 'patch',
  skasuj: 'delete',
  pobierzNagłówki: 'head',
  zapytaj: 'query',
} as const;

/** `instancja.defaults` z polskimi polami. */
export type Domyślne<D> = D extends { headers: infer N }
  ? D & Omit<PolskieOpcje, 'nagłówki'> & { nagłówki: N & Record<keyof typeof GRUPY_NAGŁÓWKÓW, RawAxiosRequestHeaders> }
  : never;

/** Polskie pola na tym samym obiekcie; niewyliczalne, więc axios i `{...}` ich nie widzą. */
function aliasy(cel: any, tabela: Readonly<Record<string, string>>, zapis: (polska: string, angielska: string, wartość: unknown) => unknown): void {
  if (!cel || typeof cel !== 'object' || !Object.isExtensible(cel)) return;
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (polska in cel) continue;
    Object.defineProperty(cel, polska, {
      configurable: true,
      get: () => cel[angielska],
      set: (wartość: unknown) => {
        cel[angielska] = zapis(polska, angielska, wartość);
      },
    });
  }
}

const bezZmian = (_polska: string, _angielska: string, wartość: unknown) => wartość;

/** Dodaje do konfiguracji axiosa polskie pola: odczyt i zapis trafiają pod angielski klucz. */
export function spolszczKonfigurację<T>(konfiguracja: T): T {
  const cel = konfiguracja as any;
  if (!cel || typeof cel !== 'object' || !Object.isExtensible(cel) || 'adres' in cel) return konfiguracja;
  aliasy(cel, OPCJE, (polska, angielska, wartość) => (naKonfiguracjęAxios({ [polska]: wartość }) as any)[angielska]);
  // Grupy nagłówków są tylko w `defaults`; w przechwytywaczu `headers` to `AxiosHeaders`.
  Object.defineProperty(cel, 'nagłówki', {
    configurable: true,
    get: () => {
      if (cel.headers?.common) aliasy(cel.headers, GRUPY_NAGŁÓWKÓW, bezZmian);
      return cel.headers;
    },
    set: (wartość: unknown) => {
      cel.headers = wartość;
    },
  });
  return konfiguracja;
}

const PRZECHWYTYWACZ = { synchronicznie: 'synchronous', uruchomGdy: 'runWhen' } as const;

export interface OpcjePrzechwytywacza extends AxiosInterceptorOptions {
  synchronicznie?: AxiosInterceptorOptions['synchronous'];
  uruchomGdy?: (konfiguracja: KonfiguracjaWewnętrzna) => boolean;
}

export function naOpcjePrzechwytywacza(opcje: OpcjePrzechwytywacza | undefined): AxiosInterceptorOptions | undefined {
  const angielskie = przełóż(opcje, PRZECHWYTYWACZ) as AxiosInterceptorOptions | undefined;
  const warunek = angielskie?.runWhen;
  return warunek ? { ...angielskie, runWhen: (konfiguracja) => warunek(spolszczKonfigurację(konfiguracja)) } : angielskie;
}

/** Wynik przechwytywacza żądania może mieć polskie klucze (np. `{ ...konfiguracja, adres }`). */
export function zPrzechwytywacza<T>(wynik: T): T {
  if (!wynik || typeof wynik !== 'object') return wynik;
  if (typeof (wynik as { then?: unknown }).then === 'function') return (wynik as any).then(zPrzechwytywacza);
  return Object.keys(wynik).some((klucz) => Object.hasOwn(OPCJE, klucz)) ? (naKonfiguracjęAxios(wynik as Konfiguracja) as T) : wynik;
}

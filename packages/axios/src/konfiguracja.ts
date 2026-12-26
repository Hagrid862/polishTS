/** Polskie nazwy opcji żądania. Angielskie nadal działają; gdy są obie, wygrywa polska. */
import type { AxiosBasicCredentials, AxiosRequestConfig } from 'axios';
import { przełóż } from '@polishts/klucze';
import {
  SERIALIZATOR,
  SERIALIZATOR_PARAMETRÓW,
  type OpcjeSerializatoraFormularza,
  type OpcjeSerializatoraParametrów,
} from './naglowki.js';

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
  środowisko?: AxiosRequestConfig['env'];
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
  if (wynik['formSerializer']) wynik['formSerializer'] = przełóż(wynik['formSerializer'], SERIALIZATOR);
  if (wynik['paramsSerializer']) wynik['paramsSerializer'] = przełóż(wynik['paramsSerializer'], SERIALIZATOR_PARAMETRÓW);
  return wynik as AxiosRequestConfig<D>;
}

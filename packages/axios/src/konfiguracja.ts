/** Polish names for request options. The English ones keep working; a Polish one wins. */
import type { AxiosBasicCredentials, AxiosRequestConfig } from 'axios';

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
} as const;

/** Turns a config with Polish keys into a plain axios config. */
export function naKonfiguracjęAxios<D = any>(konfiguracja: Konfiguracja<D> = {}): AxiosRequestConfig<D> {
  const wynik: Record<string, unknown> = { ...konfiguracja };
  for (const [polska, angielska] of Object.entries(OPCJE)) {
    if (!(polska in wynik)) continue;
    if (wynik[polska] !== undefined) wynik[angielska] = wynik[polska];
    delete wynik[polska];
  }
  const auth = wynik['auth'] as { użytkownik?: string; hasło?: string } | undefined;
  if (auth?.użytkownik !== undefined) wynik['auth'] = { username: auth.użytkownik, password: auth.hasło };
  return wynik as AxiosRequestConfig<D>;
}

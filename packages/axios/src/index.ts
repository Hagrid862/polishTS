/** axios z polskimi nazwami i komunikatami błędów po polsku. Pod spodem zwykła instancja axiosa. */
import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type CreateAxiosDefaults,
  type InternalAxiosRequestConfig,
} from 'axios';
import { przetłumaczKomunikat } from './bledy.js';
import {
  naKonfiguracjęAxios,
  naOpcjePrzechwytywacza,
  spolszczKonfigurację,
  zPrzechwytywacza,
  type Domyślne,
  type Konfiguracja,
  type KonfiguracjaWewnętrzna,
  type OpcjePrzechwytywacza,
} from './konfiguracja.js';

export { przetłumaczKomunikat } from './bledy.js';
export { naFormData, type OpcjeSerializatoraFormularza, type OpcjeSerializatoraParametrów } from './naglowki.js';
export {
  naKonfiguracjęAxios,
  type Konfiguracja,
  type KonfiguracjaWewnętrzna,
  type OpcjePrzechwytywacza,
  type PolskieOpcje,
} from './konfiguracja.js';

/** Odpowiedź axiosa, którą można czytać także po polsku. `status` brzmi tak samo w obu językach. */
export type Odpowiedź<T = any, D = any> = AxiosResponse<T, D> & {
  readonly dane: T;
  readonly tekstStatusu: string;
  readonly nagłówki: AxiosResponse['headers'];
  readonly konfiguracja: KonfiguracjaWewnętrzna<D>;
  readonly żądanie: any;
  readonly czasTrwania: number | undefined;
};

/** `AxiosError` z polskim `message` oraz polami `kod` i `odpowiedź`. */
export type BłądHttp<T = any, D = any> = AxiosError<T, D> & {
  readonly kod: string | undefined;
  readonly odpowiedź: Odpowiedź<T, D> | undefined;
  readonly konfiguracja: KonfiguracjaWewnętrzna<D> | undefined;
  readonly żądanie: any;
  readonly przyczyna: unknown;
  readonly zdarzenie: unknown;
};

export interface Przechwytywacz<V, W = V> {
  użyj(przyPowodzeniu?: ((wartość: V) => W | Promise<W>) | null, przyBłędzie?: ((błąd: any) => any) | null, opcje?: OpcjePrzechwytywacza): number;
  skasuj(identyfikator: number): void;
  wyczyść(): void;
}

type BezTreści = <T = any, D = any>(adres: string, konfiguracja?: Konfiguracja<D>) => Promise<Odpowiedź<T, D>>;
type ZTreścią = <T = any, D = any>(adres: string, dane?: D, konfiguracja?: Konfiguracja<D>) => Promise<Odpowiedź<T, D>>;

/** @tłumaczy create request get delete head options post put patch postForm putForm patchForm query getUri interceptors defaults */
export interface Klient {
  żądanie<T = any, D = any>(konfiguracja: Konfiguracja<D>): Promise<Odpowiedź<T, D>>;
  pobierz: BezTreści;
  skasuj: BezTreści;
  pobierzNagłówki: BezTreści;
  opcje: BezTreści;
  dodaj: ZTreścią;
  /** QUERY */
  zapytaj: ZTreścią;
  zastąp: ZTreścią;
  popraw: ZTreścią;
  dodajFormularz: ZTreścią;
  zastąpFormularz: ZTreścią;
  poprawFormularz: ZTreścią;
  pobierzAdres(konfiguracja?: Konfiguracja): string;
  przechwytywacze: {
    żądanie: Przechwytywacz<KonfiguracjaWewnętrzna, InternalAxiosRequestConfig & Konfiguracja>;
    odpowiedź: Przechwytywacz<Odpowiedź>;
  };
  /** Domyślne opcje instancji pod spodem (`defaults`), także pod polskimi nazwami. */
  domyślne: Domyślne<AxiosInstance['defaults']>;
  /** Instancja pod spodem, dla bibliotek, które oczekują axiosa. */
  axios: AxiosInstance;
}

/** @tłumaczy data headers config request duration statusText code response cause event */
function polskaOdpowiedź(odpowiedź: AxiosResponse): void {
  if (!odpowiedź || typeof odpowiedź !== 'object' || !('config' in odpowiedź) || 'dane' in odpowiedź) return;
  spolszczKonfigurację(odpowiedź.config);
  Object.defineProperties(odpowiedź, {
    dane: { get: () => odpowiedź.data, configurable: true },
    tekstStatusu: { get: () => odpowiedź.statusText, configurable: true },
    nagłówki: { get: () => odpowiedź.headers, configurable: true },
    konfiguracja: { get: () => odpowiedź.config, configurable: true },
    żądanie: { get: () => odpowiedź.request, configurable: true },
    czasTrwania: { get: () => (odpowiedź as { duration?: number }).duration, configurable: true },
  });
}

function polskiBłąd(błąd: unknown): unknown {
  if (!axios.isCancel(błąd) && !axios.isAxiosError(błąd)) return błąd;
  const cel = błąd as AxiosError;
  cel.message = przetłumaczKomunikat(cel.message);
  spolszczKonfigurację(cel.config);
  if (cel.response) polskaOdpowiedź(cel.response);
  if (!('kod' in cel)) {
    Object.defineProperties(cel, {
      kod: { get: () => cel.code, configurable: true },
      odpowiedź: { get: () => cel.response, configurable: true },
      konfiguracja: { get: () => cel.config, configurable: true },
      żądanie: { get: () => cel.request, configurable: true },
      przyczyna: { get: () => cel.cause, configurable: true },
      zdarzenie: { get: () => (cel as { event?: unknown }).event, configurable: true },
    });
  }
  return cel;
}

function przechwytywacz<V, W = V>(
  menedżer: { use: (...a: any[]) => number; eject(id: number): void; clear(): void },
  własne: Set<number>,
  opakuj: (obsługa: (wartość: V) => W | Promise<W>) => unknown = (obsługa) => obsługa,
): Przechwytywacz<V, W> {
  return {
    użyj(przyPowodzeniu, przyBłędzie, opcje) {
      const id = menedżer.use(przyPowodzeniu && opakuj(przyPowodzeniu), przyBłędzie, naOpcjePrzechwytywacza(opcje));
      własne.add(id);
      return id;
    },
    skasuj(id) {
      menedżer.eject(id);
      własne.delete(id);
    },
    // Usuwa tylko te dodane tutaj, więc polskie tłumaczenie zostaje.
    wyczyść() {
      for (const id of własne) menedżer.eject(id);
      własne.clear();
    },
  };
}

/** Opakowuje istniejącą instancję axiosa. Dodaje do niej jeden przechwytywacz odpowiedzi. */
export function naKlienta(instancja: AxiosInstance): Klient {
  instancja.interceptors.response.use(
    (odpowiedź) => {
      polskaOdpowiedź(odpowiedź);
      return odpowiedź;
    },
    (błąd) => Promise.reject(polskiBłąd(błąd)),
  );

  const żądanie = (konfiguracja: Konfiguracja): Promise<any> => instancja.request(naKonfiguracjęAxios(konfiguracja));
  const bezTreści = (metoda: 'get' | 'delete' | 'head' | 'options') =>
    ((adres: string, konfiguracja?: Konfiguracja): Promise<any> => instancja[metoda](adres, naKonfiguracjęAxios(konfiguracja))) as BezTreści;
  const zTreścią = (metoda: 'post' | 'put' | 'patch' | 'query' | 'postForm' | 'putForm' | 'patchForm') =>
    ((adres: string, dane?: unknown, konfiguracja?: Konfiguracja): Promise<any> => {
      const { data, ...reszta } = naKonfiguracjęAxios(konfiguracja);
      return instancja[metoda](adres, dane === undefined ? data : dane, reszta);
    }) as ZTreścią;

  return {
    żądanie,
    pobierz: bezTreści('get'),
    skasuj: bezTreści('delete'),
    pobierzNagłówki: bezTreści('head'),
    opcje: bezTreści('options'),
    dodaj: zTreścią('post'),
    zapytaj: zTreścią('query'),
    zastąp: zTreścią('put'),
    popraw: zTreścią('patch'),
    dodajFormularz: zTreścią('postForm'),
    zastąpFormularz: zTreścią('putForm'),
    poprawFormularz: zTreścią('patchForm'),
    pobierzAdres: (konfiguracja) => instancja.getUri(naKonfiguracjęAxios(konfiguracja)),
    przechwytywacze: {
      żądanie: przechwytywacz<KonfiguracjaWewnętrzna, InternalAxiosRequestConfig & Konfiguracja>(
        instancja.interceptors.request,
        new Set(),
        (obsługa) => (konfiguracja: KonfiguracjaWewnętrzna) => zPrzechwytywacza(obsługa(spolszczKonfigurację(konfiguracja))),
      ),
      odpowiedź: przechwytywacz(instancja.interceptors.response, new Set()),
    },
    domyślne: spolszczKonfigurację(instancja.defaults) as Klient['domyślne'],
    axios: instancja,
  };
}

export function utwórzKlienta(konfiguracja?: Konfiguracja): Klient {
  return naKlienta(axios.create(naKonfiguracjęAxios(konfiguracja) as CreateAxiosDefaults));
}

/** Gotowy klient, jak domyślny import `axios`. */
export const http: Klient = utwórzKlienta();

export function czyBłądHttp<T = any, D = any>(błąd: unknown): błąd is BłądHttp<T, D> {
  return axios.isAxiosError(błąd);
}

export {
  AxiosError as BłądAxios,
  AxiosHeaders as NagłówkiAxios,
  CanceledError as BłądAnulowania,
  HttpStatusCode as KodStatusuHttp,
  all as wszystkie,
  spread as rozpakuj,
  isCancel as czyAnulowane,
  isAxiosError as czyBłądAxios,
  formToJSON as formularzNaJson,
  mergeConfig as połączKonfiguracje,
} from 'axios';
export * from './reszta.js';
export type * from './typy-pl.js';

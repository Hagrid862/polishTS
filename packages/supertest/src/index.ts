/** Supertest z polskim łańcuchem żądań. Pod spodem zwykłe żądanie supertest. */
import type { ClientRequest, IncomingMessage } from 'node:http';
import { fileURLToPath } from 'node:url';
import supertest, { type Response, type Test } from 'supertest';
import { przełóż, spolszcz } from '@polishts/klucze';

/** Pola odpowiedzi superagenta czytane pod polskimi nazwami. */
const POLA_ODPOWIEDZI = {
  kodStatusu: 'statusCode',
  klasaStatusu: 'statusType',
  informacja: 'info',
  przekierowanie: 'redirect',
  błądKlienta: 'clientError',
  błądSerwera: 'serverError',
  błąd: 'error',
  zaakceptowane: 'accepted',
  brakTreści: 'noContent',
  błędneŻądanie: 'badRequest',
  nieuwierzytelnione: 'unauthorized',
  zabronione: 'forbidden',
  nieZnaleziono: 'notFound',
  nieDoPrzyjęcia: 'notAcceptable',
  zestawZnaków: 'charset',
  odnośniki: 'links',
  pliki: 'files',
  żądanie: 'request',
  ustawKodowanie: 'setEncoding',
} as const;

/** To samo na surowej odpowiedzi (np. w `zakończ`). */
const POLA_SUROWEJ = { ...POLA_ODPOWIEDZI, treść: 'body', tekst: 'text', nagłówki: 'headers' } as const;

type PolaOdpowiedzi = { readonly [N in keyof typeof POLA_ODPOWIEDZI]: Response[(typeof POLA_ODPOWIEDZI)[N] & keyof Response] };

export interface Odpowiedź extends PolaOdpowiedzi {
  status: number;
  /** res.body */
  treść: any;
  /** res.text */
  tekst: string;
  /** res.headers (i res.header). @tłumaczy header */
  nagłówki: Record<string, string>;
  nagłówek(nazwa: string): string | undefined;
  oryginał: Response;
}

export type Aplikacja = Parameters<typeof supertest>[0];

const SAM = fileURLToPath(new URL('.', import.meta.url));

function odpowiedź(res: Response): Odpowiedź {
  const wynik = {
    status: res.status,
    treść: res.body,
    tekst: res.text,
    nagłówki: res.headers as Record<string, string>,
    nagłówek: (nazwa: string) => res.headers[nazwa.toLowerCase()],
    oryginał: res,
  };
  // Niewyliczalne, więc wynik wygląda i porównuje się jak dotąd.
  for (const [polska, angielska] of Object.entries(POLA_ODPOWIEDZI)) {
    Object.defineProperty(wynik, polska, {
      configurable: true,
      get() {
        const wartość = (res as any)[angielska];
        return typeof wartość === 'function' ? wartość.bind(res) : wartość;
      },
    });
  }
  return wynik as unknown as Odpowiedź;
}

const WZORCE: Array<[RegExp, string]> = [
  [/^expected (\d+) "(.*?)", got (\d+) "(.*?)"$/, 'oczekiwano statusu $1 "$2", otrzymano $3 "$4"'],
  [/^expected one of "(.*?)", got (\d+) "(.*?)"$/, 'oczekiwano jednego ze statusów "$1", otrzymano $2 "$3"'],
  [/^expected "(.*?)" header field$/, 'oczekiwano nagłówka "$1"'],
  [/^expected "(.*?)" matching ([\s\S]*?), got "([\s\S]*)"$/, 'oczekiwano nagłówka "$1" pasującego do $2, otrzymano "$3"'],
  [/^expected "(.*?)" of "([\s\S]*?)", got "([\s\S]*)"$/, 'oczekiwano nagłówka "$1" o wartości "$2", otrzymano "$3"'],
  [/^expected body ([\s\S]*?) to match ([\s\S]*)$/, 'treść $1 nie pasuje do $2'],
  [/^expected ([\s\S]*?) response body, got ([\s\S]*)$/, 'oczekiwano treści $1, otrzymano $2'],
];

/** Komunikat asercji supertest po polsku; inne komunikaty wracają bez zmian. */
export function przetłumaczAsercję(komunikat: string): string {
  const wzorzec = WZORCE.find(([w]) => w.test(komunikat));
  return wzorzec ? komunikat.replace(wzorzec[0], wzorzec[1]) : komunikat;
}

function spolszczBłąd(błąd: any): void {
  if (typeof błąd?.message !== 'string') return;
  const angielski: string = błąd.message;
  const polski = przetłumaczAsercję(angielski);
  // Usuwamy ramki tego pliku, żeby porażka wskazywała test.
  const stos: unknown = błąd.stack;
  błąd.message = polski;
  if (typeof stos === 'string') {
    błąd.stack = stos.replace(angielski, () => polski).split('\n').filter((linia) => !linia.includes(SAM)).join('\n');
  }
}

/** @tłumaczy end getHeader method url cookies serverAddress app req res */
/** @tłumaczy abort buffer ca cert key clearTimeout connect disableTLSCerts maxResponseSize ok parse responseType retry serialize sortQuery trustLocalhost unset use withCredentials write lookup */
const OPCJE_PLIKU = {
  typTreści: 'contentType',
  nazwaPliku: 'filename',
  pełnaŚcieżkaPliku: 'filepath',
  nagłówek: 'header',
  znanaDługość: 'knownLength',
} as const;
const OPCJE_LOGOWANIA = { typ: 'type' } as const;
const OPCJE_LIMITU = { termin: 'deadline', odpowiedź: 'response' } as const;
const OPCJE_PFX = { hasłoKlucza: 'passphrase' } as const;

/** Opcje pola i pliku w formularzu multipart. */
export interface OpcjeCzęściFormularza {
  typTreści?: string;
  nazwaPliku?: string;
  pełnaŚcieżkaPliku?: string;
  nagłówek?: Record<string, string>;
  znanaDługość?: number;
  contentType?: string;
  filename?: string;
  filepath?: string;
  header?: Record<string, string>;
  knownLength?: number;
}

export interface OpcjeLogowania {
  typ?: 'basic' | 'auto';
  type?: 'basic' | 'auto';
}

/** Limity w milisekundach: `termin` na całość, `odpowiedź` do pierwszego bajtu odpowiedzi. */
export interface OpcjeLimituCzasu {
  termin?: number;
  odpowiedź?: number;
  deadline?: number;
  response?: number;
}

type Certyfikat = string | string[] | Buffer | Buffer[] | { pfx: string | Buffer; hasłoKlucza?: string; passphrase?: string };

/** Zapis żądania z `toJSON`, także po polsku. */
export interface PodsumowanieŻądania {
  method: string;
  url: string;
  data?: string | object;
  headers: Record<string, string>;
  readonly metoda: string;
  readonly adres: string;
  readonly dane?: string | object;
  readonly nagłówki: Record<string, string>;
}

/** Jedno żądanie. Poczekaj na nie (`oczekuj`), żeby je wysłać i dostać {@link Odpowiedź}. */
export class Zapytanie implements PromiseLike<Odpowiedź> {
  constructor(readonly oryginał: Test) {}

  nagłówek(nazwa: string, wartość: string): this {
    this.oryginał.set(nazwa, wartość);
    return this;
  }
  nagłówki(nagłówki: Record<string, string>): this {
    this.oryginał.set(nagłówki);
    return this;
  }
  /** Parametry adresu (query string). */
  zapytanie(parametry: Record<string, unknown> | string): this {
    this.oryginał.query(parametry as string);
    return this;
  }
  /** Treść żądania. */
  wyślij(treść: string | object): this {
    this.oryginał.send(treść);
    return this;
  }
  typ(typ: string): this {
    this.oryginał.type(typ);
    return this;
  }
  akceptuj(typ: string): this {
    this.oryginał.accept(typ);
    return this;
  }
  /** Authorization: Bearer */
  żeton(żeton: string): this {
    this.oryginał.auth(żeton, { type: 'bearer' });
    return this;
  }
  /** HTTP Basic */
  logowanie(użytkownik: string, hasło: string, opcje?: OpcjeLogowania): this {
    this.oryginał.auth(użytkownik, hasło, przełóż(opcje, OPCJE_LOGOWANIA) as never);
    return this;
  }
  /** Pole formularza multipart. @tłumaczy field */
  pole(nazwa: string, wartość: string, opcje?: OpcjeCzęściFormularza): this {
    (this.oryginał as any).field(nazwa, wartość, przełóż(opcje, OPCJE_PLIKU));
    return this;
  }
  /** Plik w formularzu multipart: ścieżka albo Buffer. */
  plik(pole: string, plik: string | Buffer, nazwaLubOpcje?: string | OpcjeCzęściFormularza): this {
    this.oryginał.attach(pole, plik, przełóż(nazwaLubOpcje, OPCJE_PLIKU) as string);
    return this;
  }
  limitCzasu(limit: number | OpcjeLimituCzasu): this {
    this.oryginał.timeout(przełóż(limit, OPCJE_LIMITU) as number);
    return this;
  }
  przekierowania(ile: number): this {
    this.oryginał.redirects(ile);
    return this;
  }

  // Pozostałe ustawienia superagenta, z tymi samymi argumentami.
  przerwij(...argumenty: Parameters<Test['abort']>): this {
    (this.oryginał as any).abort(...argumenty);
    return this;
  }
  buforuj(...argumenty: Parameters<Test['buffer']>): this {
    (this.oryginał as any).buffer(...argumenty);
    return this;
  }
  certyfikatUrzędu(...argumenty: Parameters<Test['ca']>): this {
    (this.oryginał as any).ca(...argumenty);
    return this;
  }
  certyfikat(...argumenty: Parameters<Test['cert']>): this {
    (this.oryginał as any).cert(...argumenty);
    return this;
  }
  kluczPrywatny(...argumenty: Parameters<Test['key']>): this {
    (this.oryginał as any).key(...argumenty);
    return this;
  }
  wyczyśćLimitCzasu(...argumenty: Parameters<Test['clearTimeout']>): this {
    (this.oryginał as any).clearTimeout(...argumenty);
    return this;
  }
  połączZ(...argumenty: Parameters<Test['connect']>): this {
    (this.oryginał as any).connect(...argumenty);
    return this;
  }
  bezWeryfikacjiTls(...argumenty: Parameters<Test['disableTLSCerts']>): this {
    (this.oryginał as any).disableTLSCerts(...argumenty);
    return this;
  }
  maksymalnyRozmiarOdpowiedzi(...argumenty: Parameters<Test['maxResponseSize']>): this {
    (this.oryginał as any).maxResponseSize(...argumenty);
    return this;
  }
  uznajZaPoprawne(...argumenty: Parameters<Test['ok']>): this {
    (this.oryginał as any).ok(...argumenty);
    return this;
  }
  parser(...argumenty: Parameters<Test['parse']>): this {
    (this.oryginał as any).parse(...argumenty);
    return this;
  }
  typOdpowiedzi(...argumenty: Parameters<Test['responseType']>): this {
    (this.oryginał as any).responseType(...argumenty);
    return this;
  }
  ponawiaj(...argumenty: Parameters<Test['retry']>): this {
    (this.oryginał as any).retry(...argumenty);
    return this;
  }
  serializator(...argumenty: Parameters<Test['serialize']>): this {
    (this.oryginał as any).serialize(...argumenty);
    return this;
  }
  sortujZapytanie(...argumenty: Parameters<Test['sortQuery']>): this {
    (this.oryginał as any).sortQuery(...argumenty);
    return this;
  }
  ufajLocalhost(...argumenty: Parameters<Test['trustLocalhost']>): this {
    (this.oryginał as any).trustLocalhost(...argumenty);
    return this;
  }
  pomińNagłówek(...argumenty: Parameters<Test['unset']>): this {
    (this.oryginał as any).unset(...argumenty);
    return this;
  }
  użyj(...argumenty: Parameters<Test['use']>): this {
    (this.oryginał as any).use(...argumenty);
    return this;
  }
  zDanymiUwierzytelniającymi(...argumenty: Parameters<Test['withCredentials']>): this {
    (this.oryginał as any).withCredentials(...argumenty);
    return this;
  }
  zapisz(...argumenty: Parameters<Test['write']>): this {
    (this.oryginał as any).write(...argumenty);
    return this;
  }
  rozwiązywanieNazw(...argumenty: Parameters<Test['lookup']>): this {
    (this.oryginał as any).lookup(...argumenty);
    return this;
  }

  pobierzNagłówek(nazwa: string): string | undefined {
    return (this.oryginał as any).getHeader(nazwa);
  }
  /** Wysyła i oddaje surową odpowiedź (także z polskimi polami) przez wywołanie zwrotne. */
  zakończ(wywołanie?: (błąd: any, odpowiedź: Response & Omit<Odpowiedź, 'oryginał' | 'nagłówek' | 'status' | 'nagłówki'> & { readonly nagłówki: Response['headers'] }) => void): void {
    this.oryginał.end(wywołanie && ((błąd: any, res: Response) => wywołanie(błąd, spolszcz(res, POLA_SUROWEJ) as never)));
  }
  /** `toJSON` żądania pod supertestem, z polskimi polami `metoda`, `adres`, `dane`, `nagłówki`. */
  podsumowanie(): PodsumowanieŻądania {
    const zapis = (this.oryginał as any).toJSON();
    return spolszcz(zapis, { metoda: 'method', adres: 'url', dane: 'data', nagłówki: 'headers' }) as PodsumowanieŻądania;
  }
  get metoda(): string {
    return (this.oryginał as any).method;
  }
  get adres(): string {
    return (this.oryginał as any).url;
  }
  get ciasteczka(): string {
    return (this.oryginał as any).cookies;
  }
  /** Pole `app`: serwer, do którego trafia żądanie. */
  get aplikacja(): Aplikacja {
    return (this.oryginał as any).app;
  }
  /** Pole `req`: `http.ClientRequest`, dostępne po wysłaniu. */
  get żądanie(): ClientRequest | undefined {
    return (this.oryginał as any).req;
  }
  /** Pole `res`: surowa odpowiedź, dostępna po jej otrzymaniu. */
  get odpowiedź(): IncomingMessage | undefined {
    return (this.oryginał as any).res;
  }

  // Te nazwy brzmią tak samo po polsku.
  agent(...argumenty: Parameters<Test['agent']>): this {
    (this.oryginał as any).agent(...argumenty);
    return this;
  }
  http2(włączone?: boolean): this {
    (this.oryginał as any).http2(włączone);
    return this;
  }
  pfx(certyfikat: Certyfikat): this {
    (this.oryginał as any).pfx(przełóż(certyfikat, OPCJE_PFX));
    return this;
  }
  adresSerwera(...argumenty: Parameters<Test['serverAddress']>): string {
    return this.oryginał.serverAddress(...argumenty);
  }

  sprawdźStatus(status: number): this {
    this.oryginał.expect(status);
    return this;
  }
  sprawdźNagłówek(nazwa: string, wartość: string | RegExp): this {
    this.oryginał.expect(nazwa, wartość as string);
    return this;
  }
  /** Dokładna treść: napis lub RegExp porównywany jest z tekstem, obiekt ze sparsowaną treścią. */
  sprawdźTreść(treść: string | RegExp | object): this {
    this.oryginał.expect(treść as string);
    return this;
  }
  /** Dowolna własna asercja; rzuć błąd, żeby nie przeszła. */
  sprawdź(warunek: (odpowiedź: Odpowiedź) => void): this {
    this.oryginał.expect((res: Response) => warunek(odpowiedź(res)));
    return this;
  }

  then<A = Odpowiedź, B = never>(
    sukces?: ((odpowiedź: Odpowiedź) => A | PromiseLike<A>) | null,
    porażka?: ((błąd: any) => B | PromiseLike<B>) | null,
  ): Promise<A | B> {
    const wynik = new Promise<Odpowiedź>((resolve, reject) => {
      this.oryginał.then(
        (res) => resolve(odpowiedź(res)),
        (błąd) => {
          spolszczBłąd(błąd);
          reject(błąd);
        },
      );
    });
    return wynik.then(sukces, porażka);
  }
}

/** Czasowniki HTTP: polska nazwa → metoda supertest. */
const CZASOWNIKI = {
  pobierz: 'get',
  dodaj: 'post',
  zastąp: 'put',
  popraw: 'patch',
  skasuj: 'delete',
  sprawdźNagłówki: 'head',
  opcje: 'options',
  ustawUprawnienia: 'acl',
  dowiąż: 'bind',
  pobierzWersję: 'checkout',
  połączHttp: 'connect',
  kopiuj: 'copy',
  powiąż: 'link',
  zablokuj: 'lock',
  wyszukajUsługi: 'm-search',
  scal: 'merge',
  utwórzAktywność: 'mkactivity',
  utwórzKalendarz: 'mkcalendar',
  utwórzKolekcję: 'mkcol',
  przenieśZasób: 'move',
  powiadom: 'notify',
  pobierzWłaściwości: 'propfind',
  poprawWłaściwości: 'proppatch',
  wyczyśćPamięć: 'purge',
  przewiąż: 'rebind',
  raportuj: 'report',
  wyszukaj: 'search',
  pobierzŹródło: 'source',
  subskrybuj: 'subscribe',
  śledź: 'trace',
  cofnijDowiązanie: 'unbind',
  odwiąż: 'unlink',
  odblokuj: 'unlock',
  odsubskrybuj: 'unsubscribe',
} as const;

/**
 * Metody HTTP pod polskimi nazwami: `pobierz` (GET), `dodaj` (POST), `zastąp` (PUT), `popraw` (PATCH),
 * `skasuj` (DELETE, także `del`), `sprawdźNagłówki` (HEAD), `opcje` (OPTIONS) i pozostałe z {@link CZASOWNIKI}.
 * @tłumaczy del
 */
export type Klient = Record<keyof typeof CZASOWNIKI, (adres: string) => Zapytanie>;

/** Klient, który zachowuje ciasteczka, z resztą ustawień agenta superagenta. */
export interface Sesja extends Klient {
  /** `agent.on`: obsługa zdarzenia każdego kolejnego żądania. */
  na(zdarzenie: string, obsługa: (...argumenty: any[]) => void): this;
  /** `agent.once` */
  raz(zdarzenie: string, obsługa: (...argumenty: any[]) => void): this;
  /** `agent.jar`: magazyn ciasteczek (`cookiejar`). */
  readonly magazynCiasteczek: any;
}

type Metody = Record<(typeof CZASOWNIKI)[keyof typeof CZASOWNIKI], (adres: string) => Test>;

function klient(cel: Metody): Klient {
  return Object.fromEntries(
    Object.entries(CZASOWNIKI).map(([polska, angielska]) => [polska, (adres: string) => new Zapytanie(cel[angielska](adres))]),
  ) as Klient;
}

/** `aplikacja` to aplikacja Express, http.Server, funkcja obsługi żądań albo bazowy adres URL. */
export function żądanie(aplikacja: Aplikacja): Klient {
  return klient(supertest(aplikacja) as unknown as Metody);
}

/** Jak {@link żądanie}, ale zachowuje ciasteczka między żądaniami. @tłumaczy on once jar */
export function sesja(aplikacja: Aplikacja): Sesja {
  const agent = supertest.agent(aplikacja) as any;
  const wynik = klient(agent) as Sesja;
  Object.defineProperties(wynik, {
    na: { value: (zdarzenie: string, obsługa: (...a: any[]) => void) => (agent.on(zdarzenie, obsługa), wynik) },
    raz: { value: (zdarzenie: string, obsługa: (...a: any[]) => void) => (agent.once(zdarzenie, obsługa), wynik) },
    magazynCiasteczek: { get: () => agent.jar },
  });
  return wynik;
}
export type * from './typy-pl.js';

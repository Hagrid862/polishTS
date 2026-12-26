/** Supertest z polskim łańcuchem żądań. Pod spodem zwykłe żądanie supertest. */
import type { ClientRequest, IncomingMessage } from 'node:http';
import { fileURLToPath } from 'node:url';
import supertest, { type Response, type Test } from 'supertest';

export interface Odpowiedź {
  status: number;
  /** res.body */
  treść: any;
  /** res.text */
  tekst: string;
  nagłówki: Record<string, string>;
  nagłówek(nazwa: string): string | undefined;
  oryginał: Response;
}

export type Aplikacja = Parameters<typeof supertest>[0];

const SAM = fileURLToPath(new URL('.', import.meta.url));

function odpowiedź(res: Response): Odpowiedź {
  return {
    status: res.status,
    treść: res.body,
    tekst: res.text,
    nagłówki: res.headers as Record<string, string>,
    nagłówek: (nazwa) => res.headers[nazwa.toLowerCase()],
    oryginał: res,
  };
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
  logowanie(użytkownik: string, hasło: string): this {
    this.oryginał.auth(użytkownik, hasło);
    return this;
  }
  /** Pole formularza multipart. */
  pole(nazwa: string, wartość: string): this {
    this.oryginał.field(nazwa, wartość);
    return this;
  }
  /** Plik w formularzu multipart: ścieżka albo Buffer. */
  plik(pole: string, plik: string | Buffer, nazwaPliku?: string): this {
    this.oryginał.attach(pole, plik, nazwaPliku);
    return this;
  }
  limitCzasu(milisekundy: number): this {
    this.oryginał.timeout(milisekundy);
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
  /** Wysyła i oddaje surową odpowiedź przez wywołanie zwrotne. */
  zakończ(wywołanie?: (błąd: any, odpowiedź: Response) => void): void {
    this.oryginał.end(wywołanie);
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
  pfx(...argumenty: Parameters<Test['pfx']>): this {
    (this.oryginał as any).pfx(...argumenty);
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

export interface Klient {
  /** GET */
  pobierz(adres: string): Zapytanie;
  /** POST */
  dodaj(adres: string): Zapytanie;
  /** PUT */
  zastąp(adres: string): Zapytanie;
  /** PATCH */
  popraw(adres: string): Zapytanie;
  /** DELETE */
  skasuj(adres: string): Zapytanie;
  /** HEAD */
  sprawdźNagłówki(adres: string): Zapytanie;
  /** OPTIONS */
  opcje(adres: string): Zapytanie;
}

type Metody = Record<'get' | 'post' | 'put' | 'patch' | 'delete' | 'head' | 'options', (adres: string) => Test>;

function klient(cel: Metody): Klient {
  return {
    pobierz: (adres) => new Zapytanie(cel.get(adres)),
    dodaj: (adres) => new Zapytanie(cel.post(adres)),
    zastąp: (adres) => new Zapytanie(cel.put(adres)),
    popraw: (adres) => new Zapytanie(cel.patch(adres)),
    skasuj: (adres) => new Zapytanie(cel.delete(adres)),
    sprawdźNagłówki: (adres) => new Zapytanie(cel.head(adres)),
    opcje: (adres) => new Zapytanie(cel.options(adres)),
  };
}

/** `aplikacja` to aplikacja Express, http.Server, funkcja obsługi żądań albo bazowy adres URL. */
export function żądanie(aplikacja: Aplikacja): Klient {
  return klient(supertest(aplikacja) as unknown as Metody);
}

/** Jak {@link żądanie}, ale zachowuje ciasteczka między żądaniami. */
export function sesja(aplikacja: Aplikacja): Klient {
  return klient(supertest.agent(aplikacja) as unknown as Metody);
}
export type * from './typy-pl.js';

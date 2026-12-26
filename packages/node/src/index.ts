/** Polskie nazwy codziennie używanych części Node.js. */
import * as fs from 'node:fs/promises';
import { przetłumaczBłąd, przetłumaczKomunikat } from '@polishts/core';
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import * as path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

export { przetłumaczBłąd, przetłumaczKomunikat };

export const pliki = {
  czytaj: (plik: string): Promise<string> => fs.readFile(plik, 'utf8'),
  czytajJson: async <T = unknown>(plik: string): Promise<T> => JSON.parse(await fs.readFile(plik, 'utf8')) as T,
  zapisz: (plik: string, treść: string | Uint8Array): Promise<void> => fs.writeFile(plik, treść),
  zapiszJson: (plik: string, dane: unknown): Promise<void> => fs.writeFile(plik, `${JSON.stringify(dane, null, 2)}\n`),
  dopisz: (plik: string, treść: string): Promise<void> => fs.appendFile(plik, treść),
  istnieje: (plik: string): Promise<boolean> => fs.access(plik).then(() => true, () => false),
  utwórzKatalog: async (katalog: string): Promise<void> => {
    await fs.mkdir(katalog, { recursive: true });
  },
  lista: (katalog: string): Promise<string[]> => fs.readdir(katalog),
  kopiuj: (skąd: string, dokąd: string): Promise<void> => fs.cp(skąd, dokąd, { recursive: true }),
  przenieś: (skąd: string, dokąd: string): Promise<void> => fs.rename(skąd, dokąd),
  usuń: (cel: string): Promise<void> => fs.rm(cel, { recursive: true, force: true }),
};

export const ścieżki = {
  połącz: path.join,
  rozwiąż: path.resolve,
  katalog: path.dirname,
  nazwa: path.basename,
  rozszerzenie: path.extname,
  względna: path.relative,
};

export const konsola = {
  wypisz: (...dane: unknown[]): void => console.log(...dane),
  błąd: (...dane: unknown[]): void => console.error(...dane),
  ostrzeż: (...dane: unknown[]): void => console.warn(...dane),
  tabela: (dane: unknown): void => console.table(dane),
};

export const proces = {
  argumenty: (): string[] => process.argv.slice(2),
  zmienna: (nazwa: string, domyślna?: string): string | undefined => process.env[nazwa] ?? domyślna,
  katalogRoboczy: (): string => process.cwd(),
  zakończ: (kod = 0): never => process.exit(kod),
};

export const śpij = (milisekundy: number): Promise<void> => delay(milisekundy);

export interface Żądanie {
  metoda: string;
  adres: URL;
  nagłówki: IncomingMessage['headers'];
  tekst(): Promise<string>;
  json<T = unknown>(): Promise<T>;
  oryginał: IncomingMessage;
}

export interface Odpowiedź {
  status(kod: number): Odpowiedź;
  nagłówek(nazwa: string, wartość: string): Odpowiedź;
  tekst(treść: string): void;
  html(treść: string): void;
  json(dane: unknown): void;
  oryginał: ServerResponse;
}

export type Obsługa = (żądanie: Żądanie, odpowiedź: Odpowiedź) => void | Promise<void>;

/** Bez tego ścieżka zaczynająca się od `//` byłaby odczytana jako nazwa hosta. */
function adresŻądania(url: string): URL {
  return url.startsWith('/') ? new URL(`http://localhost${url}`) : new URL(url, 'http://localhost');
}

function żądanie(oryginał: IncomingMessage, limit: number): Żądanie {
  let treść: Promise<string> | undefined;
  const tekst = (): Promise<string> => treść ??= (async () => {
    const części: Buffer[] = [];
    let rozmiar = 0;
    for await (const część of oryginał) {
      rozmiar += (część as Buffer).length;
      if (rozmiar > limit) throw Object.assign(new Error('Treść żądania jest za duża'), { status: 413 });
      części.push(część as Buffer);
    }
    return Buffer.concat(części).toString('utf8');
  })();
  return {
    metoda: oryginał.method ?? 'GET',
    adres: adresŻądania(oryginał.url ?? '/'),
    nagłówki: oryginał.headers,
    tekst,
    json: async <T>() => {
      try {
        return JSON.parse(await tekst()) as T;
      } catch (błąd) {
        throw Object.assign(błąd as Error, { status: (błąd as { status?: number }).status ?? 400 });
      }
    },
    oryginał,
  };
}

function odpowiedź(oryginał: ServerResponse): Odpowiedź {
  const wyślij = (typ: string, treść: string): void => {
    if (!oryginał.hasHeader('content-type')) oryginał.setHeader('content-type', `${typ}; charset=utf-8`);
    oryginał.end(treść);
  };
  const api: Odpowiedź = {
    status: (kod) => ((oryginał.statusCode = kod), api),
    nagłówek: (nazwa, wartość) => (oryginał.setHeader(nazwa, wartość), api),
    tekst: (treść) => wyślij('text/plain', treść),
    html: (treść) => wyślij('text/html', treść),
    json: (dane) => wyślij('application/json', JSON.stringify(dane)),
    oryginał,
  };
  return api;
}

/** Serwer Node.js z polskimi nazwami uruchamiania i zamykania. */
export type Serwer = Server & { nasłuchuj: Server['listen']; zamknij: Server['close'] };

/** Mały serwer HTTP. Błąd rzucony w obsłudze staje się odpowiedzią, zamiast wywracać proces. */
export function utwórzSerwer(obsługa: Obsługa, opcje: { limitTreści?: number } = {}): Serwer {
  const serwer = createServer((przychodzące, wychodzące) => {
    Promise.resolve()
      .then(() => obsługa(żądanie(przychodzące, opcje.limitTreści ?? 1_000_000), odpowiedź(wychodzące)))
      .catch((błąd: { status?: number }) => {
        console.error(przetłumaczBłąd(błąd));
        if (wychodzące.headersSent) return wychodzące.destroy();
        wychodzące.statusCode = błąd.status ?? 500;
        wychodzące.end();
      });
  });
  return Object.assign(serwer, { nasłuchuj: serwer.listen.bind(serwer), zamknij: serwer.close.bind(serwer) });
}

/** Express with Polish method names. Everything underneath stays ordinary Express. */
import express, { type Express, type NextFunction, type Request, type Response, type Router } from 'express';

export interface Żądanie extends Request {
  readonly parametry: Record<string, string>;
  readonly zapytanie: Request['query'];
  readonly treść: any;
  readonly metoda: string;
  readonly ścieżka: string;
  nagłówek(nazwa: string): string | undefined;
}

export interface Odpowiedź extends Response {
  wyślij(treść?: unknown): this;
  przekieruj(adres: string, kod?: number): void;
  zakończ(): this;
  ustawNagłówek(nazwa: string, wartość: string): this;
}

export type Dalej = NextFunction;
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

export type Aplikacja = Express & MetodyPolskie & { nasłuchuj: Express['listen'] };
export type Trasownik = Router & MetodyPolskie;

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

function pola(cel: object, gettery: Record<string, (this: any) => unknown>): void {
  for (const [nazwa, get] of Object.entries(gettery)) Object.defineProperty(cel, nazwa, { get, configurable: true });
}

export function utwórzAplikację(): Aplikacja {
  const aplikacja = express();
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
  const polska = spolszcz(aplikacja) as unknown as Aplikacja;
  polska.nasłuchuj = aplikacja.listen.bind(aplikacja);
  return polska;
}

export function utwórzTrasownik(opcje?: express.RouterOptions): Trasownik {
  return spolszcz(express.Router(opcje));
}

export const parsujJson: (opcje?: Parameters<typeof express.json>[0]) => express.RequestHandler = express.json;
export const parsujFormularz: (opcje?: Parameters<typeof express.urlencoded>[0]) => express.RequestHandler = express.urlencoded;
export const statyczne: (katalog: string, opcje?: Parameters<typeof express.static>[1]) => express.RequestHandler = express.static;

/** Polskie pomocniki dla tras App Routera i komponentów serwerowych. */
import { notFound, permanentRedirect, redirect } from 'next/navigation';
import { NextRequest, NextResponse, URLPattern, userAgent, userAgentFromString } from 'next/server';
import { przełóż, spolszcz, zKluczami, type ZPolami } from '@polishts/klucze';
import './pola.js';

export type { AdresNext, CiasteczkaOdpowiedzi, CiasteczkaŻądania } from './pola.js';

const INIT_ŻĄDANIA = {
  klucze: { dupleks: 'duplex', konfiguracjaNext: 'nextConfig', sygnał: 'signal' },
  wewnątrz: { nextConfig: { klucze: { ścieżkaBazowa: 'basePath', ukośnikNaKońcu: 'trailingSlash' } } },
};

type InitNext = NonNullable<ConstructorParameters<typeof NextRequest>[1]>;

/** Drugi argument `nowy ŻądanieNext(adres, init)`, także z polskimi kluczami. */
export type InitŻądaniaNext = InitNext & {
  dupleks?: InitNext['duplex'];
  sygnał?: AbortSignal;
  konfiguracjaNext?: NonNullable<InitNext['nextConfig']> & { ścieżkaBazowa?: string; ukośnikNaKońcu?: boolean };
};

/** @tłumaczy NextRequest */
/** `NextRequest`; polskie pola (`adresNext`, `ciasteczka`) mają wszystkie żądania Next. */
export const ŻądanieNext = zKluczami(NextRequest, { argumenty: [undefined, INIT_ŻĄDANIA] }) as unknown as {
  new (wejście: URL | RequestInfo, init?: InitŻądaniaNext): NextRequest;
  prototype: NextRequest;
};
export type ŻądanieNext = NextRequest;

const POLA_AGENTA = {
  klucze: {
    czyBot: 'isBot',
    agent: 'ua',
    przeglądarka: 'browser',
    urządzenie: 'device',
    silnik: 'engine',
    system: 'os',
    procesor: 'cpu',
  },
  wewnątrz: {
    browser: { klucze: { nazwa: 'name', wersja: 'version', wersjaGłówna: 'major' } },
    device: { klucze: { rodzaj: 'type', producent: 'vendor' } },
    engine: { klucze: { nazwa: 'name', wersja: 'version' } },
    os: { klucze: { nazwa: 'name', wersja: 'version' } },
    cpu: { klucze: { architektura: 'architecture' } },
  },
} as const;

type Agent = ReturnType<typeof userAgent>;
type NazwaIWersja = { readonly nazwa?: string; readonly wersja?: string };

/** Wynik `userAgent` z polskimi nazwami pól. */
export type AgentUżytkownika = Agent & {
  readonly czyBot: boolean;
  readonly agent: string;
  readonly przeglądarka: Agent['browser'] & NazwaIWersja & { readonly wersjaGłówna?: string };
  readonly urządzenie: Agent['device'] & { readonly rodzaj?: string; readonly producent?: string };
  readonly silnik: Agent['engine'] & NazwaIWersja;
  readonly system: Agent['os'] & NazwaIWersja;
  readonly procesor: Agent['cpu'] & { readonly architektura?: string };
};

/** @tłumaczy userAgent */
/** `userAgent` z `next/server`. */
export const agentUżytkownika = (żądanie: Parameters<typeof userAgent>[0]): AgentUżytkownika =>
  spolszcz(userAgent(żądanie), POLA_AGENTA) as AgentUżytkownika;
/** @tłumaczy userAgentFromString */
/** `userAgentFromString` z `next/server`. */
export const agentUżytkownikaZCiągu = (ciąg: string | undefined): AgentUżytkownika =>
  spolszcz(userAgentFromString(ciąg), POLA_AGENTA) as AgentUżytkownika;

const CZĘŚCI_WZORCA = {
  protokół: 'protocol',
  użytkownik: 'username',
  hasło: 'password',
  nazwaHosta: 'hostname',
  ścieżka: 'pathname',
  zapytanie: 'search',
  fragment: 'hash',
} as const;
/** To samo co `CZĘŚCI_WZORCA` i jeszcze `adresBazowy`, który jest tylko w argumentach. */
const OPIS_WZORCA = {
  protokół: 'protocol',
  użytkownik: 'username',
  hasło: 'password',
  nazwaHosta: 'hostname',
  ścieżka: 'pathname',
  zapytanie: 'search',
  fragment: 'hash',
  adresBazowy: 'baseURL',
} as const;
const METODY_WZORCA = { wykonaj: 'exec', testuj: 'test' } as const;

type Wzorzec = InstanceType<NonNullable<typeof URLPattern>>;

/** Części adresu do `WzorzecAdresu`, `wykonaj` i `testuj`. */
export type CzęściWzorca = { [N in keyof typeof OPIS_WZORCA]?: string };
type WejścieWzorca = Parameters<Wzorzec['exec']>[0] | CzęściWzorca;
type WynikWzorca = NonNullable<ReturnType<Wzorzec['exec']>>;

/** `URLPattern` z polskimi nazwami. */
export type WzorzecAdresu = Wzorzec &
  { readonly [N in keyof typeof CZĘŚCI_WZORCA]: string } & {
    wykonaj(wejście?: WejścieWzorca, adresBazowy?: string): (WynikWzorca & { [N in keyof typeof CZĘŚCI_WZORCA]: WynikWzorca['pathname'] }) | null;
    testuj(wejście?: WejścieWzorca, adresBazowy?: string): boolean;
  };

if (URLPattern) {
  const prototyp = URLPattern.prototype;
  spolszcz(prototyp, CZĘŚCI_WZORCA);
  for (const [polska, angielska] of Object.entries(METODY_WZORCA)) {
    if (polska in prototyp) continue;
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      enumerable: false,
      writable: true,
      value(this: Record<string, (...argumenty: unknown[]) => unknown>, ...argumenty: unknown[]) {
        const wynik = this[angielska]!(...argumenty.map((a) => przełóż(a, OPIS_WZORCA)));
        return typeof wynik === 'object' ? spolszcz(wynik, CZĘŚCI_WZORCA) : wynik;
      },
    });
  }
}

/** @tłumaczy URLPattern */
/** `URLPattern` z `next/server`; `undefined`, gdy środowisko go nie ma. */
export const WzorzecAdresu = (URLPattern && zKluczami(URLPattern, { argumenty: [OPIS_WZORCA] })) as unknown as
  | {
      new (wejście?: WejścieWzorca, adresBazowy?: string): WzorzecAdresu;
      new (wejście: WejścieWzorca, opcje: { ignoreCase?: boolean }): WzorzecAdresu;
      prototype: WzorzecAdresu;
    }
  | undefined;

export interface OpcjeOdpowiedzi {
  status?: number;
  nagłówki?: HeadersInit;
}

const init = ({ status, nagłówki }: OpcjeOdpowiedzi): ResponseInit => ({
  ...(status !== undefined ? { status } : {}),
  ...(nagłówki !== undefined ? { headers: nagłówki } : {}),
});

export function odpowiedźJson<T>(dane: T, opcje: OpcjeOdpowiedzi = {}): NextResponse<T> {
  return NextResponse.json(dane, init(opcje));
}

export function odpowiedźTekst(treść: string, opcje: OpcjeOdpowiedzi = {}): NextResponse {
  return new NextResponse(treść, init(opcje));
}

export function pustaOdpowiedź(status = 204): NextResponse {
  return new NextResponse(null, { status });
}

/** Parametry adresu żądania (query string): `zapytanie(żądanie).get("strona")`. */
export function zapytanie(żądanie: Request): URLSearchParams {
  return new URL(żądanie.url).searchParams;
}

export function treśćJson<T = unknown>(żądanie: Request): Promise<T> {
  return żądanie.json() as Promise<T>;
}

/** Przekierowanie tymczasowe (307). Nigdy nie wraca, więc nie wywołuj go wewnątrz `spróbuj`. */
export function przekieruj(adres: string): never {
  redirect(adres);
}

/** Przekierowanie stałe (308). */
export function przekierujNaStałe(adres: string): never {
  permanentRedirect(adres);
}

/** Renderuje najbliższą stronę „nie znaleziono” (404). */
export function nieZnaleziono(): never {
  notFound();
}

export {
  ImageResponse as OdpowiedźObrazem,
  NextResponse as OdpowiedźNext,
  after as poOdpowiedzi,
  connection as połączenie,
} from 'next/server';
export type { NextFetchEvent as ZdarzeniePobieraniaNext } from 'next/server';

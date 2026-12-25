/** Polish helpers for App Router route handlers and server components. */
import { notFound, permanentRedirect, redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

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

/** Query string of a request: `zapytanie(żądanie).get("strona")`. */
export function zapytanie(żądanie: Request): URLSearchParams {
  return new URL(żądanie.url).searchParams;
}

export function treśćJson<T = unknown>(żądanie: Request): Promise<T> {
  return żądanie.json() as Promise<T>;
}

/** Temporary redirect (307). Never returns, so do not call it inside `spróbuj`. */
export function przekieruj(adres: string): never {
  redirect(adres);
}

/** Permanent redirect (308). */
export function przekierujNaStałe(adres: string): never {
  permanentRedirect(adres);
}

/** Renders the nearest not-found page (404). */
export function nieZnaleziono(): never {
  notFound();
}

export {
  ImageResponse as OdpowiedźObrazem,
  NextRequest as ŻądanieNext,
  NextResponse as OdpowiedźNext,
  URLPattern as WzorzecAdresu,
  after as poOdpowiedzi,
  connection as połączenie,
  userAgent as agentUżytkownika,
  userAgentFromString as agentUżytkownikaZCiągu,
} from 'next/server';
export type { NextFetchEvent as ZdarzeniePobieraniaNext } from 'next/server';

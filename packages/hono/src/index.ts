/** Hono z polskimi nazwami. Pod spodem zwykłe Hono: te same typy, middleware i `fetch`. */
import { Hono, type Context, type Env, type ExecutionContext, type Input, type Schema } from 'hono';
import { HonoBase } from 'hono/hono-base';
import { HonoRequest } from 'hono/request';
import type { TypedResponse } from 'hono/types';
import type { BodyData } from 'hono/utils/body';
import type { ContentfulStatusCode, StatusCode } from 'hono/utils/http-status';
import type { HonoOptions } from 'hono/hono-base';
import type { JSONParsed } from 'hono/utils/types';
import { przełóż, spolszcz, zKluczami, type OpisFunkcji, type ZPolami, type ZPolskimi } from '@polishts/klucze';

/** Opcje odpowiedzi (`ResponseInit`) z polskimi kluczami. */
export interface OpcjeOdpowiedzi<S extends StatusCode = StatusCode> {
  nagłówki?: ConstructorParameters<typeof Headers>[0] | Record<string, string | string[]>;
  status?: S;
  headers?: ConstructorParameters<typeof Headers>[0] | Record<string, string | string[]>;
}

/** Opcje `ustawNagłówek`. */
export interface OpcjeNagłówka {
  /** `append`: dodaje kolejną wartość zamiast zastępować. */
  dopisz?: boolean;
  append?: boolean;
}

/** Opcje `parsujTreść`. */
export interface OpcjeParsowaniaTreści {
  /** `all`: wszystkie wartości pola o tej samej nazwie. */
  wszystkie?: boolean;
  /** `dot`: klucze z kropkami tworzą obiekty zagnieżdżone. */
  kropki?: boolean;
  all?: boolean;
  dot?: boolean;
}

/** Opcje `zamontuj`; jak w Hono, może to być też sama funkcja `obsługaOpcji`. */
export interface OpcjeMontowania {
  obsługaOpcji?: (kontekst: Context) => unknown;
  zastąpŻądanie?: ((żądanie: Request) => Request) | false;
}

type Dane = string | ArrayBuffer | ReadableStream | Uint8Array<ArrayBuffer>;

declare module 'hono/hono-base' {
  interface HonoBase<E extends Env = Env, S extends Schema = {}, BasePath extends string = '/', CurrentPath extends string = BasePath> {
    /** GET */
    pobierz: this['get'];
    /** POST */
    dodaj: this['post'];
    /** PUT */
    zastąp: this['put'];
    /** PATCH */
    popraw: this['patch'];
    /** DELETE */
    skasuj: this['delete'];
    wszystkie: this['all'];
    obsłuż: this['on'];
    użyj: this['use'];
    podłącz: this['route'];
    ścieżkaBazowa: this['basePath'];
    przyBłędzie: this['onError'];
    gdyNieZnaleziono: this['notFound'];
    /** Wykonuje żądanie bez serwera, np. w testach. */
    żądanie: this['request'];
    obsłużFetch: this['fetch'];
    odpal: this['fire'];
    pobierzŚcieżkę: this['getPath'];
    zamontuj: this['mount'] & ((ścieżka: string, obsługa: (żądanie: Request, ...reszta: any[]) => Response | Promise<Response>, opcje?: OpcjeMontowania) => Hono<E, S, BasePath>);
    opcjeHttp: this['options'];
    trasownik: this['router'];
    trasy: this['routes'];
  }
}

declare module 'hono' {
  interface Context<E extends Env = any, P extends string = any, I extends Input = {}> {
    readonly żądanie: this['req'];
    readonly środowisko: this['env'];
    readonly zmienne: this['var'];
    readonly błąd: this['error'];
    odpowiedź: this['res'];
    tekst: this['text'] & (<T extends string, Kod extends ContentfulStatusCode = ContentfulStatusCode>(tekst: T, opcje: OpcjeOdpowiedzi<Kod>) => Response & TypedResponse<T, Kod, 'text'>);
    treść: this['body'] & ((dane: Dane | null, opcje: OpcjeOdpowiedzi) => Response);
    przekieruj: this['redirect'];
    nieZnaleziono: this['notFound'];
    ustawKod: this['status'];
    ustawNagłówek: this['header'] & ((nazwa: string, wartość: string | undefined, opcje: OpcjeNagłówka) => void);
    ustaw: this['set'];
    pobierz: this['get'];
    renderuj: this['render'];
    zdarzenie: this['event'];
    /** `c.executionCtx` platformy, z polskimi nazwami (`poczekajAż`). */
    kontekstWykonania: ZPolami<ExecutionContext, typeof KONTEKST_WYKONANIA>;
    zakończone: this['finalized'];
    pobierzUkład: this['getLayout'];
    nowaOdpowiedź: this['newResponse'] & ((dane: Dane | null, opcje: OpcjeOdpowiedzi) => Response);
    /** `c.json` z polskimi kluczami opcji. */
    jakoJson: this['json'] & (<T extends {} | null | undefined, Kod extends ContentfulStatusCode = ContentfulStatusCode>(
      obiekt: T,
      opcje: OpcjeOdpowiedzi<Kod>,
    ) => Response & TypedResponse<JSONParsed<T>, Kod, 'json'>);
    /** `c.html` z polskimi kluczami opcji. */
    jakoHtml: this['html'] & (<T extends string | Promise<string>>(html: T, opcje: OpcjeOdpowiedzi<ContentfulStatusCode>) => T extends string ? Response : Promise<Response>);
    ustawUkład: this['setLayout'];
    ustawRenderowanie: this['setRenderer'];
  }
}

declare module 'hono/request' {
  interface HonoRequest<P extends string = '/', I extends Input['out'] = {}> {
    parametr: this['param'];
    zapytanie: this['query'];
    zapytania: this['queries'];
    nagłówek: this['header'];
    tekst: this['text'];
    parsujTreść: this['parseBody'] & (<T extends BodyData = BodyData>(opcje: OpcjeParsowaniaTreści) => Promise<T>);
    zwalidowane: this['valid'];
    readonly metoda: this['method'];
    readonly ścieżka: this['path'];
    readonly adres: this['url'];
    readonly surowe: this['raw'];
    dodajZwalidowaneDane: this['addValidatedData'];
    buforTablicy: this['arrayBuffer'];
    pamięćTreści: this['bodyCache'];
    bajty: this['bytes'];
    daneFormularza: this['formData'];
    dopasowaneTrasy: this['matchedRoutes'];
    indeksTrasy: this['routeIndex'];
    ścieżkaTrasy: this['routePath'];
  }
}

const APLIKACJA = {
  pobierz: 'get',
  dodaj: 'post',
  zastąp: 'put',
  popraw: 'patch',
  skasuj: 'delete',
  wszystkie: 'all',
  obsłuż: 'on',
  użyj: 'use',
  podłącz: 'route',
  ścieżkaBazowa: 'basePath',
  przyBłędzie: 'onError',
  gdyNieZnaleziono: 'notFound',
  żądanie: 'request',
  obsłużFetch: 'fetch',
  odpal: 'fire',
  pobierzŚcieżkę: 'getPath',
  zamontuj: 'mount',
  opcjeHttp: 'options',
  trasownik: 'router',
  trasy: 'routes',
} as const;

const KONTEKST = {
  żądanie: 'req',
  środowisko: 'env',
  zmienne: 'var',
  błąd: 'error',
  odpowiedź: 'res',
  tekst: 'text',
  treść: 'body',
  przekieruj: 'redirect',
  nieZnaleziono: 'notFound',
  ustawKod: 'status',
  ustawNagłówek: 'header',
  ustaw: 'set',
  pobierz: 'get',
  renderuj: 'render',
  zdarzenie: 'event',
  kontekstWykonania: 'executionCtx',
  zakończone: 'finalized',
  pobierzUkład: 'getLayout',
  nowaOdpowiedź: 'newResponse',
  jakoJson: 'json',
  jakoHtml: 'html',
  ustawUkład: 'setLayout',
  ustawRenderowanie: 'setRenderer',
} as const;

/** Obiekt platformy (`ExecutionContext`, `FetchEvent`) dostaje polskie nazwy przy odczycie z `c`. */
const KONTEKST_WYKONANIA = {
  poczekajAż: 'waitUntil',
  przepuśćPrzyWyjątku: 'passThroughOnException',
  właściwości: 'props',
  eksporty: 'exports',
} as const;

const ŻĄDANIE = {
  parametr: 'param',
  zapytanie: 'query',
  zapytania: 'queries',
  nagłówek: 'header',
  tekst: 'text',
  parsujTreść: 'parseBody',
  zwalidowane: 'valid',
  metoda: 'method',
  ścieżka: 'path',
  adres: 'url',
  surowe: 'raw',
  dodajZwalidowaneDane: 'addValidatedData',
  buforTablicy: 'arrayBuffer',
  pamięćTreści: 'bodyCache',
  bajty: 'bytes',
  daneFormularza: 'formData',
  dopasowaneTrasy: 'matchedRoutes',
  indeksTrasy: 'routeIndex',
  ścieżkaTrasy: 'routePath',
} as const;

const INIT = { nagłówki: 'headers' } as const;

/** Metody, których opcje można pisać po polsku: polska nazwa metody → opis argumentów. */
const OPCJE: Record<string, OpisFunkcji> = {
  tekst: { argumenty: [undefined, INIT] },
  treść: { argumenty: [undefined, INIT] },
  nowaOdpowiedź: { argumenty: [undefined, INIT] },
  jakoJson: { argumenty: [undefined, INIT] },
  jakoHtml: { argumenty: [undefined, INIT] },
  ustawNagłówek: { argumenty: [undefined, undefined, { dopisz: 'append' }] },
  parsujTreść: { argumenty: [{ wszystkie: 'all', kropki: 'dot' }] },
  zamontuj: { argumenty: [undefined, undefined, { obsługaOpcji: 'optionHandler', zastąpŻądanie: 'replaceRequest' }] },
};

/** Dodaje polskie gettery do prototypu; funkcje są wiązane z obiektem (Hono ma pola prywatne). */
function aliasy(klasa: { prototype: object }, tabela: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(klasa.prototype, polska, {
      configurable: true,
      get(this: any) {
        const wartość = this[angielska];
        if (angielska === 'executionCtx' || angielska === 'event') return spolszcz(wartość, KONTEKST_WYKONANIA);
        if (typeof wartość !== 'function') return wartość;
        const związana = wartość.bind(this) as (...argumenty: unknown[]) => unknown;
        return Object.hasOwn(OPCJE, polska) ? zKluczami(związana, OPCJE[polska]!) : związana;
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
}

/**
 * `hono` nie eksportuje klasy Context, więc bierzemy ją z próbnego żądania
 * (pojedynczą synchroniczną obsługę Hono wywołuje od razu).
 */
function klasaKontekstu(): { prototype: object } {
  let prototyp: object | undefined;
  void new Hono()
    .get('/', (c) => {
      prototyp = Object.getPrototypeOf(c);
      return c.body(null);
    })
    .request('/');
  if (!prototyp) throw new Error('@polishts/hono: nie udało się dodać polskich nazw do Context');
  return { prototype: prototyp };
}

aliasy(HonoBase, APLIKACJA);
aliasy(klasaKontekstu(), KONTEKST);
aliasy(HonoRequest, ŻĄDANIE);

/** Opcje `new Hono()` po polsku. */
const APLIKACJI = { ścisły: 'strict', trasownik: 'router', pobierzŚcieżkę: 'getPath' } as const;

export type OpcjeAplikacji<E extends Env = Env> = ZPolskimi<HonoOptions<E>, typeof APLIKACJI>;

/** `new Hono<E>()` z polskimi nazwami. */
export function utwórzAplikację<E extends Env = Env, S extends Schema = {}, BasePath extends string = '/'>(
  opcje?: OpcjeAplikacji<E>,
): Hono<E, S, BasePath> {
  const aplikacja = new Hono<E, S, BasePath>(przełóż(opcje, APLIKACJI));
  // Domyślne 404 po polsku; `gdyNieZnaleziono` je zastępuje.
  aplikacja.notFound((c) => c.text('404 Nie znaleziono', 404));
  return aplikacja;
}

export type Aplikacja<E extends Env = Env, S extends Schema = {}, BasePath extends string = '/'> = Hono<E, S, BasePath>;
export type Kontekst<E extends Env = any, P extends string = any, I extends Input = {}> = Context<E, P, I>;
export type { Next as Dalej, Handler as Obsługa, MiddlewareHandler as ObsługaPośrednia, Env as Środowisko } from 'hono';
export { HTTPException as WyjątekHttp } from 'hono/http-exception';
export type * from './typy-pl.js';

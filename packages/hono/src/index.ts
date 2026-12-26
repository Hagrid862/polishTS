/** Hono z polskimi nazwami. Pod spodem zwykłe Hono: te same typy, middleware i `fetch`. */
import { Hono, type Context, type Env, type Input, type Schema } from 'hono';
import { HonoBase } from 'hono/hono-base';
import { HonoRequest } from 'hono/request';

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
    zamontuj: this['mount'];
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
    tekst: this['text'];
    treść: this['body'];
    przekieruj: this['redirect'];
    nieZnaleziono: this['notFound'];
    ustawKod: this['status'];
    ustawNagłówek: this['header'];
    ustaw: this['set'];
    pobierz: this['get'];
    renderuj: this['render'];
    zdarzenie: this['event'];
    kontekstWykonania: this['executionCtx'];
    zakończone: this['finalized'];
    pobierzUkład: this['getLayout'];
    nowaOdpowiedź: this['newResponse'];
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
    parsujTreść: this['parseBody'];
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
  ustawUkład: 'setLayout',
  ustawRenderowanie: 'setRenderer',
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

/** Dodaje polskie gettery do prototypu; funkcje są wiązane z obiektem (Hono ma pola prywatne). */
function aliasy(klasa: { prototype: object }, tabela: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(klasa.prototype, polska, {
      configurable: true,
      get(this: any) {
        const wartość = this[angielska];
        return typeof wartość === 'function' ? wartość.bind(this) : wartość;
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

/** `new Hono<E>()` z polskimi nazwami. */
export function utwórzAplikację<E extends Env = Env, S extends Schema = {}, BasePath extends string = '/'>(
  opcje?: ConstructorParameters<typeof Hono<E, S, BasePath>>[0],
): Hono<E, S, BasePath> {
  const aplikacja = new Hono<E, S, BasePath>(opcje);
  // Domyślne 404 po polsku; `gdyNieZnaleziono` je zastępuje.
  aplikacja.notFound((c) => c.text('404 Nie znaleziono', 404));
  return aplikacja;
}

export type Aplikacja<E extends Env = Env, S extends Schema = {}, BasePath extends string = '/'> = Hono<E, S, BasePath>;
export type Kontekst<E extends Env = any, P extends string = any, I extends Input = {}> = Context<E, P, I>;
export type { Next as Dalej, Handler as Obsługa, MiddlewareHandler as ObsługaPośrednia, Env as Środowisko } from 'hono';
export { HTTPException as WyjątekHttp } from 'hono/http-exception';
export type * from './typy-pl.js';

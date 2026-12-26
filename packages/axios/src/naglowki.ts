/** Polskie nazwy metod `AxiosHeaders` (nagłówki żądania i odpowiedzi) oraz opcji `toFormData`. */
import { AxiosHeaders, toFormData, type FormSerializerOptions, type GenericFormData, type ParamsSerializerOptions } from 'axios';
import { zKluczami, type ZPolskimi } from '@polishts/klucze';

declare module 'axios' {
  interface AxiosHeaders {
    ustaw: this['set'];
    pobierz: this['get'];
    ma: this['has'];
    skasuj: this['delete'];
    wyczyść: this['clear'];
    normalizuj: this['normalize'];
    sklej: this['concat'];
    ustawTypTreści: this['setContentType'];
    pobierzTypTreści: this['getContentType'];
    maTypTreści: this['hasContentType'];
    ustawDługośćTreści: this['setContentLength'];
    pobierzDługośćTreści: this['getContentLength'];
    maDługośćTreści: this['hasContentLength'];
    ustawKodowanieTreści: this['setContentEncoding'];
    pobierzKodowanieTreści: this['getContentEncoding'];
    maKodowanieTreści: this['hasContentEncoding'];
    ustawAkceptowaneTypy: this['setAccept'];
    pobierzAkceptowaneTypy: this['getAccept'];
    maAkceptowaneTypy: this['hasAccept'];
    ustawAkceptowaneKodowania: this['setAcceptEncoding'];
    pobierzAkceptowaneKodowania: this['getAcceptEncoding'];
    maAkceptowaneKodowania: this['hasAcceptEncoding'];
    ustawAgentaUżytkownika: this['setUserAgent'];
    pobierzAgentaUżytkownika: this['getUserAgent'];
    maAgentaUżytkownika: this['hasUserAgent'];
    ustawUwierzytelnienie: this['setAuthorization'];
    pobierzUwierzytelnienie: this['getAuthorization'];
    maUwierzytelnienie: this['hasAuthorization'];
    pobierzUstawianeCiasteczka: this['getSetCookie'];
  }
}

const METODY = {
  ustaw: 'set',
  pobierz: 'get',
  ma: 'has',
  skasuj: 'delete',
  wyczyść: 'clear',
  normalizuj: 'normalize',
  sklej: 'concat',
  ustawTypTreści: 'setContentType',
  pobierzTypTreści: 'getContentType',
  maTypTreści: 'hasContentType',
  ustawDługośćTreści: 'setContentLength',
  pobierzDługośćTreści: 'getContentLength',
  maDługośćTreści: 'hasContentLength',
  ustawKodowanieTreści: 'setContentEncoding',
  pobierzKodowanieTreści: 'getContentEncoding',
  maKodowanieTreści: 'hasContentEncoding',
  ustawAkceptowaneTypy: 'setAccept',
  pobierzAkceptowaneTypy: 'getAccept',
  maAkceptowaneTypy: 'hasAccept',
  ustawAkceptowaneKodowania: 'setAcceptEncoding',
  pobierzAkceptowaneKodowania: 'getAcceptEncoding',
  maAkceptowaneKodowania: 'hasAcceptEncoding',
  ustawAgentaUżytkownika: 'setUserAgent',
  pobierzAgentaUżytkownika: 'getUserAgent',
  maAgentaUżytkownika: 'hasUserAgent',
  ustawUwierzytelnienie: 'setAuthorization',
  pobierzUwierzytelnienie: 'getAuthorization',
  maUwierzytelnienie: 'hasAuthorization',
  pobierzUstawianeCiasteczka: 'getSetCookie',
} as const;

// Na prototypie, więc mają je nagłówki każdej odpowiedzi i konfiguracji. Niewyliczalne: nie mieszają się
// z nazwami nagłówków, a nagłówek o takiej samej nazwie przykrywa je własnym polem.
for (const [polska, angielska] of Object.entries(METODY)) {
  if (polska in AxiosHeaders.prototype) continue;
  Object.defineProperty(AxiosHeaders.prototype, polska, {
    configurable: true,
    writable: true,
    value(this: any, ...argumenty: unknown[]) {
      return this[angielska](...argumenty);
    },
  });
}

/** Opcje zamiany obiektu na formularz (`toFormData`, `formSerializer`, `paramsSerializer`). */
export const SERIALIZATOR = {
  odwiedzający: 'visitor',
  kropki: 'dots',
  metaznaczniki: 'metaTokens',
  indeksy: 'indexes',
  maksGłębia: 'maxDepth',
  DaneBinarne: 'Blob',
} as const;

export const SERIALIZATOR_PARAMETRÓW = {
  odwiedzający: 'visitor',
  kropki: 'dots',
  metaznaczniki: 'metaTokens',
  indeksy: 'indexes',
  maksGłębia: 'maxDepth',
  zakoduj: 'encode',
  serializuj: 'serialize',
  DaneBinarne: 'Blob',
} as const;

/** @tłumaczy FormSerializerOptions */
export type OpcjeSerializatoraFormularza = ZPolskimi<FormSerializerOptions, typeof SERIALIZATOR>;
/** @tłumaczy ParamsSerializerOptions */
export type OpcjeSerializatoraParametrów<P = Record<string, any>> = ZPolskimi<ParamsSerializerOptions<P>, typeof SERIALIZATOR_PARAMETRÓW>;

/** `toFormData`; opcje także po polsku. @tłumaczy toFormData */
export const naFormData = zKluczami(toFormData, { argumenty: [undefined, undefined, SERIALIZATOR] }) as (
  obiekt: object,
  cel?: GenericFormData,
  opcje?: OpcjeSerializatoraFormularza,
) => GenericFormData;

/** Polskie nazwy codziennej części DOM. Działa w przeglądarce; poza nią niczego nie instaluje. */
import './typy-dom.js';
import './gen-typy-dom.js';
import { GLOBALNE_OPCJE, KSZTAŁTY, RĘCZNE_OPCJE, SKŁADOWE_OPCJI } from './gen-opcje-dom.js';
import { CELE, ZMIENNE } from './gen-tabele-dom.js';
import { zainstaluj, zainstalujMetodę, zainstalujOpakowania, zainstalujWygenerowane } from './instalacja.js';
import { nazwijKształtami, wejście, zainstalujRęczne, zarejestrujGlobalne, zarejestrujKształty } from './opcje.js';
import { TABELE_DOM } from './tabele-dom.js';
import { przełóżZdarzenie, ZDARZENIA_DOM } from './zdarzenia.js';

export * from './index.js';
export { ZDARZENIA_DOM };
export type { ZdarzenieDla } from './zdarzenia-dom.js';

const cel = (globalThis as any).EventTarget?.prototype;
for (const [polska, angielska] of [['dodajNasłuch', 'addEventListener'], ['usuńNasłuch', 'removeEventListener']] as const) {
  zainstalujMetodę(cel, polska, function (this: any, rodzaj: unknown, nasłuch: unknown, ...reszta: unknown[]) {
    const opcje = reszta.map((o) => wejście(o, 'AddEventListenerOptions'));
    const angielskie = przełóżZdarzenie(ZDARZENIA_DOM, rodzaj);
    this[angielska](angielskie, nasłuch, ...opcje);
    // Własne zdarzenie może nazywać się po polsku (`zmiana`), więc słuchamy obu nazw.
    if (angielskie !== rodzaj) this[angielska](rodzaj, nasłuch, ...opcje);
  });
}
zarejestrujKształty(KSZTAŁTY);
zarejestrujGlobalne(GLOBALNE_OPCJE);
for (const tabela of Object.values(TABELE_DOM)) {
  zainstalujRęczne(tabela.obiekt(), tabela.aliasy, tabela.typ, RĘCZNE_OPCJE);
  zainstaluj(tabela.obiekt(), tabela.aliasy);
}
zainstalujOpakowania(SKŁADOWE_OPCJI);
zainstalujWygenerowane(CELE, ZMIENNE);

declare global {
  interface ClientQueryOptions extends polskie.We_ClientQueryOptions {}
}

// `clients.matchAll` istnieje tylko w Service Workerze, którego typów `lib.dom` nie opisuje.
const klienci = (globalThis as any).Clients?.prototype;
if (typeof klienci?.matchAll === 'function') {
  const dopasuj = klienci.matchAll;
  const wszyscy = function (this: unknown, opcje?: unknown) {
    return Reflect.apply(dopasuj, this, [wejście(opcje, 'ClientQueryOptions')]);
  };
  for (const klucz of ['matchAll', 'dopasujWszystkie']) Object.defineProperty(klienci, klucz, { configurable: true, enumerable: false, writable: true, value: wszyscy });
}

// Statystyki WebRTC (`raport.get(id).bytesReceived`) mają w typach `any`, więc nazywamy je tutaj.
const STATYSTYKI = 'RTCStats|RTCIceCandidatePairStats|RTCInboundRtpStreamStats|RTCOutboundRtpStreamStats|RTCReceivedRtpStreamStats|RTCRtpStreamStats|RTCSentRtpStreamStats|RTCTransportStats';
for (const nazwa of ['RTCPeerConnection', 'RTCRtpSender', 'RTCRtpReceiver']) {
  const prototyp = (globalThis as any)[nazwa]?.prototype;
  const pobierz = prototyp?.getStats;
  if (typeof pobierz !== 'function') continue;
  const nazwane = async function (this: unknown, ...argumenty: unknown[]) {
    const raport = (await Reflect.apply(pobierz, this, argumenty)) as { forEach(f: (wpis: unknown) => void): void };
    raport.forEach((wpis) => nazwijKształtami(wpis, STATYSTYKI));
    return raport;
  };
  for (const klucz of ['getStats', 'pobierzStatystyki']) Object.defineProperty(prototyp, klucz, { configurable: true, enumerable: false, writable: true, value: nazwane });
}

export const dokument: Document = (globalThis as any).document;
export const okno: Window = (globalThis as any).window;

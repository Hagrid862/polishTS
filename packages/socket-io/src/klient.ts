/**
 * Klient Socket.IO z polskimi nazwami (`@polishts/socket-io/klient`). To te same klasy co w
 * `socket.io-client`; angielskie nazwy i klucze opcji nadal działają.
 */
import {
  Fetch,
  io,
  Manager,
  NodeWebSocket,
  NodeXHR,
  Socket,
  WebSocket,
  WebTransport,
  XHR,
  type ManagerOptions,
  type SocketOptions,
} from 'socket.io-client';
import { przełóż, zKluczami, type ZPolskimi } from '@polishts/klucze';
import { mostek } from './mostek.js';

type Zdarzenia = Record<string, any>;
type A<F> = F extends (...argumenty: infer Arg) => unknown ? Arg : never;
type W<F> = F extends (...argumenty: any[]) => infer Wynik ? Wynik : never;

/**
 * Polskie nazwy składowych transportu, gdy piszesz własny (`klasa Mój rozszerza WebSocket`).
 * W TypeScript nadpisanie metody chronionej pod polską nazwą jest publiczne.
 */
interface SkładoweTransportu {
  na: WebSocket['on'];
  raz: WebSocket['once'];
  wyłącz: WebSocket['off'];
  emituj: WebSocket['emit'];
  emitujZastrzeżone(zdarzenie: string, ...argumenty: any[]): void;
  otwórz(): void;
  zamknij(): void;
  wyślij(...argumenty: A<WebSocket['send']>): void;
  wstrzymaj(...argumenty: A<WebSocket['pause']>): void;
  wykonajOtwarcie(): void;
  wykonajZamknięcie(): void;
  zapisz(pakiety: any): void;
  utwórzUri(...argumenty: A<WebSocket['createUri']>): string;
  przyOtwarciu(): void;
  przyDanych(...argumenty: A<WebSocket['onData']>): void;
  przyPakiecie(...argumenty: A<WebSocket['onPacket']>): void;
  przyZamknięciu(...argumenty: A<WebSocket['onClose']>): void;
  przyBłędzie(...argumenty: A<WebSocket['onError']>): void;
  readonly nazwa: string;
  zapytanie: WebSocket['query'];
  zapisywalne: boolean;
  opcje: WebSocket['opts'];
  gniazdo: WebSocket['socket'];
  obsługujeBinarne: boolean;
  stanGotowości: WebSocket['readyState'];
  funkcjaLimituCzasu: WebSocket['setTimeoutFn'];
}

interface SkładoweWebSocket extends SkładoweTransportu {
  utwórzGniazdo(...argumenty: A<WebSocket['createSocket']>): W<WebSocket['createSocket']>;
  wykonajZapis(...argumenty: A<WebSocket['doWrite']>): void;
  /** Natywny obiekt WebSocket. */
  gniazdoWs: any;
}

interface SkładoweOdpytywania extends SkładoweTransportu {
  wykonajOdpytanie(): void;
  wykonajZapis(dane: string, gotowe: () => void): void;
}

interface SkładoweXHR extends SkładoweOdpytywania {
  żądanie(...argumenty: A<XHR['request']>): W<XHR['request']>;
  readonly międzydomenowe: boolean;
}

declare module 'socket.io-client' {
  interface WebSocket extends SkładoweWebSocket {}
  interface NodeWebSocket extends SkładoweWebSocket {}
  interface Fetch extends SkładoweOdpytywania {}
  interface XHR extends SkładoweXHR {}
  interface NodeXHR extends SkładoweXHR {}
  interface WebTransport extends SkładoweTransportu {}

  interface Socket<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia> {
    na: ((zdarzenie: 'połączenie', obsługa: () => void) => this)
      & ((zdarzenie: 'rozłączenie', obsługa: (powód: string, opis?: unknown) => void) => this)
      & ((zdarzenie: 'błądPołączenia', obsługa: (błąd: Error & { data?: any }) => void) => this)
      & this['on'];
    raz: ((zdarzenie: 'połączenie', obsługa: () => void) => this)
      & ((zdarzenie: 'rozłączenie', obsługa: (powód: string, opis?: unknown) => void) => this)
      & ((zdarzenie: 'błądPołączenia', obsługa: (błąd: Error & { data?: any }) => void) => this)
      & this['once'];
    wyłącz: this['off'];
    emituj: this['emit'];
    wyślij: this['send'];
    emitujZPotwierdzeniem: this['emitWithAck'];
    połącz: this['connect'];
    otwórz: this['open'];
    rozłącz: this['disconnect'];
    zamknij: this['close'];
    kompresuj: this['compress'];
    limitCzasu: this['timeout'];
    readonly ulotnie: this['volatile'];
    readonly zarządca: this['io'];
    readonly połączone: this['connected'];
    readonly rozłączone: this['disconnected'];
    readonly odzyskane: this['recovered'];
    readonly aktywne: this['active'];
    uwierzytelnienie: this['auth'];
    buforOdbioru: this['receiveBuffer'];
    buforWysyłki: this['sendBuffer'];
    naKażde: this['onAny'];
    dodajNaPoczątekKażdego: this['prependAny'];
    wyłączKażde: this['offAny'];
    nasłuchującyKażdego: this['listenersAny'];
    naKażdeWychodzące: this['onAnyOutgoing'];
    dodajNaPoczątekWychodzącego: this['prependAnyOutgoing'];
    wyłączKażdeWychodzące: this['offAnyOutgoing'];
    nasłuchującyWychodzących: this['listenersAnyOutgoing'];
    nasłuchujący: this['listeners'];
    maNasłuchujących: this['hasListeners'];
    usuńNasłuchującego: this['removeListener'];
    usuńWszystkichNasłuchujących: this['removeAllListeners'];
    emitujZastrzeżone(zdarzenie: string, ...argumenty: any[]): this;
  }

  interface Manager<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia> {
    na: this['on'];
    raz: this['once'];
    wyłącz: this['off'];
    otwórz: this['open'];
    połącz: this['connect'];
    /** `socket`; opcje gniazda także po polsku. */
    gniazdo(przestrzeń: string, opcje?: OpcjeGniazda): Socket;
    silnik: this['engine'];
    opcje: this['opts'];
    ponawiajPołączenie: this['reconnection'];
    próbyPonownegoPołączenia: this['reconnectionAttempts'];
    opóźnieniePonownegoPołączenia: this['reconnectionDelay'];
    współczynnikLosowości: this['randomizationFactor'];
    maksOpóźnieniePonownegoPołączenia: this['reconnectionDelayMax'];
    limitCzasu: this['timeout'];
    nasłuchujący: this['listeners'];
    maNasłuchujących: this['hasListeners'];
    usuńNasłuchującego: this['removeListener'];
    usuńWszystkichNasłuchujących: this['removeAllListeners'];
    emituj: this['emit'];
    emitujZastrzeżone(zdarzenie: string, ...argumenty: any[]): this;
  }
}

/** Polskie nazwy zdarzeń wbudowanych gniazda; inne nazwy zostają bez zmian. */
export const ZDARZENIA_KLIENTA = { połączenie: 'connect', rozłączenie: 'disconnect', błądPołączenia: 'connect_error' } as const;

/** Polskie nazwy zdarzeń zarządcy. @tłumaczy packet reconnect */
export const ZDARZENIA_ZARZĄDCY = {
  otwarcie: 'open',
  błąd: 'error',
  pakiet: 'packet',
  zamknięcie: 'close',
  ponownePołączenie: 'reconnect',
  próbaPonownegoPołączenia: 'reconnect_attempt',
  błądPonownegoPołączenia: 'reconnect_error',
  nieudanePonownePołączenie: 'reconnect_failed',
} as const;

const GNIAZDO = {
  na: 'on',
  raz: 'once',
  wyłącz: 'off',
  emituj: 'emit',
  wyślij: 'send',
  emitujZPotwierdzeniem: 'emitWithAck',
  połącz: 'connect',
  otwórz: 'open',
  rozłącz: 'disconnect',
  zamknij: 'close',
  kompresuj: 'compress',
  limitCzasu: 'timeout',
  ulotnie: 'volatile',
  zarządca: 'io',
  połączone: 'connected',
  rozłączone: 'disconnected',
  odzyskane: 'recovered',
  aktywne: 'active',
  uwierzytelnienie: 'auth',
  buforOdbioru: 'receiveBuffer',
  buforWysyłki: 'sendBuffer',
  naKażde: 'onAny',
  dodajNaPoczątekKażdego: 'prependAny',
  wyłączKażde: 'offAny',
  nasłuchującyKażdego: 'listenersAny',
  naKażdeWychodzące: 'onAnyOutgoing',
  dodajNaPoczątekWychodzącego: 'prependAnyOutgoing',
  wyłączKażdeWychodzące: 'offAnyOutgoing',
  nasłuchującyWychodzących: 'listenersAnyOutgoing',
  nasłuchujący: 'listeners',
  maNasłuchujących: 'hasListeners',
  usuńNasłuchującego: 'removeListener',
  usuńWszystkichNasłuchujących: 'removeAllListeners',
} as const;

const ZARZĄDCA = {
  na: 'on',
  raz: 'once',
  wyłącz: 'off',
  otwórz: 'open',
  połącz: 'connect',
  gniazdo: 'socket',
  silnik: 'engine',
  opcje: 'opts',
  ponawiajPołączenie: 'reconnection',
  próbyPonownegoPołączenia: 'reconnectionAttempts',
  opóźnieniePonownegoPołączenia: 'reconnectionDelay',
  współczynnikLosowości: 'randomizationFactor',
  maksOpóźnieniePonownegoPołączenia: 'reconnectionDelayMax',
  limitCzasu: 'timeout',
  nasłuchujący: 'listeners',
  maNasłuchujących: 'hasListeners',
  usuńNasłuchującego: 'removeListener',
  usuńWszystkichNasłuchujących: 'removeAllListeners',
  emituj: 'emit',
} as const;

/** Metody transportów, które wywołujesz albo nadpisujesz we własnym transporcie. */
const METODY_TRANSPORTU = {
  emitujZastrzeżone: 'emitReserved',
  otwórz: 'open',
  zamknij: 'close',
  wyślij: 'send',
  wstrzymaj: 'pause',
  wykonajOtwarcie: 'doOpen',
  wykonajZamknięcie: 'doClose',
  wykonajOdpytanie: 'doPoll',
  wykonajZapis: 'doWrite',
  zapisz: 'write',
  utwórzGniazdo: 'createSocket',
  utwórzUri: 'createUri',
  żądanie: 'request',
  przyOtwarciu: 'onOpen',
  przyDanych: 'onData',
  przyPakiecie: 'onPacket',
  przyZamknięciu: 'onClose',
  przyBłędzie: 'onError',
} as const;

/** Polskie nazwy pól i metod zdarzeń transportu. */
const POLA_TRANSPORTU = {
  na: 'on',
  raz: 'once',
  wyłącz: 'off',
  emituj: 'emit',
  nazwa: 'name',
  zapytanie: 'query',
  zapisywalne: 'writable',
  opcje: 'opts',
  gniazdo: 'socket',
  obsługujeBinarne: 'supportsBinary',
  stanGotowości: 'readyState',
  funkcjaLimituCzasu: 'setTimeoutFn',
  gniazdoWs: 'ws',
  międzydomenowe: 'xd',
} as const;

/** Klucze opcji gniazda. */
const OPCJE_GNIAZDA = {
  uwierzytelnienie: 'auth',
  ponowienia: 'retries',
  limitCzasuPotwierdzenia: 'ackTimeout',
} as const;

/** Klucze opcji klienta: gniazda, zarządcy i silnika Engine.IO. */
const OPCJE_KLIENTA = {
  uwierzytelnienie: 'auth',
  ponowienia: 'retries',
  limitCzasuPotwierdzenia: 'ackTimeout',
  wymuśNowe: 'forceNew',
  multipleksuj: 'multiplex',
  ścieżka: 'path',
  ponawiajPołączenie: 'reconnection',
  próbyPonownegoPołączenia: 'reconnectionAttempts',
  opóźnieniePonownegoPołączenia: 'reconnectionDelay',
  maksOpóźnieniePonownegoPołączenia: 'reconnectionDelayMax',
  współczynnikLosowości: 'randomizationFactor',
  limitCzasu: 'timeout',
  łączAutomatycznie: 'autoConnect',
  nazwaHosta: 'hostname',
  bezpieczne: 'secure',
  zapytanie: 'query',
  ulepszaj: 'upgrade',
  wymuśBase64: 'forceBase64',
  parametrZnacznikaCzasu: 'timestampParam',
  oznaczajŻądaniaCzasem: 'timestampRequests',
  transporty: 'transports',
  implementacjeTransportów: 'transportImplementations',
  próbujWszystkichTransportów: 'tryAllTransports',
  zapamiętajUlepszenie: 'rememberUpgrade',
  limitCzasuŻądania: 'requestTimeout',
  opcjeTransportów: 'transportOptions',
  klucz: 'key',
  hasłoKlucza: 'passphrase',
  certyfikat: 'cert',
  szyfry: 'ciphers',
  odrzucajNieuwierzytelnione: 'rejectUnauthorized',
  dodatkoweNagłówki: 'extraHeaders',
  zPoświadczeniami: 'withCredentials',
  zamknijPrzyOpuszczaniuStrony: 'closeOnBeforeunload',
  natywneZegary: 'useNativeTimers',
  automatyczneUnref: 'autoUnref',
  kompresjaWiadomości: 'perMessageDeflate',
  dodajUkośnikNaKońcu: 'addTrailingSlash',
  protokoły: 'protocols',
} as const;

export type OpcjeGniazda = ZPolskimi<Partial<SocketOptions>, typeof OPCJE_GNIAZDA>;
export type OpcjeKlienta = ZPolskimi<Partial<ManagerOptions & SocketOptions>, typeof OPCJE_KLIENTA>;

/** Polskie gettery na prototypie; funkcje są wiązane z obiektem. */
function aliasy(prototyp: object, tabela: Record<string, string>, zdarzenia: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      get(this: any) {
        const wartość = this[angielska];
        if (typeof wartość !== 'function') return wartość;
        if (polska === 'gniazdo') return zKluczami(wartość.bind(this) as (...a: unknown[]) => unknown, { argumenty: [undefined, OPCJE_GNIAZDA] });
        if (!['on', 'once', 'off'].includes(angielska)) return wartość.bind(this);
        return (zdarzenie: string, ...reszta: unknown[]) =>
          wartość.call(this, Object.hasOwn(zdarzenia, zdarzenie) ? zdarzenia[zdarzenie] : zdarzenie, ...reszta);
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
}

for (const Transport of [WebSocket, NodeWebSocket, Fetch, XHR, NodeXHR, WebTransport]) {
  mostek(Transport.prototype, METODY_TRANSPORTU);
  aliasy(Transport.prototype, POLA_TRANSPORTU, ZDARZENIA_ZARZĄDCY);
}
mostek(Socket.prototype, { emitujZastrzeżone: 'emitReserved' });
aliasy(Socket.prototype, GNIAZDO, ZDARZENIA_KLIENTA);
aliasy(Manager.prototype, ZARZĄDCA, ZDARZENIA_ZARZĄDCY);

/** `io(adres, opcje)`; jak w Socket.IO pierwszym argumentem mogą być same opcje. @tłumaczy io connect */
export function połącz<
  Odbierane extends Zdarzenia = Record<string, (...argumenty: any[]) => void>,
  Wysyłane extends Zdarzenia = Odbierane,
>(adresLubOpcje?: string | OpcjeKlienta, opcje?: OpcjeKlienta): Socket<Odbierane, Wysyłane> {
  return io(przełóż(adresLubOpcje, OPCJE_KLIENTA) as string, przełóż(opcje, OPCJE_KLIENTA)) as unknown as Socket<Odbierane, Wysyłane>;
}

/** `new Manager(adres, opcje)` @tłumaczy Manager */
export const Zarządca = zKluczami(Manager, { argumenty: [OPCJE_KLIENTA, OPCJE_KLIENTA] }) as unknown as new <
  Odbierane extends Zdarzenia = Record<string, (...argumenty: any[]) => void>,
  Wysyłane extends Zdarzenia = Odbierane,
>(
  adresLubOpcje?: string | OpcjeKlienta,
  opcje?: OpcjeKlienta,
) => Manager<Odbierane, Wysyłane>;
export type Zarządca<Odbierane extends Zdarzenia = any, Wysyłane extends Zdarzenia = Odbierane> = Manager<Odbierane, Wysyłane>;

export { Socket as Gniazdo, protocol as protokół, Fetch, NodeWebSocket, NodeXHR, WebSocket, WebTransport, XHR } from 'socket.io-client';
export type {
  ManagerOptions as OpcjeZarządcy,
  SocketOptions as OpcjeGniazdaKlienta,
  DisconnectDescription as OpisRozłączenia,
  ExtendedError as BłądRozszerzony,
  ManagerReservedEvents as ZdarzeniaZarządcy,
  SocketReservedEvents as ZdarzeniaKlienta,
} from 'socket.io-client';

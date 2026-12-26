/** Socket.IO (serwer) z polskimi nazwami. Te same klasy i typy zdarzeń co w `socket.io`. */
import { Namespace, Server, Socket, type DefaultEventsMap, type ServerOptions } from 'socket.io';
import { przełóż, zKluczami } from '@polishts/klucze';
import { mostek } from './mostek.js';

type Zdarzenia = Record<string, any>;

declare module 'socket.io' {
  interface Server<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia, ServerSideEvents extends Zdarzenia, SocketData> {
    na: ((zdarzenie: 'połączenie', obsługa: (gniazdo: Socket<ListenEvents, EmitEvents, ServerSideEvents, SocketData>) => void) => this) & this['on'];
    raz: ((zdarzenie: 'połączenie', obsługa: (gniazdo: Socket<ListenEvents, EmitEvents, ServerSideEvents, SocketData>) => void) => this) & this['once'];
    wyłącz: this['off'];
    emituj: this['emit'];
    wyślij: this['send'];
    użyj: this['use'];
    przestrzeń: this['of'];
    doPokoju: this['to'];
    wPokoju: this['in'];
    oprócz: this['except'];
    nasłuchuj: this['listen'] & ((serwer: Parameters<this['listen']>[0], opcje?: OpcjeSerweraPolskie) => this);
    zamknij: this['close'];
    limitCzasu: this['timeout'];
    emitujMiędzySerwerami: this['serverSideEmit'];
    pobierzGniazda: this['fetchSockets'];
    dołączGniazda: this['socketsJoin'];
    opuśćGniazda: this['socketsLeave'];
    rozłączGniazda: this['disconnectSockets'];
    readonly lokalnie: this['local'];
    readonly ulotnie: this['volatile'];
    wszystkieGniazda: this['allSockets'];
    podłącz: this['attach'] & ((serwer: Parameters<this['attach']>[0], opcje?: OpcjeSerweraPolskie) => this);
    podłączAplikację: this['attachApp'] & ((aplikacja: unknown, opcje?: OpcjeSerweraPolskie) => void);
    powiąż: this['bind'];
    kompresuj: this['compress'];
    limitCzasuPołączenia: this['connectTimeout'];
    koder: this['encoder'];
    silnik: this['engine'];
    serwerHttp: this['httpServer'];
    nasłuchujący: this['listeners'];
    ścieżka: this['path'];
    udostępniajKlienta: this['serveClient'];
    emitujMiędzySerweramiZPotwierdzeniem: this['serverSideEmitWithAck'];
    gniazda: this['sockets'];
    zapisz: this['write'];
    /** Chronione `emitReserved` i `emitUntyped`: nadpisanie w podklasie pod polską nazwą jest publiczne. */
    emitujZastrzeżone(zdarzenie: string, ...argumenty: any[]): boolean;
    emitujNietypowane(zdarzenie: string, ...argumenty: any[]): boolean;
  }

  interface Namespace<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia, ServerSideEvents extends Zdarzenia, SocketData> {
    na: ((zdarzenie: 'połączenie', obsługa: (gniazdo: Socket<ListenEvents, EmitEvents, ServerSideEvents, SocketData>) => void) => this) & this['on'];
    raz: ((zdarzenie: 'połączenie', obsługa: (gniazdo: Socket<ListenEvents, EmitEvents, ServerSideEvents, SocketData>) => void) => this) & this['once'];
    wyłącz: this['off'];
    emituj: this['emit'];
    wyślij: this['send'];
    użyj: this['use'];
    doPokoju: this['to'];
    wPokoju: this['in'];
    oprócz: this['except'];
    limitCzasu: this['timeout'];
    emitujMiędzySerwerami: this['serverSideEmit'];
    pobierzGniazda: this['fetchSockets'];
    dołączGniazda: this['socketsJoin'];
    opuśćGniazda: this['socketsLeave'];
    rozłączGniazda: this['disconnectSockets'];
    readonly lokalnie: this['local'];
    readonly ulotnie: this['volatile'];
    wszystkieGniazda: this['allSockets'];
    kompresuj: this['compress'];
    nasłuchujący: this['listeners'];
    nazwa: this['name'];
    serwer: this['server'];
    emitujMiędzySerweramiZPotwierdzeniem: this['serverSideEmitWithAck'];
    gniazda: this['sockets'];
    zapisz: this['write'];
    /** Chronione `emitReserved` i `emitUntyped`: nadpisanie w podklasie pod polską nazwą jest publiczne. */
    emitujZastrzeżone(zdarzenie: string, ...argumenty: any[]): boolean;
    emitujNietypowane(zdarzenie: string, ...argumenty: any[]): boolean;
  }

  interface Socket<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia, ServerSideEvents extends Zdarzenia, SocketData> {
    na: ((zdarzenie: 'rozłączenie' | 'rozłączanie', obsługa: (powód: string, opis?: unknown) => void) => this) & ((zdarzenie: 'błąd', obsługa: (błąd: Error) => void) => this) & this['on'];
    raz: ((zdarzenie: 'rozłączenie' | 'rozłączanie', obsługa: (powód: string, opis?: unknown) => void) => this) & this['once'];
    wyłącz: this['off'];
    naKażde: this['onAny'];
    emituj: this['emit'];
    wyślij: this['send'];
    użyj: this['use'];
    dołącz: this['join'];
    opuść: this['leave'];
    doPokoju: this['to'];
    wPokoju: this['in'];
    oprócz: this['except'];
    rozłącz: this['disconnect'];
    limitCzasu: this['timeout'];
    emitujZPotwierdzeniem: this['emitWithAck'];
    readonly rozgłoś: this['broadcast'];
    readonly lokalnie: this['local'];
    readonly ulotnie: this['volatile'];
    readonly pokoje: this['rooms'];
    readonly połączone: this['connected'];
    readonly uścisk: this['handshake'];
    dane: this['data'];
    klient: this['client'];
    kompresuj: this['compress'];
    połączenieSilnika: this['conn'];
    rozłączone: this['disconnected'];
    nasłuchujący: this['listeners'];
    nasłuchującyKażdego: this['listenersAny'];
    nasłuchującyWychodzących: this['listenersAnyOutgoing'];
    przestrzeńNazw: this['nsp'];
    wyłączKażde: this['offAny'];
    wyłączKażdeWychodzące: this['offAnyOutgoing'];
    naKażdeWychodzące: this['onAnyOutgoing'];
    dodajNaPoczątekKażdego: this['prependAny'];
    dodajNaPoczątekWychodzącego: this['prependAnyOutgoing'];
    odzyskane: this['recovered'];
    żądanie: this['request'];
    zapisz: this['write'];
    /** Chronione `emitReserved` i `emitUntyped`: nadpisanie w podklasie pod polską nazwą jest publiczne. */
    emitujZastrzeżone(zdarzenie: string, ...argumenty: any[]): boolean;
    emitujNietypowane(zdarzenie: string, ...argumenty: any[]): boolean;
  }

  interface BroadcastOperator<EmitEvents extends Zdarzenia, SocketData> {
    emituj: this['emit'];
    doPokoju: this['to'];
    wPokoju: this['in'];
    oprócz: this['except'];
    limitCzasu: this['timeout'];
    emitujZPotwierdzeniem: this['emitWithAck'];
    pobierzGniazda: this['fetchSockets'];
    dołączGniazda: this['socketsJoin'];
    opuśćGniazda: this['socketsLeave'];
    rozłączGniazda: this['disconnectSockets'];
    readonly lokalnie: this['local'];
    readonly ulotnie: this['volatile'];
    wszystkieGniazda: this['allSockets'];
    kompresuj: this['compress'];
  }
}

const NADAWANIE = {
  emituj: 'emit',
  doPokoju: 'to',
  wPokoju: 'in',
  oprócz: 'except',
  limitCzasu: 'timeout',
  lokalnie: 'local',
  ulotnie: 'volatile',
} as const;

const ZBIOROWE = { emitujZPotwierdzeniem: 'emitWithAck' } as const;

const GNIAZDA = {
  pobierzGniazda: 'fetchSockets',
  dołączGniazda: 'socketsJoin',
  opuśćGniazda: 'socketsLeave',
  rozłączGniazda: 'disconnectSockets',
} as const;

const ZDARZENIA = { na: 'on', raz: 'once', wyłącz: 'off', wyślij: 'send', użyj: 'use' } as const;

const SERWER = {
  przestrzeń: 'of',
  nasłuchuj: 'listen',
  zamknij: 'close',
  emitujMiędzySerwerami: 'serverSideEmit',
} as const;

const PRZESTRZEŃ = { emitujMiędzySerwerami: 'serverSideEmit' } as const;

const GNIAZDO = {
  naKażde: 'onAny',
  emitujZPotwierdzeniem: 'emitWithAck',
  dołącz: 'join',
  opuść: 'leave',
  rozłącz: 'disconnect',
  rozgłoś: 'broadcast',
  pokoje: 'rooms',
  połączone: 'connected',
  uścisk: 'handshake',
  dane: 'data',
} as const;

const SERWER_RESZTA = {
  wszystkieGniazda: 'allSockets',
  podłącz: 'attach',
  podłączAplikację: 'attachApp',
  powiąż: 'bind',
  kompresuj: 'compress',
  limitCzasuPołączenia: 'connectTimeout',
  koder: 'encoder',
  silnik: 'engine',
  serwerHttp: 'httpServer',
  nasłuchujący: 'listeners',
  ścieżka: 'path',
  udostępniajKlienta: 'serveClient',
  emitujMiędzySerweramiZPotwierdzeniem: 'serverSideEmitWithAck',
  gniazda: 'sockets',
  zapisz: 'write',
} as const;

const PRZESTRZEŃ_RESZTA = {
  wszystkieGniazda: 'allSockets',
  kompresuj: 'compress',
  nasłuchujący: 'listeners',
  nazwa: 'name',
  serwer: 'server',
  emitujMiędzySerweramiZPotwierdzeniem: 'serverSideEmitWithAck',
  gniazda: 'sockets',
  zapisz: 'write',
} as const;

const GNIAZDO_RESZTA = {
  klient: 'client',
  kompresuj: 'compress',
  połączenieSilnika: 'conn',
  rozłączone: 'disconnected',
  nasłuchujący: 'listeners',
  nasłuchującyKażdego: 'listenersAny',
  nasłuchującyWychodzących: 'listenersAnyOutgoing',
  przestrzeńNazw: 'nsp',
  wyłączKażde: 'offAny',
  wyłączKażdeWychodzące: 'offAnyOutgoing',
  naKażdeWychodzące: 'onAnyOutgoing',
  dodajNaPoczątekKażdego: 'prependAny',
  dodajNaPoczątekWychodzącego: 'prependAnyOutgoing',
  odzyskane: 'recovered',
  żądanie: 'request',
  zapisz: 'write',
} as const;

const NADAWANIE_RESZTA = {
  wszystkieGniazda: 'allSockets',
  kompresuj: 'compress',
} as const;

/** Polskie nazwy zdarzeń wbudowanych; inne nazwy zdarzeń zostają bez zmian. */
export const ZDARZENIA_GNIAZD = { połączenie: 'connection', rozłączenie: 'disconnect', rozłączanie: 'disconnecting', błąd: 'error' } as const;

/** Klucze opcji serwera. */
const OPCJE_SERWERA = {
  ścieżka: 'path',
  limitCzasuPing: 'pingTimeout',
  odstępPing: 'pingInterval',
  maksRozmiarWiadomości: 'maxHttpBufferSize',
  transporty: 'transports',
  udostępniajKlienta: 'serveClient',
  limitCzasuPołączenia: 'connectTimeout',
  odzyskiwanieStanu: 'connectionStateRecovery',
  sprzątajPustePodprzestrzenie: 'cleanupEmptyChildNamespaces',
  zezwólNaEIO3: 'allowEIO3',
  zezwólNaŻądanie: 'allowRequest',
  zezwólNaUlepszenia: 'allowUpgrades',
  ciasteczko: 'cookie',
  kompresjaHttp: 'httpCompression',
  kompresjaWiadomości: 'perMessageDeflate',
  limitCzasuTreściŻądaniaHttp: 'httpRequestBodyTimeout',
  pakietPoczątkowy: 'initialPacket',
  maksBuforowanychFragmentów: 'maxBufferedChunks',
  limitCzasuUlepszenia: 'upgradeTimeout',
  silnikWs: 'wsEngine',
  dodajUkośnikNaKońcu: 'addTrailingSlash',
  niszczUlepszenia: 'destroyUpgrade',
  limitCzasuNiszczeniaUlepszenia: 'destroyUpgradeTimeout',
} as const;

/** Opcje serwera (także silnika Engine.IO) z polskimi kluczami. */
export type OpcjeSerweraPolskie = Partial<ServerOptions> & { [N in keyof typeof OPCJE_SERWERA]?: ServerOptions[(typeof OPCJE_SERWERA)[N]] };

/** Metody, które przyjmują opcje serwera jako drugi argument. */
const Z_OPCJAMI = ['listen', 'attach', 'attachApp'];

/** Polskie gettery na prototypie; funkcje są wiązane z obiektem. */
function aliasy(prototyp: object, ...tabele: Record<string, string>[]): void {
  for (const [polska, angielska] of tabele.flatMap((t) => Object.entries(t))) {
    Object.defineProperty(prototyp, polska, {
      configurable: true,
      get(this: any) {
        const wartość = this[angielska];
        if (typeof wartość !== 'function') return wartość;
        if (Z_OPCJAMI.includes(angielska)) return zKluczami(wartość.bind(this) as (...a: unknown[]) => unknown, { argumenty: [undefined, OPCJE_SERWERA] });
        if (!['on', 'once', 'off'].includes(angielska)) return wartość.bind(this);
        return (zdarzenie: string, ...reszta: unknown[]) =>
          wartość.call(this, Object.hasOwn(ZDARZENIA_GNIAZD, zdarzenie) ? ZDARZENIA_GNIAZD[zdarzenie as keyof typeof ZDARZENIA_GNIAZD] : zdarzenie, ...reszta);
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
}

mostek(Server.prototype, { emitujZastrzeżone: 'emitReserved', emitujNietypowane: 'emitUntyped' });
aliasy(Server.prototype, NADAWANIE, GNIAZDA, ZDARZENIA, SERWER, SERWER_RESZTA);
aliasy(Namespace.prototype, NADAWANIE, GNIAZDA, ZDARZENIA, PRZESTRZEŃ, PRZESTRZEŃ_RESZTA);
aliasy(Socket.prototype, NADAWANIE, ZDARZENIA, GNIAZDO, GNIAZDO_RESZTA);
// BroadcastOperator nie jest eksportowany przez wejście ESM, więc bierzemy jego prototyp z instancji.
aliasy(Object.getPrototypeOf(new Server().local), NADAWANIE, GNIAZDA, ZBIOROWE, NADAWANIE_RESZTA);

/** `new Server(...)` z polskimi nazwami; jak w Socket.IO pierwszym argumentem mogą być same opcje. */
export function utwórzSerwer<
  Odbierane extends Zdarzenia = DefaultEventsMap,
  Wysyłane extends Zdarzenia = Odbierane,
  MiędzySerwerami extends Zdarzenia = DefaultEventsMap,
  DaneGniazda = any,
>(
  serwerLubPort?: ConstructorParameters<typeof Server>[0] | OpcjeSerweraPolskie,
  opcje?: OpcjeSerweraPolskie,
): Server<Odbierane, Wysyłane, MiędzySerwerami, DaneGniazda> {
  return new Server<Odbierane, Wysyłane, MiędzySerwerami, DaneGniazda>(
    przełóż(serwerLubPort, OPCJE_SERWERA) as never,
    przełóż({ ...opcje }, OPCJE_SERWERA) as Partial<ServerOptions>,
  );
}

export type { Server as Serwer, Socket as Gniazdo, Namespace as PrzestrzeńNazw, ServerOptions as OpcjeSerwera } from 'socket.io';
export type * from './typy-pl.js';

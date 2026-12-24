/** Socket.IO (serwer) z polskimi nazwami. Te same klasy i typy zdarzeń co w `socket.io`. */
import { Namespace, Server, Socket, type DefaultEventsMap, type ServerOptions } from 'socket.io';

type Zdarzenia = Record<string, any>;

declare module 'socket.io' {
  interface Server<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia, ServerSideEvents extends Zdarzenia, SocketData> {
    na: this['on'];
    raz: this['once'];
    wyłącz: this['off'];
    emituj: this['emit'];
    wyślij: this['send'];
    użyj: this['use'];
    przestrzeń: this['of'];
    doPokoju: this['to'];
    wPokoju: this['in'];
    oprócz: this['except'];
    nasłuchuj: this['listen'];
    zamknij: this['close'];
    limitCzasu: this['timeout'];
    emitujMiędzySerwerami: this['serverSideEmit'];
    pobierzGniazda: this['fetchSockets'];
    dołączGniazda: this['socketsJoin'];
    opuśćGniazda: this['socketsLeave'];
    rozłączGniazda: this['disconnectSockets'];
    readonly lokalnie: this['local'];
    readonly ulotnie: this['volatile'];
  }

  interface Namespace<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia, ServerSideEvents extends Zdarzenia, SocketData> {
    na: this['on'];
    raz: this['once'];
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
  }

  interface Socket<ListenEvents extends Zdarzenia, EmitEvents extends Zdarzenia, ServerSideEvents extends Zdarzenia, SocketData> {
    na: this['on'];
    raz: this['once'];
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

/** Polskie gettery na prototypie; funkcje są wiązane z obiektem. */
function aliasy(prototyp: object, ...tabele: Record<string, string>[]): void {
  for (const [polska, angielska] of tabele.flatMap((t) => Object.entries(t))) {
    Object.defineProperty(prototyp, polska, {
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

aliasy(Server.prototype, NADAWANIE, GNIAZDA, ZDARZENIA, SERWER);
aliasy(Namespace.prototype, NADAWANIE, GNIAZDA, ZDARZENIA, PRZESTRZEŃ);
aliasy(Socket.prototype, NADAWANIE, ZDARZENIA, GNIAZDO);
// BroadcastOperator nie jest eksportowany przez wejście ESM, więc bierzemy jego prototyp z instancji.
aliasy(Object.getPrototypeOf(new Server().local), NADAWANIE, GNIAZDA, ZBIOROWE);

/** `new Server(...)` z polskimi nazwami. */
export function utwórzSerwer<
  Odbierane extends Zdarzenia = DefaultEventsMap,
  Wysyłane extends Zdarzenia = Odbierane,
  MiędzySerwerami extends Zdarzenia = DefaultEventsMap,
  DaneGniazda = any,
>(
  serwerLubPort?: ConstructorParameters<typeof Server>[0],
  opcje?: Partial<ServerOptions>,
): Server<Odbierane, Wysyłane, MiędzySerwerami, DaneGniazda> {
  return new Server<Odbierane, Wysyłane, MiędzySerwerami, DaneGniazda>(serwerLubPort as never, opcje);
}

export type { Server as Serwer, Socket as Gniazdo, Namespace as PrzestrzeńNazw, ServerOptions as OpcjeSerwera } from 'socket.io';

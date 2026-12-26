import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { describe, it } from 'node:test';
import { Server } from 'socket.io';
import { utwórzSerwer } from '../src/index.js';
import { NodeWebSocket, połącz, Zarządca } from '../src/klient.js';

/** Serwer na wolnym porcie; `gniazdo` odsyła to, co dostanie, z danymi uwierzytelnienia. */
async function uruchom() {
  const http = createServer().listen(0);
  await new Promise((gotowe) => http.once('listening', gotowe));
  const serwer = utwórzSerwer(http);
  serwer.na('połączenie', (gniazdo) => {
    gniazdo.na('echo', (tekst: string, potwierdź: (odpowiedź: string) => void) =>
      potwierdź(`${gniazdo.uścisk.auth.kto}:${tekst}`),
    );
  });
  return { serwer, adres: `http://127.0.0.1:${(http.address() as AddressInfo).port}` };
}

const połączono = (gniazdo: ReturnType<typeof połącz>) =>
  new Promise<void>((gotowe, błąd) => {
    gniazdo.raz('połączenie', () => gotowe());
    gniazdo.raz('błądPołączenia', błąd);
  });

describe('@polishts/socket-io/klient', () => {
  it('łączy się z polskimi opcjami, zdarzeniami i metodami', async () => {
    const { serwer, adres } = await uruchom();
    const gniazdo = połącz(adres, { transporty: ['websocket'], ponawiajPołączenie: false, uwierzytelnienie: { kto: 'Ala' } });
    try {
      await połączono(gniazdo);
      assert.ok(gniazdo.połączone);
      assert.equal(gniazdo.rozłączone, false);
      assert.equal(await gniazdo.limitCzasu(2000).emitujZPotwierdzeniem('echo', 'hej'), 'Ala:hej');
      assert.ok(gniazdo.zarządca.opcje.transports?.[0] === 'websocket');
      assert.equal(gniazdo.zarządca.ponawiajPołączenie(), false);
      const powód = new Promise<string>((gotowe) => gniazdo.raz('rozłączenie', gotowe));
      gniazdo.rozłącz();
      assert.equal(await powód, 'io client disconnect');
    } finally {
      gniazdo.zamknij();
      await serwer.zamknij();
    }
  });

  it('tworzy zarządcę i gniazdo z polskimi opcjami', async () => {
    const { serwer, adres } = await uruchom();
    const zarządca = new Zarządca(adres, { łączAutomatycznie: false, ponawiajPołączenie: false, transporty: ['websocket'] });
    const gniazdo = zarządca.gniazdo('/', { uwierzytelnienie: { kto: 'Ola' } });
    try {
      const otwarto = new Promise<void>((gotowe) => zarządca.raz('open', () => gotowe()));
      gniazdo.otwórz();
      await Promise.all([otwarto, połączono(gniazdo)]);
      assert.equal(await gniazdo.limitCzasu(2000).emitujZPotwierdzeniem('echo', 'cześć'), 'Ola:cześć');
    } finally {
      gniazdo.zamknij();
      await serwer.zamknij();
    }
  });

  it('woła polskie metody nadpisane we własnym transporcie, a `super` daje oryginał', async () => {
    const { serwer, adres } = await uruchom();
    const ślad = new Set<string>();
    class Mój extends NodeWebSocket {
      override utwórzGniazdo(uri: string, protokoły: string | string[] | undefined, opcje: Record<string, any>) {
        ślad.add('utwórzGniazdo');
        return super.utwórzGniazdo(uri, protokoły, opcje);
      }
      override wykonajOtwarcie(): void {
        ślad.add('wykonajOtwarcie');
        super.wykonajOtwarcie();
      }
      override przyOtwarciu(): void {
        ślad.add('przyOtwarciu');
        super.przyOtwarciu();
        ślad.add(`${this.stanGotowości} ${this.zapisywalne} ${this.nazwa}`);
      }
      override wykonajZapis(pakiet: any, dane: any): void {
        ślad.add('wykonajZapis');
        super.wykonajZapis(pakiet, dane);
      }
    }
    const gniazdo = połącz(adres, { transporty: [Mój], ponawiajPołączenie: false, uwierzytelnienie: { kto: 'Ela' } });
    try {
      await połączono(gniazdo);
      assert.equal(await gniazdo.limitCzasu(2000).emitujZPotwierdzeniem('echo', 'x'), 'Ela:x');
      assert.deepEqual([...ślad], ['wykonajOtwarcie', 'utwórzGniazdo', 'przyOtwarciu', 'open true websocket', 'wykonajZapis']);
    } finally {
      gniazdo.zamknij();
      await serwer.zamknij();
    }
  });

  it('angielskie nadpisania transportu i serwera działają razem z polskimi, bez zapętlenia', async () => {
    const { serwer, adres } = await uruchom();
    let angielskie = 0;
    let polskie = 0;
    class Mój extends NodeWebSocket {
      protected override onOpen(): void {
        angielskie++;
        super.onOpen();
      }
    }
    class Głębszy extends Mój {
      override przyOtwarciu(): void {
        polskie++;
        super.przyOtwarciu();
      }
    }
    const gniazdo = połącz(adres, { transporty: [Głębszy], ponawiajPołączenie: false });
    try {
      await połączono(gniazdo);
      assert.deepEqual([angielskie, polskie], [1, 1]);
    } finally {
      gniazdo.zamknij();
      await serwer.zamknij();
    }
  });

  it('daje polskie nazwy chronionych `emitReserved` i `emitUntyped` w podklasie serwera', () => {
    class Mój extends Server {
      ogłoś(tekst: string) {
        this.emitujZastrzeżone('new_namespace', tekst);
        this.emitujNietypowane('new_namespace', `${tekst}!`);
      }
    }
    const serwer = new Mój();
    const odebrane: unknown[] = [];
    // `serwer.on` nasłuchuje na przestrzeni `/`, a emitReserved wysyła na samym serwerze.
    EventEmitter.prototype.on.call(serwer, 'new_namespace', (x: unknown) => odebrane.push(x));
    serwer.ogłoś('hej');
    assert.deepEqual(odebrane, ['hej', 'hej!']);
  });
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { utwórzSerwer } from '../src/index.js';

// `ws` jest zależnością Engine.IO, więc bierzemy go przez socket.io.
const { WebSocketServer } = createRequire(createRequire(import.meta.url).resolve('socket.io'))('ws');

test('polskie nazwy zdarzeń, klucze opcji i aliasy składowych', () => {
  const serwer = utwórzSerwer(undefined, { ścieżka: '/ws', odstępPing: 1000 });
  let gniazdo: unknown;
  serwer.na('połączenie', (g) => { gniazdo = g.id; });
  serwer.sockets.emit('connection' as never);
  assert.equal(serwer.ścieżka(), '/ws');
  assert.equal(serwer.sockets.listenerCount('connection'), 1);
  assert.equal(serwer.gniazda, serwer.sockets);
  assert.equal(serwer.koder, serwer.encoder);
  void gniazdo;
});

test('polskie klucze opcji serwera i silnika, także w podłącz i nasłuchuj', async () => {
  const opcje = {
    sprzątajPustePodprzestrzenie: true,
    zezwólNaEIO3: true,
    zezwólNaUlepszenia: false,
    zezwólNaŻądanie: (_ż: unknown, ok: (błąd: null, tak: boolean) => void) => ok(null, true),
    ciasteczko: { name: 'c' },
    kompresjaHttp: false as const,
    kompresjaWiadomości: { threshold: 10 },
    limitCzasuTreściŻądaniaHttp: 1234,
    pakietPoczątkowy: 'cześć',
    maksBuforowanychFragmentów: 7,
    limitCzasuUlepszenia: 4321,
    silnikWs: WebSocketServer,
    dodajUkośnikNaKońcu: false,
    niszczUlepszenia: false,
    limitCzasuNiszczeniaUlepszenia: 99,
  };
  const oczekiwane = {
    allowEIO3: true,
    allowUpgrades: false,
    cookie: { name: 'c', path: '/', httpOnly: true, sameSite: 'lax' },
    httpCompression: false,
    httpRequestBodyTimeout: 1234,
    initialPacket: 'cześć',
    maxBufferedChunks: 7,
    upgradeTimeout: 4321,
    perMessageDeflate: { threshold: 10 },
    wsEngine: WebSocketServer,
  };
  const zPierwszego = utwórzSerwer(opcje) as any;
  assert.equal(zPierwszego.opts.cleanupEmptyChildNamespaces, true);
  assert.equal(zPierwszego.opts.addTrailingSlash, false);
  assert.equal(zPierwszego.opts.destroyUpgrade, false);
  assert.equal(zPierwszego.opts.destroyUpgradeTimeout, 99);
  assert.equal(typeof zPierwszego.opts.allowRequest, 'function');
  for (const metoda of ['podłącz', 'nasłuchuj'] as const) {
    const serwer = utwórzSerwer();
    const http = createServer();
    serwer[metoda](http, opcje);
    const silnik = (serwer as any).engine.opts;
    for (const [klucz, wartość] of Object.entries(oczekiwane)) assert.deepEqual(silnik[klucz], wartość, `${metoda}: ${klucz}`);
    await serwer.zamknij();
  }
});

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';

// Bez socket.io-client: minimalny klient protokołu Socket.IO na wbudowanym WebSocket.
const skrypt = `
const { zbuduj } = await import('./test/przyklad.plts');
const { createServer } = await import('node:net');
const port = await new Promise((ok) => { const s = createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
const serwer = zbuduj(port);

async function klient(auth) {
  const ws = new WebSocket('ws://127.0.0.1:' + port + '/socket.io/?EIO=4&transport=websocket');
  const kolejka = [];
  let czeka;
  ws.onmessage = ({ data }) => {
    if (data === '2') return ws.send('3');
    if (czeka) { czeka(data); czeka = undefined; } else kolejka.push(data);
  };
  const następny = () => kolejka.length ? Promise.resolve(kolejka.shift()) : new Promise((ok) => (czeka = ok));
  await następny();
  ws.send('40' + JSON.stringify(auth ?? {}));
  return { ws, następny };
}
const zdarzenie = (p) => JSON.parse(p.slice(p.indexOf('[')));

const odrzucony = await klient({ token: 'zly' });
const błąd = await odrzucony.następny();
const a = await klient();
await a.następny();
const witajA = zdarzenie(await a.następny())[0];
const b = await klient();
await b.następny();
await b.następny();

a.ws.send('421["dolacz","kuchnia"]');
const potwierdzenie = await a.następny();
a.ws.send('42["wiadomosc","hej"]');
const uA = zdarzenie(await a.następny());
const uB = zdarzenie(await b.następny());
console.log(JSON.stringify([błąd, witajA, potwierdzenie, [uA[0], uA[2]], uB]));
for (const k of [a, b, odrzucony]) k.ws.close();
await serwer.zamknij();
`;

describe('@polishts/socket-io', () => {
  it('obsługuje prawdziwe połączenia socket.io na serwerze napisanym w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), [
      '44{"message":"brak dostępu"}',
      'witaj',
      '431[1]',
      ['wiadomosc', 'hej'],
      ['wiadomosc', 'rozgłoszenie', 'hej'],
    ]);
  });
});

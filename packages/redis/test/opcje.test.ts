import assert from 'node:assert/strict';
import { createServer, type AddressInfo, type Socket } from 'node:net';
import { describe, it } from 'node:test';
import { utwórzKlienta } from '../src/index.js';

/** Serwer, który zapamiętuje polecenia i odpowiada najprostszą poprawną odpowiedzią. */
async function atrapaSerwera() {
  const wysłane: string[] = [];
  const połączenia = new Set<Socket>();
  const serwer = createServer((gniazdo) => {
    połączenia.add(gniazdo);
    gniazdo.setEncoding('utf8');
    gniazdo.on('data', (porcja: string) => {
      const wiersze = porcja.split('\r\n');
      for (let i = 0; i < wiersze.length - 1; ) {
        const ile = Number(wiersze[i]!.slice(1));
        const polecenie = Array.from({ length: ile }, (_, n) => wiersze[i + 2 * n + 2]!);
        i += 2 * ile + 1;
        if (polecenie[0] === 'CLIENT') {
          gniazdo.write('+OK\r\n');
          continue;
        }
        wysłane.push(polecenie.join(' '));
        if (polecenie[0] === 'SCAN') gniazdo.write('*2\r\n$1\r\n0\r\n*0\r\n');
        else if (polecenie[0] === 'ZRANGE') gniazdo.write('*0\r\n');
        else if (polecenie[0] === 'XREAD') gniazdo.write('$-1\r\n');
        else gniazdo.write('+OK\r\n');
      }
    });
  });
  await new Promise<void>((gotowe) => serwer.listen(0, '127.0.0.1', gotowe));
  return {
    wysłane,
    port: (serwer.address() as AddressInfo).port,
    zamknij() {
      for (const gniazdo of połączenia) gniazdo.destroy();
      serwer.close();
    },
  };
}

describe('@polishts/redis: opcje po polsku', () => {
  it('przekłada opcje poleceń, modułów, transakcji i gniazda, a danych nie rusza', async () => {
    const serwer = await atrapaSerwera();
    const klient = utwórzKlienta({ gniazdo: { host: '127.0.0.1', port: serwer.port, limitPołączenia: 2000, strategiaPonawiania: false } });
    try {
      assert.equal((klient.opcje?.socket as { connectTimeout?: number }).connectTimeout, 2000);
      await klient.połączSię();
      await klient.ustaw('k', 'v', { wygasaZa: 10, tylkoGdyBrak: true });
      await klient.ustaw('k', 'v', { wygasanie: { rodzaj: 'PX', wartość: 5 }, warunek: 'XX' });
      await klient.ustaw('k', 'v', { EX: 1 });
      await klient.przejrzyj('0', { wzorzec: 'a*', ile: 5 });
      await klient.dodajDoRankingu('z', [{ wynik: 1, wartość: 'x' }], { liczZmienione: true });
      await klient.zakresRankingu('z', 0, 1, { odwrotnie: true });
      await klient.czytajStrumień({ klucz: 's', identyfikator: '0' }, { ile: 1, czekaj: 1 });
      // Pola wpisu i haszy to dane: `ile` i `wzorzec` zostają.
      await klient.dodajDoStrumienia('s', '*', { ile: '1', wzorzec: 'x' });
      await klient.ustawPole('h', { ile: '1' });
      await klient.ft.utwórzIndeks('i', { wzorzec: { type: 'TEXT', sortowalne: true } }, { dla: 'HASH', przedrostek: 'p:' });
      await klient.json.ustaw('j', '$', { ile: 1 }, { tylkoGdyBrak: true });
      await klient.transakcja().ustaw('t', 'v', { wygasaZaMs: 3 }).wykonaj().catch(() => {});

      assert.deepEqual(serwer.wysłane.slice(0, 12), [
        'SET k v EX 10 NX',
        'SET k v PX 5 XX',
        'SET k v EX 1',
        'SCAN 0 MATCH a* COUNT 5',
        'ZADD z CH 1 x',
        'ZRANGE z 0 1 REV',
        'XREAD COUNT 1 BLOCK 1 STREAMS s 0',
        'XADD s * ile 1 wzorzec x',
        'HSET h ile 1',
        'FT.CREATE i ON HASH PREFIX 1 p: SCHEMA wzorzec TEXT SORTABLE',
        'JSON.SET j $ {"ile":1} NX',
        'MULTI',
      ]);
      assert.equal(serwer.wysłane[12], 'SET t v PX 3');
    } finally {
      if (klient.czyOtwarty) klient.zerwij();
      serwer.zamknij();
    }
  });
});

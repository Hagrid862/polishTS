import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer, type AddressInfo, type Server } from 'node:net';
import { after, before, describe, it } from 'node:test';
import { spolszcz, utwórzKlienta } from '../src/index.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

/** Atrapa serwera Redis: tylko tyle protokołu RESP2 i poleceń, ile potrzebują testy. */
function atrapaSerwera(): Server {
  const dane = new Map<string, any>();
  const tekst = (s: string | null) => (s === null ? '$-1\r\n' : `$${Buffer.byteLength(s)}\r\n${s}\r\n`);
  const lista = (elementy: string[]) => `*${elementy.length}\r\n${elementy.map(tekst).join('')}`;
  const liczba = (n: number) => `:${n}\r\n`;
  const wykonaj = ([polecenie = '', klucz = '', ...reszta]: string[]): string => {
    switch (polecenie.toUpperCase()) {
      case 'CLIENT': return '+OK\r\n';
      case 'PING': return '+PONG\r\n';
      case 'SET': dane.set(klucz, reszta[0]); return '+OK\r\n';
      case 'GET': return tekst(dane.get(klucz) ?? null);
      case 'DEL': return liczba([klucz, ...reszta].filter((k) => dane.delete(k)).length);
      case 'INCR': dane.set(klucz, String(Number(dane.get(klucz) ?? 0) + 1)); return liczba(Number(dane.get(klucz)));
      case 'HSET': {
        const pola = dane.get(klucz) ?? new Map<string, string>();
        for (let i = 0; i < reszta.length; i += 2) pola.set(reszta[i], reszta[i + 1]);
        dane.set(klucz, pola);
        return liczba(reszta.length / 2);
      }
      case 'HGETALL': return lista([...(dane.get(klucz) ?? new Map())].flat() as string[]);
      case 'SADD': dane.set(klucz, new Set([...(dane.get(klucz) ?? []), ...reszta])); return liczba(reszta.length);
      case 'SMEMBERS': return lista([...(dane.get(klucz) ?? [])]);
      default: return `-ERR nieznane polecenie ${polecenie}\r\n`;
    }
  };
  return createServer((gniazdo) => {
    let bufor = '';
    let kolejka: string[][] | undefined;
    gniazdo.setEncoding('utf8');
    gniazdo.on('data', (porcja) => {
      bufor += porcja;
      for (;;) {
        const wiersze = bufor.split('\r\n');
        const ile = Number(wiersze[0]?.slice(1));
        if (wiersze.length < 2 * ile + 2) return;
        const argumenty = Array.from({ length: ile }, (_, i) => wiersze[2 * i + 2]!);
        bufor = wiersze.slice(2 * ile + 1).join('\r\n');
        const nazwa = argumenty[0]!.toUpperCase();
        if (nazwa === 'MULTI') {
          kolejka = [];
          gniazdo.write('+OK\r\n');
        } else if (nazwa === 'EXEC') {
          const odpowiedzi = (kolejka ?? []).map(wykonaj);
          kolejka = undefined;
          gniazdo.write(`*${odpowiedzi.length}\r\n${odpowiedzi.join('')}`);
        } else if (kolejka) {
          kolejka.push(argumenty);
          gniazdo.write('+QUEUED\r\n');
        } else gniazdo.write(wykonaj(argumenty));
        if (!bufor) return;
      }
    });
  });
}

const serwer = atrapaSerwera();
let url = '';

before(async () => {
  await new Promise<void>((gotowe) => serwer.listen(0, '127.0.0.1', gotowe));
  url = `redis://127.0.0.1:${(serwer.address() as AddressInfo).port}`;
});
after(() => serwer.close());

describe('@polishts/redis', () => {
  it('uruchamia przykład napisany w PolishTS', async () => {
    const skrypt = `
      const { przykład } = await import('./test/przyklad.plts');
      console.log(JSON.stringify(await przykład(process.argv[1])));
    `;
    // Nie spawnSync: atrapa serwera działa w tym procesie.
    const proces = spawn(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt, url], { timeout: 20000 });
    let wyjście = '';
    let błędy = '';
    proces.stdout.on('data', (d) => (wyjście += d));
    proces.stderr.on('data', (d) => (błędy += d));
    const kod = await new Promise((gotowe) => proces.on('close', gotowe));
    assert.equal(kod, 0, błędy);
    assert.deepEqual(JSON.parse(wyjście), {
      powitanie: 'cześć',
      licznik: 1,
      osoba: { imie: 'Ola', miasto: 'Gdańsk' },
      tagi: ['pl', 'ts'],
      ustawiono: 'OK',
      suma: 3,
      tekst: '1',
      skasowane: 2,
    });
  });

  it('zachowuje typy odpowiedzi i angielskie nazwy na prawdziwym kliencie', async () => {
    const klient = await utwórzKlienta({ url }).połączSię();
    try {
      await klient.set('x', '1');
      const wartość = await klient.pobierz('x');
      potwierdź<Równe<typeof wartość, string | null>>();
      assert.equal(wartość, '1');
      assert.equal(await klient.ping(), 'PONG');
      const odpowiedzi = await klient.transakcja().zwiększ('x').pobierz('x').wykonaj();
      potwierdź<Równe<typeof odpowiedzi, [number, string | null]>>();
      assert.deepEqual(odpowiedzi, [2, '2']);
    } finally {
      await klient.zamknij();
    }
  });

  it('dodaje aliasy do dowolnego obiektu podobnego do klienta', async () => {
    class Atrapa {
      #dane = new Map<string, number>();
      async incr(klucz: string) {
        this.#dane.set(klucz, (this.#dane.get(klucz) ?? 0) + 1);
        return this.#dane.get(klucz)!;
      }
    }
    const klient = spolszcz(new Atrapa());
    assert.equal(await klient.zwiększ('a'), 1);
    assert.equal(await klient.incr('a'), 2);
    assert.equal('pobierz' in klient, false);
  });
});

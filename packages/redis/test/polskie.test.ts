import assert from 'node:assert/strict';
import { createServer, type AddressInfo, type Socket } from 'node:net';
import { describe, it } from 'node:test';
import {
  BłądStrategiiPonawiania,
  OdpowiedźZBłędami,
  OdpowiedźZBłędem,
  PamięćPoStronieKlienta,
  utwórzKlaster,
  utwórzKlienta,
  utwórzPulęKlientów,
  utwórzStrażnika,
  zdefiniujSkrypt,
} from '../src/index.js';
import { KLIENT, MODUŁY, POLECENIA, TRANSAKCJA } from '../src/polecenia.js';

type Tabela = Readonly<Record<string, string>>;

/** Wszystkie metody obiektu i jego prototypów, bez zapisu wielkimi literami (nazw protokołu). */
function metody(obiekt: object): string[] {
  const nazwy = new Set<string>();
  for (let o: object | null = obiekt; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
    for (const [nazwa, opis] of Object.entries(Object.getOwnPropertyDescriptors(o))) {
      // Bez pól wewnętrznych (`_…`), klasy transakcji (`Multi`) i zapisu protokołu.
      if (typeof opis.value === 'function' && !['constructor', 'Multi'].includes(nazwa) && !/^_(?!list$)|^[A-Z0-9_-]+$/.test(nazwa)) nazwy.add(nazwa);
    }
  }
  return [...nazwy];
}

/** Metody EventEmittera (polskie nazwy daje im `@polishts/wbudowane`) i nazwy takie same po polsku. */
const POZA_TABELĄ = new Set([
  'on', 'once', 'off', 'emit', 'addListener', 'removeListener', 'removeAllListeners', 'prependListener', 'prependOnceListener',
  'listeners', 'rawListeners', 'listenerCount', 'eventNames', 'setMaxListeners', 'getMaxListeners',
  'echo', 'ping', 'connect', 'duplicate', 'createPool', 'multi', 'execTyped',
]);

/** Podmienia angielską metodę na atrapę i sprawdza, że polska nazwa trafia właśnie w nią. */
function sprawdźPrzekierowania(obiekt: any, tabela: Tabela): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (typeof obiekt[angielska] !== 'function') continue;
    let argumenty: unknown[] | undefined;
    Object.defineProperty(obiekt, angielska, { configurable: true, writable: true, value: (...a: unknown[]) => (argumenty = a) });
    obiekt[polska]('k', 1);
    delete obiekt[angielska];
    assert.deepEqual(argumenty, ['k', 1], `${polska} → ${angielska}`);
  }
}

describe('@polishts/redis: wszystkie polecenia po polsku', () => {
  it('każde polecenie klienta, transakcji i modułu ma polską nazwę, która w nie trafia', () => {
    const klient = utwórzKlienta() as any;
    const transakcja = klient.transakcja();
    const angielskie = (tabela: Tabela) => new Set(Object.values(tabela));

    const znane = angielskie({ ...POLECENIA, ...KLIENT });
    const polskie = new Set(Object.keys({ ...POLECENIA, ...KLIENT }));
    assert.deepEqual(metody(klient).filter((n) => !znane.has(n) && !polskie.has(n) && !POZA_TABELĄ.has(n) && !['gdy', 'połączSię', 'powiel', 'utwórzPulę', 'transakcja'].includes(n)), []);
    for (const polska of polskie) assert.ok(polska === angielskiOdpowiednik(polska) || !znane.has(polska), `${polska} to angielska nazwa innego polecenia`);
    sprawdźPrzekierowania(klient, { ...POLECENIA, ...KLIENT });
    sprawdźPrzekierowania(transakcja, { ...POLECENIA, ...TRANSAKCJA });

    for (const [moduł, tabela] of Object.entries(MODUŁY)) {
      for (const cel of [klient, transakcja]) {
        const nazwane = angielskie(tabela);
        const brakujące = metody(cel[moduł]).filter((n) => !nazwane.has(n) && !Object.hasOwn(tabela, n) && n !== 'ping');
        assert.deepEqual(brakujące, [], moduł);
        sprawdźPrzekierowania(cel[moduł], tabela);
      }
    }

    function angielskiOdpowiednik(polska: string): string {
      return ({ ...POLECENIA, ...KLIENT } as Tabela)[polska]!;
    }
  });

  it('wysyła polecenia modułów i zachowuje opcje pośrednika', async () => {
    const wysłane: string[][] = [];
    const połączenia = new Set<Socket>();
    // Otwarty klient trzyma proces przy życiu (i łączy się ponownie), więc po nieudanej asercji też go zrywamy.
    const otwarte: { czyOtwarty: boolean; zerwij(): unknown }[] = [];
    const serwer = createServer((gniazdo) => {
      połączenia.add(gniazdo);
      gniazdo.setEncoding('utf8');
      gniazdo.on('data', (porcja: string) => {
        const wiersze = porcja.split('\r\n');
        for (let i = 0; i < wiersze.length - 1; ) {
          const ile = Number(wiersze[i]!.slice(1));
          const polecenie = Array.from({ length: ile }, (_, n) => wiersze[i + 2 * n + 2]!);
          i += 2 * ile + 1;
          wysłane.push(polecenie);
          if (polecenie[0] === 'CLUSTER') gniazdo.write('-ERR nie jestem klastrem\r\n');
          else gniazdo.write(polecenie[0] === 'JSON.GET' || polecenie[0] === 'GET' ? '$1\r\n1\r\n' : '+OK\r\n');
        }
      });
    });
    await new Promise<void>((gotowe) => serwer.listen(0, '127.0.0.1', gotowe));
    const adres = `redis://127.0.0.1:${(serwer.address() as AddressInfo).port}`;
    try {
      const klient = utwórzKlienta({ adres, pamięćPoStronieKlienta: undefined });
      otwarte.push(klient);
      await klient.połączSię();
      assert.equal(klient.czyOtwarty, true);
      assert.equal(klient.czyGotowy, true);
      assert.equal(klient.opcje?.url, adres);
      await klient.json.ustaw('k', '$', 1);
      await klient.jakNajszybciej().pobierz('k');
      await klient.zOpcjamiPoleceń({}).pobierz('k');
      assert.deepEqual(wysłane.filter((p) => p[0] !== 'CLIENT').map((p) => p[0]), ['JSON.SET', 'GET', 'GET']);
      await klient.zamknij();

      const pula = utwórzPulęKlientów({ adres }, { maksimum: 2 });
      otwarte.push(pula);
      await pula.połączSię();
      assert.ok(pula.liczbaKlientów >= 1);
      assert.equal(await pula.pobierz('k'), '1');
      await pula.zamknij();

      wysłane.length = 0;
      const klaster = utwórzKlaster({ węzłyPoczątkowe: [{ adres, gniazdo: { reconnectStrategy: false } }] });
      klaster.gdy('błąd', () => {});
      await assert.rejects(klaster.połączSię());
      assert.ok(wysłane.some((p) => p[0] === 'CLUSTER'), 'klaster łączy się z węzłem z polskich opcji');
    } finally {
      for (const klient of otwarte) if (klient.czyOtwarty) klient.zerwij();
      for (const gniazdo of połączenia) gniazdo.destroy();
      serwer.close();
    }
  });

  it('przyjmuje polskie klucze strażnika, skryptu i pamięci po stronie klienta', () => {
    // Bez przełożenia `sentinelRootNodes` konstruktor rzuciłby błąd.
    const strażnik = utwórzStrażnika({ nazwa: 'główny', węzłyStrażników: [{ host: '127.0.0.1', port: 1 }] });
    assert.equal(strażnik.czyOtwarty, false);
    assert.equal(typeof strażnik.pobierzWęzełStrażnika, 'function');

    const skrypt = zdefiniujSkrypt({
      skrypt: 'return 1',
      liczbaKluczy: 0,
      parsujPolecenie() {},
      przekształćOdpowiedź: (odpowiedź: unknown) => odpowiedź as number,
    });
    assert.equal(skrypt.SCRIPT, 'return 1');
    assert.equal(skrypt.NUMBER_OF_KEYS, 0);
    assert.match(skrypt.SHA1, /^[0-9a-f]{40}$/);
    assert.equal(typeof skrypt.parseCommand, 'function');

    const pamięć = new PamięćPoStronieKlienta({ maksWpisów: 5, czasŻycia: 100 });
    assert.equal(pamięć.maksWpisów, 5);
    assert.equal(pamięć.ttl, 100);
    assert.equal(pamięć.rozmiar(), 0);
    assert.deepEqual(pamięć.statystyki(), pamięć.stats());
  });

  it('daje polskie pola błędom', () => {
    const źródło = new Error('a');
    const błąd = new BłądStrategiiPonawiania(źródło, new Error('b'));
    assert.equal(błąd.oryginalnyBłąd, źródło);
    const zbiorczy = new OdpowiedźZBłędami([new OdpowiedźZBłędem('x')], [0]);
    assert.equal(zbiorczy.odpowiedzi.length, 1);
    assert.deepEqual(zbiorczy.indeksyBłędów, [0]);
  });
});

// Tylko sprawdzanie typów: polskie nazwy modułów w kliencie i w transakcji.
export async function typyPoPolsku(): Promise<void> {
  const klient = utwórzKlienta();
  const [ustawiono, odczytano] = await klient.transakcja().json.ustaw('k', '$', []).dodajDoZbioru('z', 'a').wykonaj();
  const odpowiedź: 'OK' | null = ustawiono as 'OK' | null;
  const liczba: number = odczytano;
  await klient.json.długośćTablicy('k');
  await klient.jakNajszybciej().jakNajszybciej().ft.szukaj('indeks', '*');
  void odpowiedź;
  void liczba;
}

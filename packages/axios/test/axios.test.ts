import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import { czyAnulowane, czyBłądHttp, http, naFormData, naKonfiguracjęAxios, NagłówkiAxios, utwórzKlienta, type Klient } from '../src/index.js';

const serwer = createServer((req, res) => {
  const url = new URL(req.url!, 'http://localhost');
  let treść = '';
  req.on('data', (porcja) => (treść += porcja));
  req.on('end', () => {
    const json = (status: number, dane: unknown) => res.writeHead(status, { 'content-type': 'application/json', 'x-test': 'tak' }).end(JSON.stringify(dane));
    if (url.pathname === '/wolne') return void setTimeout(() => json(200, {}), 500);
    if (url.pathname === '/brak') return void json(404, { powód: 'nie ma' });
    if (url.pathname === '/osoby' && req.method === 'GET') return void json(200, [{ id: 1, imie: 'Ola' }]);
    if (url.pathname === '/osoby') return void json(201, { id: 2, ...JSON.parse(treść) });
    json(200, { metoda: req.method, parametry: Object.fromEntries(url.searchParams), nagłówki: req.headers, treść });
  });
});

let adres = '';
let api: Klient;

const błądZ = async (obietnica: Promise<unknown>): Promise<Error> => {
  try {
    await obietnica;
  } catch (błąd) {
    return błąd as Error;
  }
  return assert.fail('expected a rejection');
};

describe('@polishts/axios', () => {
  before(async () => {
    await new Promise<void>((gotowe) => serwer.listen(0, '127.0.0.1', gotowe));
    adres = `http://127.0.0.1:${(serwer.address() as AddressInfo).port}`;
    api = utwórzKlienta({ adresBazowy: adres, nagłówki: { 'x-klucz': 'tajne' } });
  });
  after(() => {
    serwer.closeAllConnections();
    serwer.close();
  });

  it('uruchamia przykład napisany w PolishTS', async () => {
    const skrypt = `
      const { przykład } = await import('./test/przyklad.plts');
      console.log(JSON.stringify(await przykład(${JSON.stringify(adres)})));
    `;
    // spawn, nie spawnSync: serwer działa w tym procesie.
    const proces = spawn(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { timeout: 20000 });
    let wyjście = '';
    let błędy = '';
    proces.stdout.on('data', (d) => (wyjście += d));
    proces.stderr.on('data', (d) => (błędy += d));
    const kod = await new Promise((gotowe) => proces.on('close', gotowe));
    assert.equal(kod, 0, błędy);
    assert.deepEqual(JSON.parse(wyjście), { imiona: ['Ola'], status: 201, id: 2, błąd: 'Żądanie nie powiodło się: kod statusu 404' });
  });

  it('wysyła każdą metodą z polskimi opcjami', async () => {
    for (const [nazwa, metoda] of [['pobierz', 'GET'], ['skasuj', 'DELETE'], ['opcje', 'OPTIONS']] as const) {
      const { dane } = await api[nazwa]('/echo', { parametry: { q: 'ż' } });
      assert.equal(dane.metoda, metoda);
      assert.deepEqual(dane.parametry, { q: 'ż' });
      assert.equal(dane.nagłówki['x-klucz'], 'tajne');
    }
    for (const [nazwa, metoda] of [['dodaj', 'POST'], ['zastąp', 'PUT'], ['popraw', 'PATCH']] as const) {
      const { dane } = await api[nazwa]('/echo', { a: 1 });
      assert.equal(dane.metoda, metoda);
      assert.equal(dane.treść, '{"a":1}');
    }
    const formularz = await api.dodajFormularz('/echo', { pole: 'x' });
    assert.match(formularz.dane.nagłówki['content-type'], /^multipart\/form-data/);
    const odpowiedź = await api.żądanie({ adres: '/echo', metoda: 'post', dane: 'abc', uwierzytelnienie: { użytkownik: 'ola', hasło: 'kot' } });
    assert.equal(odpowiedź.dane.treść, 'abc');
    assert.equal(odpowiedź.dane.nagłówki.authorization, `Basic ${Buffer.from('ola:kot').toString('base64')}`);
    assert.equal(odpowiedź.nagłówki['x-test'], 'tak');
    assert.equal((await api.pobierzNagłówki('/echo')).status, 200);
    assert.equal(api.pobierzAdres({ adres: '/a', parametry: { b: 1 } }), `${adres}/a?b=1`);
    assert.equal((await http.pobierz(`${adres}/echo`)).dane.metoda, 'GET');
  });

  it('uruchamia przechwytywacze i zachowuje tłumaczenie po ich wyczyszczeniu', async () => {
    const klient = utwórzKlienta({ adresBazowy: adres });
    klient.przechwytywacze.żądanie.użyj((konfiguracja) => {
      konfiguracja.headers.set('x-dodany', '1');
      return konfiguracja;
    });
    let widziane = 0;
    const id = klient.przechwytywacze.odpowiedź.użyj((o) => ((widziane = o.dane ? o.status : 0), o));
    assert.equal((await klient.pobierz('/echo')).dane.nagłówki['x-dodany'], '1');
    assert.equal(widziane, 200);
    klient.przechwytywacze.odpowiedź.skasuj(id);
    klient.przechwytywacze.odpowiedź.wyczyść();
    assert.match((await błądZ(klient.pobierz('/brak'))).message, /^Żądanie nie powiodło się/);
  });

  it('zgłasza błędy po polsku', async () => {
    const błąd = await błądZ(api.pobierz('/brak'));
    assert.ok(czyBłądHttp<{ powód: string }>(błąd));
    assert.equal(błąd.odpowiedź?.dane.powód, 'nie ma');
    assert.equal(błąd.kod, 'ERR_BAD_REQUEST');

    assert.equal((await błądZ(api.pobierz('/wolne', { limitCzasu: 20 }))).message, 'Przekroczono limit czasu 20 ms');
    assert.equal((await błądZ(api.pobierz('/wolne', { limitCzasu: 20, timeoutErrorMessage: 'własny' }))).message, 'własny');

    const sterownik = new AbortController();
    const obietnica = błądZ(api.pobierz('/wolne', { sygnał: sterownik.signal }));
    sterownik.abort();
    const anulowany = await obietnica;
    assert.ok(czyAnulowane(anulowany));
    assert.equal(anulowany.message, 'Żądanie anulowane');

    assert.match((await błądZ(http.pobierz('http://127.0.0.1:1/'))).message, /^Połączenie odrzucone/);
    assert.equal((await api.pobierz('/brak', { sprawdźStatus: () => true })).status, 404);
  });
});

describe('polskie nazwy nagłówków i opcji formularza', () => {
  it('metody NagłówkiAxios działają na tych samych danych co angielskie', () => {
    const nagłówki = new NagłówkiAxios({ 'x-a': '1' });
    nagłówki.ustawTypTreści('text/plain');
    nagłówki.ustawDługośćTreści(3);
    nagłówki.ustawAkceptowaneTypy('application/json');
    nagłówki.ustawAkceptowaneKodowania('gzip');
    nagłówki.ustawKodowanieTreści('br');
    nagłówki.ustawAgentaUżytkownika('plts');
    nagłówki.ustawUwierzytelnienie('Bearer x');
    nagłówki.ustaw('set-cookie', ['a=1']);
    assert.equal(nagłówki.getContentType(), 'text/plain');
    assert.equal(nagłówki.pobierzTypTreści(), 'text/plain');
    assert.equal(String(nagłówki.pobierzDługośćTreści()), '3');
    assert.equal(nagłówki.pobierzAkceptowaneTypy(), 'application/json');
    assert.equal(nagłówki.pobierzAkceptowaneKodowania(), 'gzip');
    assert.equal(nagłówki.pobierzKodowanieTreści(), 'br');
    assert.equal(nagłówki.pobierzAgentaUżytkownika(), 'plts');
    assert.equal(nagłówki.pobierzUwierzytelnienie(), 'Bearer x');
    assert.deepEqual(nagłówki.pobierzUstawianeCiasteczka(), ['a=1']);
    assert.ok(nagłówki.maTypTreści() && nagłówki.maDługośćTreści() && nagłówki.maAkceptowaneTypy() && nagłówki.maAkceptowaneKodowania());
    assert.ok(nagłówki.maKodowanieTreści() && nagłówki.maAgentaUżytkownika() && nagłówki.maUwierzytelnienie() && nagłówki.ma('x-a'));
    assert.equal(nagłówki.pobierz('X-A'), '1');
    assert.ok(nagłówki.normalizuj(false) === nagłówki);
    assert.equal(nagłówki.sklej({ 'x-b': '2' }).pobierz('x-b'), '2');
    nagłówki.skasuj('x-a');
    assert.equal(nagłówki.ma('x-a'), false);
    assert.ok(!('ustaw' in nagłówki.toJSON()));
    nagłówki.wyczyść();
    assert.deepEqual(Object.keys(nagłówki.toJSON()), []);
  });

  it('naFormData i serializatory przyjmują polskie klucze', () => {
    const formularz = naFormData({ a: { b: 1 }, c: [2] }, new FormData(), { kropki: true, indeksy: true }) as FormData;
    assert.deepEqual([...formularz.keys()].sort(), ['a.b', 'c.0']);
    assert.throws(() => naFormData({ a: { b: { c: 1 } } }, new FormData(), { maksGłębia: 1 }));
    const klient = utwórzKlienta({ adresBazowy: 'http://x' });
    assert.equal(klient.pobierzAdres({ adres: '/a', parametry: { a: { b: 1 } }, serializatorParametrów: { kropki: true } }), 'http://x/a?a.b=1');
  });
});

describe('polskie pola w defaults i przechwytywaczach', () => {
  const echo = createServer((req, res) => res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ url: req.url, nagłówki: req.headers })));
  let baza = '';
  before(async () => {
    await new Promise<void>((gotowe) => echo.listen(0, '127.0.0.1', gotowe));
    baza = `http://127.0.0.1:${(echo.address() as AddressInfo).port}`;
  });
  after(() => {
    echo.closeAllConnections();
    echo.close();
  });

  it('domyślne czyta i zapisuje pod angielskimi nazwami', async () => {
    const klient = utwórzKlienta();
    klient.domyślne.adresBazowy = baza;
    klient.domyślne.limitCzasu = 4321;
    klient.domyślne.nagłówki.wspólne['x-wszystkie'] = 'a';
    klient.domyślne.nagłówki.pobierz['x-get'] = 'b';
    assert.equal(klient.axios.defaults.baseURL, baza);
    assert.equal(klient.domyślne.timeout, 4321);
    assert.ok(!Object.keys(klient.domyślne).includes('limitCzasu'));
    const { dane, konfiguracja } = await klient.pobierz<{ nagłówki: Record<string, string> }>('/a');
    assert.equal(dane.nagłówki['x-wszystkie'], 'a');
    assert.equal(dane.nagłówki['x-get'], 'b');
    assert.equal(konfiguracja.limitCzasu, 4321);
    assert.equal(konfiguracja.adres, '/a');
    assert.equal(konfiguracja.nagłówki.pobierz('x-get'), 'b');
  });

  it('przechwytywacz żądań czyta i zmienia polskie pola, także przez kopię obiektu', async () => {
    const klient = utwórzKlienta({ adresBazowy: baza });
    const widziane: unknown[] = [];
    const pierwszy = klient.przechwytywacze.żądanie.użyj(
      (konfiguracja) => {
        widziane.push(konfiguracja.adres, konfiguracja.metoda);
        konfiguracja.parametry = { a: 1 };
        konfiguracja.nagłówki.ustaw('x-p', 'tak');
        return konfiguracja;
      },
      null,
      { synchronicznie: true, uruchomGdy: (konfiguracja) => konfiguracja.metoda === 'get' },
    );
    const { dane } = await klient.pobierz<{ url: string; nagłówki: Record<string, string> }>('/b');
    assert.deepEqual(widziane, ['/b', 'get']);
    assert.equal(dane.url, '/b?a=1');
    assert.equal(dane.nagłówki['x-p'], 'tak');
    await klient.dodaj('/b');
    assert.equal(widziane.length, 2);
    klient.przechwytywacze.żądanie.skasuj(pierwszy);

    klient.przechwytywacze.żądanie.użyj(async (konfiguracja) => ({ ...konfiguracja, adres: '/c', uwierzytelnienie: { użytkownik: 'u', hasło: 'h' } }));
    const druga = await klient.pobierz<{ url: string; nagłówki: Record<string, string> }>('/b');
    assert.equal(druga.dane.url, '/c');
    assert.equal(druga.dane.nagłówki['authorization'], `Basic ${Buffer.from('u:h').toString('base64')}`);
  });

  it('błąd ma konfigurację z polskimi polami, którą można ponowić', async () => {
    const klient = utwórzKlienta();
    const błąd = await błądZ(klient.pobierz('http://127.0.0.1:1/x', { limitCzasu: 1000 }));
    assert.ok(czyBłądHttp(błąd));
    const konfiguracja = błąd.konfiguracja!;
    assert.equal(konfiguracja.limitCzasu, 1000);
    konfiguracja.adres = `${baza}/ponów`;
    assert.equal((await klient.żądanie(konfiguracja)).status, 200);
  });
});

describe('@polishts/axios: klasy środowiska i formularza', () => {
  it('przyjmuje polskie nazwy klas w `środowisko` i `serializatorFormularza`', () => {
    const wynik = naKonfiguracjęAxios({
      środowisko: { DaneFormularza: FormData, pobierzZasób: fetch, ŻądanieHttp: Request, OdpowiedźHttp: Response as never },
      serializatorFormularza: { DaneBinarne: Blob },
    });
    assert.ok(wynik.env?.FormData === FormData);
    assert.ok((wynik.env as Record<string, unknown>)['fetch'] === fetch);
    assert.ok((wynik.env as Record<string, unknown>)['Request'] === Request);
    assert.ok((wynik.env as Record<string, unknown>)['Response'] === Response);
    assert.ok((wynik.formSerializer as { Blob?: unknown }).Blob === Blob);
  });
});

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { parsujFormularz, parsujJson, parsujSurowe, parsujTekst, statyczne, utwórzAplikację, utwórzTrasownik } from '../src/index.js';

const skrypt = `
const { zbuduj } = await import('./test/serwer.plts');
const serwer = zbuduj().nasłuchuj(0);
await new Promise((gotowe) => serwer.once('listening', gotowe));
const u = 'http://localhost:' + serwer.address().port;
const get = await fetch(u + '/osoby/Ola?ile=2');
const post = await fetch(u + '/osoby', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"imie":"Jan"}' });
const del = await fetch(u + '/osoby', { method: 'DELETE' });
const err = await fetch(u + '/blad');
const red = await fetch(u + '/stare', { redirect: 'manual' });
console.log(JSON.stringify([await get.text(), post.status, await post.json(), del.status, err.status, await err.json(), red.status, red.headers.get('location')]));
serwer.close();
`;

describe('@polishts/express', () => {
  it('obsługuje żądania do aplikacji napisanej w PolishTS', () => {
    const result = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), ['cześć Ola, 2', 201, ['Jan'], 204, 500, { błąd: 'bum' }, 301, '/nowe']);
  });
});

describe('polskie klucze opcji', () => {
  it('działają w parserach treści, plikach statycznych, trasowniku, zakresie i wysyłaniu plików', async () => {
    const katalog = await mkdtemp(path.join(tmpdir(), 'plts-express-'));
    await writeFile(path.join(katalog, 'strona.txt'), '0123456789');
    await writeFile(path.join(katalog, '.ukryty'), 'x');
    const aplikacja = utwórzAplikację();
    const ścisły = utwórzTrasownik({ ścisły: true, rozróżniajWielkośćLiter: true, scalajParametry: true });
    ścisły.pobierz('/Ola', (_żądanie, odpowiedź) => odpowiedź.wyślij('ok'));
    aplikacja.użyj('/t', ścisły);
    aplikacja.dodaj('/json', parsujJson({ ścisły: false, typ: '*/*', funkcjaOdtwarzająca: (_k: string, w: unknown) => (typeof w === 'number' ? w * 2 : w) }), (żądanie, odpowiedź) => {
      odpowiedź.json(żądanie.treść);
    });
    aplikacja.dodaj('/formularz', parsujFormularz({ rozszerzone: true, limitParametrów: 2 }), (żądanie, odpowiedź) => {
      odpowiedź.json(żądanie.treść);
    });
    aplikacja.dodaj('/tekst', parsujTekst({ typ: '*/*', domyślnyZestawZnaków: 'latin1' }), (żądanie, odpowiedź) => odpowiedź.wyślij(żądanie.treść));
    aplikacja.dodaj('/surowe', parsujSurowe({ typ: '*/*', limit: 1 }), (_żądanie, odpowiedź) => odpowiedź.wyślij('ok'));
    aplikacja.użyj('/s', statyczne(katalog, { rozszerzenia: ['txt'], plikiUkryte: 'deny', przepuszczaj: false, ustawNagłówki: (res) => res.setHeader('x-statyczny', '1') }));
    aplikacja.pobierz('/plik', (_żądanie, odpowiedź) => {
      odpowiedź.wyślijPlik('strona.txt', { katalogGłówny: katalog, początekZakresu: 1, koniecZakresu: 3, nagłówki: { 'x-plik': '1' } });
    });
    aplikacja.pobierz('/pobierz', (_żądanie, odpowiedź) => odpowiedź.pobierzPlik('strona.txt', 'a.txt', { katalogGłówny: katalog, maksWiek: 5000 }));
    aplikacja.pobierz('/zakres', (żądanie, odpowiedź) => {
      odpowiedź.skasujCiasteczko('a', { ścieżka: '/x', partycjonowane: true, bezpieczne: true });
      odpowiedź.json(żądanie.zakres(100, { połącz: true }));
    });
    const serwer = aplikacja.listen(0);
    try {
      const u = `http://127.0.0.1:${(serwer.address() as { port: number }).port}`;
      const wyślij = (adres: string, body: string, typ = 'application/json') => fetch(u + adres, { method: 'POST', headers: { 'content-type': typ }, body });
      assert.equal((await fetch(`${u}/t/ola`)).status, 404);
      assert.equal((await fetch(`${u}/t/Ola/`)).status, 404);
      assert.equal((await fetch(`${u}/t/Ola`)).status, 200);
      assert.equal(await (await wyślij('/json', '2')).text(), '4');
      assert.deepEqual(await (await wyślij('/formularz', 'a[b]=1', 'application/x-www-form-urlencoded')).json(), { a: { b: '1' } });
      assert.equal((await wyślij('/formularz', 'a=1&b=2&c=3', 'application/x-www-form-urlencoded')).status, 413);
      assert.equal(await (await wyślij('/tekst', 'abc', 'text/plain')).text(), 'abc');
      assert.equal((await wyślij('/surowe', 'abc')).status, 413);
      const statyczny = await fetch(`${u}/s/strona`);
      assert.equal(statyczny.headers.get('x-statyczny'), '1');
      assert.equal((await fetch(`${u}/s/.ukryty`)).status, 403);
      const plik = await fetch(`${u}/plik`);
      assert.equal(await plik.text(), '123');
      assert.equal(plik.headers.get('x-plik'), '1');
      const pobrany = await fetch(`${u}/pobierz`);
      assert.match(pobrany.headers.get('cache-control')!, /max-age=5\b/);
      assert.match(pobrany.headers.get('content-disposition')!, /a\.txt/);
      const zakres = await fetch(`${u}/zakres`, { headers: { range: 'bytes=0-4,3-8' } });
      assert.deepEqual(await zakres.json(), [{ start: 0, end: 8 }]);
      assert.match(zakres.headers.get('set-cookie')!, /Path=\/x;.*Secure; Partitioned/);
    } finally {
      serwer.close();
    }
  });
});

describe('polskie nazwy ustawień', () => {
  it('ustaw, włącz, wyłącz i pobierz trafiają w ustawienia Expressa', async () => {
    const aplikacja = utwórzAplikację();
    aplikacja.ustaw('ścisłe trasy', true).ustaw('wcięcia json', 1).włącz('rozróżnianie wielkości liter w trasach');
    aplikacja.wyłącz('x-powered-by');
    assert.equal(aplikacja.pobierz('strict routing'), true);
    assert.equal(aplikacja.ustaw('json spaces'), 1);
    assert.equal(aplikacja.get('case sensitive routing'), true);
    assert.ok(aplikacja.czyWłączone('ścisłe trasy') && aplikacja.czyWyłączone('x-powered-by'));
    aplikacja.ustaw('ufaj pośrednikowi', 1);
    aplikacja.ustaw('własne', 'a');
    assert.equal(aplikacja.pobierz('własne'), 'a');
    aplikacja.pobierz('/Ala', (żądanie, odpowiedź) => odpowiedź.json({ ip: żądanie.ip }));
    const serwer = aplikacja.nasłuchuj(0);
    await new Promise((gotowe) => serwer.once('listening', gotowe));
    const u = `http://localhost:${(serwer.address() as { port: number }).port}`;
    try {
      const odpowiedź = await fetch(`${u}/Ala`, { headers: { 'x-forwarded-for': '10.0.0.7' } });
      assert.equal(await odpowiedź.text(), '{\n "ip": "10.0.0.7"\n}');
      assert.equal(odpowiedź.headers.get('x-powered-by'), null);
      assert.equal((await fetch(`${u}/ala`)).status, 404);
      assert.equal((await fetch(`${u}/Ala/`)).status, 404);
    } finally {
      serwer.close();
    }
  });
});

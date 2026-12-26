import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { utwórzAplikację } from '../src/index.js';
import {
  bezpieczneNagłówki,
  cors,
  czytelnyJson,
  dodajUkośnikNaKońcu,
  identyfikatorŻądania,
  limitTreści,
  magazynKontekstu,
  nadpisanieMetody,
  niedozwolonaMetoda,
  odkoduj,
  ograniczenieIp,
  pobierzKontekst,
  podpisz,
  pomiarCzasu,
  uwierzytelnienieBasic,
  uwierzytelnienieBearer,
  jwt,
  wykrywanieJęzyka,
} from '../src/middleware.js';

describe('oprogramowanie pośrednie po polsku', () => {
  it('cors, uwierzytelnienie i limit treści przyjmują polskie klucze', async () => {
    const aplikacja = utwórzAplikację();
    aplikacja.użyj('/cors', cors({ pochodzenie: 'https://a.pl', dozwoloneMetody: ['GET'], maksWiek: 7, poświadczenia: true }));
    aplikacja.użyj('/basic', uwierzytelnienieBasic({ użytkownik: 'u', hasło: 'h', obszar: 'tajne' }, { użytkownik: 'v', hasło: 'i' }));
    aplikacja.użyj('/sprawdź', uwierzytelnienieBasic({ zweryfikujUżytkownika: (użytkownik) => użytkownik === 'ok' }));
    aplikacja.użyj('/bearer', uwierzytelnienieBearer({ żeton: 'abc', błędnyŻeton: { komunikat: 'zły żeton' } }));
    aplikacja.użyj('/limit', limitTreści({ maksRozmiar: 2, przyBłędzie: (c) => c.tekst('za duże', 413) }));
    for (const ścieżka of ['/cors', '/basic', '/sprawdź', '/bearer'] as const) aplikacja.pobierz(ścieżka, (c) => c.tekst('ok'));
    aplikacja.dodaj('/limit', async (c) => c.tekst(await c.żądanie.tekst()));
    const basic = (para: string) => ({ headers: { authorization: `Basic ${btoa(para)}` } });

    const wstępne = await aplikacja.żądanie('/cors', { method: 'OPTIONS', headers: { origin: 'https://a.pl' } });
    assert.equal(wstępne.headers.get('access-control-allow-origin'), 'https://a.pl');
    assert.equal(wstępne.headers.get('access-control-allow-methods'), 'GET');
    assert.equal(wstępne.headers.get('access-control-max-age'), '7');
    assert.equal(wstępne.headers.get('access-control-allow-credentials'), 'true');
    const odmowa = await aplikacja.żądanie('/basic');
    assert.equal(odmowa.headers.get('www-authenticate'), 'Basic realm="tajne"');
    assert.equal((await aplikacja.żądanie('/basic', basic('u:h'))).status, 200);
    assert.equal((await aplikacja.żądanie('/basic', basic('v:i'))).status, 200);
    assert.equal((await aplikacja.żądanie('/sprawdź', basic('ok:x'))).status, 200);
    assert.equal((await aplikacja.żądanie('/bearer', { headers: { authorization: 'Bearer abc' } })).status, 200);
    const zły = await aplikacja.żądanie('/bearer', { headers: { authorization: 'Bearer inny' } });
    assert.equal(await zły.text(), 'zły żeton');
    assert.equal(await (await aplikacja.żądanie('/limit', { method: 'POST', body: 'abc' })).text(), 'za duże');
  });

  it('jwt, nagłówki, czytelny JSON, identyfikator, czas, ukośnik i kontekst', async () => {
    const żeton = await podpisz({ kto: 'ola' }, 'sekret', 'HS256');
    assert.equal(odkoduj(żeton).ładunek['kto'], 'ola');
    assert.equal(odkoduj(żeton).nagłówek.alg, 'HS256');

    const aplikacja = utwórzAplikację();
    aplikacja.użyj('/jwt', jwt({ sekret: 'sekret', alg: 'HS256', ciasteczko: { klucz: 't' } }));
    aplikacja.użyj(
      bezpieczneNagłówki({ usuńNagłówekPoweredBy: false, xFrameOptions: 'DENY' }),
      czytelnyJson({ wcięcie: 1, parametrZapytania: 'ładnie' }),
      identyfikatorŻądania({ nazwaNagłówka: 'x-id', limitDługości: 10 }),
      pomiarCzasu({ opisŁącznego: 'razem' }),
      magazynKontekstu(),
    );
    aplikacja.pobierz('/jwt', (c) => c.jakoJson({ kto: (c.pobierz('jwtPayload' as never) as { kto: string }).kto }, { status: 201, nagłówki: { 'x-a': '1' } }));
    aplikacja.pobierz('/k', (c) => c.jakoHtml(`<p>${pobierzKontekst().żądanie.ścieżka}</p>`, { nagłówki: { 'x-b': '2' } }));

    const z = await aplikacja.żądanie('/jwt?%C5%82adnie', { headers: { cookie: `t=${żeton}` } });
    assert.equal(z.status, 201);
    assert.equal(z.headers.get('x-a'), '1');
    assert.equal(z.headers.get('x-frame-options'), 'DENY');
    assert.ok(z.headers.get('x-id'));
    assert.match(z.headers.get('server-timing')!, /razem/);
    assert.equal(await z.text(), '{\n "kto": "ola"\n}');
    const html = await aplikacja.żądanie('/k');
    assert.equal(html.headers.get('x-b'), '2');
    assert.match(html.headers.get('content-type')!, /text\/html/);
    assert.equal(await html.text(), '<p>/k</p>');

    const ukośnik = utwórzAplikację({ ścisły: true }).użyj(dodajUkośnikNaKońcu({ zawszePrzekierowuj: true, pomiń: (s) => s === '/b' }));
    ukośnik.pobierz('/a/', (c) => c.tekst('a'));
    assert.equal((await ukośnik.żądanie('/a')).status, 301);
    assert.equal((await ukośnik.żądanie('/b')).status, 404);
  });

  it('ograniczenie IP, nadpisanie metody, niedozwolona metoda, język i opcje aplikacji', async () => {
    const aplikacja = utwórzAplikację();
    aplikacja.użyj('/ip', ograniczenieIp(() => ({ remote: { address: '10.0.0.1', addressType: 'IPv4' } }), { listaBlokowanych: ['10.0.0.1'] }));
    aplikacja.użyj('/n', nadpisanieMetody({ aplikacja, nagłówek: 'x-metoda' }));
    aplikacja.użyj(niedozwolonaMetoda({ aplikacja, przyNiedozwolonejMetodzie: (c, metody) => c.tekst(metody.join(), 405) }));
    aplikacja.użyj('/j', wykrywanieJęzyka({ obsługiwaneJęzyki: ['pl', 'en'], językZapasowy: 'en', kolejność: ['querystring'], parametrZapytania: 'j', zapamiętywanie: false }));
    aplikacja.pobierz('/ip', (c) => c.tekst('ok'));
    aplikacja.skasuj('/n', (c) => c.tekst('skasowano'));
    aplikacja.pobierz('/j', (c) => c.tekst(c.pobierz('language' as never) as string));
    assert.equal((await aplikacja.żądanie('/ip')).status, 403);
    assert.equal(await (await aplikacja.żądanie('/n', { method: 'POST', headers: { 'x-metoda': 'DELETE' } })).text(), 'skasowano');
    const niedozwolona = await aplikacja.żądanie('/j', { method: 'PUT' });
    assert.equal(niedozwolona.status, 405);
    assert.match(await niedozwolona.text(), /GET/);
    assert.equal(await (await aplikacja.żądanie('/j?j=pl')).text(), 'pl');

    const własna = utwórzAplikację({ pobierzŚcieżkę: () => '/stała' });
    własna.pobierz('/stała', (c) => c.tekst('s'));
    assert.equal(await (await własna.żądanie('/inna')).text(), 's');
    const luźna = utwórzAplikację({ ścisły: false });
    luźna.pobierz('/a', (c) => c.tekst('a'));
    assert.equal((await luźna.żądanie('/a/')).status, 200);
  });
});

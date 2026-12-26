import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { SearchParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { NextRequest } from 'next/server';
import { NextFetchEvent } from 'next/dist/server/web/spec-extension/fetch-event';
import { useParametryZapytania, useTrasownik } from '@polishts/next/nawigacja';
import { OdpowiedźNext, WzorzecAdresu, agentUżytkownikaZCiągu, ŻądanieNext } from '@polishts/next/serwer';

describe('polskie nazwy z next/server', () => {
  it('żądanie, adres i ciasteczka', () => {
    const żądanie = new ŻądanieNext('http://x.pl/a?b=1', { konfiguracjaNext: { ścieżkaBazowa: '' } });
    assert.ok(żądanie instanceof NextRequest);
    assert.equal(żądanie.adres, 'http://x.pl/a?b=1');
    żądanie.ciasteczka.ustaw('s', '1');
    assert.equal(żądanie.ciasteczka.ma('s'), true);
    assert.equal(żądanie.ciasteczka.pobierz('s')?.value, '1');
    assert.equal(żądanie.ciasteczka.pobierzWszystkie().length, 1);
    żądanie.adresNext.ścieżka = '/c';
    assert.equal(żądanie.adresNext.pathname, '/c');
    assert.equal(żądanie.adresNext.nazwaHosta, 'x.pl');
    assert.equal(żądanie.adresNext.zapytanie, '?b=1');
    const odpowiedź = new OdpowiedźNext('ok');
    odpowiedź.ciasteczka.ustaw('a', '2');
    odpowiedź.ciasteczka.skasuj('b');
    assert.match(odpowiedź.headers.get('set-cookie')!, /a=2/);
  });

  it('zdarzenie pośrednika', () => {
    const obietnice: Promise<unknown>[] = [];
    const zdarzenie = new NextFetchEvent({
      request: new ŻądanieNext('http://x.pl/'),
      page: '/strona',
      context: { waitUntil: (o: Promise<unknown>) => void obietnice.push(o) },
    });
    zdarzenie.poczekajAż(Promise.resolve());
    assert.equal(obietnice.length, 1);
    assert.equal(zdarzenie.stronaŹródłowa, '/strona');
  });

  it('agent użytkownika', () => {
    const agent = agentUżytkownikaZCiągu('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1');
    assert.equal(agent.czyBot, false);
    assert.equal(agent.system.nazwa, 'iOS');
    assert.equal(agent.urządzenie.rodzaj, 'mobile');
    assert.equal(agent.przeglądarka.wersjaGłówna, '17');
    assert.equal(agent.silnik.nazwa, 'WebKit');
  });

  it('wzorzec adresu', { skip: !WzorzecAdresu }, () => {
    const wzorzec = new WzorzecAdresu!({ ścieżka: '/osoby/:id' });
    assert.equal(wzorzec.ścieżka, '/osoby/:id');
    assert.equal(wzorzec.testuj({ ścieżka: '/osoby/7' }), true);
    assert.equal(wzorzec.testuj('http://x.pl/inne'), false);
    assert.equal(wzorzec.wykonaj({ ścieżka: '/osoby/7' })?.ścieżka.groups['id'], '7');
  });
});

describe('polskie nazwy z next/navigation', () => {
  it('trasownik i parametry zapytania', () => {
    const wywołania: unknown[] = [];
    const zapisz = (nazwa: string) => (...a: unknown[]) => void wywołania.push([nazwa, ...a]);
    const router = { back: zapisz('back'), forward: zapisz('forward'), refresh: zapisz('refresh'), push: zapisz('push'), replace: zapisz('replace'), prefetch: zapisz('prefetch') };
    function Strona() {
      const { wstecz, naprzód, odśwież, przejdź, zastąp, pobierzZWyprzedzeniem } = useTrasownik();
      const parametry = useParametryZapytania();
      wstecz();
      naprzód();
      odśwież();
      przejdź('/a');
      zastąp('/b');
      pobierzZWyprzedzeniem('/c');
      assert.throws(() => (parametry as any).dopisz('x', '1'));
      return createElement('p', null, `${parametry.pobierz('n')} ${parametry.ma('m')} ${parametry.pobierzWszystkie('n').length}`);
    }
    const html = renderToString(
      createElement(
        AppRouterContext.Provider,
        { value: router as never },
        createElement(SearchParamsContext.Provider, { value: new URLSearchParams('n=1&n=2') }, createElement(Strona)),
      ),
    );
    assert.equal(html, '<p>1 false 2</p>');
    assert.deepEqual(wywołania.map((w) => (w as unknown[])[0]), ['back', 'forward', 'refresh', 'push', 'replace', 'prefetch']);
  });
});

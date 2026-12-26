import assert from 'node:assert/strict';
import { request } from 'node:http';
import { test } from 'node:test';
import { utwórzSerwer } from '../src/index.js';

test('polskie klucze opcji tras, rejestracji i wstrzyknięcia oraz pola odpowiedzi', async () => {
  const serwer = utwórzSerwer({ dziennik: { poziom: 'silent' } });
  const haki: string[] = [];
  serwer.pobierz('/liczba', { schemat: { querystring: { type: 'object', properties: { n: { type: 'integer' } } } }, przedObsługą: async () => void haki.push('przed') }, async (żądanie) => żądanie.zapytanie);
  serwer.dodaj('/limit', { limitTreści: 2, obsługa: async () => 'ok' });
  serwer.trasa({
    metoda: 'PUT',
    adres: '/cała',
    konfiguracja: { kto: 'ola' },
    poOdpowiedzi: async () => void haki.push('po'),
    obsługa: async (żądanie) => ({ ...żądanie.opcjeTrasy.config, treść: żądanie.treść }),
  });
  serwer.zarejestruj(async (wtyczka) => {
    wtyczka.pobierz('/a', { poziomDziennika: 'warn' }, async (żądanie) => żądanie.dziennik.poziom);
  }, { przedrostek: '/p' });
  serwer.dodajParserTypuTreści('text/x', { parsujJako: 'string', limitTreści: 3 }, (_żądanie, treść, gotowe) => gotowe(null, `x:${treść}`));
  serwer.ozdób('licznik', { pobieracz: () => 7 });
  await serwer.gotowy();

  const odpowiedź = await serwer.wstrzyknij({ adres: '/liczba', zapytanie: { n: '5' }, metoda: 'GET' });
  assert.equal(odpowiedź.kodStatusu, 200);
  assert.equal(odpowiedź.komunikatStatusu, 'OK');
  assert.equal(odpowiedź.treść, '{"n":5}');
  assert.equal(odpowiedź.ładunek, '{"n":5}');
  assert.equal(String(odpowiedź.surowyŁadunek), '{"n":5}');
  assert.deepEqual(odpowiedź.odczytajJSON(), { n: 5 });
  assert.ok(odpowiedź.nagłówki['content-type']);
  assert.deepEqual(odpowiedź.nagłówkiKońcowe, {});
  assert.deepEqual(odpowiedź.ciasteczka, []);
  assert.equal(typeof odpowiedź.strumień, 'function');

  assert.equal((await serwer.wstrzyknij({ metoda: 'POST', adres: '/limit', ładunek: 'xxxxx', nagłówki: { 'content-type': 'text/plain' } })).kodStatusu, 413);
  const cała = await serwer.wstrzyknij({ metoda: 'PUT', adres: '/cała', treść: 'abc', nagłówki: { 'content-type': 'text/x' } });
  assert.deepEqual(cała.odczytajJSON<{ kto: string; treść: string }>().treść, 'x:abc');
  assert.equal(cała.odczytajJSON<{ kto: string }>().kto, 'ola');
  assert.equal((await serwer.wstrzyknij('/p/a')).treść, 'warn');
  assert.deepEqual(haki, ['przed', 'po']);
  assert.equal((serwer as unknown as { licznik: number }).licznik, 7);
  assert.equal(serwer.maTrasę({ metoda: 'PUT', adres: '/cała' }), true);
  const trasa = serwer.znajdźTrasę({ metoda: 'PUT', adres: '/cała' });
  assert.ok(trasa);
  assert.ok(trasa.obsługa === trasa.handler);
  assert.ok(trasa.parametryZapytania === trasa.searchParams);
  assert.equal(typeof trasa.parametry, 'object');
  assert.match(serwer.wypiszTrasy({ wspólnePrzedrostki: false, dołączHaki: true }), /\/liczba[\s\S]*preHandler/);
  await serwer.zamknij();
});

test('polskie klucze nasłuchiwania, metod HTTP, ograniczeń, schematów i dziennika', async () => {
  const wpisy: Record<string, unknown>[] = [];
  const serwer = utwórzSerwer({ dziennik: { poziom: 'info', stream: { write: (w: string) => void wpisy.push(JSON.parse(w)) } } as never });
  serwer.dodajMetodęHttp('PURGE', { maTreść: true });
  serwer.trasa({ metoda: 'PURGE' as never, adres: '/treść', obsługa: async (żądanie) => żądanie.treść });
  serwer.dodajStrategięOgraniczeń({
    nazwa: 'klient',
    magazyn: () => {
      const mapa = new Map<string, any>();
      return { get: (w: string) => mapa.get(w) ?? null, set: (w: string, m: unknown) => void mapa.set(w, m) };
    },
    wyprowadźOgraniczenie: (żądanie: any) => żądanie.headers['x-klient'],
    waliduj: () => {},
    musiPasowaćPoWyprowadzeniu: false,
  });
  let zasobniki = 0;
  serwer.ustawKontrolerSchematów({
    zasobnik: () => {
      zasobniki++;
      const schematy: Record<string, unknown> = {};
      return { add: (s: any) => void (schematy[s.$id] = s), getSchema: (id: string) => schematy[id], getSchemas: () => schematy } as never;
    },
  });
  serwer.pobierz('/o', { ograniczenia: { klient: 'a' } }, async (żądanie) => {
    żądanie.dziennik.informacja('wpis');
    żądanie.dziennik.potomny({ kto: 'ola' }, { przedrostekKomunikatu: '> ' }).ostrzeż('uwaga');
    return 'a';
  });
  const adres = await serwer.nasłuchuj({ tylkoIpv6: false, kolejkaPołączeń: 5, tekstNasłuchiwania: (a: string) => `słucham na ${a}`, port: 0 });
  assert.match(adres, /^http:/);
  assert.ok(wpisy.some((w) => String(w['msg']).startsWith('słucham na ')));
  const status = await new Promise<number>((gotowe) => request(`${adres}/o`, { headers: { 'x-klient': 'a' } }, (o) => (o.resume(), gotowe(o.statusCode!))).end());
  assert.equal(status, 200);
  assert.ok(wpisy.some((w) => w['msg'] === 'wpis'));
  assert.ok(wpisy.some((w) => w['msg'] === '> uwaga' && w['kto'] === 'ola'));
  assert.ok(zasobniki > 0);
  assert.equal((await serwer.wstrzyknij('/o')).kodStatusu, 404);
  assert.equal((await serwer.wstrzyknij({ metoda: 'PURGE' as never, adres: '/treść', treść: 'abc', nagłówki: { 'content-type': 'text/plain' } })).treść, 'abc');
  serwer.dziennik.poziom = 'error';
  assert.equal(serwer.dziennik.level, 'error');
  const potomny = serwer.fabrykaDziennikówPotomnych(serwer.dziennik, { a: 1 }, { poziom: 'fatal' }, {} as never);
  assert.equal(potomny.poziom, 'fatal');
  await serwer.zamknij();
});

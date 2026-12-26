import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import express from 'express';
import { sesja, żądanie } from '../src/index.js';

const aplikacja = express();
aplikacja.all('/', (req, res) => {
  const porcje: Buffer[] = [];
  req.on('data', (porcja) => porcje.push(porcja));
  req.on('end', () => res.json({ metoda: req.method, treść: Buffer.concat(porcje).toString(), auth: req.headers.authorization }));
});
aplikacja.get('/brak', (_req, res) => void res.status(404).links({ next: '/a' }).type('text/plain; charset=utf-8').send('nie ma'));

describe('polskie czasowniki, opcje i pola odpowiedzi', () => {
  it('wysyła pozostałe metody HTTP', async () => {
    for (const [nazwa, metoda] of [['kopiuj', 'COPY'], ['scal', 'MERGE'], ['wyczyśćPamięć', 'PURGE'], ['przewiąż', 'REBIND'], ['wyszukajUsługi', 'M-SEARCH']] as const) {
      const wynik = await żądanie(aplikacja)[nazwa]('/');
      assert.equal(wynik.treść.metoda, metoda);
    }
  });

  it('czyta pola odpowiedzi po polsku', async () => {
    const wynik = await żądanie(aplikacja).pobierz('/brak');
    assert.equal(wynik.kodStatusu, 404);
    assert.equal(wynik.klasaStatusu, 4);
    assert.ok(wynik.błądKlienta && wynik.nieZnaleziono);
    assert.ok(!wynik.błądSerwera && !wynik.zabronione && !wynik.zaakceptowane && !wynik.brakTreści && !wynik.błędneŻądanie);
    assert.ok(!wynik.nieuwierzytelnione && !wynik.nieDoPrzyjęcia && !wynik.przekierowanie && !wynik.informacja);
    assert.equal(wynik.zestawZnaków, 'utf-8');
    assert.deepEqual(wynik.odnośniki, { next: '/a' });
    assert.equal((wynik.błąd as { status: number }).status, 404);
    assert.ok(wynik.żądanie === (wynik.oryginał as any).request);
    assert.ok(!Object.keys(wynik).includes('kodStatusu'));
    await new Promise<void>((gotowe) => {
      żądanie(aplikacja).pobierz('/brak').zakończ((_błąd, surowa) => {
        assert.equal(surowa.tekst, 'nie ma');
        assert.equal(surowa.kodStatusu, 404);
        gotowe();
      });
    });
  });

  it('przyjmuje polskie klucze pól formularza, logowania i limitu czasu', async () => {
    const wynik = await żądanie(aplikacja)
      .dodaj('/')
      .limitCzasu({ termin: 5000, odpowiedź: 4000 })
      .pole('a', '1', { typTreści: 'text/csv' })
      .plik('b', Buffer.from('x'), { nazwaPliku: 'dane.bin', typTreści: 'application/x-b', nagłówek: { 'x-czesc': '1' } });
    assert.match(wynik.treść.treść, /text\/csv/);
    assert.match(wynik.treść.treść, /filename="dane\.bin"/);
    assert.match(wynik.treść.treść, /application\/x-b/);
    const basic = await żądanie(aplikacja).pobierz('/').logowanie('ola', 'tajne', { typ: 'basic' });
    assert.equal(basic.status, 200);
    const zapytanie = żądanie(aplikacja).dodaj('/').logowanie('ola', 'tajne', { typ: 'auto' });
    assert.equal((zapytanie.oryginał as any).username, 'ola');
    await assert.rejects(async () => {
      await żądanie(express().get('/', () => {})).pobierz('/').limitCzasu({ termin: 20 });
    }, /Timeout of 20ms exceeded/);
  });

  it('podsumowuje żądanie po polsku i przyjmuje hasło klucza', async () => {
    const zapytanie = żądanie(aplikacja).dodaj('/').nagłówek('x-a', '1').wyślij({ a: 1 }).pfx({ pfx: Buffer.from(''), hasłoKlucza: 'h' });
    await zapytanie;
    assert.equal((zapytanie.oryginał as any)._passphrase, 'h');
    const zapis = zapytanie.podsumowanie();
    assert.equal(zapis.metoda, 'POST');
    assert.match(zapis.adres, /\/$/);
    assert.deepEqual(zapis.dane, { a: 1 });
    assert.equal(zapis.nagłówki['x-a'], '1');
  });

  it('sesja ma obsługę zdarzeń i magazyn ciasteczek', async () => {
    let żądań = 0;
    const agent = sesja(aplikacja).na('request', () => void żądań++).raz('abort', () => {});
    await agent.pobierz('/');
    await agent.pobierz('/');
    assert.equal(żądań, 2);
    assert.equal(typeof agent.magazynCiasteczek.getCookie, 'function');
  });
});

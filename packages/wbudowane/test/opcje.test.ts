// Polskie klucze opcji i polskie pola wyników wbudowanych API. Plik sprawdza też typy (`tsc`).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import '../src/node.js';
import '../src/dom.js';
import { Błąd, pobierz, sklonuj } from '../src/index.js';

describe('opcje i wyniki wbudowanych API', () => {
  it('przekłada opcje metod i konstruktorów', () => {
    assert.equal((1234.5).naCiągLokalny('en-US', { minCyfryUłamka: 2 }), '1,234.50');
    assert.equal((1234.5).toLocaleString('en-US', { minimumFractionDigits: 2 }), '1,234.50');
    const format = new Intl.FormatLiczby('en-US', { styl: 'currency', waluta: 'PLN', zapisWaluty: 'code' });
    assert.match(format.sformatuj(2), /PLN\s2\.00/);
    assert.equal(format.rozstrzygnięteOpcje().waluta, 'PLN');
    assert.deepEqual(format.sformatujNaCzęści(2).map((c) => c.typ).slice(0, 1), ['currency']);
    assert.ok(format instanceof Intl.NumberFormat);

    const przyczyna = new RangeError('x');
    const błąd = new Błąd('nie wyszło', { przyczyna });
    assert.ok(błąd instanceof Error && błąd.cause === przyczyna);
    class Własny extends Błąd {}
    assert.ok(new Własny('y', { przyczyna }).cause === przyczyna);
    assert.ok(new Własny('y') instanceof Własny);
  });

  it('dopisuje polskie nazwy wynikom', async () => {
    const trafienie = 'ala ma kota'.dopasuj(/(?<kto>\w+) ma/)!;
    assert.equal(trafienie.pozycjaDopasowania, 0);
    assert.equal(trafienie.grupy?.['kto'], 'ala');
    assert.equal(/ma/.wykonaj('ala ma')!.wejście, 'ala ma');
    for (const wynik of 'a1b2'.dopasujWszystkie(/\d/g)) assert.equal(wynik.wejście, 'a1b2');

    const krok = [1].wartości().dalej();
    assert.equal(krok.wartość, 1);
    assert.equal(krok.gotowe, false);

    const [pierwszy] = await Promise.wszystkieZakończone([Promise.reject(1)]);
    assert.ok(pierwszy!.status === 'rejected' && pierwszy!.powód === 1);
    const { obietnica, spełnij } = Promise.zRozstrzygaczami<number>();
    spełnij(3);
    assert.equal(await obietnica, 3);

    const opis = Object.opisWłaściwości({ a: 1 }, 'a')!;
    assert.equal(opis.wartość, 1);
    assert.equal(opis.wyliczalna, true);
    assert.equal(Object.keys(opis).includes('wartość'), false);
    const cel = Object.zdefiniujWłaściwość({} as { b?: number }, 'b', { wartość: 2, wyliczalna: true });
    assert.deepEqual(cel, { b: 2 });
  });

  it('obsługuje fetch, Request i Response', async () => {
    const odpowiedź = await pobierz('data:text/plain,zupa', { metoda: 'GET' });
    assert.equal(await odpowiedź.jakoTekst(), 'zupa');
    const żądanie = new ŻądanieHttp('http://przyklad.test/', { metoda: 'POST', treść: 'a', nagłówki: { 'x-a': '1' } });
    assert.ok(żądanie instanceof Request);
    assert.equal(żądanie.method, 'POST');
    assert.equal(żądanie.headers.get('x-a'), '1');
    const json = OdpowiedźHttp.json({ a: 1 }, { status: 201, tekstStatusu: 'Utworzono' });
    assert.equal(json.status, 201);
    assert.equal(json.statusText, 'Utworzono');
  });

  it('przekłada algorytmy kryptograficzne i strumienie', async () => {
    const klucz = await kryptografia.niskopoziomowa.wygenerujKlucz({ nazwa: 'HMAC', skrót: 'SHA-256' }, false, ['sign']);
    assert.ok('algorithm' in klucz);
    assert.equal(klucz.algorytm.nazwa, 'HMAC');
    const czytnik = new CzytelnyStrumień<number>({
      rozpocznij(sterownik) {
        sterownik.enqueue(5);
        sterownik.close();
      },
    }).pobierzCzytnik();
    const porcja = await czytnik.odczytaj();
    assert.equal(porcja.wartość, 5);
    assert.equal((await czytnik.odczytaj()).gotowe, true);
  });

  it('nasłuchuje pod polską i własną nazwą, z polskimi opcjami', () => {
    const cel = new EventTarget();
    const zebrane: string[] = [];
    cel.dodajNasłuch('zmiana', (zdarzenie) => zebrane.push(zdarzenie.type), { raz: true });
    cel.dispatchEvent(new Event('change'));
    cel.dispatchEvent(new Event('change'));
    assert.deepEqual(zebrane, ['change']);
    const własne = () => zebrane.push('własne');
    cel.dodajNasłuch('wysłanie', własne);
    cel.dispatchEvent(new Event('wysłanie'));
    cel.usuńNasłuch('wysłanie', własne);
    cel.dispatchEvent(new Event('wysłanie'));
    cel.dispatchEvent(new Event('submit'));
    assert.deepEqual(zebrane, ['change', 'własne']);
    const zdarzenie = new Zdarzenie('x', { propagujeSięWGórę: true, możnaAnulować: true });
    assert.equal(zdarzenie.bubbles && zdarzenie.cancelable, true);
  });

  it('nazywa dane procesu, czasomierze i strumienie Node.js', async () => {
    assert.equal(typeof process.użyciePamięci().użytaSterta, 'number');
    assert.equal(typeof process.wersje.moduły, 'string');
    const czasomierz = setTimeout(() => {}, 10_000);
    assert.equal(czasomierz.maReferencję(), true);
    czasomierz.niePodtrzymujProcesu();
    clearTimeout(czasomierz);
    const { PassThrough } = await import('node:stream');
    const rura = new PassThrough();
    rura.ustawKodowanie('utf8');
    rura.zapisz('a');
    rura.zakończ('b');
    const porcje: string[] = [];
    for await (const porcja of rura) porcje.push(porcja);
    assert.equal(porcje.join(''), 'ab');
    const { readFileSync } = await import('node:fs');
    assert.throws(() => readFileSync('/nie/ma/takiego'), (błąd: NodeJS.ErrnoException) => błąd.kod === 'ENOENT' && błąd.ścieżkaPliku === '/nie/ma/takiego');
    class Własny extends Error {
      ścieżkaPliku: string;
      constructor() {
        super();
        this.ścieżkaPliku = 'a';
      }
    }
    assert.equal(new Własny().ścieżkaPliku, 'a');
    assert.equal((new Własny() as any).path, undefined);
  });

  it('nie zmienia danych użytkownika', () => {
    const dane = { nazwa: 'x', typ: 'y', wartość: 1 };
    assert.deepEqual(sklonuj(dane), dane);
    assert.deepEqual(JSON.parse(JSON.stringify(dane)), dane);
    assert.equal(Object.getOwnPropertyNames(Object.prototype).some((n) => /[ąćęłńóśźż]/.test(n)), false);
  });
});

describe('opcje i wyniki: nazwy takie same po polsku, metody statyczne i obiekty z metodami', () => {
  it('opakowuje metodę o tej samej nazwie i metody wyniku', () => {
    const segmenty = new Intl.Segmentator('pl', { granularity: 'word' }).segment('ala ma');
    assert.equal(segmenty.zawierający(4)!.wejście, 'ala ma');
    assert.equal([...segmenty].map((s) => s.indeks).join(), '0,3,4');
  });

  it('nazywa wyniki metod statycznych i URLPattern', () => {
    const moduł = new WebAssembly.Moduł(Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0]));
    assert.deepEqual(WebAssembly.Moduł.exports(moduł), []);
    const Wzorzec = (globalThis as any).URLPattern;
    if (!Wzorzec) return;
    const wzorzec = new (globalThis as any).WzorzecURL({ ścieżka: '/a/:id' });
    assert.equal(wzorzec.wykonaj('http://x.test/a/7').ścieżka.input, '/a/7');
  });
});

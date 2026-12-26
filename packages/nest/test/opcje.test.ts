import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Logger, Scope, StreamableFile, VersioningType } from '@nestjs/common';
import {
  BudowniczyKonfigurowalnegoModułu,
  Dziennik,
  DziennikKonsolowy,
  Kontroler,
  Moduł,
  NieZnaleziono,
  OpcjeSerializacji,
  ParsujPlikBudowniczy,
  ParsujLiczbęCałkowitą,
  ParsujTablicę,
  PlikStrumieniowy,
  Pobierz,
  PotokWalidacji,
  UstawMetadane,
  utwórzAplikację,
  WalidatorTypuPliku,
  Wstrzykiwalny,
  WyjątekHttp,
} from '../dist/index.js';

/** Przechwytuje to, co dziennik wypisuje na standardowe wyjście. */
function wyjście(działanie: () => void): string {
  const zapisz = process.stdout.write;
  let tekst = '';
  process.stdout.write = ((porcja: unknown) => ((tekst += String(porcja)), true)) as typeof process.stdout.write;
  try {
    działanie();
  } finally {
    process.stdout.write = zapisz;
  }
  return tekst;
}

// `class-validator` i `class-transformer` nie są zainstalowane, więc potoki dostają zastępniki.
const pakiety = (błędy: unknown[]) => ({
  pakietWalidatora: { validate: async () => błędy },
  pakietPrzekształcający: { plainToInstance: (_: unknown, v: unknown) => v, classToPlain: (v: unknown) => v },
});

describe('polskie opcje i metody', () => {
  it('wyjątki przyjmują przyczynę i opis, a klasy zostają te same', () => {
    const źródło = new Error('źródło');
    const błąd = new NieZnaleziono('brak', { przyczyna: źródło, opis: 'Nie ma' });
    assert.ok(błąd instanceof WyjątekHttp);
    assert.ok(błąd.cause === źródło && błąd.przyczyna === źródło);
    assert.equal(błąd.pobierzStatus(), 404);
    assert.deepEqual(błąd.pobierzOdpowiedź(), { message: 'brak', error: 'Nie ma', statusCode: 404 });
    assert.ok(new WyjątekHttp('x', 500, { przyczyna: źródło }).cause === źródło);
  });

  it('potoki przekładają opcje', async () => {
    const liczba = new ParsujLiczbęCałkowitą({ kodStatusuBłędu: 406 });
    await assert.rejects(liczba.transform('x', { type: 'query' }), (błąd: NieZnaleziono) => błąd.pobierzStatus() === 406);
    const tablica = new ParsujTablicę({ elementy: Number, separator: ';', ...pakiety([]) });
    assert.deepEqual(await tablica.transform('1;2', { type: 'query' }), [1, 2]);

    const komunikaty: unknown[] = [];
    const walidacja = new PotokWalidacji({
      przekształć: true,
      ...pakiety([{ property: 'imie', constraints: { a: 'złe' }, children: [] }]),
      fabrykaWyjątków: (błędy) => (komunikaty.push(błędy.length), new Error('walidacja')),
    });
    class Dane {}
    await assert.rejects(walidacja.transform({ imie: 1 }, { type: 'body', metatype: Dane }), /walidacja/);
    assert.deepEqual(komunikaty, [1]);
    assert.ok((walidacja.utwórzFabrykęWyjątków()([]) as unknown) instanceof WyjątekHttp);
  });

  it('walidatory i potok plików', async () => {
    const potok = new ParsujPlikBudowniczy()
      .dodajWalidatorRozmiaru({ maksRozmiar: 2 })
      .zbuduj({ plikWymagany: false, kodStatusuBłędu: 413 });
    assert.equal(await potok.transform(undefined), undefined);
    await assert.rejects(potok.transform({ size: 10 }), (błąd: NieZnaleziono) => błąd.pobierzStatus() === 413);
    assert.equal(potok.pobierzWalidatory().length, 1);
    const typ = new WalidatorTypuPliku({ typPliku: 'png', pomińSygnaturęPliku: true });
    assert.equal(await typ.isValid({ mimetype: 'image/png' } as never), true);
  });

  it('dzienniki', () => {
    const tekst = wyjście(() => new DziennikKonsolowy('Kto', { jakoJson: true, kolory: false }).wypisz('cześć'));
    assert.equal(JSON.parse(tekst).message, 'cześć');
    const dziennik = new Dziennik('K', { sygnaturaCzasowa: true });
    assert.ok(dziennik instanceof Logger);
    wyjście(() => dziennik.wypisz('raz'));
    assert.match(wyjście(() => dziennik.wypisz('znowu')), /znowu.*\+\d+ms/);
    assert.match(wyjście(() => Dziennik.ostrzeż('dwa')), /WARN.*dwa/);
    assert.equal(Dziennik.pobierzSygnaturęCzasową(), Logger.getTimestamp());
  });

  it('plik strumieniowy', () => {
    const plik = new PlikStrumieniowy(Buffer.from('abc'), { typ: 'text/plain', dyspozycja: 'inline', długość: 3 });
    assert.ok(plik instanceof StreamableFile);
    assert.equal(plik.opcje.typ, 'text/plain');
    const nagłówki = plik.pobierzNagłówki();
    assert.deepEqual([nagłówki.typ, nagłówki.dyspozycja, nagłówki.długość], ['text/plain', 'inline', 3]);
  });

  it('dekoratory i budowniczy modułu', () => {
    class A {}
    Kontroler({ ścieżka: 'a', wersja: '2' })(A);
    Wstrzykiwalny({ zasięg: Scope.TRANSIENT })(A);
    assert.equal(Reflect.getMetadata('path', A), 'a');
    assert.equal(Reflect.getMetadata('__version__', A), '2');
    assert.deepEqual(Reflect.getMetadata('scope:options', A), { scope: Scope.TRANSIENT });
    assert.equal(UstawMetadane('rola', 'admin').KLUCZ, 'rola');
    const serializacja = OpcjeSerializacji({ strategia: 'excludeAll' });
    serializacja(A);
    assert.deepEqual(Reflect.getMetadata(serializacja.KLUCZ, A), { strategy: 'excludeAll' });

    const { ConfigurableModuleClass } = new BudowniczyKonfigurowalnegoModułu<{ a: number }>({ nazwaModułu: 'Próba' })
      .ustawNazwęMetodyKlasy('dlaKorzenia')
      .zbuduj();
    assert.equal(typeof (ConfigurableModuleClass as unknown as Record<string, unknown>)['dlaKorzenia'], 'function');
  });

  it('aplikacja: moduł dynamiczny, prefiks, wersjonowanie, adapter', async () => {
    class Usługa {
      imię = 'Ola';
    }
    Wstrzykiwalny()(Usługa);
    class Pod {}
    class Osoby {
      lista() {
        return ['Ola'];
      }
      zdrowie() {
        return 'ok';
      }
    }
    Kontroler()(Osoby);
    for (const [metoda, ścieżka] of [['lista', 'osoby'], ['zdrowie', 'zdrowie']] as const) {
      Pobierz(ścieżka)(Osoby.prototype, metoda, Object.getOwnPropertyDescriptor(Osoby.prototype, metoda)!);
    }
    class Główny {}
    Moduł({ importy: [{ moduł: Pod, dostawcy: [Usługa], eksporty: [Usługa] }], kontrolery: [Osoby] })(Główny);

    const aplikacja = await utwórzAplikację(Główny, { dziennik: false, przerwijPrzyBłędzie: false });
    try {
      aplikacja.ustawPrefiks('api', { wyklucz: ['zdrowie'] });
      aplikacja.włączWersjonowanie({ rodzaj: VersioningType.URI, domyślnaWersja: '1' });
      assert.equal(aplikacja.znajdź(Usługa, { ścisły: false }).imię, 'Ola');
      assert.throws(() => aplikacja.wybierz(Główny).get(Usługa, { strict: true }));
      const adapter = aplikacja.pobierzAdapterHttp();
      assert.equal(adapter.pobierzTyp(), 'express');
      await aplikacja.nasłuchuj(0, '127.0.0.1');
      const adres = await aplikacja.adres();
      assert.deepEqual(await (await fetch(`${adres}/api/v1/osoby`)).json(), ['Ola']);
      assert.equal(await (await fetch(`${adres}/v1/zdrowie`)).text(), 'ok');
    } finally {
      await aplikacja.zamknij();
    }
  });
});

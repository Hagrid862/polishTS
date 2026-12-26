/** Polskie nazwy części `@nestjs/core`. Dekoratory nakładane są ręcznie, bo `tsx` nie generuje metadanych. */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  BazowyFiltrWyjątków,
  BIEŻĄCE_ŻĄDANIE,
  FabrykaIdKontekstu,
  FabrykaNest,
  GospodarzAdapteraHttp,
  Kontroler,
  LeniwyŁadowaczModułów,
  Moduł,
  ModułOdkrywania,
  ModułRoutera,
  OdwołanieModułu,
  Pobierz,
  Przechwyć,
  Reflektor,
  SkanerMetadanych,
  UsługaOdkrywania,
  UżyjFiltrów,
  UżyjPrzechwytywaczy,
  UżyjStrażników,
  utwórzIdKontekstu,
  type GospodarzArgumentów,
  type KontekstWykonania,
  type ObsługaWywołania,
} from '@polishts/nest';
import { Reflector } from '@nestjs/core';
import { map } from 'rxjs';

const bezDzienników = { dziennik: false, przerwijPrzyBłędzie: false } as const;

/** Nakłada dekorator metody tak, jak zrobiłby to kompilator. */
const naMetodzie = (klasa: { prototype: object }, nazwa: string, dekorator: MethodDecorator) =>
  dekorator(klasa.prototype, nazwa, Object.getOwnPropertyDescriptor(klasa.prototype, nazwa)!);

const Rola = Reflektor.utwórzDekorator<string>({ klucz: 'rola', przekształć: (rola) => rola.toUpperCase() });
const widziane: unknown[] = [];

class Strażnik {
  canActivate(kontekst: KontekstWykonania) {
    const żądanie = kontekst.przełączNaHttp().pobierzŻądanie<{ url: string }>();
    widziane.push(
      kontekst.pobierzTyp(),
      kontekst.pobierzKlasę().name,
      new Reflektor().pobierz(Rola, kontekst.pobierzObsługę()),
      new Reflektor().pobierzWszystkieZNadpisaniem(Rola, [kontekst.pobierzObsługę(), kontekst.pobierzKlasę()]),
      żądanie.url,
      kontekst.pobierzArgumenty().length,
    );
    return true;
  }
}

class Opakuj {
  intercept(_kontekst: KontekstWykonania, dalej: ObsługaWywołania) {
    return dalej.obsłuż().pipe(map((dane) => ({ dane })));
  }
}

class Filtr extends BazowyFiltrWyjątków {
  przechwyć(wyjątek: unknown, gospodarz: GospodarzArgumentów) {
    const odpowiedź = gospodarz.przełączNaHttp().pobierzOdpowiedź();
    const { adapterHttp } = this.gospodarz!;
    adapterHttp.odpowiedz(odpowiedź, { błąd: (wyjątek as Error).message, obiekt: this.czyObiektWyjątku(wyjątek) }, 418);
  }
  gospodarz?: GospodarzAdapteraHttp;
}
Przechwyć()(Filtr);

class Osoby {
  lista() {
    return ['Ola'];
  }
  wybuch(): never {
    throw new Error('czajnik');
  }
}
Kontroler({ ścieżka: 'osoby' })(Osoby);
naMetodzie(Osoby, 'lista', Pobierz('/'));
naMetodzie(Osoby, 'lista', Rola('admin'));
naMetodzie(Osoby, 'lista', UżyjStrażników(Strażnik));
naMetodzie(Osoby, 'lista', UżyjPrzechwytywaczy(Opakuj));
naMetodzie(Osoby, 'wybuch', Pobierz('/wybuch'));

class ModułOsób {}
Moduł({ kontrolery: [Osoby] })(ModułOsób);

class Główny {}
Moduł({ importy: [ModułOsób, ModułRoutera.zarejestruj([{ ścieżka: 'api', dzieci: [{ ścieżka: 'v1', moduł: ModułOsób }] }])] })(Główny);

describe('@nestjs/core po polsku', () => {
  it('klasy są te same, a fabryka daje aplikację z polskimi metodami', async () => {
    assert.ok(Reflektor === Reflector);
    const aplikacja = await FabrykaNest.utwórz(Główny, bezDzienników);
    try {
      const filtr = new Filtr();
      filtr.gospodarz = aplikacja.znajdź(GospodarzAdapteraHttp);
      naMetodzie(Osoby, 'wybuch', UżyjFiltrów(filtr));
      await aplikacja.nasłuchuj(0, '127.0.0.1');
      const adres = await aplikacja.adres();
      const lista = await fetch(`${adres}/api/v1/osoby`);
      assert.deepEqual(await lista.json(), { dane: ['Ola'] });
      assert.deepEqual(widziane, ['http', 'Osoby', 'ADMIN', 'ADMIN', '/api/v1/osoby', 3]);
      assert.equal(typeof filtr.gospodarz!.adapterHttp.ustawNagłówek, 'function');
      assert.equal(filtr.gospodarz!.nasłuchuje, true);
      assert.equal(filtr.gospodarz!.adapterHttp.pobierzTyp(), 'express');
    } finally {
      await aplikacja.zamknij();
    }
  });

  it('filtr z nadpisanym `przechwyć` wywołuje sam Nest', async () => {
    class Zły {
      daj(): never {
        throw new Error('czajnik');
      }
    }
    Kontroler()(Zły);
    naMetodzie(Zły, 'daj', Pobierz('zly'));
    const filtr = new Filtr();
    naMetodzie(Zły, 'daj', UżyjFiltrów(filtr));
    class M {}
    Moduł({ kontrolery: [Zły] })(M);
    const aplikacja = await FabrykaNest.utwórz(M, bezDzienników);
    try {
      filtr.gospodarz = aplikacja.znajdź(GospodarzAdapteraHttp);
      await aplikacja.nasłuchuj(0, '127.0.0.1');
      const odpowiedź = await fetch(`${await aplikacja.adres()}/zly`);
      assert.equal(odpowiedź.status, 418);
      assert.deepEqual(await odpowiedź.json(), { błąd: 'czajnik', obiekt: true });
    } finally {
      await aplikacja.zamknij();
    }
  });

  it('kontekst aplikacji, odwołanie do modułu, odkrywanie i leniwe ładowanie', async () => {
    const Znacznik = UsługaOdkrywania.utwórzDekorator<number>();
    class Usługa {
      pierwsza() {}
    }
    Znacznik(7)(Usługa);
    class Leniwy {}
    Moduł({ dostawcy: [{ provide: 'leniwy', useValue: 'tak' }] })(Leniwy);
    class M {}
    Moduł({ importy: [ModułOdkrywania], dostawcy: [Usługa] })(M);

    const kontekst = await FabrykaNest.utwórzKontekstAplikacji(M, bezDzienników);
    try {
      const odwołanie = kontekst.znajdź<OdwołanieModułu>(OdwołanieModułu);
      const usługa = odwołanie.znajdź<Usługa>(Usługa, { ścisły: false });
      assert.ok(usługa instanceof Usługa);
      assert.ok((await odwołanie.rozwiąż(Usługa, undefined, { ścisły: false })) === usługa);
      assert.ok((await odwołanie.utwórz(Usługa)) instanceof Usługa);
      assert.equal(odwołanie.zbadaj(Usługa).zasięg, odwołanie.zbadaj(Usługa).scope);

      const odkrywanie = kontekst.znajdź<UsługaOdkrywania>(UsługaOdkrywania);
      const [owinięta] = odkrywanie.pobierzDostawców({ kluczMetadanych: Znacznik.KLUCZ });
      assert.equal(odkrywanie.pobierzMetadaneWgDekoratora(Znacznik, owinięta!), 7);
      assert.deepEqual(new SkanerMetadanych().pobierzNazwyWszystkichMetod(Usługa.prototype), ['pierwsza']);

      const ładowacz = kontekst.znajdź<LeniwyŁadowaczModułów>(LeniwyŁadowaczModułów);
      const załadowany = await ładowacz.załaduj(() => Leniwy, { dziennik: false });
      assert.equal(załadowany.znajdź('leniwy'), 'tak');

      const id = FabrykaIdKontekstu.utwórz();
      assert.equal(typeof id.id, 'number');
      assert.equal(typeof utwórzIdKontekstu().id, 'number');
      const żądanie = {};
      odwołanie.zarejestrujŻądanieWgKontekstu(żądanie, id);
      assert.equal(typeof BIEŻĄCE_ŻĄDANIE, 'string');
    } finally {
      await kontekst.zamknij();
    }
  });
});

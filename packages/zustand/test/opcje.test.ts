import './dom.js';
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { narzędziaDeweloperskie, utrwalaj, utwórzMagazynBezReacta, utwórzMagazynJson, type SchowekStanuPoPolsku } from '../dist/index.js';

const pamięćSchowka = () => {
  const dane = new Map<string, string>();
  const schowek: SchowekStanuPoPolsku<void> = {
    pobierz: (nazwa) => dane.get(nazwa) ?? null,
    ustaw: (nazwa, wartość) => void dane.set(nazwa, wartość),
    skasuj: (nazwa) => void dane.delete(nazwa),
  };
  return { dane, schowek };
};

describe('opcje middleware po polsku', () => {
  it('utrwalaj i utwórzMagazynJson rozumieją polskie klucze i metody schowka', async () => {
    const { dane, schowek } = pamięćSchowka();
    dane.set('licznik', JSON.stringify({ state: { n: 5 }, version: 0 }));
    const magazyn = utwórzMagazynBezReacta<{ n: number; sekret: string }>()(
      utrwalaj(() => ({ n: 0, sekret: 'x' }), {
        nazwa: 'licznik',
        wersja: 1,
        schowek: utwórzMagazynJson(() => schowek, {
          funkcjaZamieniająca: (klucz, wartość) => (klucz === 'n' ? (wartość as number) * 10 : wartość),
        }),
        wybierzZapisywane: (stan) => ({ n: stan.n }),
        migruj: (zapisany) => ({ n: (zapisany as { n: number }).n + 1 }),
      }),
    );
    assert.equal(magazyn.pobierzStan().n, 6);
    magazyn.ustawStan({ n: 7 });
    assert.deepEqual(JSON.parse(dane.get('licznik')!), { state: { n: 70 }, version: 1 });
    await magazyn.persist.clearStorage();
    assert.equal(dane.size, 0);
  });

  it('pomińNawodnienie, scal i gotowy schowek z polskimi metodami', async () => {
    let zapisane: unknown = { state: { n: 3 }, version: 0 };
    const magazyn = utwórzMagazynBezReacta<{ n: number }>()(
      utrwalaj(() => ({ n: 1 }), {
        nazwa: 'x',
        pomińNawodnienie: true,
        schowek: { pobierz: () => zapisane as { state: { n: number } }, ustaw: (_n, w) => void (zapisane = w), skasuj: () => void (zapisane = null) },
        scal: (zapisany, obecny) => ({ n: obecny.n + (zapisany as { n: number }).n }),
      }),
    );
    assert.equal(magazyn.pobierzStan().n, 1);
    await magazyn.persist.rehydrate();
    assert.equal(magazyn.pobierzStan().n, 4);
  });

  it('narzędziaDeweloperskie przekazują rozszerzeniu angielskie opcje', () => {
    const wysłane: unknown[] = [];
    let opcje: unknown;
    Object.assign(window, {
      __REDUX_DEVTOOLS_EXTENSION__: {
        connect: (o: unknown) => ((opcje = o), { init() {}, send: (akcja: unknown) => wysłane.push(akcja), subscribe: () => () => {} }),
      },
    });
    const magazyn = utwórzMagazynBezReacta<{ n: number }>()(
      narzędziaDeweloperskie(() => ({ n: 0 }), { nazwa: 'sklep', włączone: true, typAkcjiAnonimowej: 'zmiana' }),
    );
    magazyn.ustawStan({ n: 1 });
    assert.equal((opcje as { name: string }).name, 'sklep');
    assert.deepEqual(wysłane, [{ type: 'zmiana' }]);
  });
});

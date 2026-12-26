import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BłądCommandera, utwórzPolecenie } from '../src/index.js';

const sklep = () => {
  let wyjście = '';
  let błędy = '';
  const polecenie = utwórzPolecenie('sklep').przechwyćWyjście().skonfigurujWyjście({
    piszNaWyjście: (tekst) => { wyjście += tekst; },
    piszNaBłędy: (tekst) => { błędy += tekst; },
    wypiszBłąd: (tekst, pisz) => pisz(`! ${tekst}`),
  });
  return { polecenie, wyjście: () => wyjście, błędy: () => błędy };
};

test('opcje poleceń, parsowania i błędów po polsku', () => {
  const { polecenie, błędy } = sklep();
  let ślad = '';
  polecenie.polecenie('kup', { domyślne: true }).argument('<co>').akcja((co: string) => { ślad += co; });
  polecenie.polecenie('tajne', { ukryte: true });
  polecenie.parsuj(['kubek'], { źródło: 'user' });
  assert.equal(ślad, 'kubek');
  assert.doesNotMatch(polecenie.treśćPomocy(), /tajne/);

  assert.throws(() => polecenie.błąd('nie ma towaru', { kod: 'sklep.brak', kodWyjścia: 3 }), (e: unknown) => {
    assert.ok(e instanceof BłądCommandera);
    assert.deepEqual([e.kod, e.kodWyjścia, e.komunikat], ['sklep.brak', 3, 'nie ma towaru']);
    return true;
  });
  assert.equal(błędy(), '! nie ma towaru\n');
  assert.equal(polecenie.skonfigurujWyjście().piszNaWyjście, polecenie.skonfigurujWyjście().writeOut);
});

test('parsowanie opcji i pomoc po błędzie', () => {
  const { polecenie, błędy } = sklep();
  polecenie.opcja('-v, --wiecej');
  const wynik = polecenie.parsujOpcje(['-v', 'a', '--obce']);
  assert.deepEqual([wynik.operandy, wynik.nieznane], [['a'], ['--obce']]);
  assert.throws(() => polecenie.pomoc({ błąd: true }), BłądCommandera);
  assert.match(błędy(), /Użycie: sklep/);
});

test('konfiguracja i metody pomocy po polsku', () => {
  const { polecenie } = sklep();
  polecenie.opcja('-z, --zeta').opcja('-a, --alfa').skonfigurujPomoc({
    sortujOpcje: true,
    szerokośćPomocy: 60,
    terminOpcji: (opcja) => `[${opcja.flags}]`,
  });
  const pomoc = polecenie.treśćPomocy();
  assert.ok(pomoc.indexOf('[-a, --alfa]') < pomoc.indexOf('[-z, --zeta]'), pomoc);

  const pomocnik = polecenie.utwórzPomoc();
  assert.equal(pomocnik.szerokośćPomocy, 60);
  assert.equal(pomocnik.sortujOpcje, true);
  assert.deepEqual(pomocnik.widoczneOpcje(polecenie).map((o) => o.long), ['--alfa', '--help', '--zeta']);
  assert.equal(pomocnik.użyciePolecenia(polecenie), 'sklep [opcje]');
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as z from 'zod';
import {
  BłądNieobsługiwanejKompilacji,
  dodatnia,
  doSchematuJson,
  formatCiągu,
  kodek,
  minimalnaDługość,
  parsujSchematemBezpiecznie,
  sprawdźSzczegółowo,
  sprawdźWarunek,
  większyNiż,
  właściwość,
  wstępniePrzetwórz,
  zakoduj,
  konfigurujZoda,
  rejestr,
  rejestrGlobalny,
  schemat,
  spłaszczBłąd,
  zeSchematuJson,
  type Wywnioskuj,
} from '../src/index.js';

type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

describe('polskie klucze parametrów', () => {
  it('działają w budowniczych i nie zmieniają kształtu obiektu', () => {
    const Osoba = schemat.obiekt({ komunikat: schemat.ciąg(), tryb: schemat.liczba() }, { komunikat: 'to nie obiekt' });
    potwierdź<Równe<Wywnioskuj<typeof Osoba>, { komunikat: string; tryb: number }>>();
    assert.deepEqual(Osoba.parsuj({ komunikat: 'a', tryb: 1 }), { komunikat: 'a', tryb: 1 });
    assert.equal(Osoba.parsujBezpiecznie(5).błąd!.problemy[0]!.komunikat, 'to nie obiekt');
    assert.equal(schemat.ciąg({ komunikat: 'tekst!' }).parsujBezpiecznie(1).błąd!.issues[0]!.message, 'tekst!');
    assert.equal(schemat.wymuś.liczba({ błąd: () => 'liczba!' }).parsujBezpiecznie('x').błąd!.problemy[0]!.komunikat, 'liczba!');
    assert.equal(schemat.tablica(schemat.ciąg(), { komunikat: 'lista!' }).parsujBezpiecznie(1).błąd!.problemy[0]!.komunikat, 'lista!');
    assert.equal(schemat.krotka([schemat.ciąg()], schemat.liczba(), { komunikat: 'krotka!' }).parsuj(['a', 1]).length, 2);
    const Kolor = schemat.wyliczenie(['biały', 'czarny'], { komunikat: 'zły kolor' });
    potwierdź<Równe<Wywnioskuj<typeof Kolor>, 'biały' | 'czarny'>>();
    assert.equal(Kolor.parsujBezpiecznie('x').błąd!.problemy[0]!.komunikat, 'zły kolor');
    assert.equal(schemat.dataCzasIso({ lokalny: true }).parsuj('2026-01-01T10:00'), '2026-01-01T10:00');
    assert.equal(schemat.logicznaZCiągu({ prawdziwe: ['tak'], fałszywe: ['nie'] }).parsuj('tak'), true);
  });

  it('działają w polskich metodach', () => {
    const tekst = schemat.ciąg().minimum(2, { komunikat: 'krótko' }).wzorzec(/^a/, { komunikat: 'od a' });
    assert.deepEqual(tekst.parsujBezpiecznie('b').błąd!.problemy.map((p) => p.komunikat), ['krótko', 'od a']);
    assert.deepEqual(schemat.ciąg().minimum(2, { komunikat: 'x', przerwij: true }).wzorzec(/^a/).parsujBezpiecznie('b').błąd!.problemy.length, 1);
    const zŚcieżką = schemat.obiekt({ a: schemat.liczba() }).sprawdź((o) => o.a > 0, { ścieżka: ['a'], komunikat: 'dodatnie' });
    assert.deepEqual(zŚcieżką.parsujBezpiecznie({ a: -1 }).błąd!.problemy[0]!.ścieżka, ['a']);
    assert.equal(schemat.liczba().większyLubRówny(1, { komunikat: 'za mało' }).parsujBezpiecznie(0).błąd!.problemy[0]!.komunikat, 'za mało');
    assert.equal(schemat.ciąg().adresEmail({ komunikat: 'e-mail!' }).parsujBezpiecznie('x').błąd!.problemy[0]!.komunikat, 'e-mail!');
    const wynik = schemat.liczba().parsujBezpiecznie('5', { zgłaszajWejście: true });
    assert.equal(wynik.błąd!.problemy[0]!.input, '5');
  });
});

describe('polskie nazwy błędów, schematów i narzędzi', () => {
  it('błąd ma polskie metody i pola', () => {
    const błąd = schemat.obiekt({ a: schemat.liczba() }).parsujBezpiecznie({}).błąd!;
    assert.equal(błąd.czyPusty, false);
    assert.equal(błąd.spłaszcz().błędyPól.a!.length, 1);
    assert.equal(spłaszczBłąd(błąd).błędyFormularza.length, 0);
    błąd.dodajProblem({ kod: 'custom', komunikat: 'dodany', ścieżka: ['b'] });
    błąd.dodajProblemy([{ code: 'custom', message: 'drugi', path: [] }]);
    assert.deepEqual(błąd.problemy.slice(1).map((p) => p.komunikat), ['dodany', 'drugi']);
  });

  it('schematy mają polskie pola i metody', () => {
    const Kolor = schemat.wyliczenie(['a', 'b', 'c']);
    assert.deepEqual(Kolor.opcje, ['a', 'b', 'c']);
    assert.deepEqual(Kolor.wyklucz(['a']).opcje, ['b', 'c']);
    assert.deepEqual(Kolor.wyodrębnij(['a']).opcje, ['a']);
    assert.equal(schemat.unia([schemat.ciąg(), schemat.liczba()]).opcje.length, 2);
    assert.equal(schemat.literał('x').wartość, 'x');
    assert.ok(schemat.literał(['x', 'y']).wartości.has('y'));
    const Słownik = schemat.słownik(schemat.ciąg(), schemat.liczba());
    assert.equal(Słownik.typKlucza.rodzaj, 'string');
    assert.equal(Słownik.typWartości.rodzaj, 'number');
    const Potok = schemat.ciąg().potok(schemat.ciąg());
    assert.equal(Potok.wejście.rodzaj, 'string');
    assert.equal(Potok.wyjście.rodzaj, 'string');
    assert.deepEqual(schemat.krotka([schemat.ciąg()]).reszta(schemat.liczba()).parsuj(['a', 1]), ['a', 1]);
    assert.equal(schemat.ciąg().domyślnie('d').skasujDomyślną().parsujBezpiecznie(undefined).sukces, false);
    assert.equal(schemat.ciąg().przyBłędzie('d').skasujPrzyBłędzie().parsujBezpiecznie(1).sukces, false);
    const podwój = schemat.funkcja({ input: [schemat.liczba()], output: schemat.liczba() }).zaimplementuj((n) => n * 2);
    assert.equal(podwój(2), 4);
  });

  it('rejestr, JSON Schema i konfiguracja', () => {
    const własny = rejestr<{ id: string }>();
    const tekst = schemat.ciąg();
    własny.dodaj(tekst, { id: 'Tekst' });
    assert.equal(własny.ma(tekst), true);
    assert.deepEqual(własny.pobierz(tekst), { id: 'Tekst' });
    const zbiór = doSchematuJson(własny, { adresUri: undefined } as object);
    assert.deepEqual(Object.keys(zbiór.schematy), ['Tekst']);
    własny.skasuj(tekst);
    assert.equal(własny.ma(tekst), false);
    własny.wyczyść();
    assert.equal(rejestrGlobalny.ma(tekst), false);

    const data = schemat.obiekt({ d: schemat.data() });
    assert.deepEqual(doSchematuJson(data, { niereprezentowalne: 'any', cel: 'draft-7' }).properties, { d: {} });
    assert.match(String(doSchematuJson(data, { niereprezentowalne: 'any', cel: 'draft-7' }).$schema), /draft-07/);
    assert.match(String(schemat.liczba().doSchematuJson({ cel: 'draft-4' }).$schema), /draft-04/);
    assert.equal(zeSchematuJson({ type: 'string' }, { domyślnyCel: 'draft-7' }).parsuj('a'), 'a');

    const { błądNiestandardowy } = konfigurujZoda();
    try {
      konfigurujZoda({ błądNiestandardowy: () => 'z aplikacji' });
      assert.equal(z.string().safeParse(1).error!.issues[0]!.message, 'z aplikacji');
    } finally {
      konfigurujZoda({ customError: błądNiestandardowy });
    }
  });
});

describe('eksportowane funkcje i kontekst sprawdzeń', () => {
  const komunikaty = (s: z.ZodType, dane: unknown) => s.safeParse(dane).error!.issues.map((p) => p.message);

  it('funkcje sprawdzeń przyjmują parametry po polsku', () => {
    assert.deepEqual(komunikaty(z.string().check(minimalnaDługość(2, { komunikat: 'krótko' })), 'a'), ['krótko']);
    assert.deepEqual(komunikaty(z.number().check(większyNiż(5, { komunikat: 'mało' }), dodatnia({ błąd: 'ujemne' })), -1), ['mało', 'ujemne']);
    assert.deepEqual(komunikaty(z.string().check(sprawdźWarunek<string>((t) => t === 'x', { komunikat: 'nie x', przerwij: true })), 'y'), ['nie x']);
    assert.equal(komunikaty(z.object({ a: z.string() }).check(właściwość('a', z.string().min(2), { przerwij: true })), { a: 'x' }).length, 1);
    assert.deepEqual(komunikaty(formatCiągu('kod', /^k/, { komunikat: 'od k' }), 'x'), ['od k']);
    assert.equal(parsujSchematemBezpiecznie(z.string(), 1, { błąd: () => 'tekst!' }).error!.issues[0]!.message, 'tekst!');
  });

  it('błąd kompilacji ma polską nazwę pola', () => {
    assert.equal(new BłądNieobsługiwanejKompilacji('x', true).czyMożnaWydzielić, true);
  });

  it('kodek i sprawdzenie nazywa kierunki po polsku', () => {
    const liczba = kodek(z.string(), z.number(), { odkoduj: (t) => Number(t), zakoduj: (n) => String(n) });
    assert.equal(liczba.parsuj('2'), 2);
    assert.equal(zakoduj(liczba, 3, { bezKompilacji: true }), '3');
  });

  it('dodajProblem rozumie polskie klucze, także w funkcjach asynchronicznych', async () => {
    const hasło = schemat.ciąg().sprawdźSzczegółowo((t, kontekst) => {
      if (t.length < 3) kontekst.dodajProblem({ kod: 'custom', komunikat: 'za krótkie', ścieżka: ['hasło'] });
      if (t === 'a') kontekst.addIssue('angielskie');
    });
    const problemy = hasło.parsujBezpiecznie('a').błąd!.problemy;
    assert.deepEqual(problemy.map((p) => p.komunikat), ['za krótkie', 'angielskie']);
    assert.deepEqual(problemy[0]!.ścieżka, ['hasło']);

    const liczba = schemat.ciąg().przekształć(async (t, kontekst) => {
      if (Number.isNaN(Number(t))) kontekst.dodajProblem('nie liczba');
      return Number(t);
    });
    assert.equal(await liczba.parsujAsynchronicznie('4'), 4);
    assert.equal((await liczba.parsujBezpiecznieAsynchronicznie('x')).błąd!.problemy[0]!.komunikat, 'nie liczba');

    const przezFunkcję = z.string().check(sprawdźSzczegółowo<string>((_t, kontekst) => kontekst.dodajProblem({ kod: 'custom', komunikat: 'z funkcji' })));
    assert.deepEqual(komunikaty(przezFunkcję, 'x'), ['z funkcji']);
    const budowniczy = schemat.przekształć((w: number, kontekst) => (kontekst.dodajProblem('z budowniczego'), w));
    assert.deepEqual(komunikaty(budowniczy, 1), ['z budowniczego']);
    const wstępnie = wstępniePrzetwórz((w, kontekst) => (kontekst.dodajProblem('z przetworzenia'), w), z.string());
    assert.deepEqual(komunikaty(wstępnie, 'x'), ['z przetworzenia']);
    const wstępnie2 = schemat.wstępniePrzetwórz((w) => String(w), schemat.ciąg());
    potwierdź<Równe<Wywnioskuj<typeof wstępnie2>, string>>();
    assert.equal(wstępnie2.parsuj(1), '1');
  });
});

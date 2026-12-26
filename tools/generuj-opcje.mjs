// Opcje i wyniki będące zwykłymi obiektami: tabele dla `packages/wbudowane/src/opcje.ts` i typy
// z polskimi kluczami. Wywołuje go `generuj-wbudowane.mjs`; kształty i ich nazwy daje `lib-slowniki.mjs`.
import ts from 'typescript';
import { globalne } from './lib-globalne.mjs';
import { biblioteki, czyKształt, czyTablica, nazwaSymbolu, nazywanie, polaKształtu, symbolKształtu, użycia } from './lib-slowniki.mjs';

/** Jak `nazwaSymbolu`, ale typy z modułów dostają `import("…")`, żeby dało się je wpisać do pliku. */
function pełna(checker, symbol) {
  const nazwa = checker.getFullyQualifiedName(symbol);
  const moduł = /^"(.*?)"\.(.*)$/.exec(nazwa);
  if (moduł) {
    const plik = /@types\/node\/(.*)$/.exec(moduł[1]);
    return `import(${JSON.stringify(plik ? `node:${plik[1]}` : moduł[1])}).${moduł[2]}`;
  }
  return nazwa.replace(/^global\./, '');
}

const pary = (obiekt) => Object.entries(obiekt).map(([a, b]) => `${a}:${b}`).join(' ');
const identyfikator = (nazwa) => nazwa.replace(/\./g, '_');

export function opcje(ręczneAngielskie) {
  const { checker } = biblioteki();
  const { składowe, funkcje, kształty } = użycia();
  const nazwij = nazywanie(ręczneAngielskie);
  const deklaracje = globalne();

  /** angielska → polska dla pól i metod kształtu. */
  const tabele = new Map();
  const tabela = (nazwa) => {
    let t = tabele.get(nazwa);
    if (!t) {
      t = new Map(polaKształtu(nazwa).map(([angielska]) => [angielska, nazwij(nazwa, angielska) ?? angielska]));
      tabele.set(nazwa, t);
    }
    return t;
  };

  /** Kształty, którymi wprost jest typ (bez tablic i obietnic): alias `AlgorithmIdentifier`, `IteratorResult`. */
  function wprost(typ, wynik = new Set(), widziane = new Set()) {
    if (widziane.has(typ)) return wynik;
    widziane.add(typ);
    if (typ.isUnion() || typ.isIntersection()) typ.types.forEach((t) => wprost(t, wynik, widziane));
    else if (typ.symbol && typ.flags & ts.TypeFlags.Object) {
      const nazwa = nazwaSymbolu(checker, typ.symbol);
      if (kształty.has(nazwa)) wynik.add(nazwa);
    }
    return wynik;
  }

  const symbolOdwołania = (węzeł) => {
    let symbol = checker.getSymbolAtLocation(ts.isExpressionWithTypeArguments(węzeł) ? węzeł.expression : węzeł.typeName);
    if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    return symbol;
  };

  /**
   * Tekst węzła typu z pełnymi nazwami. `we`: kształt przyjmuje też polskie klucze, `zwraca`:
   * ma też polskie pola, `''`: bez zmian.
   */
  function tekst(węzeł, kierunek) {
    const sf = węzeł.getSourceFile();
    if (ts.isTypeReferenceNode(węzeł) || ts.isExpressionWithTypeArguments(węzeł)) {
      const symbol = symbolOdwołania(węzeł);
      if (!symbol || symbol.flags & ts.SymbolFlags.TypeParameter) return splot(węzeł, kierunek);
      if (symbol.name === 'Pick' && kierunek === 'we') return wybrane(węzeł);
      const argumenty = węzeł.typeArguments?.map((a) => tekst(a, kierunek));
      const ogólne = argumenty ? `<${argumenty.join(', ')}>` : '';
      const baza = `${pełna(checker, symbol)}${ogólne}`;
      if (!kierunek) return baza;
      // Tylko kształty, które w tym kierunku występują (inaczej ich typy nie powstają).
      const nazwy = [...wprost(checker.getTypeFromTypeNode(węzeł))].filter((n) => kształty.get(n)[kierunek]);
      if (!nazwy.length) return baza;
      if (kierunek === 'we') {
        const własny = nazwy.length === 1 && nazwy[0] === nazwaSymbolu(checker, symbol);
        return `(${baza} | ${nazwy.map((n) => `polskie.We_${identyfikator(n)}${własny ? ogólne : ''}`).join(' | ')})`;
      }
      if (nazwy.length === 1 && nazwy[0] === nazwaSymbolu(checker, symbol)) {
        const zmienione = [...tabela(nazwy[0])].some(([a, p]) => a !== p);
        const polskie = `polskie.Wy_${identyfikator(nazwy[0])}${ogólne}`;
        // Przy iterowaniu liczy się pierwsza sygnatura, więc polska musi stać przed biblioteczną.
        if (kształty.get(nazwy[0]).wewnątrz.has('@@iterator')) return `(${polskie} & ${baza})`;
        return zmienione ? `(${baza} & ${polskie})` : baza;
      }
      const wspólna = new Map(nazwy.flatMap((n) => [...tabela(n)].filter(([a, p]) => a !== p).map(([a, p]) => [p, a])));
      return wspólna.size ? `ZPolami<${baza}, { ${[...wspólna].map(([p, a]) => `${p}: '${a}'`).join('; ')} }>` : baza;
    }
    if (ts.isFunctionTypeNode(węzeł) || ts.isConstructorTypeNode(węzeł)) {
      const odwrotny = kierunek === 'we' ? 'zwraca' : kierunek && 'we';
      const parametry = węzeł.parameters.map((p) => parametr(p, odwrotny)).join(', ');
      return `${ts.isConstructorTypeNode(węzeł) ? 'new ' : ''}${ogólneParametry(węzeł)}(${parametry}) => ${tekst(węzeł.type, odwrotny === 'we' ? 'we' : kierunek && 'zwraca')}`;
    }
    return splot(węzeł, kierunek) ?? węzeł.getText(sf);
  }

  /** `Pick<Opcje, 'pole'>` przyjmuje też polską nazwę wybranego pola. */
  function wybrane(węzeł) {
    const [źródło, klucze] = węzeł.typeArguments;
    const baza = `Pick<${tekst(źródło, '')}, ${klucze.getText()}>`;
    const [nazwa] = wprost(checker.getTypeFromTypeNode(źródło));
    const literały = (ts.isUnionTypeNode(klucze) ? [...klucze.types] : [klucze]).map((k) => k.literal?.text).filter(Boolean);
    const pola = nazwa ? literały.flatMap((a) => (tabela(nazwa).get(a) !== a ? [`${tabela(nazwa).get(a)}?: ${tekst(źródło, '')}['${a}']`] : [])) : [];
    return pola.length ? `(${baza} | { ${pola.join('; ')} })` : baza;
  }

  /** Tekst węzła z podmienionymi dziećmi. */
  function splot(węzeł, kierunek) {
    const sf = węzeł.getSourceFile();
    let wynik = '';
    let pozycja = węzeł.getStart(sf);
    węzeł.forEachChild((dziecko) => {
      const początek = dziecko.getStart(sf);
      if (początek < pozycja) return;
      wynik += sf.text.slice(pozycja, początek) + tekst(dziecko, kierunek);
      pozycja = dziecko.end;
    });
    return wynik + sf.text.slice(pozycja, węzeł.end);
  }

  const parametr = (p, kierunek) => `${p.dotDotDotToken ? '...' : ''}${p.name.getText()}${p.questionToken || p.initializer ? '?' : ''}: ${p.type ? tekst(p.type, p.name.getText() === 'this' ? '' : kierunek) : 'any'}`;
  const ogólneParametry = (węzeł) => (węzeł.typeParameters?.length
    ? `<${węzeł.typeParameters.map((p) => `${p.name.text}${p.constraint ? ` extends ${tekst(p.constraint, '')}` : ''}${p.default ? ` = ${tekst(p.default, '')}` : ''}`).join(', ')}>`
    : '');

  /** `(parametry): wynik;` dla deklaracji metody, funkcji albo konstruktora. */
  function sygnatura(węzeł, nazwa, kierunekParametrów = 'we', kierunekWyniku = 'zwraca') {
    let wynik = węzeł.type ? tekst(węzeł.type, kierunekWyniku) : 'any';
    if (ts.isConstructorDeclaration(węzeł)) wynik = pełna(checker, checker.getSymbolAtLocation(węzeł.parent.name));
    return `${nazwa}${ogólneParametry(węzeł)}(${węzeł.parameters.map((p) => parametr(p, kierunekParametrów)).join(', ')}): ${wynik};`;
  }

  const nazwaSygnatury = (węzeł) => (ts.isConstructSignatureDeclaration(węzeł) || ts.isConstructorDeclaration(węzeł) ? 'new' : '');

  /** Linie deklaracji polskiego członka, który w bibliotece nazywa się `angielska`. */
  function członek(opis, polska, angielska, właściciel, odczyt = false) {
    if (opis.rodzaj === 'w') {
      const węzeł = opis.sygnatury[0];
      return [`${odczyt || !węzeł.type ? 'readonly ' : ''}${polska}${węzeł.questionToken ? '?' : ''}: ${tekst(węzeł.type, 'zwraca')};`];
    }
    if (opis.rodzaj === 'k') {
      // Nasze sygnatury idą pierwsze: to one dają wynikom polskie pola.
      return [`${polska}: {\n    ${opis.sygnatury.map((w) => sygnatura(w, nazwaSygnatury(w))).join('\n    ')}\n  } & ${właściciel}['${angielska}'];`];
    }
    return opis.sygnatury.map((w) => sygnatura(w, `${polska}${w.questionToken ? '?' : ''}`));
  }

  /** `typeof X & { … }` dla funkcji lub konstruktora dostępnego pod nazwą globalną. */
  function globalnyTyp(nazwa, baza = `typeof ${nazwa}`) {
    const f = funkcje.get(nazwa);
    if (!f) return baza;
    const linie = [
      ...(f.sygnatury ?? []).filter((w) => w.parameters).map((w) => sygnatura(w, nazwaSygnatury(w))),
      ...[...f.statyczne].flatMap(([metoda, opis]) => opis.sygnatury.map((w) => sygnatura(w, metoda))),
    ];
    return `{\n    ${[...new Set(linie)].join('\n    ')}\n  } & ${baza}`;
  }

  // Typy kształtów: `We_X` (cały obiekt z polskimi kluczami) i `Wy_X` (polskie pola wyniku).
  const typyKształtów = { es: [], dom: [], node: [] };
  for (const [nazwa, k] of kształty) {
    const d = deklaracje.get(nazwa);
    const symbol = symbolKształtu(nazwa);
    if (!d || !symbol) continue;
    const argumenty = d.ogólne.length ? `<${d.ogólne.join(', ')}>` : '';
    // Ograniczenia parametrów mogą wskazywać nazwy z przestrzeni interfejsu.
    const ns = nazwa.slice(0, nazwa.lastIndexOf('.') + 1);
    const parametry = ns ? d.parametry.replace(/(?<![.\w])[A-Z]\w*/g, (n) => (deklaracje.has(ns + n) ? ns + n : n)) : d.parametry;
    const linie = (kierunek) => polaKształtu(nazwa).flatMap(([angielska, pole, węzeł]) => {
      const polska = tabela(nazwa).get(angielska);
      if (kierunek === 'zwraca' && polska === angielska) return [];
      const opcjonalne = pole.flags & ts.SymbolFlags.Optional ? '?' : '';
      const odczyt = kierunek === 'zwraca' ? 'readonly ' : '';
      if (ts.isMethodSignature(węzeł) || ts.isMethodDeclaration(węzeł)) {
        const odwrotny = kierunek === 'we' ? ['zwraca', 'we'] : ['we', 'zwraca'];
        return pole.declarations.filter((w) => w.parameters).map((w) => sygnatura(w, `${polska}${opcjonalne}`, ...odwrotny));
      }
      const zKształtem = k.wewnątrz.has(angielska) && węzeł.type;
      const typ = zKształtem ? tekst(węzeł.type, kierunek) : `${nazwa}${argumenty}['${angielska}']`;
      return [`${odczyt}${polska}${opcjonalne}: ${typ};`];
    });
    const indeks = checker.getIndexInfosOfType(checker.getDeclaredTypeOfSymbol(symbol)).length ? ['[klucz: string]: any;'] : [];
    const interfejs = (przedrostek, pola) => `interface ${przedrostek}_${identyfikator(nazwa)}${parametry} {\n  ${[...pola, ...indeks].join('\n  ')}\n}`;
    if (k.we) typyKształtów[d.źródło].push(interfejs('We', linie('we')));
    const elementy = k.wewnątrz.get('@@iterator')?.kształty;
    const iterowanie = elementy ? [`[Symbol.iterator](): IterableIterator<${[...elementy].map((n) => `${n} & polskie.Wy_${identyfikator(n)}`).join(' | ')}>;`] : [];
    if (k.zwraca && (elementy || [...tabela(nazwa)].some(([a, p]) => a !== p))) typyKształtów[d.źródło].push(interfejs('Wy', [...iterowanie, ...linie('zwraca')]));
  }

  // Tabele dla działania programu.
  const argument = (a) => {
    if (!a?.kształty.size && !a?.wywołanie) return '';
    const wywołanie = a.wywołanie ? `(${a.wywołanie.map((w) => w.join('|')).join(',')})` : '';
    return `${[...a.kształty].sort().join('|')}${wywołanie}${a.reszta ? '…' : ''}`;
  };
  const argumentyOpisu = (opis) => Array.from(opis.argumenty ?? [], argument).join(';').replace(/;+$/, '');
  const wynikOpisu = (opis) => (opis.wynik?.size ? `${opis.iterator ? '*' : ''}${[...opis.wynik].sort().join('|')}` : '');

  const statyczneOpisu = (statyczne) => [...statyczne].map(([metoda, opis]) => [metoda, argumentyOpisu(opis), wynikOpisu(opis)]);
  /** Opis członka dla działania programu: `[rodzaj, argumenty, wynik, statyczne?]`. */
  const działanie = (opis) => [opis.rodzaj, argumentyOpisu(opis), wynikOpisu(opis), ...(opis.statyczne?.size ? [statyczneOpisu(opis.statyczne)] : [])];
  const globalneDziałanie = (nazwa) => {
    const f = funkcje.get(nazwa);
    const statyczne = statyczneOpisu(f.statyczne);
    return statyczne.length ? [argumentyOpisu(f), wynikOpisu(f), statyczne] : [argumentyOpisu(f), wynikOpisu(f)];
  };

  /** Kształty wymienione w opisach, razem z zagnieżdżonymi: `nazwa → [pary, wewnątrz, metody]`. */
  function kształtyDla(opisy) {
    const wynik = {};
    const kolejka = [...opisy.join(' ').matchAll(/[\p{L}_][\p{L}\p{N}_.]*/gu)].map((m) => m[0]);
    for (let i = 0; i < kolejka.length; i++) {
      const nazwa = kolejka[i];
      const k = kształty.get(nazwa);
      if (!k || wynik[nazwa]) continue;
      const t = tabela(nazwa);
      const klucze = Object.fromEntries([...t].filter(([a, p]) => a !== p).map(([a, p]) => [p, a]));
      const wewnątrz = [...k.wewnątrz].map(([pole, o]) => {
        const nazwy = [...(o.kształty ?? [])];
        const wywołanie = o.wywołanie ? `(${o.wywołanie.map((w) => w.join('|')).join(',')})` : '';
        kolejka.push(...nazwy, ...(o.wywołanie?.flat() ?? []));
        return `${pole}:${nazwy.join('|')}${wywołanie}`;
      });
      const metody = [...k.metody].map(([metoda, opis]) => {
        const [, argumenty, zwraca] = działanie({ ...opis, rodzaj: 'm' });
        kolejka.push(...[argumenty, zwraca].join(' ').split(/[^\p{L}\p{N}_.]+/u));
        return [metoda, t.get(metoda) ?? metoda, argumenty, zwraca];
      });
      const wpis = [pary(klucze), wewnątrz.join(' '), metody];
      while (wpis.length > 1 && !wpis.at(-1).length) wpis.pop();
      if (czyTablica(nazwa)) wpis[0] = `!${wpis[0]}`;
      wynik[nazwa] = wpis;
    }
    return wynik;
  }

  /** Szuka opisu członka w interfejsie i jego przodkach. */
  function opisCzłonka(interfejs, angielska, widziane = new Set()) {
    const klucz = `${interfejs}.${angielska}`;
    const własny = składowe.get(klucz);
    if (własny) return { ...własny, właściciel: interfejs };
    if (funkcje.has(klucz)) {
      const f = funkcje.get(klucz);
      return { rodzaj: 'k', argumenty: f.argumenty ?? [], wynik: f.wynik ?? new Set(), sygnatury: f.sygnatury ?? [], statyczne: f.statyczne, właściciel: interfejs, globalny: true };
    }
    const d = deklaracje.get(interfejs);
    // Własna deklaracja bez kształtów przesłania tę z przodka.
    if (!d || d.składowe.has(angielska) || widziane.has(interfejs)) return undefined;
    widziane.add(interfejs);
    for (const n of d.dziedziczy) {
      const nazwa = n.replace(/<.*$/, '');
      const przedrostek = interfejs.includes('.') ? interfejs.slice(0, interfejs.lastIndexOf('.') + 1) : '';
      const opis = opisCzłonka(deklaracje.has(przedrostek + nazwa) ? przedrostek + nazwa : nazwa, angielska, widziane);
      if (opis) return opis;
    }
    return undefined;
  }

  return { opisCzłonka, członek, działanie, globalnyTyp, globalneDziałanie, typyKształtów, kształtyDla, funkcje, kształty, tabela, czyKształt };
}

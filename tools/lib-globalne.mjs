// Globalne deklaracje JavaScriptu, DOM i Node.js odczytane z plików `lib.*.d.ts` i `@types/node`.
// Z tego korzystają `pokrycie.mjs` i `generuj-wbudowane.mjs`.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * @typedef {{ nazwa: string, źródło: 'es'|'dom'|'node', parametry: string, ogólne: string[],
 *   składowe: Map<string, { metoda: boolean, odczyt: boolean, źródło: 'es'|'dom'|'node' }>, dziedziczy: string[],
 *   wartość: boolean, typ: boolean, rodzaj: string, typWartości?: string, źródłoWartości?: string, przestrzeń?: boolean }} Deklaracja
 */

let pamięć;

/** Mapa: nazwa globalna → deklaracja (scalona ze wszystkich plików). Przestrzeń nazw daje przedrostek `NodeJS.`. */
export function globalne() {
  if (pamięć) return pamięć;
  const plik = path.join(ROOT, 'packages/wbudowane/__globalne__.ts');
  const opcje = {
    target: ts.ScriptTarget.ESNext, lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts', 'lib.dom.asynciterable.d.ts'],
    types: ['node'], typeRoots: [path.join(ROOT, 'node_modules/@types')], noEmit: true, skipLibCheck: true,
  };
  const host = ts.createCompilerHost(opcje);
  const getSourceFile = host.getSourceFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  host.getSourceFile = (n, v) => (n === plik ? ts.createSourceFile(n, 'export {}', v) : getSourceFile(n, v));
  host.fileExists = (n) => n === plik || fileExists(n);
  const program = ts.createProgram([plik], opcje, host);
  program.getTypeChecker(); // ustawia rodziców węzłów

  /** @type {Map<string, Deklaracja>} */
  const wynik = new Map();
  const wpis = (nazwa, źródło) => {
    let d = wynik.get(nazwa);
    if (!d) {
      d = { nazwa, źródło, parametry: '', ogólne: [], składowe: new Map(), dziedziczy: [], wartość: false, typ: false, rodzaj: '' };
      wynik.set(nazwa, d);
    }
    return d;
  };
  const nazwaSkładowej = (n) => (n && (ts.isIdentifier(n) || ts.isStringLiteral(n)) && /^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(n.text) ? n.text : undefined);
  const składowe = (d, członkowie, źródło) => {
    for (const m of członkowie) {
      const n = nazwaSkładowej(m.name);
      if (!n || n.startsWith('_')) continue;
      if (ts.getCombinedModifierFlags(m) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)) continue;
      const metoda = ts.isMethodSignature(m) || ts.isMethodDeclaration(m);
      const odczyt = Boolean(ts.getCombinedModifierFlags(m) & ts.ModifierFlags.Readonly) || (ts.isGetAccessor(m) && !członkowie.some((s) => ts.isSetAccessor(s) && s.name?.getText() === m.name.getText()));
      if (!d.składowe.has(n)) d.składowe.set(n, { metoda, odczyt, źródło });
    }
  };

  const odwiedź = (węzły, przedrostek, źródło) => {
    for (const w of węzły) {
      if (ts.isModuleDeclaration(w)) {
        if (w.flags & ts.NodeFlags.GlobalAugmentation) odwiedź(w.body.statements, '', źródło);
        else if (ts.isIdentifier(w.name) && w.body && ts.isModuleBlock(w.body)) {
          // Przestrzeń z wartościami (`Intl`, `CSS`) sama też jest nazwą globalną.
          if (!przedrostek && w.body.statements.some((s) => ts.isVariableStatement(s) || ts.isFunctionDeclaration(s))) {
            const d = wpis(w.name.text, źródło);
            d.wartość = true;
            d.źródłoWartości ??= źródło;
            d.przestrzeń = true;
            // Funkcje i stałe przestrzeni to składowe jej obiektu.
            for (const s of w.body.statements) {
              const nazwy = ts.isFunctionDeclaration(s) && s.name ? [s.name.text] : ts.isVariableStatement(s) ? s.declarationList.declarations.map((v) => v.name.getText()) : [];
              for (const n of nazwy) if (!d.składowe.has(n)) d.składowe.set(n, { metoda: false, odczyt: true, źródło });
            }
          }
          odwiedź(w.body.statements, `${przedrostek}${w.name.text}.`, źródło);
        }
        else if (ts.isStringLiteral(w.name) && w.body) {
          for (const s of w.body.statements) if (ts.isModuleDeclaration(s) && s.flags & ts.NodeFlags.GlobalAugmentation) odwiedź(s.body.statements, '', źródło);
        }
        continue;
      }
      if (ts.isInterfaceDeclaration(w) || ts.isClassDeclaration(w)) {
        if (!w.name) continue;
        const d = wpis(przedrostek + w.name.text, źródło);
        d.typ = true;
        d.rodzaj ||= ts.isClassDeclaration(w) ? 'klasa' : 'interfejs';
        if (w.typeParameters && !d.parametry) {
          const tekst = w.getSourceFile().text;
          d.parametry = `<${w.typeParameters.map((p) => tekst.slice(p.pos, p.end).trim()).join(', ')}>`;
          d.ogólne = w.typeParameters.map((p) => p.name.text);
        }
        for (const h of w.heritageClauses ?? []) for (const t of h.types) {
          const n = t.expression.getText();
          if (!d.dziedziczy.includes(n)) d.dziedziczy.push(n);
        }
        if (ts.isClassDeclaration(w)) d.wartość = true;
        składowe(d, w.members, źródło);
      } else if (ts.isTypeAliasDeclaration(w)) {
        const d = wpis(przedrostek + w.name.text, źródło);
        d.typ = true;
        d.rodzaj ||= 'alias';
        if (w.typeParameters && !d.parametry) {
          const tekst = w.getSourceFile().text;
          d.parametry = `<${w.typeParameters.map((p) => tekst.slice(p.pos, p.end).trim()).join(', ')}>`;
          d.ogólne = w.typeParameters.map((p) => p.name.text);
        }
      } else if (ts.isFunctionDeclaration(w) && w.name) {
        const d = wpis(przedrostek + w.name.text, źródło);
        d.wartość = true;
        d.źródłoWartości ??= źródło;
      } else if (ts.isVariableStatement(w)) {
        for (const v of w.declarationList.declarations) {
          if (!ts.isIdentifier(v.name)) continue;
          const d = wpis(przedrostek + v.name.text, źródło);
          d.wartość = true;
          d.źródłoWartości ??= źródło;
          // `declare var console: Console` mówi, na którym obiekcie żyją składowe interfejsu.
          if (v.type && ts.isTypeReferenceNode(v.type)) d.typWartości ??= v.type.typeName.getText();
        }
      }
    }
  };

  for (const sf of program.getSourceFiles()) {
    const n = sf.fileName;
    const źródło = /\/lib\.dom[^/]*$/.test(n) ? 'dom' : /\/typescript\/lib\/lib\.[^/]*$/.test(n) ? 'es' : n.includes('/@types/node/') ? 'node' : undefined;
    if (!źródło) continue;
    // W modułach Node liczy się tylko to, co trafia do zasięgu globalnego.
    if (ts.isExternalModule(sf)) odwiedź(sf.statements.filter((s) => ts.isModuleDeclaration(s)), '', źródło);
    else odwiedź(sf.statements, '', źródło);
  }
  pamięć = wynik;
  return wynik;
}

/** Słowniki z danymi (opcje, inicjalizatory): ich pola to klucze opcji, nie składowe obiektów. */
export const czySłownikOpcji = (d) => !d.wartość && d.nazwa !== 'CanvasSettings' && /(Options|Init|Dict|Params|Parameters|Opts|Config|Settings|Descriptor|Info)$/.test(d.nazwa);

/**
 * Który interfejs ma obiekt, na którym da się zainstalować aliasy (prototyp, obiekt globalny
 * albo przodek takiego), a który opisuje tylko zwykłe literały.
 */
export function podział() {
  const deklaracje = globalne();
  /** Dla interfejsów, których prototypu nie ma pod globalną nazwą. */
  const UKRYTE_PROTOTYPY = {
    ArrayIterator: 'Object.getPrototypeOf([][Symbol.iterator]())',
    MapIterator: 'Object.getPrototypeOf(new Map()[Symbol.iterator]())',
    SetIterator: 'Object.getPrototypeOf(new Set()[Symbol.iterator]())',
    StringIterator: "Object.getPrototypeOf(''[Symbol.iterator]())",
    Generator: 'Object.getPrototypeOf(function* () {}).prototype',
    AsyncGenerator: 'Object.getPrototypeOf(async function* () {}).prototype',
    // TypeScript nie deklaruje zmiennej globalnej, choć przeglądarka ją ma.
    GPUError: 'globalThis.GPUError?.prototype',
  };

  const przedrostek = (n) => (n.includes('.') ? n.slice(0, n.lastIndexOf('.') + 1) : '');
  const rozwiązana = (od, n) => deklaracje.get(przedrostek(od) + n) ?? deklaracje.get(n);
  /** Obiekty globalne, na których żyją składowe interfejsu (`console`, `Array`, `Math`). */
  const singletony = new Map();
  for (const d of deklaracje.values()) {
    if (!d.wartość || !d.typWartości) continue;
    const typ = rozwiązana(d.nazwa, d.typWartości);
    if (typ && typ.nazwa !== d.nazwa && !singletony.has(typ.nazwa)) singletony.set(typ.nazwa, d.nazwa);
  }
  const maCel = (d) => d.wartość || singletony.has(d.nazwa) || d.nazwa in UKRYTE_PROTOTYPY;
  /** Interfejsy pośrednie (domieszki), których składowe instaluje się na `d`. */
  function domieszki(d, widziane = new Set()) {
    return d.dziedziczy.flatMap((n) => {
      const rodzic = rozwiązana(d.nazwa, n.replace(/<.*$/, ''));
      if (!rodzic || widziane.has(rodzic.nazwa) || maCel(rodzic) || czySłownikOpcji(rodzic)) return [];
      widziane.add(rodzic.nazwa);
      return [rodzic, ...domieszki(rodzic, widziane)];
    });
  }
  const pomijanyInterfejs = (d) => czySłownikOpcji(d) || /(EventMap|TagNameMap|NameMap)$/.test(d.nazwa) || d.nazwa === 'Object'
    // `EventEmitter` ma w pełni ręczne deklaracje w `typy-node.ts`.
    || d.nazwa === 'NodeJS.EventEmitter';
  // Typy obiecują alias tylko tam, gdzie jest obiekt, na którym można go zainstalować.
  const instalowane = new Set([...deklaracje.values()].filter((d) => !pomijanyInterfejs(d) && maCel(d)).flatMap((d) => [d, ...domieszki(d).filter((m) => !pomijanyInterfejs(m))]));
  return { przedrostek, rozwiązana, singletony, maCel, domieszki, pomijanyInterfejs, instalowane, UKRYTE_PROTOTYPY };
}

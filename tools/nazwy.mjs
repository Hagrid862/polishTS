// Wyciąga z paczek-nakładek eksporty i pary [angielskie, polskie, tabela].
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

/** Pliki źródłowe stojące za `exports` z package.json. */
export function wejścia(katalog) {
  const manifest = JSON.parse(readFileSync(path.join(katalog, 'package.json'), 'utf8'));
  return Object.values(manifest.exports ?? {}).flatMap((cel) => {
    const plik = typeof cel === 'string' ? cel : (cel.types ?? cel.default);
    const źródło = plik?.match(/^\.\/dist\/(.+?)(?:\.d)?\.[cm]?[jt]s$/)?.[1];
    return źródło ? ['ts', 'tsx', 'cts', 'mts'].map((r) => path.join(katalog, 'src', `${źródło}.${r}`)).filter(existsSync).slice(0, 1) : [];
  });
}

export function eksporty(pliki) {
  const program = ts.createProgram(pliki, {
    module: ts.ModuleKind.NodeNext, moduleResolution: ts.ModuleResolutionKind.NodeNext,
    target: ts.ScriptTarget.ES2022, skipLibCheck: true, noEmit: true,
  });
  const checker = program.getTypeChecker();
  return pliki.flatMap((plik) => {
    const symbol = checker.getSymbolAtLocation(program.getSourceFile(plik));
    return symbol ? checker.getExportsOfModule(symbol).map((e) => e.getName()).filter((n) => n !== 'default') : [];
  });
}

/** Nazwa metody wołanej przez `x.nazwa(...)`, `return x.nazwa(...)` albo `{ ...; return this }`. */
function wołana(ciało) {
  if (!ciało) return undefined;
  if (ts.isBlock(ciało)) {
    const [pierwsza] = ciało.statements;
    const tylkoReturnThis = ciało.statements.slice(1).every((s) => ts.isReturnStatement(s));
    if (!pierwsza || !tylkoReturnThis) return undefined;
    return ts.isReturnStatement(pierwsza) || ts.isExpressionStatement(pierwsza) ? wołana(pierwsza.expression) : undefined;
  }
  if (ts.isParenthesizedExpression(ciało) || ts.isVoidExpression(ciało) || ts.isAwaitExpression(ciało) || ts.isAsExpression(ciało)) return wołana(ciało.expression);
  if (ts.isNewExpression(ciało)) return wołana(ciało.arguments?.[0]);
  if (!ts.isCallExpression(ciało) || !ts.isPropertyAccessExpression(ciało.expression)) return undefined;
  const { expression: cel, name } = ciało.expression;
  // Tylko `x.m()`, `this.m()` i `this.x.m()`; głębsze łańcuchy to zwykła implementacja, nie przelotka.
  const prosty = ts.isIdentifier(cel) || cel.kind === ts.SyntaxKind.ThisKeyword
    || (ts.isPropertyAccessExpression(cel) && cel.expression.kind === ts.SyntaxKind.ThisKeyword);
  return prosty ? name.text : undefined;
}

/** Pary [angielskie, polskie]: aliasy eksportów, mapy `{ polska: 'angielska' }` i metody-przelotki. */
export function pary(plik) {
  const wynik = [];
  let tabela; // nazwa stałej, interfejsu lub klasy, w której stoi para
  const dodaj = (angielskie, polskie) => {
    if (angielskie && polskie && angielskie !== polskie) wynik.push([angielskie, polskie, tabela]);
  };
  const odwiedź = (węzeł) => {
    const poprzednia = tabela;
    const eksportowany = (n) => (ts.getCombinedModifierFlags(n) & ts.ModifierFlags.Export) !== 0;
    if ((ts.isVariableDeclaration(węzeł) || ts.isInterfaceDeclaration(węzeł) || ts.isClassDeclaration(węzeł) || ts.isFunctionDeclaration(węzeł)) && węzeł.name && ts.isIdentifier(węzeł.name)) tabela = węzeł.name.text;
    // `export const formatuj = d.format` i `export const formatuj: typeof d.format = ...`
    // Sama para eksportu trafia do tabeli 'eksport'; to, co siedzi w środku, zostaje przy nazwie stałej czy funkcji.
    const jakoEksport = (angielskie, polskie, gdzie = 'eksport') => {
      const nazwa = tabela;
      tabela = gdzie;
      dodaj(angielskie, polskie);
      tabela = nazwa;
    };
    // `type ElementHTML = HTMLElement` i `var kryptografia: typeof crypto` w `declare global`.
    if (ts.isTypeAliasDeclaration(węzeł) && ts.isTypeReferenceNode(węzeł.type)) {
      const cel = węzeł.type.typeName;
      jakoEksport(ts.isQualifiedName(cel) ? cel.right.text : cel.text, węzeł.name.text, eksportowany(węzeł) ? 'eksport' : 'globalne');
    }
    if (ts.isVariableDeclaration(węzeł) && ts.isIdentifier(węzeł.name) && !eksportowany(węzeł) && węzeł.type && ts.isTypeQueryNode(węzeł.type)) {
      const cel = węzeł.type.exprName;
      jakoEksport(ts.isQualifiedName(cel) ? cel.right.text : cel.text, węzeł.name.text, 'globalne');
    }
    if (ts.isVariableDeclaration(węzeł) && ts.isIdentifier(węzeł.name) && eksportowany(węzeł)) {
      const typ = węzeł.type;
      // `export const Błąd = … as TypyGlobalne['Error']`
      const napisany = typ ?? (węzeł.initializer && ts.isAsExpression(węzeł.initializer) ? węzeł.initializer.type : undefined);
      if (napisany && ts.isIndexedAccessTypeNode(napisany) && ts.isLiteralTypeNode(napisany.indexType) && ts.isStringLiteral(napisany.indexType.literal)) jakoEksport(napisany.indexType.literal.text, węzeł.name.text);
      else if (typ && ts.isTypeQueryNode(typ)) jakoEksport(ts.isQualifiedName(typ.exprName) ? typ.exprName.right.text : typ.exprName.text, węzeł.name.text);
      else if (węzeł.initializer && ts.isPropertyAccessExpression(węzeł.initializer)) jakoEksport(węzeł.initializer.name.text, węzeł.name.text);
      else if (węzeł.initializer && ts.isIdentifier(węzeł.initializer)) jakoEksport(węzeł.initializer.text, węzeł.name.text);
      else if (węzeł.initializer && ts.isArrowFunction(węzeł.initializer)) jakoEksport(wołana(węzeł.initializer.body), węzeł.name.text);
    } else if (ts.isFunctionDeclaration(węzeł) && węzeł.name && eksportowany(węzeł)) {
      jakoEksport(wołana(węzeł.body), węzeł.name.text);
    } else if (ts.isPropertySignature(węzeł) && węzeł.type && ts.isIdentifier(węzeł.name)) {
      // `pobierz: this['get']` albo `gdzie: Pole<this, 'where'>`
      const t = węzeł.type;
      const literał = ts.isIndexedAccessTypeNode(t) && ts.isLiteralTypeNode(t.indexType) ? t.indexType.literal
        : ts.isTypeReferenceNode(t) && t.typeArguments?.length === 2 && ts.isLiteralTypeNode(t.typeArguments[1]) ? t.typeArguments[1].literal : undefined;
      if (literał && ts.isStringLiteral(literał)) dodaj(literał.text, węzeł.name.text);
    }
    if (ts.isExportSpecifier(węzeł) && węzeł.propertyName) {
      tabela = 'eksport';
      dodaj(węzeł.propertyName.text, węzeł.name.text);
    } else if (ts.isPropertyAssignment(węzeł) && (ts.isIdentifier(węzeł.name) || ts.isStringLiteral(węzeł.name))) {
      const v = węzeł.initializer;
      // Napisy liczą się tylko w tabelach tłumaczeń (same napisy), nie w opcjach typu `{ order: 'post' }`.
      // `typy: { długość: 'number' }` to opisy typów, nie tłumaczenia.
      const opisTypów = ts.isPropertyAssignment(węzeł.parent.parent) && węzeł.parent.parent.name.getText() === 'typy';
      const tabela = !opisTypów && węzeł.parent.properties.every((p) => ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer));
      const angielskie = ts.isStringLiteral(v) ? (tabela ? v.text : undefined)
        : ts.isPropertyAccessExpression(v) ? v.name.text
        : ts.isArrowFunction(v) || ts.isFunctionExpression(v) ? wołana(v.body)
        : undefined;
      dodaj(angielskie, węzeł.name.text);
    } else if (ts.isMethodDeclaration(węzeł) && ts.isIdentifier(węzeł.name)) {
      dodaj(wołana(węzeł.body), węzeł.name.text);
    }
    ts.forEachChild(węzeł, odwiedź);
    tabela = poprzednia;
  };
  const tekst = readFileSync(plik, 'utf8');
  // `@tłumaczy a b` przy opakowaniu, którego nie da się odczytać ze składni.
  for (const [, lista] of tekst.matchAll(/@tłumaczy ([\w$ ]+)/g)) for (const nazwa of lista.trim().split(/\s+/)) wynik.push([nazwa, '', 'adnotacja']);
  odwiedź(ts.createSourceFile(plik, tekst, ts.ScriptTarget.ES2022, true));
  return wynik;
}


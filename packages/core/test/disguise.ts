/**
 * Pomocnik testów: zmienia nazwy zadeklarowane w pliku na słowa ze słownika, żeby
 * test w obie strony dowodził też, że te słowa przetrwają jako identyfikatory.
 */
import { DICTIONARY } from '../src/dictionary.js';
import { parseTs } from './reverse.js';

/**
 * Słowa, które deklaracja z założenia przejmuje: po zadeklarowaniu nie oznaczają
 * już wartości, typu ani słowa instrukcji o tej samej pisowni.
 */
export const shadowing = new Set([
  'prawda', 'fałsz', 'pustka', 'nieokreślony', 'ten', 'liczba', 'ciąg', 'łańcuch', 'logiczna', 'dowolny', 'nieznany', 'nic', 'nigdy',
  'obiekt', 'duża_liczba', 'jeżeli', 'dopóki', 'przełącz', 'dla', 'zwróć', 'rzuć', 'eksportuj', 'domyślny_eksport', 'konstruktor',
  // `nadklasa()` i `wymagaj()` wywołują zadeklarowaną nazwę, a nie `super` ani `require`.
  'nadklasa', 'wymagaj',
]);

export function disguise(code: string, jsx: boolean, seed: number, pick?: (pairs: Array<[string, string]>) => Array<[string, string]>): { code: string; renamed: number; pairs: Array<[string, string]> } {
  const ast = parseTs(code, jsx);
  const declared = new Set<string>();
  const occurrences = new Map<string, number[]>();
  const taken = new Set<string>();

  const declare = (node: any): void => {
    if (!node) return;
    if (node.type === 'Identifier') declared.add(node.name);
    else if (node.type === 'AssignmentPattern') declare(node.left);
    else if (node.type === 'RestElement') declare(node.argument);
    else if (node.type === 'ArrayPattern') node.elements.forEach(declare);
    else if (node.type === 'ObjectPattern') node.properties.forEach((p: any) => declare(p.value ?? p.argument));
  };
  const visit = (node: any): void => {
    switch (node.type) {
      case 'VariableDeclarator': declare(node.id); break;
      case 'FunctionDeclaration': case 'FunctionExpression': declare(node.id); node.params.forEach(declare); break;
      case 'ArrowFunctionExpression': case 'ClassMethod': case 'ObjectMethod': node.params.forEach(declare); break;
      case 'ClassDeclaration': declare(node.id); break;
      case 'ImportDefaultSpecifier': case 'ImportNamespaceSpecifier': case 'ImportSpecifier': declare(node.local); break;
      case 'Identifier':
        taken.add(node.name);
        (occurrences.get(node.name) ?? occurrences.set(node.name, []).get(node.name)!).push(node.start);
        break;
    }
    for (const [key, child] of Object.entries<any>(node)) {
      if (key === 'loc' || key === 'extra' || key.endsWith('Comments')) continue;
      for (const item of Array.isArray(child) ? child : [child]) if (item && typeof item.type === 'string') visit(item);
    }
  };
  visit(ast.program);

  const words = Object.keys(DICTIONARY).filter((word) => word !== DICTIONARY[word] && !shadowing.has(word) && !taken.has(word));
  const names = [...declared].filter((name) => name !== 'this' && name !== 'undefined' && occurrences.has(name)).sort();
  const edits: Array<[number, number, string]> = [];
  let pairs: Array<[string, string]> = [];
  for (let i = 0; i < names.length && words.length > 0; i++) {
    const word = words.splice((seed * 7 + i * 13) % words.length, 1)[0]!;
    const name = names[(seed + i) % names.length]!;
    if (!pairs.some(([other]) => other === name)) pairs.push([name, word]);
  }
  if (pick) pairs = pick(pairs);
  for (const [name, word] of pairs) {
    const starts = occurrences.get(name)!;
    for (const start of new Set(starts)) if (code.startsWith(name, start)) edits.push([start, name.length, word]);
  }
  let result = '';
  let copied = 0;
  for (const [start, length, word] of edits.sort((a, b) => a[0] - b[0])) {
    if (start < copied) continue;
    result += code.slice(copied, start) + word;
    copied = start + length;
  }
  return { code: result + code.slice(copied), renamed: pairs.length, pairs };
}

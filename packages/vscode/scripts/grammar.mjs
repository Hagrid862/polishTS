// Gramatyki TextMate generowane ze słownika w @polishts/core.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DICTIONARY, TYPE_NAMES } from '@polishts/core';

const NAME = '[\\p{L}_$][\\p{L}\\p{M}\\p{N}_$]*';
const START = '(?<![\\p{L}\\p{M}\\p{N}_$.#])';
const END = '(?![\\p{L}\\p{M}\\p{N}_$])';

// Zapis w TypeScripcie -> zakres. Czego tu brakuje, to jest kolorowane jako zwykłe słowo kluczowe.
const SCOPES = {
  'storage.type': ['const', 'let', 'var', 'function', 'class', 'interface', 'type', 'enum', 'constructor', 'namespace', 'module', 'global', 'using'],
  'storage.modifier': ['async', 'readonly', 'public', 'private', 'protected', 'static', 'abstract', 'extends', 'implements', 'override', 'accessor', 'get', 'set', 'declare', 'unique', 'out'],
  'keyword.control.flow': ['switch', 'if', 'else', 'for', 'while', 'do', 'break', 'continue', 'return', 'case', 'default', 'await', 'try', 'catch', 'finally', 'throw', 'yield', 'debugger', 'with'],
  'keyword.control.import': ['import', 'export', 'export default', 'as', 'from', 'require', 'assert', 'defer'],
  'keyword.operator.new': ['new', 'target'],
  'keyword.operator.expression': ['delete', 'typeof', 'instanceof', 'keyof', 'satisfies', 'in', 'of', 'is', 'infer', 'asserts'],
  'keyword.operator.logical': ['&&', '||', '!', '??'],
  'keyword.operator.comparison': ['===', '!==', '<', '>', '<=', '>='],
  'keyword.operator.assignment': ['=', '+=', '-=', '*=', '/=', '%='],
  'punctuation.accessor.optional': ['?.'],
  'support.type.primitive': ['number', 'string', 'boolean', 'any', 'unknown', 'void', 'never', 'object', 'symbol', 'bigint', 'intrinsic'],
  'constant.language': ['null', 'true', 'false', 'undefined'],
  'variable.language.this': ['this'],
  'variable.language.super': ['super'],
};

// Słowa, które bywają zwykłymi nazwami, kolorujemy tylko tam, gdzie mogą być słowami kluczowymi.
const NAMED = '(?=\\s+[\\p{L}_$#\\["\'])';
const OPERAND_BEFORE = '(?<=[\\p{L}\\p{N}_$)\\]}"\']\\s)';
const OPERAND_AFTER = '(?=\\s+[\\p{L}\\p{N}_$!~("\'\\[{<`])';
const CONTEXT = {
  i: [OPERAND_BEFORE, OPERAND_AFTER],
  w: [OPERAND_BEFORE, OPERAND_AFTER],
  spośród: [OPERAND_BEFORE, OPERAND_AFTER],
  jest: [OPERAND_BEFORE, OPERAND_AFTER],
  z: [START, '(?=\\s*["\'])'],
  cel: ['(?<=nowy\\.)', END],
  nadklasa: [START, '(?=\\s*[(.\\[])'],
  wymagaj: [START, '(?=\\s*[(.])'],
  debuguj: [START, '(?=\\s*(?:;|\\}|$))'],
  globalny: [START, '(?=\\s*\\{)'],
  pobieracz: [START, NAMED],
  ustawiacz: [START, NAMED],
  akcesor: [START, NAMED],
  nadpisuje: [START, NAMED],
  zadeklaruj: [START, NAMED],
  moduł: [START, NAMED],
  przestrzeń_nazw: [START, NAMED],
  używając: [START, NAMED],
  unikalny: [START, NAMED],
  wyjściowy: [START, NAMED],
  odroczony: [START, '(?=\\s*\\*)'],
  wywnioskuj: [START, NAMED],
  zapewnia: [START, NAMED],
  wraz_z: [START, '(?=\\s*[({])'],
  z_asercją: [START, '(?=\\s*\\{)'],
};

const scopeOf = (typescript) => Object.keys(SCOPES).find((scope) => SCOPES[scope].includes(typescript)) ?? 'keyword.other';

export function words() {
  const result = {};
  for (const [polish, typescript] of Object.entries(DICTIONARY)) {
    if (polish === typescript) continue;
    (result[scopeOf(typescript)] ??= []).push(polish);
  }
  return result;
}

const alternation = (list) => `(?:${[...list].sort((a, b) => b.length - a.length).join('|')})`;

export function patterns(suffix) {
  const groups = words();
  const result = [];
  const declaration = (typescript, scope) => {
    const list = Object.keys(DICTIONARY).filter((word) => DICTIONARY[word] === typescript);
    result.push({
      match: `${START}(${alternation(list)})\\s+(${NAME})`,
      captures: { 1: { name: `storage.type.${typescript}.${suffix}` }, 2: { name: `${scope}.${suffix}` } },
    });
  };
  declaration('function', 'entity.name.function');
  declaration('class', 'entity.name.type.class');
  declaration('interface', 'entity.name.type.interface');
  declaration('type', 'entity.name.type.alias');
  declaration('enum', 'entity.name.type.enum');

  for (const [scope, list] of Object.entries(groups)) {
    const name = `${scope}.${suffix}`;
    const plain = list.filter((word) => !Object.hasOwn(CONTEXT, word) && word !== 'domyślny');
    for (const word of list.filter((one) => Object.hasOwn(CONTEXT, one))) {
      const [before, after] = CONTEXT[word];
      // Ten warunek nie pozwala regule z własnym kontekstem trafić w środek innej nazwy.
      result.push({ name, match: `${before}(?<![\\p{L}\\p{M}\\p{N}_$])${word}${after}` });
    }
    if (plain.length === 0) continue;
    let before = START;
    let after = END;
    if (scope === 'support.type.primitive') before = `(?<=[:<|&]|[:<|&]\\s|\\bjako\\s|\\bas\\s)${START}`;
    // Słowo, po którym stoi `:`, to nazwa właściwości albo parametru.
    else if (scope !== 'constant.language') after = `${END}(?!\\s*\\??:)`;
    result.push({ name, match: `${before}${alternation(plain)}${after}` });
  }
  result.push({ name: `keyword.control.flow.${suffix}`, match: `${START}domyślny${END}` });
  result.push({ name: `support.type.builtin.${suffix}`, match: `${START}${alternation(Object.keys(TYPE_NAMES))}(?=<)` });
  return result;
}

export function grammars() {
  const files = {};
  for (const [language, base] of [['plts', 'source.ts'], ['pltsx', 'source.tsx']]) {
    files[`${language}.tmLanguage.json`] = { name: language, scopeName: `source.${language}`, patterns: [{ include: base }] };
    const root = `L:source.${language}`;
    files[`${language}.injection.tmLanguage.json`] = {
      scopeName: `polishts.injection.${language}`,
      injectionSelector: [
        `${root} - comment - string - meta.jsx.children - entity.other.attribute-name`,
        // Kod w `${...}` i w `{...}` w JSX leży pod zakresem napisu albo JSX.
        `${root} meta.template.expression - comment - string.quoted`,
        `${root} meta.embedded.expression - comment - string`,
      ].join(', '),
      patterns: patterns(language),
    };
  }
  return files;
}

export function writeGrammars(directory) {
  mkdirSync(directory, { recursive: true });
  for (const [name, grammar] of Object.entries(grammars())) {
    writeFileSync(`${directory}/${name}`, `${JSON.stringify(grammar, null, 2)}\n`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeGrammars(fileURLToPath(new URL('../syntaxes', import.meta.url)));

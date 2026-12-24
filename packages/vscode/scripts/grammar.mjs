// TextMate grammars generated from the dictionary in @polishts/core.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DICTIONARY } from '@polishts/core';

const NAME = '[\\p{L}_$][\\p{L}\\p{M}\\p{N}_$]*';
const START = '(?<![\\p{L}\\p{M}\\p{N}_$.#])';
const END = '(?![\\p{L}\\p{M}\\p{N}_$])';

// TypeScript spelling -> scope. Anything missing here is highlighted as a plain keyword.
const SCOPES = {
  'storage.type': ['const', 'let', 'var', 'function', 'class', 'interface', 'type', 'enum', 'constructor'],
  'storage.modifier': ['async', 'readonly', 'public', 'private', 'protected', 'static', 'abstract', 'extends', 'implements'],
  'keyword.control.flow': ['switch', 'if', 'else', 'for', 'while', 'do', 'break', 'continue', 'return', 'case', 'default', 'await', 'try', 'catch', 'finally', 'throw'],
  'keyword.control.import': ['import', 'export', 'export default', 'as', 'from'],
  'keyword.operator.new': ['new'],
  'keyword.operator.expression': ['delete', 'typeof', 'instanceof', 'keyof', 'satisfies'],
  'keyword.operator.logical': ['&&', '||', '!', '??'],
  'keyword.operator.comparison': ['===', '!==', '<', '>', '<=', '>='],
  'keyword.operator.assignment': ['=', '+=', '-=', '*=', '/=', '%='],
  'punctuation.accessor.optional': ['?.'],
  'support.type.primitive': ['number', 'string', 'boolean', 'any', 'unknown', 'void', 'never', 'object', 'symbol', 'bigint'],
  'constant.language': ['null', 'true', 'false', 'undefined'],
  'variable.language.this': ['this'],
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
    // `i` and `z` are also very common names, so they need the surrounding context.
    const plain = list.filter((word) => word !== 'i' && word !== 'z' && word !== 'domyślny');
    if (plain.length === 0) continue;
    let before = START;
    let after = END;
    if (scope === 'support.type.primitive') before = `(?<=[:<|&]|[:<|&]\\s|\\bjako\\s|\\bas\\s)${START}`;
    // A word followed by `:` is a property or parameter name.
    else if (scope !== 'constant.language') after = `${END}(?!\\s*\\??:)`;
    result.push({ name, match: `${before}${alternation(plain)}${after}` });
  }
  result.push({ name: `keyword.control.flow.${suffix}`, match: `${START}domyślny${END}` });
  result.push({ name: `keyword.operator.logical.${suffix}`, match: `(?<=[\\p{L}\\p{N}_$)\\]}"']\\s)i(?=\\s+[\\p{L}\\p{N}_$!~("'\\[{<])` });
  result.push({ name: `keyword.control.import.${suffix}`, match: `${START}z(?=\\s*["'])` });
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
        // Code inside `${...}` and JSX `{...}` sits below a string or JSX scope.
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

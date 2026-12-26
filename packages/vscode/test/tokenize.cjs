// Działa w Node.js z VS Code (ELECTRON_RUN_AS_NODE), z jego tokenizerem i gramatyką TypeScript.
const fs = require('node:fs');
const path = require('node:path');
const [app, syntaxes, language, file] = process.argv.slice(2);
const modules = path.join(app, 'node_modules.asar');
const textmate = require(path.join(modules, 'vscode-textmate'));
const oniguruma = require(path.join(modules, 'vscode-oniguruma'));

async function main() {
  const wasm = [modules, `${modules}.unpacked`].map((dir) => path.join(dir, 'vscode-oniguruma/release/onig.wasm')).find((f) => fs.existsSync(f));
  await oniguruma.loadWASM(fs.readFileSync(wasm).buffer);
  const builtin = path.join(app, 'extensions/typescript-basics/syntaxes');
  const files = {
    'source.ts': path.join(builtin, 'TypeScript.tmLanguage.json'),
    'source.tsx': path.join(builtin, 'TypeScriptReact.tmLanguage.json'),
    [`source.${language}`]: path.join(syntaxes, `${language}.tmLanguage.json`),
    [`polishts.injection.${language}`]: path.join(syntaxes, `${language}.injection.tmLanguage.json`),
  };
  const registry = new textmate.Registry({
    onigLib: Promise.resolve({
      createOnigScanner: (patterns) => new oniguruma.OnigScanner(patterns),
      createOnigString: (text) => new oniguruma.OnigString(text),
    }),
    loadGrammar: async (scope) => (files[scope] ? textmate.parseRawGrammar(fs.readFileSync(files[scope], 'utf8'), files[scope]) : null),
    getInjections: (scope) => (scope === `source.${language}` ? [`polishts.injection.${language}`] : undefined),
  });
  const grammar = await registry.loadGrammar(`source.${language}`);
  let stack = textmate.INITIAL;
  const tokens = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const result = grammar.tokenizeLine(line, stack);
    stack = result.ruleStack;
    for (const token of result.tokens) tokens.push([line.slice(token.startIndex, token.endIndex).trim(), token.scopes]);
  }
  process.stdout.write(JSON.stringify(tokens));
}
main().catch((error) => {
  console.error(error);
  process.exit(1);
});

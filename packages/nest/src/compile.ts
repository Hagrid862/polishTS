/** `.plts` na JavaScript z metadanymi dekoratorów, których Nest potrzebuje do wstrzykiwania zależności (esbuild ich nie zapisuje). */
import { SourceMap as NodeSourceMap } from 'node:module';
import { transpileWithMap, type SourceMap } from '@polishts/core';
import ts from 'typescript';

export interface CompileOptions {
  /** Przepisuje względne importy `./x.plts` na `./x.js`, do budowania z wyprzedzeniem. */
  rewriteImports?: boolean;
  /** Ścieżka zapisywana w mapie źródeł; domyślnie `filename`. */
  sourceName?: string;
}

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function decodeSegment(segment: string): number[] {
  const values: number[] = [];
  let value = 0;
  let shift = 0;
  for (const char of segment) {
    const digit = BASE64.indexOf(char);
    value += (digit & 31) << shift;
    if (digit & 32) {
      shift += 5;
      continue;
    }
    values.push(value & 1 ? -(value >>> 1) : value >>> 1);
    value = shift = 0;
  }
  return values;
}

function encode(number: number): string {
  let rest = number < 0 ? (-number << 1) | 1 : number << 1;
  let out = '';
  do {
    const digit = rest & 31;
    rest >>>= 5;
    out += BASE64[rest ? digit | 32 : digit];
  } while (rest);
  return out;
}

/** Składa mapę JavaScript→TypeScript z mapą TypeScript→PolishTS. */
function composeMappings(mappings: string, inner: SourceMap): string {
  const lookup = new NodeSourceMap(inner as unknown as ConstructorParameters<typeof NodeSourceMap>[0]);
  let line = 0;
  let column = 0;
  let previousLine = 0;
  let previousColumn = 0;
  return mappings.split(';').map((generated) => {
    let generatedColumn = 0;
    let previousGenerated = 0;
    const segments: string[] = [];
    for (const segment of generated.split(',').filter(Boolean)) {
      const [delta = 0, source, lineDelta = 0, columnDelta = 0] = decodeSegment(segment);
      generatedColumn += delta;
      if (source === undefined) continue;
      line += lineDelta;
      column += columnDelta;
      const entry = lookup.findEntry(line, column);
      if (!('originalLine' in entry)) continue;
      segments.push(encode(generatedColumn - previousGenerated) + encode(0) + encode(entry.originalLine - previousLine) + encode(entry.originalColumn - previousColumn));
      previousGenerated = generatedColumn;
      previousLine = entry.originalLine;
      previousColumn = entry.originalColumn;
    }
    return segments.join(',');
  }).join(';');
}

const rewritePolishImports: ts.TransformerFactory<ts.SourceFile> = (context) => {
  const { factory } = context;
  const rename = (node: ts.Expression): ts.Expression =>
    ts.isStringLiteral(node) && /^\.{1,2}\/.*\.plts$/.test(node.text) ? factory.createStringLiteral(node.text.replace(/plts$/, 'js')) : node;
  const visit = (node: ts.Node): ts.Node => {
    if (ts.isImportDeclaration(node)) {
      return factory.updateImportDeclaration(node, node.modifiers, node.importClause, rename(node.moduleSpecifier), node.attributes);
    }
    if (ts.isExportDeclaration(node) && node.moduleSpecifier) {
      return factory.updateExportDeclaration(node, node.modifiers, node.isTypeOnly, node.exportClause, rename(node.moduleSpecifier), node.attributes);
    }
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0]) {
      return factory.updateCallExpression(node, node.expression, node.typeArguments, [rename(node.arguments[0]), ...node.arguments.slice(1)]);
    }
    return ts.visitEachChild(node, visit, context);
  };
  return (file) => ts.visitEachChild(file, visit, context);
};

export function compile(source: string, filename: string, options: CompileOptions = {}): { code: string; map: string } {
  const typescript = transpileWithMap(source, { filename: options.sourceName ?? filename });
  const result = ts.transpileModule(typescript.code, {
    fileName: `${filename}.ts`,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      experimentalDecorators: true,
      emitDecoratorMetadata: true,
      useDefineForClassFields: false,
      sourceMap: true,
    },
    ...(options.rewriteImports ? { transformers: { after: [rewritePolishImports] } } : {}),
  });
  const outer = JSON.parse(result.sourceMapText!) as { mappings: string };
  const map = JSON.stringify({ ...typescript.map, names: [], mappings: composeMappings(outer.mappings, typescript.map) });
  const code = result.outputText.replace(/\/\/# sourceMappingURL=.*\s*$/, '');
  return { code, map };
}

export function withInlineMap({ code, map }: { code: string; map: string }): string {
  return `${code}\n//# sourceMappingURL=data:application/json;base64,${Buffer.from(map).toString('base64')}\n`;
}

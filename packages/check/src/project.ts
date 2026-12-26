import * as fs from 'node:fs';
import * as path from 'node:path';
import ts from 'typescript';
import { ATRYBUTY, TRANSLATIONS, isPolishFile, isPolishJsx } from '@polishts/core';
import { przełóż, spolszcz, type Przełożone, type ZPolami } from '@polishts/klucze';
import { OPCJE_PROJEKTU, POLA_DIAGNOSTYKI, POLA_DYMKA, POLA_LISTY, POLA_PODPOWIEDZI, POLA_POŁOŻENIA } from './polskie.js';
import { offsetToPosition, tokenize } from './mapping.js';
import { MARKER, translateAtCursor, translateText, type Translation } from './translate.js';
import { ustawJęzykDiagnostyki } from './language.js';
import { POLISH_KEYWORDS } from './keywords.js';

export interface Location {
  file: string;
  /** Przesunięcie UTF-16 w pliku takim, jakim widzi go użytkownik. */
  start: number;
  length: number;
  /** Liczone od 1. */
  line: number;
  column: number;
  endLine: number;
  endColumn: number;
}

export interface PltsDiagnostic {
  message: string;
  /** Kod błędu TypeScript; brak go przy błędach tłumaczenia PolishTS. */
  code?: number;
  category: 'error' | 'warning' | 'suggestion' | 'message';
  /** Brak przy błędach dotyczących całego projektu (tsconfig, opcje). */
  location?: Location;
}

export interface Hover {
  /** Sygnatura TypeScript albo znaczenie polskiego słowa kluczowego. */
  text: string;
  documentation: string;
  location: Location;
}

export interface Completion {
  label: string;
  /** Rodzaj podpowiedzi TypeScript albo `polish-keyword`. */
  kind: string;
  detail?: string;
  sortText: string;
  insertText?: string;
}

export interface CompletionResult {
  /** Przesunięcie, od którego zaczyna się uzupełniane słowo. */
  start: number;
  length: number;
  items: Completion[];
}

export interface ProjectOptions {
  /** Język komunikatów TypeScript; domyślnie `pl`. */
  locale?: string | undefined;
  /** Katalog projektu albo ścieżka do pliku tsconfig. Domyślnie bieżący katalog. */
  project?: string;
  /** Sprawdza tylko te pliki (i to, co importują) z opcjami z tsconfig. */
  files?: string[];
}

// Wyniki mają te same pola po angielsku i po polsku.
export type PolishLocation = ZPolami<Location, typeof POLA_POŁOŻENIA>;
export type PolishDiagnostic = ZPolami<Omit<PltsDiagnostic, 'location'> & { location?: PolishLocation }, typeof POLA_DIAGNOSTYKI>;
export type PolishHover = ZPolami<Omit<Hover, 'location'> & { location: PolishLocation }, typeof POLA_DYMKA>;
export type PolishCompletion = ZPolami<Completion, typeof POLA_PODPOWIEDZI>;
export type PolishCompletionResult = ZPolami<Omit<CompletionResult, 'items'> & { items: PolishCompletion[] }, typeof POLA_LISTY>;
export type AnyProjectOptions = ProjectOptions | Przełożone<ProjectOptions, typeof OPCJE_PROJEKTU>;

const diagnostyka = (dane: PltsDiagnostic): PolishDiagnostic => spolszcz(dane, POLA_DIAGNOSTYKI) as PolishDiagnostic;
const dymek = (dane: Omit<Hover, 'location'> & { location: PolishLocation }): PolishHover => spolszcz(dane, POLA_DYMKA) as PolishHover;
const podpowiedź = (dane: Completion): PolishCompletion => spolszcz(dane, POLA_PODPOWIEDZI) as PolishCompletion;

const SKIPPED_DIRECTORIES = ['node_modules', 'dist', 'build', 'coverage', '.next', '.git', 'pltsxGenerated'];

const EXTRA_EXTENSIONS: ts.FileExtensionInfo[] = ['.plts', '.pltsx'].map((extension) => ({
  extension,
  isMixedContent: false,
  scriptKind: ts.ScriptKind.Deferred,
}));

/** TypeScript widzi `a.plts` jako `a.plts.ts`, a `a.pltsx` jako `a.pltsx.tsx`. */
function toVirtual(file: string): string {
  return isPolishFile(file) ? file + (isPolishJsx(file) ? '.tsx' : '.ts') : file;
}

function polishOf(file: string): string | undefined {
  if (/\.plts\.ts$/i.test(file)) return file.slice(0, -3);
  if (/\.pltsx\.tsx$/i.test(file)) return file.slice(0, -4);
  return undefined;
}

const DEFAULT_OPTIONS: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: true,
};

export class PltsProject {
  readonly configFile: string | undefined;
  readonly directory: string;
  private readonly onlyFiles: string[] | undefined;
  private options: ts.CompilerOptions = {};
  private roots: string[] = [];
  private configErrors: ts.Diagnostic[] = [];
  private references: readonly ts.ProjectReference[] | undefined;
  private readonly overlays = new Map<string, { text: string; version: number }>();
  private readonly translations = new Map<string, { version: string; text: string; translation: Translation }>();
  private cursor: { file: string; code: string; version: number } | undefined;
  private counter = 0;
  private readonly service: ts.LanguageService;

  constructor(opcjeProjektu: AnyProjectOptions = {}) {
    const options = przełóż(opcjeProjektu, OPCJE_PROJEKTU) as ProjectOptions;
    const target = path.resolve(options.project ?? process.cwd());
    if (!fs.existsSync(target)) throw new Error(`Nie znaleziono: ${target}`);
    if (fs.statSync(target).isDirectory()) {
      this.directory = target;
      const config = path.join(target, 'tsconfig.json');
      this.configFile = fs.existsSync(config) ? config : undefined;
    } else {
      this.directory = path.dirname(target);
      this.configFile = target;
    }
    this.onlyFiles = options.files?.map((file) => path.resolve(file));
    ustawJęzykDiagnostyki(options.locale);
    this.refresh();
    this.service = ts.createLanguageService(this.createHost());
  }

  /** Czyta od nowa tsconfig i listę plików po ich dodaniu lub usunięciu. */
  refresh(): void {
    let json: unknown = {};
    const errors: ts.Diagnostic[] = [];
    if (this.configFile) {
      const read = ts.readConfigFile(this.configFile, ts.sys.readFile);
      if (read.error) errors.push(read.error);
      json = read.config ?? {};
    }
    const base = this.configFile ? path.dirname(this.configFile) : this.directory;
    const parsed = ts.parseJsonConfigFileContent(
      json,
      ts.sys,
      base,
      this.configFile ? undefined : DEFAULT_OPTIONS,
      this.configFile,
      undefined,
      EXTRA_EXTENSIONS,
    );
    this.options = { ...parsed.options, noEmit: true };
    this.references = parsed.projectReferences;

    let files = this.onlyFiles ?? parsed.fileNames.map((file) => path.resolve(file));
    files = files.filter((file) => !file.split(path.sep).includes('pltsxGenerated'));
    // `include` napisany dla zwykłego TypeScriptu nie widzi polskich plików: dodajemy wszystkie.
    if (!this.onlyFiles && !files.some(isPolishFile)) {
      const found = ts.sys
        .readDirectory(base, ['.plts', '.pltsx'], SKIPPED_DIRECTORIES.map((name) => `**/${name}`), ['**/*'])
        .map((file) => path.resolve(file));
      files = [...files, ...found];
    }
    const noInputs = 18003;
    this.configErrors = [...errors, ...parsed.errors.filter((error) => error.code !== noInputs || files.length === 0)];
    this.roots = [...new Set(files.map(toVirtual))];
  }

  /** Używa niezapisanej treści pliku z edytora. */
  setFile(file: string, text: string): void {
    const absolute = path.resolve(file);
    if (this.overlays.get(absolute)?.text === text) return;
    this.overlays.set(absolute, { text, version: ++this.counter });
  }

  /** Porzuca niezapisaną treść i wraca do pliku z dysku. */
  closeFile(file: string): void {
    this.overlays.delete(path.resolve(file));
  }

  /** Pliki programu należące do projektu (bez bibliotek i deklaracji). */
  files(): string[] {
    const program = this.service.getProgram()!;
    return program
      .getSourceFiles()
      .filter((source) => !source.isDeclarationFile && !program.isSourceFileFromExternalLibrary(source))
      .map((source) => polishOf(source.fileName) ?? path.resolve(source.fileName));
  }

  /** TypeScript, jako który sprawdzany jest polski plik. */
  generatedCode(file: string): string {
    return this.translation(path.resolve(file)).translation.code;
  }

  /** Diagnostyka jednego pliku albo całego projektu. */
  diagnostics(file?: string): PolishDiagnostic[] {
    if (file !== undefined) {
      const absolute = path.resolve(file);
      this.ensureRoot(absolute);
      return this.fileDiagnostics(absolute);
    }
    const global = [...this.configErrors, ...this.service.getCompilerOptionsDiagnostics()].map((d) => this.convert(d));
    const result = [...global, ...this.files().flatMap((name) => this.fileDiagnostics(name))];
    const seen = new Set<string>();
    return result.filter((d) => {
      const key = `${d.location?.file}:${d.location?.start}:${d.code}:${d.message}`;
      return !seen.has(key) && Boolean(seen.add(key));
    });
  }

  hover(file: string, offset: number): PolishHover | undefined {
    const absolute = path.resolve(file);
    this.ensureRoot(absolute);
    const virtual = toVirtual(absolute);
    const polish = isPolishFile(absolute) ? this.translation(absolute) : undefined;
    let position = offset;
    let keyword: PolishHover | undefined;
    if (polish) {
      const { mapping } = polish.translation;
      if (!mapping) return undefined;
      const token = tokenize(polish.text).find((t) => t.start <= offset && offset < t.start + t.text.length);
      if (!token) return undefined;
      position = mapping.toGenerated(offset);
      const pair = mapping.atGenerated(position);
      if (!pair || pair.source !== token.start) return undefined;
      const typescript = TRANSLATIONS[token.text];
      // Przy polskim atrybucie JSX (`klasa` → `className`) pokazujemy typ właściwości, nie słowo kluczowe.
      const atrybut = (ATRYBUTY as Record<string, string>)[token.text];
      const toAtrybut = atrybut !== undefined && pair.generatedLength === atrybut.length && polish.translation.code.startsWith(atrybut, pair.generated);
      if (!toAtrybut && typescript && typescript !== token.text && polish.translation.code.startsWith(typescript, pair.generated)) {
        keyword = dymek({
          text: `${token.text} → ${typescript}`,
          documentation: 'Słowo kluczowe PolishTS',
          location: this.location(absolute, token.start, token.text.length),
        });
      }
    }
    if (keyword) return keyword;
    const info = this.service.getQuickInfoAtPosition(virtual, position);
    if (!info) return undefined;
    const span = polish?.translation.mapping?.spanToSource(info.textSpan.start, info.textSpan.length) ?? info.textSpan;
    return dymek({
      text: polskiRodzaj(ts.displayPartsToString(info.displayParts)),
      documentation: ts.displayPartsToString(info.documentation),
      location: this.location(absolute, span.start, span.length),
    });
  }

  completions(file: string, offset: number): PolishCompletionResult {
    const absolute = path.resolve(file);
    this.ensureRoot(absolute);
    const virtual = toVirtual(absolute);
    const text = this.text(absolute) ?? '';
    const prefix = /[\p{ID_Start}$_][\p{ID_Continue}$]*$/u.exec(text.slice(0, offset))?.[0] ?? '';
    const start = offset - prefix.length;
    const suffix = /^[\p{ID_Continue}$]*/u.exec(text.slice(offset))![0];
    const result = spolszcz({ start, length: prefix.length + suffix.length, items: [] as PolishCompletion[] }, POLA_LISTY) as PolishCompletionResult;

    let position = offset;
    if (isPolishFile(absolute)) {
      const at = translateAtCursor(absolute, text, start, offset + suffix.length);
      if (!at) return result;
      position = at.position;
      this.cursor = { file: virtual, code: at.code, version: ++this.counter };
    }
    try {
      const info = this.service.getCompletionsAtPosition(virtual, position, { includeCompletionsWithInsertText: true });
      const replaced = new Set(POLISH_KEYWORDS.map((k) => k.typescript));
      for (const entry of info?.entries ?? []) {
        if (entry.name === MARKER) continue;
        if (isPolishFile(absolute) && entry.kind === ts.ScriptElementKind.keyword && replaced.has(entry.name)) continue;
        result.items.push(podpowiedź({
          label: entry.name,
          kind: entry.kind,
          sortText: entry.sortText,
          ...(entry.insertText ? { insertText: entry.insertText } : {}),
        }));
      }
      const inText = /^(?:\/\/|\/\*|["'`])/.test(lastPiece(text.slice(0, start)));
      if (isPolishFile(absolute) && !info?.isMemberCompletion && !inText && !/\.\s*$/.test(text.slice(0, start))) {
        for (const { polish, typescript } of POLISH_KEYWORDS) {
          result.items.push(podpowiedź({ label: polish, kind: 'polish-keyword', detail: typescript, sortText: `15_${polish}` }));
        }
      }
    } finally {
      this.cursor = undefined;
    }
    return result;
  }

  definition(file: string, offset: number): PolishLocation[] {
    const absolute = path.resolve(file);
    this.ensureRoot(absolute);
    let position = offset;
    if (isPolishFile(absolute)) {
      const { mapping } = this.translation(absolute).translation;
      if (!mapping) return [];
      position = mapping.toGenerated(offset);
    }
    return (this.service.getDefinitionAtPosition(toVirtual(absolute), position) ?? []).map((definition) => {
      const target = polishOf(definition.fileName) ?? definition.fileName;
      let span = definition.textSpan;
      if (isPolishFile(target)) {
        span = this.translation(target).translation.mapping?.spanToSource(span.start, span.length) ?? { start: 0, length: 0 };
      }
      return this.location(target, span.start, span.length);
    });
  }

  dispose(): void {
    this.service.dispose();
  }

  private ensureRoot(file: string): void {
    const virtual = toVirtual(file);
    if (!this.roots.includes(virtual)) this.roots.push(virtual);
  }

  private text(file: string): string | undefined {
    return this.overlays.get(file)?.text ?? ts.sys.readFile(file);
  }

  private version(file: string): string {
    const overlay = this.overlays.get(file);
    if (overlay) return `o${overlay.version}`;
    try {
      const stat = fs.statSync(file);
      return `d${stat.mtimeMs}:${stat.size}`;
    } catch {
      return 'missing';
    }
  }

  private translation(file: string): { text: string; translation: Translation } {
    const version = this.version(file);
    let cached = this.translations.get(file);
    if (cached?.version !== version) {
      const text = this.text(file) ?? '';
      let translation: Translation = translateText(file, text);
      const previous = cached?.translation;
      // Gdy użytkownik pisze, pliki importujące widzą ostatnie poprawne typy.
      if (translation.failure && previous && this.overlays.has(file) && previous.code) {
        translation = { code: previous.code, mapping: undefined, failure: translation.failure };
      }
      cached = { version, text, translation };
      this.translations.set(file, cached);
    }
    return cached;
  }

  private location(file: string, start: number, length: number): PolishLocation {
    const text = this.text(file) ?? '';
    const from = offsetToPosition(text, start);
    const to = offsetToPosition(text, start + length);
    return spolszcz({ file, start, length, line: from.line, column: from.column, endLine: to.line, endColumn: to.column }, POLA_POŁOŻENIA) as PolishLocation;
  }

  private fileDiagnostics(file: string): PolishDiagnostic[] {
    const virtual = toVirtual(file);
    if (isPolishFile(file)) {
      if (this.text(file) === undefined) return [diagnostyka({ message: `Nie znaleziono pliku ${file}`, category: 'error' })];
      const { failure } = this.translation(file).translation;
      if (failure) return [diagnostyka({ message: failure.message, category: 'error', location: this.location(file, failure.offset, 1) })];
    }
    return [...this.service.getSyntacticDiagnostics(virtual), ...this.service.getSemanticDiagnostics(virtual)].map((d) => this.convert(d));
  }

  private convert(diagnostic: ts.Diagnostic): PolishDiagnostic {
    const result: PltsDiagnostic = {
      message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
      code: diagnostic.code,
      category: (['warning', 'error', 'suggestion', 'message'] as const)[diagnostic.category],
    };
    if (diagnostic.file && diagnostic.start !== undefined) {
      const name = diagnostic.file.fileName;
      const file = polishOf(name) ?? path.resolve(name);
      let span = { start: diagnostic.start, length: diagnostic.length ?? 0 };
      if (isPolishFile(file)) {
        span = this.translation(file).translation.mapping?.spanToSource(span.start, span.length) ?? { start: 0, length: 0 };
      }
      result.location = this.location(file, span.start, span.length);
    }
    return diagnostyka(result);
  }

  private createHost(): ts.LanguageServiceHost {
    const exists = (file: string): boolean => {
      const polish = polishOf(file);
      if (polish) return this.overlays.has(path.resolve(polish)) || ts.sys.fileExists(polish);
      return this.overlays.has(path.resolve(file)) || ts.sys.fileExists(file);
    };
    const read = (file: string): string | undefined => {
      if (this.cursor?.file === file) return this.cursor.code;
      const polish = polishOf(file);
      if (!polish) return this.text(path.resolve(file));
      return exists(file) ? this.translation(path.resolve(polish)).translation.code : undefined;
    };
    const resolutionHost: ts.ModuleResolutionHost = {
      fileExists: exists,
      readFile: read,
      directoryExists: ts.sys.directoryExists,
      getDirectories: ts.sys.getDirectories,
      ...(ts.sys.realpath
        ? {
            realpath: (file: string) => {
              const polish = polishOf(file);
              return polish ? toVirtual(ts.sys.realpath!(polish)) : ts.sys.realpath!(file);
            },
          }
        : {}),
    };

    return {
      getCompilationSettings: () => this.options,
      getProjectReferences: () => this.references,
      getCurrentDirectory: () => this.directory,
      getDefaultLibFileName: (options) => ts.getDefaultLibFilePath(options),
      getScriptFileNames: () => this.roots,
      getScriptVersion: (file) => {
        if (this.cursor?.file === file) return `c${this.cursor.version}`;
        return this.version(path.resolve(polishOf(file) ?? file));
      },
      getScriptSnapshot: (file) => {
        const text = read(file);
        return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text);
      },
      useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
      fileExists: exists,
      readFile: read,
      readDirectory: ts.sys.readDirectory,
      directoryExists: ts.sys.directoryExists,
      getDirectories: ts.sys.getDirectories,
      ...(resolutionHost.realpath ? { realpath: resolutionHost.realpath } : {}),
      resolveModuleNameLiterals: (literals, containingFile, redirected, options, sourceFile) =>
        literals.map((literal) => {
          const mode = ts.getModeForUsageLocation(sourceFile, literal, options);
          const resolve = (name: string) => ts.resolveModuleName(name, containingFile, options, resolutionHost, undefined, redirected, mode);
          const name = literal.text;
          let result = resolve(name);
          // `./a.plts`, `./a.js` i `./a` mogą oznaczać polski plik `./a.plts`.
          const stem = name.replace(/\.jsx?$/, '');
          const fallbacks = isPolishFile(name)
            ? [`${name}.js`]
            : [`${stem}.plts.js`, `${stem}.pltsx.js`, `${name}/index.plts.js`, `${name}/index.pltsx.js`];
          for (const fallback of fallbacks) {
            if (result.resolvedModule) break;
            const next = resolve(fallback);
            if (next.resolvedModule && polishOf(next.resolvedModule.resolvedFileName)) result = next;
          }
          return result;
        }),
    };
  }

  // Polskie nazwy metod i pól.
  // @tłumaczy directory configFile
  get katalog(): string { return this.directory; }
  get plikKonfiguracji(): string | undefined { return this.configFile; }
  odśwież(): void { this.refresh(); }
  ustawPlik(plik: string, tekst: string): void { this.setFile(plik, tekst); }
  zamknijPlik(plik: string): void { this.closeFile(plik); }
  pliki(): string[] { return this.files(); }
  wygenerowanyKod(plik: string): string { return this.generatedCode(plik); }
  diagnostyki(plik?: string): PolishDiagnostic[] { return this.diagnostics(plik); }
  dymek(plik: string, przesunięcie: number): PolishHover | undefined { return this.hover(plik, przesunięcie); }
  podpowiedzi(plik: string, przesunięcie: number): PolishCompletionResult { return this.completions(plik, przesunięcie); }
  definicja(plik: string, przesunięcie: number): PolishLocation[] { return this.definition(plik, przesunięcie); }
  zwolnij(): void { this.dispose(); }
}

/** Rodzaje, które TypeScript dopisuje w nawiasie na początku dymka i których sam nie tłumaczy. */
const RODZAJE: Record<string, string> = {
  property: 'właściwość',
  method: 'metoda',
  parameter: 'parametr',
  'local var': 'zmienna lokalna',
  'local function': 'funkcja lokalna',
  'local class': 'klasa lokalna',
  alias: 'alias',
  'enum member': 'element wyliczenia',
  'type parameter': 'parametr typu',
  getter: 'pobieracz',
  setter: 'ustawiacz',
  accessor: 'akcesor',
  index: 'indeks',
  'JSX attribute': 'atrybut JSX',
};

/** Tłumaczy sam opis rodzaju; sygnatura zostaje w składni TypeScriptu. */
function polskiRodzaj(tekst: string): string {
  return tekst.replace(/^\(([^)]+)\)/, (całość, rodzaj: string) => (Object.hasOwn(RODZAJE, rodzaj) ? `(${RODZAJE[rodzaj]})` : całość));
}

/** Niedomknięty napis lub komentarz, którym kończy się tekst, jeśli taki jest. */
function lastPiece(text: string): string {
  const pieces = /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?/g;
  for (const match of text.matchAll(pieces)) {
    const [piece] = match;
    if (match.index + piece.length !== text.length) continue;
    if (piece.startsWith('//')) return piece;
    if (piece.startsWith('/*')) return piece.endsWith('*/') ? '' : piece;
    return piece.length > 1 && piece.endsWith(piece[0]!) ? '' : piece;
  }
  return '';
}

export function createProject(options: AnyProjectOptions = {}): PltsProject {
  return new PltsProject(options);
}

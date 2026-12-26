/** Logika edytora bez modułu `vscode`, żeby dało się ją testować w zwykłym Node.js. */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { createProject, type PltsProject } from '@polishts/check';

/** Najbliższy katalog z tsconfig.json, nie wyżej niż folder obszaru roboczego. */
export function projectDirectory(file: string, root?: string): string {
  let directory = path.dirname(path.resolve(file));
  for (;;) {
    if (fs.existsSync(path.join(directory, 'tsconfig.json'))) return directory;
    const parent = path.dirname(directory);
    if (parent === directory || directory === root) return root ?? path.dirname(path.resolve(file));
    directory = parent;
  }
}

export class Workspace {
  private readonly projects = new Map<string, PltsProject>();
  private readonly unsaved = new Map<string, string>();

  projectFor(file: string, root?: string): PltsProject {
    const directory = projectDirectory(file, root);
    let project = this.projects.get(directory);
    if (!project) {
      project = createProject({ project: directory });
      for (const [name, text] of this.unsaved) project.setFile(name, text);
      this.projects.set(directory, project);
    }
    return project;
  }

  setFile(file: string, text: string): void {
    this.unsaved.set(file, text);
    for (const project of this.projects.values()) project.setFile(file, text);
  }

  closeFile(file: string): void {
    this.unsaved.delete(file);
    for (const project of this.projects.values()) project.closeFile(file);
  }

  /** Powstały lub zniknęły pliki albo zmienił się tsconfig. */
  refresh(): void {
    for (const project of this.projects.values()) project.refresh();
  }

  dispose(): void {
    for (const project of this.projects.values()) project.dispose();
    this.projects.clear();
  }
}

/** Zamienia rodzaj podpowiedzi TypeScript na nazwę z `vscode.CompletionItemKind`. */
export function completionKind(kind: string): 'Keyword' | 'Function' | 'Method' | 'Variable' | 'Constant' | 'Field' | 'Class' | 'Interface' | 'Enum' | 'EnumMember' | 'Module' | 'TypeParameter' | 'File' | 'Folder' | 'Text' {
  switch (kind) {
    case 'polish-keyword':
    case 'keyword':
    case 'primitive type':
      return 'Keyword';
    case 'function':
    case 'local function':
      return 'Function';
    case 'method':
    case 'construct':
      return 'Method';
    case 'var':
    case 'let':
    case 'local var':
    case 'parameter':
    case 'alias':
      return 'Variable';
    case 'const':
      return 'Constant';
    case 'property':
    case 'getter':
    case 'setter':
    case 'JSX attribute':
      return 'Field';
    case 'class':
    case 'local class':
      return 'Class';
    case 'interface':
    case 'type':
      return 'Interface';
    case 'enum':
      return 'Enum';
    case 'enum member':
      return 'EnumMember';
    case 'module':
    case 'external module name':
      return 'Module';
    case 'type parameter':
      return 'TypeParameter';
    case 'script':
      return 'File';
    case 'directory':
      return 'Folder';
    default:
      return 'Text';
  }
}

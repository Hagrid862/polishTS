import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import * as path from 'node:path';
import { describe, it } from 'node:test';
import { originalPositionFor, TraceMap } from '@jridgewell/trace-mapping';
import { transpile, transpileWithMap } from '../src/index.js';

const component = `
typ Props<T extends string = string> = { name: T; value: T; };
declare function useState<T>(initial: T): [T, (next: T) => void];
declare function Button(props: { label: string; onClick: () => void }): JSX.Element;
declare function Generic<T extends string = string>(props: { value: T }): JSX.Element;

eksportuj funkcja Greeting<T extends string = string>({ name, value }: Props<T>) {
  const [count, setCount] = useState<number>(0);
  const extra = { title: "preserved" };
  zwróć <>
    <section key={name} data-value={value} {...extra}>
      Cześć, prawda stała! {name} {prawda}
      <Generic<string> value={value} />
      {count > 0 ? <Button label={name} onClick={() => setCount(count + 1)} /> : null}
    </section>
  </>;
}
`;

describe('składnia TSX i React', () => {
  it('tłumaczy komponent, zachowując tekst, znaczniki i propsy JSX', () => {
    const output = transpile(component, { jsx: true });
    assert.match(output, /type Props<T extends string = string>/);
    assert.match(output, /export function Greeting/);
    assert.match(output, /return <>/);
    assert.match(output, /Cześć, prawda stała!/);
    assert.match(output, /<section key=\{name\} data-value=\{value\} \{\.\.\.extra\}>/);
    assert.match(output, /\{true\}/);
    assert.match(output, /<Button label=\{name\} onClick=/);
    assert.match(output, /<Generic<string> value=\{value\} \/>/);
    assert.doesNotMatch(output, /React\.createElement/);
  });

  it('wymaga trybu TSX dla JSX w pliku .plts', () => {
    assert.throws(() => transpile('eksportuj funkcja App() { zwróć <div />; }'));
    assert.match(transpile('eksportuj funkcja App() { zwróć <div />; }', { jsx: true }), /<div \/>/);
  });

  it('daje kod akceptowany w trybach react-jsx, react i preserve', () => {
    const output = transpile(component, { jsx: true });
    const dir = mkdtempSync(path.join(tmpdir(), 'polishts-tsx-'));
    try {
      writeFileSync(path.join(dir, 'Component.tsx'), `import * as React from 'react';\n${output}`);
      writeFileSync(path.join(dir, 'jsx.d.ts'), `declare module 'react' {
        export function createElement(type: any, props: any, ...children: any[]): JSX.Element;
      }
      declare module 'react/jsx-runtime' {
        export function jsx(type: any, props: any): JSX.Element;
        export function jsxs(type: any, props: any): JSX.Element;
        export const Fragment: any;
      }
      declare namespace JSX {
        interface Element {}
        interface IntrinsicAttributes { key?: string | number }
        interface IntrinsicElements { [name: string]: any }
      }
`);
      const compiler = path.resolve('node_modules/typescript/lib/tsc.js');
      for (const jsx of ['react-jsx', 'react', 'preserve']) {
        const result = spawnSync(process.execPath, [compiler, '--ignoreConfig', '--noEmit', '--strict', '--target', 'ES2022', '--jsx', jsx, '--skipLibCheck', path.join(dir, 'jsx.d.ts'), path.join(dir, 'Component.tsx')], { encoding: 'utf8' });
        assert.equal(result.status, 0, `${jsx}: ${result.stdout}\n${result.stderr}`);
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('polskie atrybuty JSX', () => {
  const tsx = (źródło: string) => transpile(źródło, { jsx: true });

  it('tłumaczy atrybuty tylko na elementach wbudowanych', () => {
    const wynik = tsx('stała a = <div klasa="x" przyKliknięciu={prawda} klucz="1"><label dlaPola="p" /><svg szerokośćObrysu={2}><path d="M0" wypełnienie="red" /></svg></div>;');
    assert.match(wynik, /<div className="x" onClick=\{true\} key="1">/);
    assert.match(wynik, /<label htmlFor="p" \/>/);
    assert.match(wynik, /<svg strokeWidth=\{2\}><path d="M0" fill="red" \/><\/svg>/);
  });

  it('zostawia komponenty, elementy niestandardowe, spread, wartości i tekst', () => {
    const źródło = 'stała a = <Karta klasa="klasa"><a.b klasa="y" /><moj-element klasa="z" /><p title="klasa" {...klasa}>klasa przyKliknięciu</p></Karta>;';
    assert.equal(tsx(źródło), źródło.replace('stała', 'const'));
  });

  it('nie zmienia atrybutów zapisanych po angielsku ani spoza tabeli', () => {
    const wynik = tsx('stała a = <div className="x" data-klasa="y" aria-label="z" mojAtrybut />;');
    assert.match(wynik, /<div className="x" data-klasa="y" aria-label="z" mojAtrybut \/>/);
  });

  it('source mapa prowadzi z angielskiej nazwy do polskiej', () => {
    const źródło = 'const a = <div klasa="x" przyKliknięciu={f} tytuł="t" />;';
    const { code, map } = transpileWithMap(źródło, { jsx: true, filename: 'a.pltsx' });
    const ślad = new TraceMap(map as never);
    for (const [angielska, polska] of [['className', 'klasa'], ['onClick', 'przyKliknięciu'], ['title', 'tytuł'], ['{f}', '{f}']] as const) {
      const miejsce = originalPositionFor(ślad, { line: 1, column: code.indexOf(angielska) });
      assert.equal(miejsce.column, źródło.indexOf(polska), angielska);
    }
  });
});

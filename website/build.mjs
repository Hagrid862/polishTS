#!/usr/bin/env node
// Buduje dokumentację do website/dist z README paczek i słownika @polishts/core.
// Użycie (po `pnpm -r build`): node website/build.mjs
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { escape, inline, markdown, slug } from './src/markdown.mjs';

const WWW = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(WWW, '..');
const DIST = path.join(WWW, 'dist');
const PACZKI = path.join(ROOT, 'packages');
const REPO = 'https://github.com/Hagrid862/polishTS';

const coreDist = path.join(PACZKI, 'core/dist/index.js');
if (!existsSync(coreDist)) throw new Error('Najpierw zbuduj core: pnpm --filter @polishts/core build');
const { DICTIONARY, TYPE_NAMES, LANGUAGE_VERSION, transpile } = await import(pathToFileURL(coreDist).href);

const czytaj = (plik) => readFileSync(plik, 'utf8');

/** Descriptions that are not in Polish in package.json. */
const OPISY = { core: 'Transpiler i CLI plts', vscode: 'Rozszerzenie do VS Code' };

const paczki = readdirSync(PACZKI)
  .filter((katalog) => existsSync(path.join(PACZKI, katalog, 'package.json')))
  .sort((a, b) => (a === 'core' ? -1 : b === 'core' ? 1 : a.localeCompare(b)))
  .map((katalog) => {
    const manifest = JSON.parse(czytaj(path.join(PACZKI, katalog, 'package.json')));
    const readme = ['README.pl.md', 'README.md'].map((n) => path.join(PACZKI, katalog, n)).find(existsSync);
    return {
      katalog,
      nazwa: manifest.name,
      wersja: manifest.version,
      opis: OPISY[katalog] ?? manifest.description ?? '',
      readme,
      gotowa: Boolean(readme) && !/\bTODO\b/.test(czytaj(readme)),
      strona: `paczka-${katalog}.html`,
    };
  });

/** Where a relative link from a README leads on the site; null drops the link. */
function odnośniki(źródło) {
  return (href) => {
    if (href.startsWith('#')) return href;
    if (/^https?:/.test(href)) return href.includes('npmjs.com/package/@polishts') ? null : href;
    const [ścieżka, kotwica] = href.split('#');
    const cel = path.relative(ROOT, path.resolve(path.dirname(źródło), ścieżka)).split(path.sep).join('/');
    const dopisz = (strona) => (kotwica ? `${strona}#${kotwica}` : strona);
    if (cel === '' || cel === 'README.md') return dopisz('index.html');
    if (/^packages\/core\/LANGUAGE_SPEC(\.pl)?\.md$/.test(cel)) return dopisz('specyfikacja.html');
    const paczka = paczki.find((p) => cel === `packages/${p.katalog}` || /^README(\.pl)?\.md$/.test(cel.replace(`packages/${p.katalog}/`, '')) && cel.startsWith(`packages/${p.katalog}/`));
    if (paczka) return dopisz(paczka.strona);
    return null;
  };
}

/** Keeps the Polish text and marks the dictionary words, for code written in PolishTS. */
function kod(tekst, język) {
  if (!['ts', 'tsx', 'plts', 'pltsx'].includes(język) || !/\b(importuj|eksportuj|stała|funkcja|zwróć)(?![\p{L}_])/u.test(tekst)) return escape(tekst);
  // Strings and comments are matched first so words inside them stay unmarked.
  return tekst
    .split(/(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|[\p{L}_][\p{L}\p{N}_]*)/mu)
    .map((część, i, wszystkie) => {
      // A word after a dot is a member name, not a keyword.
      const słowo = i % 2 === 1 && Object.hasOwn(DICTIONARY, część) && DICTIONARY[część] !== część && !wszystkie[i - 1].endsWith('.');
      return słowo ? `<b>${escape(część)}</b>` : escape(część);
    })
    .join('');
}

const NAWIGACJA = [
  ['index.html', 'Start'],
  ['slowa-kluczowe.html', 'Słowa kluczowe'],
  ['paczki.html', 'Paczki'],
  ['specyfikacja.html', 'Specyfikacja'],
];

function strona(plik, tytuł, treść, dział = plik) {
  const menu = NAWIGACJA.map(([href, nazwa]) => `<a href="${href}"${href === dział ? ' aria-current="page"' : ''}>${nazwa}</a>`).join('\n');
  writeFileSync(path.join(DIST, plik), `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(tytuł)} - PolishTS</title>
<link rel="stylesheet" href="styl.css">
</head>
<body>
<header>
<a class="marka" href="index.html">PolishTS</a>
${menu}
<a href="${REPO}">GitHub</a>
</header>
<main>
${treść}
</main>
<footer>
Oryginalny <a href="https://github.com/ressca/polishTS">PolishTS</a> napisał Mateusz Cichosz
(<a href="https://github.com/ressca">@ressca</a>). Ta strona dokumentuje <a href="${REPO}">fork</a>. Licencja MIT.
</footer>
</body>
</html>
`);
}

const NIEOPUBLIKOWANE = '<p class="uwaga"><strong>Paczki nie są jeszcze opublikowane na npm.</strong> Polecenia <code>npm install @polishts/…</code> zadziałają dopiero po publikacji. Na razie korzystaj z <a href="index.html#jak-zacząć">lokalnego repozytorium</a>.</p>';

const spis = () => `<div class="tabela"><table>
<thead><tr><th>Paczka</th><th>Opis</th><th>Wersja w repozytorium</th></tr></thead>
<tbody>
${paczki.map((p) => `<tr><td><a href="${p.strona}"><code>${escape(p.nazwa)}</code></a></td><td>${escape(p.opis)}${p.gotowa ? '' : ' <span class="cichy">(dokumentacja w przygotowaniu)</span>'}</td><td>${escape(p.wersja)}</td></tr>`).join('\n')}
</tbody></table></div>`;

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
for (const plik of ['styl.css', 'szukaj.js']) copyFileSync(path.join(WWW, 'src', plik), path.join(DIST, plik));

// Start
const przykład = `typ Osoba = { imię: ciąg; wiek: liczba };

eksportuj funkcja powitaj(osoba: Osoba): ciąg {
  jeżeli (osoba.wiek mniejsze 18) {
    zwróć \`Cześć, \${osoba.imię}!\`;
  }
  zwróć "Dzień dobry";
}`;
strona('index.html', 'TypeScript po polsku', `<h1>TypeScript po polsku</h1>
<p>PolishTS tłumaczy pliki <code>.plts</code> i <code>.pltsx</code> ze słowami kluczowymi po polsku na zwykły TypeScript.</p>
<div class="obok">
<div><p class="cichy">powitanie.plts</p><pre><code>${kod(przykład, 'plts')}</code></pre></div>
<div><p class="cichy">TypeScript</p><pre><code>${escape(transpile(przykład))}</code></pre></div>
</div>
<p>Zobacz <a href="slowa-kluczowe.html">słowa kluczowe</a> i <a href="paczki.html">paczki</a>.</p>
<h2 id="jak-zacząć">Jak zacząć</h2>
<p>Paczki <strong>nie są jeszcze opublikowane na npm</strong>, więc na razie potrzebujesz repozytorium. Wymagane są Node.js 22.15+ i pnpm.</p>
<pre><code>git clone -b monorepo ${REPO}.git
cd polishTS
pnpm install
pnpm build
node packages/create-polishts/dist/cli.js ../moj-projekt --szablon node --local .
cd ../moj-projekt
npm install
npm start</code></pre>
<p>Dostępne szablony: <code>node</code>, <code>express</code> i <code>react</code>. Szczegóły: <a href="paczka-create-polishts.html">create-polishts</a>.</p>`);

// Słowa kluczowe: group names come from the comments in the dictionary's source.
const GRUPY = {
  Variables: 'Zmienne', Primitives: 'Typy proste', Values: 'Wartości', Operators: 'Operatory',
  'Control flow': 'Sterowanie przepływem', Objects: 'Obiekty', Functions: 'Funkcje', OOP: 'Klasy',
  Types: 'Typy i moduły', 'Exception handling': 'Wyjątki', Generics: 'Implementowanie interfejsów', Classes: 'Klasy',
  'Loops, generators and statements': 'Pętle, generatory i instrukcje', 'Modules and declarations': 'Moduły i deklaracje',
};
const grupaSłowa = new Map();
let grupa;
for (const linia of czytaj(path.join(PACZKI, 'core/src/dictionary.ts')).split('\n')) {
  const komentarz = linia.match(/^\s*\/\/\s*(.+?)\s*$/);
  if (komentarz) grupa = GRUPY[komentarz[1]] ?? komentarz[1];
  const wpis = linia.match(/^\s*['"]?([\p{L}_]+)['"]?\s*:/u);
  if (wpis && grupa) grupaSłowa.set(wpis[1], grupa);
}
const grupy = new Map();
for (const [polskie, angielskie] of Object.entries(DICTIONARY)) {
  const nazwa = grupaSłowa.get(polskie) ?? 'Pozostałe';
  if (!grupy.has(nazwa)) grupy.set(nazwa, []);
  grupy.get(nazwa).push([polskie, angielskie]);
}
strona('slowa-kluczowe.html', 'Słowa kluczowe', `<h1>Słowa kluczowe</h1>
<p>${Object.keys(DICTIONARY).length} słów ze słownika i ${Object.keys(TYPE_NAMES).length} nazw typów wbudowanych z <code>@polishts/core</code> (język w wersji ${escape(LANGUAGE_VERSION)}). Słowo jest tłumaczone tylko tam, gdzie stoi w pozycji słowa kluczowego. Zasady opisuje <a href="specyfikacja.html">specyfikacja</a>.</p>
<p id="filtr" hidden><label for="szukaj">Szukaj po polsku lub po angielsku</label><input type="search" id="szukaj" autocomplete="off"><span id="licznik" class="cichy" role="status"></span></p>
${[...grupy].map(([nazwa, wpisy]) => `<section data-grupa>
<h2 id="${slug(nazwa)}">${escape(nazwa)}</h2>
<div class="tabela"><table><thead><tr><th style="width:50%">PolishTS</th><th>TypeScript</th></tr></thead>
<tbody>${wpisy.map(([p, a]) => `<tr><td><code>${escape(p)}</code></td><td><code>${escape(a)}</code></td></tr>`).join('')}</tbody></table></div>
</section>`).join('\n')}
<section data-grupa>
<h2 id="typy-pomocnicze">Typy wbudowane i pomocnicze</h2>
<p>Tłumaczone tylko tam, gdzie oczekiwany jest typ, przed <code>&lt;</code>, i gdy plik sam nie deklaruje ani nie importuje tej nazwy.</p>
<div class="tabela"><table><thead><tr><th style="width:50%">PolishTS</th><th>TypeScript</th></tr></thead>
<tbody>${Object.entries(TYPE_NAMES).map(([p, a]) => `<tr><td><code>${escape(p)}&lt;…&gt;</code></td><td><code>${escape(a)}&lt;…&gt;</code></td></tr>`).join('')}</tbody></table></div>
</section>
<script src="szukaj.js"></script>`);

// Paczki
strona('paczki.html', 'Paczki', `<h1>Paczki</h1>\n${NIEOPUBLIKOWANE}\n${spis()}`);
for (const paczka of paczki) {
  let treść = `<h1>${escape(paczka.nazwa)}</h1>\n<p>${inline(paczka.opis, () => null)}</p>`;
  if (paczka.readme) {
    // The README brings its own heading; an unfinished table of names is left out.
    const źródło = czytaj(paczka.readme).replace(/^\|[^\n]*\bTODO\b[^\n]*$/gm, '| - | - |');
    treść = markdown(źródło, { link: odnośniki(paczka.readme), code: kod });
  }
  const status = paczka.gotowa ? '' : '<p class="uwaga">Dokumentacja tej paczki jest w przygotowaniu.</p>\n';
  strona(paczka.strona, paczka.nazwa, `${NIEOPUBLIKOWANE}\n${status}${treść}`, 'paczki.html');
}

// Specyfikacja
const spec = path.join(PACZKI, 'core/LANGUAGE_SPEC.pl.md');
strona('specyfikacja.html', 'Specyfikacja języka', markdown(czytaj(spec), { link: odnośniki(spec), code: kod }));

console.log(`Zbudowano ${path.relative(process.cwd(), DIST) || DIST}: ${paczki.length} paczek, ${Object.keys(DICTIONARY).length} słów kluczowych.`);
const bez = paczki.filter((p) => !p.gotowa).map((p) => p.katalog);
if (bez.length) console.log(`Bez gotowej dokumentacji: ${bez.join(', ')}`);

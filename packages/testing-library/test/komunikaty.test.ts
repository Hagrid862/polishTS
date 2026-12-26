import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

// Testing Library wymaga DOM przy imporcie, stąd osobny proces z jsdom.
const skrypt = `
const { ekran, przetłumaczBłądZapytania } = await import('./src/index.ts');
document.body.innerHTML = '<button>a</button><button>a</button>';
const komunikaty = [];
for (const próba of [() => ekran.pobierzPoTekście('brak'), () => ekran.pobierzPoRoli('link'), () => ekran.pobierzPoTekście('a')]) {
  try { próba(); } catch (błąd) { komunikaty.push(błąd.message.split('\\n')[0]); }
}
console.log(JSON.stringify(komunikaty));
`;

test('błędy zapytań są zgłaszane po polsku', () => {
  const wynik = spawnSync(process.execPath, ['--import', 'global-jsdom/register', '--import', 'tsx', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
  assert.equal(wynik.status, 0, wynik.stderr);
  const [brak, rola, kilka] = JSON.parse(wynik.stdout) as string[];
  assert.match(brak!, /^Nie znaleziono elementu z tekstem: brak\. Tekst może być podzielony/);
  assert.match(rola!, /^Nie znaleziono elementu o roli: "link"/);
  assert.match(kilka!, /^Znaleziono kilka elementów z tekstem: a/);
});

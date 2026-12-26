import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { Polecenie, program, utwórzArgument, utwórzPolecenie } from '../src/index.js';

const skrypt = `
const { uruchom } = await import('./test/przyklad.plts');
console.log(JSON.stringify([
  uruchom(['kup', 'kubek']),
  uruchom(['-g', 'k', 'kubek', '--ile', '3', '-r', 'S']),
  uruchom(['kup', 'kubek', '--ile', 'x']).at(-1),
  uruchom(['kup', 'kubek', '-r', 'XL']).at(-1),
  uruchom(['kup']).at(-1),
  uruchom(['--version']),
]));
`;

describe('@polishts/commander', () => {
  it('parsuje argumenty w narzędziu wiersza poleceń napisanym w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), [
      ['kubek x1 M'],
      ['KUBEK X3 S'],
      'commander.invalidArgument',
      'commander.invalidArgument',
      'commander.missingArgument',
      ['1.0.0', 'commander.version'],
    ]);
  });

  it('zachowuje polskie klasy w podpoleceniach i obsługuje akcje asynchroniczne', async () => {
    let wynik = '';
    const główne = utwórzPolecenie('x');
    const pod = główne.polecenie('pod').dodajArgument(utwórzArgument('[kto]').domyślnie('świat'));
    assert.ok(pod instanceof Polecenie);
    assert.ok(program instanceof Polecenie);
    pod.dodajHak('preAction', () => { wynik += '>'; }).akcja(async (kto: string) => { wynik += kto; });
    await główne.parsujAsynchronicznie(['pod'], { from: 'user' });
    assert.equal(wynik, '>świat');
    assert.equal(pod.nazwa(), 'pod');
    assert.match(główne.treśćPomocy(), /pod \[kto\]/);
  });
});

describe('@polishts/commander po polsku', () => {
  const zbierz = () => {
    let wyjście = '';
    const polecenie = utwórzPolecenie('sklep').przechwyćWyjście().skonfigurujWyjście({
      writeOut: (tekst) => { wyjście += tekst; },
      writeErr: (tekst) => { wyjście += tekst; },
    });
    return { polecenie, wyjście: () => wyjście };
  };

  it('tłumaczy nagłówki pomocy i wbudowane opisy', () => {
    const { polecenie } = zbierz();
    polecenie.wersja('1.0.0').opcja('-i, --ile <n>', 'liczba sztuk', '1');
    polecenie.polecenie('kup').argument('<co>', 'towar').akcja(() => {});
    const pomoc = polecenie.treśćPomocy();
    for (const fragment of ['Użycie: sklep [opcje] [polecenie]', 'Opcje:', 'Polecenia:', 'wypisz numer wersji', 'wyświetl pomoc dla polecenia', 'liczba sztuk (domyślnie: "1")', 'kup <co>', 'help [polecenie]']) {
      assert.ok(pomoc.includes(fragment), `${fragment}\n${pomoc}`);
    }
    assert.doesNotMatch(pomoc, /Usage|Options|Commands|display help|output the version|default:/);
  });

  it('tłumaczy błędy parsowania i zachowuje ich kody', () => {
    const błąd = (argumenty: string[]) => {
      const { polecenie, wyjście } = zbierz();
      polecenie.argument('<co>').opcja('--ile <n>').akcja(() => {});
      assert.throws(() => polecenie.parsuj(argumenty, { from: 'user' }), (e: any) => e.code.startsWith('commander.'));
      return wyjście().trim();
    };
    assert.equal(błąd([]), "błąd: brak wymaganego argumentu 'co'");
    assert.equal(błąd(['a', '--ile']), "błąd: opcji '--ile <n>' brakuje wartości");
    assert.equal(błąd(['a', '--ilee']), "błąd: nieznana opcja '--ilee'\n(Czy chodziło o --ile?)");
    assert.equal(błąd(['a', 'b']), 'błąd: za dużo argumentów. Oczekiwano: 1, otrzymano: 2 (a, b).');
  });
});

#!/usr/bin/env node
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { parseArgs } from 'node:util';
import { jestSzablonem, SZABLONY, utwórzProjekt, type Szablon } from './scaffold.js';

/** Polskie nazwy flag; angielskie nadal działają. */
const FLAGI = {
  '--pomoc': '--help',
  '--lokalnie': '--local',
} as const;

/** Zamienia polską flagę na angielską, także w postaci `--flaga=wartość`. */
function angielskaFlaga(argument: string): string {
  const [flaga = '', ...wartość] = argument.split('=');
  return Object.hasOwn(FLAGI, flaga) ? [FLAGI[flaga as keyof typeof FLAGI], ...wartość].join('=') : argument;
}

const POMOC = `create-polishts - nowy projekt PolishTS

Użycie: create-polishts [katalog] [opcje]

  -s, --szablon <nazwa>     ${SZABLONY.join(' | ')}
      --lokalnie <ścieżka>  instaluj paczki @polishts/* z lokalnego monorepo
  -h, --pomoc               ta pomoc

Bez katalogu lub szablonu program zapyta o nie w terminalu.
`;

/** Pyta tylko o to, czego nie podały flagi. */
async function dopytaj(katalog: string | undefined, szablon: string | undefined): Promise<[string, Szablon]> {
  if (katalog && szablon) return [katalog, sprawdź(szablon)];
  if (!process.stdin.isTTY) throw new Error('Podaj katalog i --szablon (brak terminala, żeby o nie zapytać). Zobacz --pomoc.');
  const pytania = createInterface({ input: process.stdin, output: process.stdout });
  const przerwanie = new AbortController();
  pytania.on('SIGINT', () => przerwanie.abort());
  pytania.on('close', () => przerwanie.abort());
  const zapytaj = async (tekst: string) => (await pytania.question(tekst, { signal: przerwanie.signal })).trim();
  try {
    katalog ||= (await zapytaj('Katalog projektu (moj-projekt): ')) || 'moj-projekt';
    while (!szablon) {
      const odpowiedź = (await zapytaj(`Szablon - ${SZABLONY.map((s, i) => `${i + 1}) ${s}`).join(', ')} (node): `)) || 'node';
      const wybrany = SZABLONY[Number(odpowiedź) - 1] ?? odpowiedź;
      if (jestSzablonem(wybrany)) szablon = wybrany;
      else console.log(`Nie ma szablonu "${odpowiedź}".`);
    }
  } catch (błąd) {
    if (przerwanie.signal.aborted) throw new Error('Przerwano.');
    throw błąd;
  } finally {
    pytania.close();
  }
  return [katalog, sprawdź(szablon)];
}

function sprawdź(szablon: string): Szablon {
  if (!jestSzablonem(szablon)) throw new Error(`Nieznany szablon "${szablon}". Dostępne: ${SZABLONY.join(', ')}.`);
  return szablon;
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    args: process.argv.slice(2).map(angielskaFlaga),
    allowPositionals: true,
    options: {
      szablon: { type: 'string', short: 's', multiple: false },
      // Dzięki `multiple` tools/sprawdz-nazwy nie bierze tego za tabelę tłumaczeń.
      local: { type: 'string', multiple: false },
      help: { type: 'boolean', short: 'h', multiple: false },
    },
  });
  if (values.help) {
    process.stdout.write(POMOC);
    return;
  }
  if (positionals.length > 1) throw new Error(`Za dużo argumentów: ${positionals.slice(1).join(' ')}`);
  if (values.szablon !== undefined) sprawdź(values.szablon);
  const [katalog, szablon] = await dopytaj(positionals[0], values.szablon);
  const wynik = utwórzProjekt({ katalog, szablon, ...(values.local === undefined ? {} : { local: values.local }) });

  const menedżer = process.env['npm_config_user_agent']?.startsWith('pnpm') ? 'pnpm' : 'npm';
  const względny = path.relative(process.cwd(), wynik.katalog) || '.';
  console.log(`\nUtworzono projekt "${wynik.nazwa}" (${wynik.szablon}) w ${wynik.katalog}\n`);
  if (values.local === undefined) {
    console.log('Uwaga: paczki @polishts/* nie są jeszcze opublikowane na npm, więc instalacja się nie powiedzie.');
    console.log('Utwórz projekt z opcją --lokalnie <ścieżka do monorepo>.\n');
  }
  console.log(`Dalej:\n  cd ${/\s/.test(względny) ? JSON.stringify(względny) : względny}\n  ${menedżer} install\n  ${menedżer} run ${wynik.szablon === 'react' ? 'rozwój' : 'uruchom'}`);
}

/** Komunikaty `parseArgs` z Node.js po polsku; własne błędy generatora już są po polsku. */
function popolsku(komunikat: string): string {
  const polski = komunikat
    .replace(/^Unknown option '(.*?)'[\s\S]*$/, "Nieznana opcja '$1'. Zobacz --pomoc.")
    .replace(/^Option '(.*?)' argument missing$/, "Opcja '$1' wymaga wartości")
    .replace(/^Option '(.*?)' does not take an argument$/, "Opcja '$1' nie przyjmuje wartości")
    .replace(/^Option '(.*?)' argument is ambiguous[\s\S]*$/, "Niejednoznaczna wartość opcji '$1'; użyj znaku '='");
  if (polski === komunikat) return komunikat;
  // Komunikat `parseArgs` wymienia angielską flagę; pokazujemy polską.
  return Object.entries(FLAGI)
    .reduce((tekst, [polska, angielska]) => tekst.replace(new RegExp(`${angielska}(?![\\p{L}-])`, 'gu'), polska), polski)
    .replaceAll('<value>', '<wartość>');
}

main().catch((błąd: Error) => {
  console.error(`create-polishts: ${popolsku(błąd.message)}`);
  process.exitCode = 1;
});

/** Polskie teksty komunikatów i pomocy commandera. Kody błędów (`commander.*`) zostają bez zmian. */
import { Help, type Argument, type Command, type Option } from 'commander';

const RODZAJ: Record<string, string> = { option: 'opcji', 'environment variable': 'zmiennej środowiskowej' };

const podpowiedź = (tekst = ''): string =>
  tekst
    .replace(/^\n\(Did you mean one of (.*)\?\)$/, '\n(Czy chodziło o jedno z: $1?)')
    .replace(/^\n\(Did you mean (.*)\?\)$/, '\n(Czy chodziło o $1?)');

const powód = (tekst: string): string => tekst.replace(/^Allowed choices are (.*)\.$/, 'Dozwolone wartości: $1.');

const WZORCE: Array<[RegExp, (...części: string[]) => string]> = [
  [/^error: missing required argument '(.*)'$/, (nazwa) => `brak wymaganego argumentu '${nazwa}'`],
  [/^error: option '(.*)' argument missing$/, (flagi) => `opcji '${flagi}' brakuje wartości`],
  [/^error: required option '(.*)' not specified$/, (flagi) => `nie podano wymaganej opcji '${flagi}'`],
  [
    /^error: (option|environment variable) '(.*)' cannot be used with (option|environment variable) '(.*)'$/,
    (rodzaj, nazwa, drugiRodzaj, druga) => `${RODZAJ[rodzaj!]} '${nazwa}' nie można łączyć z ${drugiRodzaj === 'option' ? 'opcją' : 'zmienną środowiskową'} '${druga}'`,
  ],
  [/^error: unknown option '(.*?)'(\n[\s\S]*)?$/, (flaga, reszta) => `nieznana opcja '${flaga}'${podpowiedź(reszta)}`],
  [/^error: unknown command '(.*?)'(\n[\s\S]*)?$/, (nazwa, reszta) => `nieznane polecenie '${nazwa}'${podpowiedź(reszta)}`],
  [
    /^error: too many arguments(?: for '(.*)')?\. Expected (\d+) arguments? but got (\d+): ([\s\S]*)\.$/,
    (polecenie, oczekiwane, otrzymane, lista) =>
      `za dużo argumentów${polecenie ? ` dla '${polecenie}'` : ''}. Oczekiwano: ${oczekiwane}, otrzymano: ${otrzymane} (${lista}).`,
  ],
  [/^error: option '(.*?)' argument '([\s\S]*?)' is invalid\. ([\s\S]*)$/, (flagi, wartość, dlaczego) => `niepoprawna wartość '${wartość}' opcji '${flagi}'. ${powód(dlaczego!)}`],
  [
    /^error: option '(.*?)' value '([\s\S]*?)' from env '(.*?)' is invalid\. ([\s\S]*)$/,
    (flagi, wartość, zmienna, dlaczego) => `niepoprawna wartość '${wartość}' opcji '${flagi}' ze zmiennej '${zmienna}'. ${powód(dlaczego!)}`,
  ],
  [
    /^error: command-argument value '([\s\S]*?)' is invalid for argument '(.*?)'\. ([\s\S]*)$/,
    (wartość, nazwa, dlaczego) => `niepoprawna wartość '${wartość}' argumentu '${nazwa}'. ${powód(dlaczego!)}`,
  ],
];

/** Komunikat commandera po polsku; własne komunikaty programu wracają bez zmian. */
export function przetłumaczBłądPolecenia(komunikat: string): string {
  for (const [wzorzec, polski] of WZORCE) {
    const trafienie = wzorzec.exec(komunikat);
    if (trafienie) return `błąd: ${polski(...trafienie.slice(1))}`;
  }
  return komunikat;
}

const NAGŁÓWKI: Record<string, string> = {
  'Usage:': 'Użycie:',
  'Arguments:': 'Argumenty:',
  'Options:': 'Opcje:',
  'Global Options:': 'Opcje globalne:',
  'Commands:': 'Polecenia:',
};

const OPISY: Record<string, string> = {
  'display help for command': 'wyświetl pomoc dla polecenia',
  'output the version number': 'wypisz numer wersji',
};

const znaczniki = (tekst: string): string => tekst.replaceAll('[options]', '[opcje]').replaceAll('[command]', '[polecenie]');

/** Dopisek w nawiasie, który commander dokleja do opisu: `(choices: ..., default: ...)`. */
function dopisek(całość: string, opis: string): string {
  const własny = OPISY[opis] ?? opis;
  const reszta = całość
    .slice(opis.length)
    .replace(/(^\s*\(|, )(choices|default|preset|env): /g, (_, przed: string, klucz: string) => {
      const polski = { choices: 'dozwolone', default: 'domyślnie', preset: 'wstępna', env: 'ze zmiennej' }[klucz as 'choices'];
      return `${przed}${polski}: `;
    });
  return własny + reszta;
}

export class PomocPolecenia extends Help {
  override styleTitle(tytuł: string): string {
    return super.styleTitle(NAGŁÓWKI[tytuł] ?? tytuł);
  }
  override commandUsage(polecenie: Command): string {
    return znaczniki(super.commandUsage(polecenie));
  }
  override subcommandTerm(polecenie: Command): string {
    return znaczniki(super.subcommandTerm(polecenie));
  }
  override subcommandDescription(polecenie: Command): string {
    const opis = super.subcommandDescription(polecenie);
    return OPISY[opis] ?? opis;
  }
  override optionDescription(opcja: Option): string {
    return dopisek(super.optionDescription(opcja), opcja.description);
  }
  override argumentDescription(argument: Argument): string {
    return dopisek(super.argumentDescription(argument), argument.description);
  }
}

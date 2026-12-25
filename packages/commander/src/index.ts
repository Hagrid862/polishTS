/** Commander z polskimi nazwami. Klasy dziedziczą po oryginalnych, więc angielskie metody też działają. */
import { Argument, Command, Option, type ErrorOptions, type Help } from 'commander';
import { PomocPolecenia, przetłumaczBłądPolecenia } from './komunikaty.js';

export class Opcja extends Option {}
export interface Opcja {
  domyślnie: this['default'];
  wstępna: this['preset'];
  wyklucza: this['conflicts'];
  narzuca: this['implies'];
  zeZmiennej: this['env'];
  parser: this['argParser'];
  obowiązkowa: this['makeOptionMandatory'];
  ukryj: this['hideHelp'];
  dozwolone: this['choices'];
  grupaPomocy: this['helpGroup'];
}

export class ArgumentPolecenia extends Argument {}
export interface ArgumentPolecenia {
  domyślnie: this['default'];
  parser: this['argParser'];
  dozwolone: this['choices'];
  wymagany: this['argRequired'];
  opcjonalny: this['argOptional'];
}

export class Polecenie extends Command {
  override createCommand(nazwa?: string): Polecenie {
    return new Polecenie(nazwa);
  }

  override createOption(flagi: string, opis?: string): Opcja {
    return new Opcja(flagi, opis);
  }

  override createArgument(nazwa: string, opis?: string): ArgumentPolecenia {
    return new ArgumentPolecenia(nazwa, opis);
  }

  override createHelp(): Help {
    return Object.assign(new PomocPolecenia(), this.configureHelp());
  }

  override error(komunikat: string, opcje?: ErrorOptions): never {
    return super.error(przetłumaczBłądPolecenia(komunikat), opcje);
  }
}
export interface Polecenie {
  nazwa: this['name'];
  opis: this['description'];
  streszczenie: this['summary'];
  wersja: this['version'];
  skrót: this['alias'];
  skróty: this['aliases'];
  użycie: this['usage'];
  polecenie: this['command'];
  dodajPolecenie: this['addCommand'];
  opcja: this['option'];
  wymaganaOpcja: this['requiredOption'];
  dodajOpcję: this['addOption'];
  dodajArgument: this['addArgument'];
  akcja: this['action'];
  dodajHak: this['hook'];
  parsuj: this['parse'];
  parsujAsynchronicznie: this['parseAsync'];
  opcje: this['opts'];
  wszystkieOpcje: this['optsWithGlobals'];
  pobierzWartośćOpcji: this['getOptionValue'];
  ustawWartośćOpcji: this['setOptionValue'];
  błąd: this['error'];
  pomoc: this['help'];
  wypiszPomoc: this['outputHelp'];
  treśćPomocy: this['helpInformation'];
  opcjaPomocy: this['helpOption'];
  dodajTekstPomocy: this['addHelpText'];
  pokażPomocPoBłędzie: this['showHelpAfterError'];
  przechwyćWyjście: this['exitOverride'];
  skonfigurujWyjście: this['configureOutput'];
  skonfigurujPomoc: this['configureHelp'];
  zezwólNaNieznaneOpcje: this['allowUnknownOption'];
  zezwólNaNadmiarowe: this['allowExcessArguments'];
}

const POLECENIE = {
  nazwa: 'name',
  opis: 'description',
  streszczenie: 'summary',
  wersja: 'version',
  skrót: 'alias',
  skróty: 'aliases',
  użycie: 'usage',
  polecenie: 'command',
  dodajPolecenie: 'addCommand',
  opcja: 'option',
  wymaganaOpcja: 'requiredOption',
  dodajOpcję: 'addOption',
  dodajArgument: 'addArgument',
  akcja: 'action',
  dodajHak: 'hook',
  parsuj: 'parse',
  parsujAsynchronicznie: 'parseAsync',
  opcje: 'opts',
  wszystkieOpcje: 'optsWithGlobals',
  pobierzWartośćOpcji: 'getOptionValue',
  ustawWartośćOpcji: 'setOptionValue',
  błąd: 'error',
  pomoc: 'help',
  wypiszPomoc: 'outputHelp',
  treśćPomocy: 'helpInformation',
  opcjaPomocy: 'helpOption',
  dodajTekstPomocy: 'addHelpText',
  pokażPomocPoBłędzie: 'showHelpAfterError',
  przechwyćWyjście: 'exitOverride',
  skonfigurujWyjście: 'configureOutput',
  skonfigurujPomoc: 'configureHelp',
  zezwólNaNieznaneOpcje: 'allowUnknownOption',
  zezwólNaNadmiarowe: 'allowExcessArguments',
} as const;

const OPCJA = {
  domyślnie: 'default',
  wstępna: 'preset',
  wyklucza: 'conflicts',
  narzuca: 'implies',
  zeZmiennej: 'env',
  parser: 'argParser',
  obowiązkowa: 'makeOptionMandatory',
  ukryj: 'hideHelp',
  dozwolone: 'choices',
  grupaPomocy: 'helpGroup',
} as const;

const ARGUMENT = {
  domyślnie: 'default',
  parser: 'argParser',
  dozwolone: 'choices',
  wymagany: 'argRequired',
  opcjonalny: 'argOptional',
} as const;

function aliasy(klasa: { prototype: object }, tabela: Record<string, string>): void {
  const prototyp = klasa.prototype as Record<string, unknown>;
  for (const [polska, angielska] of Object.entries(tabela)) prototyp[polska] = prototyp[angielska];
}

aliasy(Polecenie, POLECENIE);
aliasy(Opcja, OPCJA);
aliasy(ArgumentPolecenia, ARGUMENT);
// `.argument()` tworzy argument przez createArgument; nazwa jest ta sama po polsku.

export function utwórzPolecenie(nazwa?: string): Polecenie {
  return new Polecenie(nazwa);
}

export function utwórzOpcję(flagi: string, opis?: string): Opcja {
  return new Opcja(flagi, opis);
}

export function utwórzArgument(nazwa: string, opis?: string): ArgumentPolecenia {
  return new ArgumentPolecenia(nazwa, opis);
}

/** Domyślne polecenie główne, jak `program` z commandera. */
export const program: Polecenie = new Polecenie();

export { przetłumaczBłądPolecenia } from './komunikaty.js';
export { CommanderError as BłądCommandera, InvalidArgumentError as NieprawidłowyArgument } from 'commander';

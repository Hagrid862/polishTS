/** Commander z polskimi nazwami. Klasy dziedziczą po oryginalnych, więc angielskie metody też działają. */
import { przełóż, spolszcz } from '@polishts/klucze';
import { Argument, Command, Option, type Help, type HelpConfiguration, type HelpContext, type ParseOptions, type ParseOptionsResult } from 'commander';
import { PomocPolecenia, przetłumaczBłądPolecenia } from './komunikaty.js';
import {
  KLUCZE_BŁĘDU, KLUCZE_KONTEKSTU_POMOCY, KLUCZE_PARSOWANIA, KLUCZE_POLECENIA, KLUCZE_WYJŚCIA, POLA_PARSOWANIA, POMOC,
  type KonfiguracjaWyjścia, type KontekstPomocy, type OpcjeBłędu, type OpcjeParsowania, type OpcjePodpolecenia, type OpcjePodprogramu,
} from './pomoc.js';

/** Polskie nazwy zdarzeń dla `dodajHak`. */
export const ZDARZENIA_HAKÓW = { przedAkcją: 'preAction', poAkcji: 'postAction', przedPodpoleceniem: 'preSubcommand' } as const;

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
  dozwoloneWartości: this['argChoices'];
  wartośćDomyślna: this['defaultValue'];
  opisWartościDomyślnej: this['defaultValueDescription'];
  parsujWartość: this['parseArg'];
  nazwaAtrybutu: this['attributeName'];
  zmiennaŚrodowiskowa: this['envVar'];
  flagi: this['flags'];
  nagłówekGrupyPomocy: this['helpGroupHeading'];
  ukryta: this['hidden'];
  czyLogiczna: this['isBoolean'];
  długa: this['long'];
  czyObowiązkowa: this['mandatory'];
  czyNegacja: this['negate'];
  opcjonalny: this['optional'];
  wartośćWstępna: this['presetArg'];
  wartośćWymagana: this['required'];
  krótka: this['short'];
  zmiennaLiczbaWartości: this['variadic'];
}

export class ArgumentPolecenia extends Argument {}
export interface ArgumentPolecenia {
  domyślnie: this['default'];
  parser: this['argParser'];
  dozwolone: this['choices'];
  wymagany: this['argRequired'];
  opcjonalny: this['argOptional'];
  dozwoloneWartości: this['argChoices'];
  wartośćDomyślna: this['defaultValue'];
  opisWartościDomyślnej: this['defaultValueDescription'];
  parsujWartość: this['parseArg'];
  czyWymagany: this['required'];
  zmiennaLiczbaWartości: this['variadic'];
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

  override hook(zdarzenie: string, obsługa: (polecenie: Command, akcja: Command) => void | Promise<void>): this {
    const angielskie = Object.hasOwn(ZDARZENIA_HAKÓW, zdarzenie) ? ZDARZENIA_HAKÓW[zdarzenie as keyof typeof ZDARZENIA_HAKÓW] : zdarzenie;
    return super.hook(angielskie as 'preAction', obsługa);
  }

  override createHelp(): Help {
    return Object.assign(new PomocPolecenia() as object, this.configureHelp()) as Help;
  }

  override error(komunikat: string, opcje?: OpcjeBłędu): never {
    return super.error(przetłumaczBłądPolecenia(komunikat), przełóż(opcje, KLUCZE_BŁĘDU));
  }

  override command(nazwa: string, opcje?: OpcjePodpolecenia): ReturnType<this['createCommand']>;
  override command(nazwa: string, opis: string, opcje?: OpcjePodprogramu): this;
  override command(...argumenty: unknown[]): any {
    return (Command.prototype.command as (...a: unknown[]) => unknown).apply(this, argumenty.map((a) => przełóż(a, KLUCZE_POLECENIA)));
  }

  override addCommand(polecenie: Command, opcje?: OpcjePodpolecenia): this {
    return super.addCommand(polecenie, przełóż(opcje, KLUCZE_POLECENIA));
  }

  override parse(argumenty?: readonly string[], opcje?: OpcjeParsowania): this {
    return super.parse(argumenty, przełóż(opcje, KLUCZE_PARSOWANIA) as ParseOptions);
  }

  override parseAsync(argumenty?: readonly string[], opcje?: OpcjeParsowania): Promise<this> {
    return super.parseAsync(argumenty, przełóż(opcje, KLUCZE_PARSOWANIA) as ParseOptions);
  }

  override parseOptions(argumenty: string[]): ParseOptionsResult & { operandy: string[]; nieznane: string[] } {
    return spolszcz(super.parseOptions(argumenty), POLA_PARSOWANIA) as ParseOptionsResult & { operandy: string[]; nieznane: string[] };
  }

  override configureHelp(konfiguracja: HelpConfiguration): this;
  override configureHelp(): HelpConfiguration;
  override configureHelp(konfiguracja?: HelpConfiguration): any {
    return konfiguracja === undefined ? super.configureHelp() : super.configureHelp(przełóż(konfiguracja, POMOC));
  }

  override configureOutput(konfiguracja: KonfiguracjaWyjścia): this;
  override configureOutput(): KonfiguracjaWyjścia;
  override configureOutput(konfiguracja?: KonfiguracjaWyjścia): any {
    return konfiguracja === undefined
      ? spolszcz(super.configureOutput(), KLUCZE_WYJŚCIA)
      : super.configureOutput(przełóż(konfiguracja, KLUCZE_WYJŚCIA));
  }

  override outputHelp(kontekst?: KontekstPomocy): void;
  override outputHelp(przekształć: (tekst: string) => string): void;
  override outputHelp(kontekst?: unknown): void {
    super.outputHelp(przełóż(kontekst, KLUCZE_KONTEKSTU_POMOCY) as HelpContext);
  }

  override helpInformation(kontekst?: KontekstPomocy): string {
    return super.helpInformation(przełóż(kontekst, KLUCZE_KONTEKSTU_POMOCY) as HelpContext);
  }

  override help(kontekst?: KontekstPomocy): never;
  override help(przekształć: (tekst: string) => string): never;
  override help(kontekst?: unknown): never {
    return super.help(przełóż(kontekst, KLUCZE_KONTEKSTU_POMOCY) as HelpContext);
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
  dodajHak: ((zdarzenie: keyof typeof ZDARZENIA_HAKÓW, obsługa: (polecenie: Command, akcja: Command) => void | Promise<void>) => this) & this['hook'];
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
  dodajPolecenieHelp: this['addHelpCommand'];
  dodajOpcjęPomocy: this['addHelpOption'];
  podaneArgumenty: this['args'];
  argumenty: this['arguments'];
  łączFlagęZWartością: this['combineFlagAndOptionalValue'];
  polecenia: this['commands'];
  grupaPoleceń: this['commandsGroup'];
  kopiujDziedziczoneUstawienia: this['copyInheritedSettings'];
  utwórzPomoc: this['createHelp'];
  włączOpcjePozycyjne: this['enablePositionalOptions'];
  katalogWykonywalnych: this['executableDir'];
  pobierzŹródłoWartościOpcji: this['getOptionValueSource'];
  pobierzŹródłoWartościZGlobalnymi: this['getOptionValueSourceWithGlobals'];
  poleceniePomocy: this['helpCommand'];
  nazwaZPliku: this['nameFromFilename'];
  na: this['on'];
  grupaOpcji: this['optionsGroup'];
  listaOpcji: this['options'];
  nadrzędne: this['parent'];
  parsujOpcje: this['parseOptions'];
  przekazujOpcje: this['passThroughOptions'];
  przetworzoneArgumenty: this['processedArgs'];
  zarejestrowaneArgumenty: this['registeredArguments'];
  przywróćStanSprzedParsowania: this['restoreStateBeforeParse'];
  zapiszStanPrzedParsowaniem: this['saveStateBeforeParse'];
  ustawWartośćOpcjiZeŹródłem: this['setOptionValueWithSource'];
  pokazujPodpowiedziPoBłędzie: this['showSuggestionAfterError'];
  zapisujOpcjeJakoWłaściwości: this['storeOptionsAsProperties'];
  utwórzPodpolecenie: this['createCommand'];
  utwórzOpcjęPolecenia: this['createOption'];
  utwórzArgumentPolecenia: this['createArgument'];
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
  dodajPolecenieHelp: 'addHelpCommand',
  dodajOpcjęPomocy: 'addHelpOption',
  podaneArgumenty: 'args',
  argumenty: 'arguments',
  łączFlagęZWartością: 'combineFlagAndOptionalValue',
  polecenia: 'commands',
  grupaPoleceń: 'commandsGroup',
  kopiujDziedziczoneUstawienia: 'copyInheritedSettings',
  utwórzPomoc: 'createHelp',
  włączOpcjePozycyjne: 'enablePositionalOptions',
  katalogWykonywalnych: 'executableDir',
  pobierzŹródłoWartościOpcji: 'getOptionValueSource',
  pobierzŹródłoWartościZGlobalnymi: 'getOptionValueSourceWithGlobals',
  poleceniePomocy: 'helpCommand',
  nazwaZPliku: 'nameFromFilename',
  na: 'on',
  grupaOpcji: 'optionsGroup',
  listaOpcji: 'options',
  nadrzędne: 'parent',
  parsujOpcje: 'parseOptions',
  przekazujOpcje: 'passThroughOptions',
  przetworzoneArgumenty: 'processedArgs',
  zarejestrowaneArgumenty: 'registeredArguments',
  przywróćStanSprzedParsowania: 'restoreStateBeforeParse',
  zapiszStanPrzedParsowaniem: 'saveStateBeforeParse',
  ustawWartośćOpcjiZeŹródłem: 'setOptionValueWithSource',
  pokazujPodpowiedziPoBłędzie: 'showSuggestionAfterError',
  zapisujOpcjeJakoWłaściwości: 'storeOptionsAsProperties',
  utwórzPodpolecenie: 'createCommand',
  utwórzOpcjęPolecenia: 'createOption',
  utwórzArgumentPolecenia: 'createArgument',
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
  dozwoloneWartości: 'argChoices',
  wartośćDomyślna: 'defaultValue',
  opisWartościDomyślnej: 'defaultValueDescription',
  parsujWartość: 'parseArg',
  nazwaAtrybutu: 'attributeName',
  zmiennaŚrodowiskowa: 'envVar',
  flagi: 'flags',
  nagłówekGrupyPomocy: 'helpGroupHeading',
  ukryta: 'hidden',
  czyLogiczna: 'isBoolean',
  długa: 'long',
  czyObowiązkowa: 'mandatory',
  czyNegacja: 'negate',
  opcjonalny: 'optional',
  wartośćWstępna: 'presetArg',
  wartośćWymagana: 'required',
  krótka: 'short',
  zmiennaLiczbaWartości: 'variadic',
} as const;

const ARGUMENT = {
  domyślnie: 'default',
  parser: 'argParser',
  dozwolone: 'choices',
  wymagany: 'argRequired',
  opcjonalny: 'argOptional',
  dozwoloneWartości: 'argChoices',
  wartośćDomyślna: 'defaultValue',
  opisWartościDomyślnej: 'defaultValueDescription',
  parsujWartość: 'parseArg',
  czyWymagany: 'required',
  zmiennaLiczbaWartości: 'variadic',
} as const;

/** Gettery, bo część nazw to pola ustawiane w konstruktorze (`commands`, `flags`). */
function aliasy(klasa: { prototype: object }, tabela: Record<string, string>): void {
  for (const [polska, angielska] of Object.entries(tabela)) {
    Object.defineProperty(klasa.prototype, polska, {
      configurable: true,
      get(this: any) {
        return this[angielska];
      },
      set(this: any, wartość: unknown) {
        this[angielska] = wartość;
      },
    });
  }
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

/** @tłumaczy program */
/** Domyślne polecenie główne, jak `program` z commandera. */
export const program: Polecenie = new Polecenie();

export { przetłumaczBłądPolecenia } from './komunikaty.js';
export { POMOC } from './pomoc.js';
export type { KonfiguracjaWyjścia, KontekstPomocy, OpcjeBłędu, OpcjeParsowania, OpcjePodpolecenia, OpcjePodprogramu } from './pomoc.js';
export { CommanderError as BłądCommandera, InvalidArgumentError as NieprawidłowyArgument } from 'commander';
export * from './reszta.js';
export type * from './typy-pl.js';

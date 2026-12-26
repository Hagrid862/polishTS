/**
 * Polskie nazwy opcji, pól wyników i klasy `Help`. Angielskie nazwy nadal działają.
 */
import { spolszcz, type ZPolskimi } from '@polishts/klucze';
import { CommanderError, Help, type CommandOptions, type ErrorOptions, type ExecutableCommandOptions, type HelpContext, type OutputConfiguration, type ParseOptions } from 'commander';

/** Klucze `skonfigurujPomoc` i składowe `Help`. */
export const POMOC = {
  szerokośćPomocy: 'helpWidth', minimalnaSzerokośćZawijania: 'minWidthToWrap', sortujPodpolecenia: 'sortSubcommands',
  sortujOpcje: 'sortOptions', pokażOpcjeGlobalne: 'showGlobalOptions', przygotujKontekst: 'prepareContext',
  terminPodpolecenia: 'subcommandTerm', opisPodpolecenia: 'subcommandDescription', terminOpcji: 'optionTerm',
  opisOpcji: 'optionDescription', terminArgumentu: 'argumentTerm', opisArgumentu: 'argumentDescription',
  użyciePolecenia: 'commandUsage', opisPolecenia: 'commandDescription', widocznePolecenia: 'visibleCommands',
  widoczneOpcje: 'visibleOptions', widoczneOpcjeGlobalne: 'visibleGlobalOptions', widoczneArgumenty: 'visibleArguments',
  długośćNajdłuższegoPodpolecenia: 'longestSubcommandTermLength', długośćNajdłuższejOpcji: 'longestOptionTermLength', długośćNajdłuższejOpcjiGlobalnej: 'longestGlobalOptionTermLength',
  długośćNajdłuższegoArgumentu: 'longestArgumentTermLength', szerokośćWyświetlania: 'displayWidth', stylTytułu: 'styleTitle',
  stylUżycia: 'styleUsage', stylTekstuPolecenia: 'styleCommandText', stylOpisuPolecenia: 'styleCommandDescription',
  stylOpisuOpcji: 'styleOptionDescription', stylOpisuPodpolecenia: 'styleSubcommandDescription', stylOpisuArgumentu: 'styleArgumentDescription',
  stylTekstuOpisu: 'styleDescriptionText', stylTerminuOpcji: 'styleOptionTerm', stylTerminuPodpolecenia: 'styleSubcommandTerm',
  stylTerminuArgumentu: 'styleArgumentTerm', stylTekstuOpcji: 'styleOptionText', stylTekstuPodpolecenia: 'styleSubcommandText',
  stylTekstuArgumentu: 'styleArgumentText', szerokośćDopełnienia: 'padWidth', zawińTekst: 'boxWrap',
  czySformatowany: 'preformatted', formatujPozycję: 'formatItem', formatujListęPozycji: 'formatItemList',
  grupujPozycje: 'groupItems', formatujPomoc: 'formatHelp',
} as const;

export const POLA_BŁĘDU = { kod: 'code', kodWyjścia: 'exitCode', komunikat: 'message', zagnieżdżonyBłąd: 'nestedError' } as const;

export const KLUCZE_POLECENIA = { ukryte: 'hidden', domyślne: 'isDefault', bezPomocy: 'noHelp', plikWykonywalny: 'executableFile' } as const;
export const KLUCZE_BŁĘDU = { kod: 'code', kodWyjścia: 'exitCode' } as const;
export const KLUCZE_WYJŚCIA = {
  piszNaWyjście: 'writeOut', piszNaBłędy: 'writeErr', wypiszBłąd: 'outputError',
  szerokośćPomocyWyjścia: 'getOutHelpWidth', szerokośćPomocyBłędów: 'getErrHelpWidth',
  czyKoloryWyjścia: 'getOutHasColors', czyKoloryBłędów: 'getErrHasColors', usuńKolory: 'stripColor',
} as const;
export const KLUCZE_PARSOWANIA = { źródło: 'from' } as const;
export const KLUCZE_KONTEKSTU_POMOCY = { błąd: 'error' } as const;
export const POLA_PARSOWANIA = { operandy: 'operands', nieznane: 'unknown' } as const;

export type OpcjePodpolecenia = ZPolskimi<CommandOptions, typeof KLUCZE_POLECENIA>;
export type OpcjePodprogramu = ZPolskimi<ExecutableCommandOptions, typeof KLUCZE_POLECENIA>;
/** @tłumaczy ErrorOptions */
export type OpcjeBłędu = ZPolskimi<ErrorOptions, typeof KLUCZE_BŁĘDU>;
/** @tłumaczy OutputConfiguration */
export type KonfiguracjaWyjścia = ZPolskimi<OutputConfiguration, typeof KLUCZE_WYJŚCIA>;
/** @tłumaczy ParseOptions */
export type OpcjeParsowania = ParseOptions | { źródło: ParseOptions['from'] };
/** @tłumaczy HelpContext */
export type KontekstPomocy = HelpContext | { błąd: boolean };

declare module 'commander' {
  interface Help {
    szerokośćPomocy: this['helpWidth'];
    minimalnaSzerokośćZawijania: this['minWidthToWrap'];
    sortujPodpolecenia: this['sortSubcommands'];
    sortujOpcje: this['sortOptions'];
    pokażOpcjeGlobalne: this['showGlobalOptions'];
    przygotujKontekst: this['prepareContext'];
    terminPodpolecenia: this['subcommandTerm'];
    opisPodpolecenia: this['subcommandDescription'];
    terminOpcji: this['optionTerm'];
    opisOpcji: this['optionDescription'];
    terminArgumentu: this['argumentTerm'];
    opisArgumentu: this['argumentDescription'];
    użyciePolecenia: this['commandUsage'];
    opisPolecenia: this['commandDescription'];
    widocznePolecenia: this['visibleCommands'];
    widoczneOpcje: this['visibleOptions'];
    widoczneOpcjeGlobalne: this['visibleGlobalOptions'];
    widoczneArgumenty: this['visibleArguments'];
    długośćNajdłuższegoPodpolecenia: this['longestSubcommandTermLength'];
    długośćNajdłuższejOpcji: this['longestOptionTermLength'];
    długośćNajdłuższejOpcjiGlobalnej: this['longestGlobalOptionTermLength'];
    długośćNajdłuższegoArgumentu: this['longestArgumentTermLength'];
    szerokośćWyświetlania: this['displayWidth'];
    stylTytułu: this['styleTitle'];
    stylUżycia: this['styleUsage'];
    stylTekstuPolecenia: this['styleCommandText'];
    stylOpisuPolecenia: this['styleCommandDescription'];
    stylOpisuOpcji: this['styleOptionDescription'];
    stylOpisuPodpolecenia: this['styleSubcommandDescription'];
    stylOpisuArgumentu: this['styleArgumentDescription'];
    stylTekstuOpisu: this['styleDescriptionText'];
    stylTerminuOpcji: this['styleOptionTerm'];
    stylTerminuPodpolecenia: this['styleSubcommandTerm'];
    stylTerminuArgumentu: this['styleArgumentTerm'];
    stylTekstuOpcji: this['styleOptionText'];
    stylTekstuPodpolecenia: this['styleSubcommandText'];
    stylTekstuArgumentu: this['styleArgumentText'];
    szerokośćDopełnienia: this['padWidth'];
    zawińTekst: this['boxWrap'];
    czySformatowany: this['preformatted'];
    formatujPozycję: this['formatItem'];
    formatujListęPozycji: this['formatItemList'];
    grupujPozycje: this['groupItems'];
    formatujPomoc: this['formatHelp'];
  }
  interface CommanderError {
    kod: this['code'];
    kodWyjścia: this['exitCode'];
    komunikat: this['message'];
    zagnieżdżonyBłąd: this['nestedError'];
  }
}

spolszcz(Help.prototype, POMOC);
spolszcz(CommanderError.prototype, POLA_BŁĘDU);

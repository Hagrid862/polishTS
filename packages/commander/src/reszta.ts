/** Pozostałe eksporty commandera. */
export {
  Command as PolecenieCommandera,
  Option as OpcjaCommandera,
  Argument as ArgumentCommandera,
  Help as PomocCommandera,
  InvalidOptionArgumentError as NieprawidłowaWartośćOpcji,
  createCommand as utwórzPolecenieCommandera,
  createOption as utwórzOpcjęCommandera,
  createArgument as utwórzArgumentCommandera,
} from 'commander';

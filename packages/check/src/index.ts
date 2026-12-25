export { createProject, PltsProject } from './project.js';
export type { Completion, CompletionResult, Hover, Location, PltsDiagnostic, ProjectOptions } from './project.js';
export { formatDiagnostic } from './frame.js';
export { watch } from './watch.js';
export { POLISH_KEYWORDS } from './keywords.js';
export { Mapping, offsetToPosition, positionToOffset } from './mapping.js';
export { translateText, type Translation, type TranslationFailure } from './translate.js';
export { ustawJęzykDiagnostyki } from './language.js';

// Polskie nazwy publicznego API. Angielskie zostają, bo używa ich rozszerzenie i inne narzędzia.
export { createProject as utwórzProjekt, PltsProject as ProjektPlts } from './project.js';
export type {
  Completion as Podpowiedź,
  CompletionResult as ListaPodpowiedzi,
  Hover as Dymek,
  Location as Położenie,
  PltsDiagnostic as DiagnostykaPlts,
  ProjectOptions as OpcjeProjektu,
} from './project.js';
export { formatDiagnostic as sformatujDiagnostykę } from './frame.js';
export { watch as obserwuj } from './watch.js';
export { POLISH_KEYWORDS as POLSKIE_SŁOWA_KLUCZOWE } from './keywords.js';
export { Mapping as Mapowanie, offsetToPosition as pozycjaZPrzesunięcia, positionToOffset as przesunięcieZPozycji } from './mapping.js';
export { translateText as przetłumaczTekst, type Translation as Tłumaczenie, type TranslationFailure as NieudaneTłumaczenie } from './translate.js';

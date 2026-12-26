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
import type {
  AnyProjectOptions,
  PolishCompletion,
  PolishCompletionResult,
  PolishDiagnostic,
  PolishHover,
  PolishLocation,
} from './project.js';
// @tłumaczy Completion CompletionResult Hover Location PltsDiagnostic ProjectOptions
export type Podpowiedź = PolishCompletion;
export type ListaPodpowiedzi = PolishCompletionResult;
export type Dymek = PolishHover;
export type Położenie = PolishLocation;
export type DiagnostykaPlts = PolishDiagnostic;
export type OpcjeProjektu = AnyProjectOptions;
export { formatDiagnostic as sformatujDiagnostykę } from './frame.js';
export { watch as obserwuj } from './watch.js';
export { POLISH_KEYWORDS as POLSKIE_SŁOWA_KLUCZOWE } from './keywords.js';
export { Mapping as Mapowanie, offsetToPosition as pozycjaZPrzesunięcia, positionToOffset as przesunięcieZPozycji } from './mapping.js';
export { translateText as przetłumaczTekst } from './translate.js';
import type { PolishTranslation, PolishTranslationFailure } from './translate.js';
// @tłumaczy Translation TranslationFailure
export type Tłumaczenie = PolishTranslation;
export type NieudaneTłumaczenie = PolishTranslationFailure;

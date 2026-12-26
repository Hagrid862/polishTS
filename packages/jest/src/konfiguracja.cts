/**
 * Plik konfiguracji Jest po polsku (CommonJS, więc działa w `jest.config.cjs`):
 *
 * ```js
 * const { zdefiniujKonfigurację } = require('@polishts/jest/konfiguracja');
 * module.exports = zdefiniujKonfigurację({ zestawUstawień: '@polishts/jest', czyśćAtrapy: true });
 * ```
 *
 * Przekładane są też `fikcyjneTimery`, `progiPokrycia` i `projekty`. Angielskie klucze działają dalej.
 */
import type { Config } from 'jest';

export const OPCJE_PLIKU_KONFIGURACJI = {
  automatyczneAtrapy: 'automock',
  przerwijPo: 'bail',
  pamięćPodręczna: 'cache',
  katalogPamięciPodręcznej: 'cacheDirectory',
  czyśćAtrapy: 'clearMocks',
  zmienionePlikiZPrzodkiem: 'changedFilesWithAncestor',
  zmienioneOd: 'changedSince',
  zbierajPokrycie: 'collectCoverage',
  zbierajPokrycieZ: 'collectCoverageFrom',
  tylkoZbierzTesty: 'collectTests',
  katalogPokrycia: 'coverageDirectory',
  wzorcePomijanychWPokryciu: 'coveragePathIgnorePatterns',
  dostawcaPokrycia: 'coverageProvider',
  raporteryPokrycia: 'coverageReporters',
  progiPokrycia: 'coverageThreshold',
  wydobywanieZależności: 'dependencyExtractor',
  wykrywajWycieki: 'detectLeaks',
  wykrywajOtwarteUchwyty: 'detectOpenHandles',
  nazwaWyświetlana: 'displayName',
  rozwiń: 'expand',
  rozszerzeniaJakoEsm: 'extensionsToTreatAsEsm',
  fikcyjneTimery: 'fakeTimers',
  filtr: 'filter',
  znajdźPowiązaneTesty: 'findRelatedTests',
  wymuśDopasowaniePokrycia: 'forceCoverageMatch',
  wymuśZakończenie: 'forceExit',
  globalne: 'globals',
  przygotowanieGlobalne: 'globalSetup',
  sprzątanieGlobalne: 'globalTeardown',
  wstrzykujGlobalne: 'injectGlobals',
  raportery: 'reporters',
  wypisujZużyciePamięci: 'logHeapUsage',
  ostatniCommit: 'lastCommit',
  wypiszTesty: 'listTests',
  maksymalnaRównoległość: 'maxConcurrency',
  maksimumProcesów: 'maxWorkers',
  katalogiModułów: 'moduleDirectories',
  rozszerzeniaModułów: 'moduleFileExtensions',
  mapowanieNazwModułów: 'moduleNameMapper',
  wzorcePomijanychModułów: 'modulePathIgnorePatterns',
  ścieżkiModułów: 'modulePaths',
  bezŚladuStosu: 'noStackTrace',
  powiadamiaj: 'notify',
  trybPowiadomień: 'notifyMode',
  tylkoZmienione: 'onlyChanged',
  tylkoNieudane: 'onlyFailures',
  limitCzasuUchwytów: 'openHandlesTimeout',
  plikWyjściowy: 'outputFile',
  zaliczBezTestów: 'passWithNoTests',
  zestawUstawień: 'preset',
  ścieżkaPrettiera: 'prettierPath',
  projekty: 'projects',
  potasuj: 'randomize',
  nazwaRepl: 'replname',
  zresetujAtrapy: 'resetMocks',
  zresetujModuły: 'resetModules',
  rozwiązywaczModułów: 'resolver',
  przywracajAtrapy: 'restoreMocks',
  katalogGłówny: 'rootDir',
  katalogiŹródłowe: 'roots',
  wykonawca: 'runner',
  uruchamiajPoŚcieżkach: 'runTestsByPath',
  środowiskoWykonawcze: 'runtime',
  globalneWPiaskownicy: 'sandboxInjectedGlobals',
  plikiPrzygotowujące: 'setupFiles',
  plikiPrzygotowującePoŚrodowisku: 'setupFilesAfterEnv',
  pokażZiarno: 'showSeed',
  cicho: 'silent',
  pomińFiltr: 'skipFilter',
  pomińRozwiązywanieNode: 'skipNodeResolution',
  progWolnegoTestu: 'slowTestThreshold',
  ścieżkaMigawki: 'snapshotResolver',
  serializatoryMigawek: 'snapshotSerializers',
  formatMigawek: 'snapshotFormat',
  błądPrzyPrzestarzałych: 'errorOnDeprecated',
  środowisko: 'testEnvironment',
  opcjeŚrodowiska: 'testEnvironmentOptions',
  kodWyjściaPorażki: 'testFailureExitCode',
  położenieTestówWWynikach: 'testLocationInResults',
  wzorceTestów: 'testMatch',
  wzorzecNazwyTestu: 'testNamePattern',
  wzorcePomijanychTestów: 'testPathIgnorePatterns',
  wyrażenieTestów: 'testRegex',
  przetwarzanieWyników: 'testResultsProcessor',
  wykonawcaTestów: 'testRunner',
  układanieKolejności: 'testSequencer',
  limitCzasuTestu: 'testTimeout',
  przekształcenia: 'transform',
  wzorceBezPrzekształcania: 'transformIgnorePatterns',
  wzorcePomijanychWObserwacji: 'watchPathIgnorePatterns',
  wzorceModułówBezAtrap: 'unmockedModulePathPatterns',
  aktualizujMigawki: 'updateSnapshot',
  użyjStderr: 'useStderr',
  szczegółowo: 'verbose',
  czekajNaNieobsłużoneOdrzucenia: 'waitForUnhandledRejections',
  obserwuj: 'watch',
  obserwujWszystko: 'watchAll',
  wtyczkiObserwacji: 'watchPlugins',
  limitPamięciBezczynnegoProcesu: 'workerIdleMemoryLimit',
  wątkiRobocze: 'workerThreads',
  limitCzasuZamykaniaProcesu: 'workerGracefulExitTimeout',
} as const;

export const OPCJE_FIKCYJNYCH_TIMERÓW = {
  włączGlobalnie: 'enableGlobally',
  staraImplementacja: 'legacyFakeTimers',
  nieUdawaj: 'doNotFake',
  teraz: 'now',
  przesuwajCzas: 'advanceTimers',
  limitTimerów: 'timerLimit',
} as const;

export const OPCJE_PROGÓW = {
  wiersze: 'lines',
  funkcje: 'functions',
  gałęzie: 'branches',
  instrukcje: 'statements',
} as const;

type Obiekt = Record<string, unknown>;
const zwykły = (w: unknown): w is Obiekt => !!w && typeof w === 'object' && (Object.getPrototypeOf(w) === Object.prototype || Object.getPrototypeOf(w) === null);

/** Kopia z angielskimi kluczami; jawny angielski klucz ma pierwszeństwo. */
function przełóż(wartość: unknown, tabela: Readonly<Record<string, string>>): unknown {
  if (!zwykły(wartość)) return wartość;
  const kopia: Obiekt = { ...wartość };
  for (const [polska, angielska] of Object.entries(tabela)) {
    if (!Object.hasOwn(kopia, polska)) continue;
    if (kopia[angielska] === undefined) kopia[angielska] = kopia[polska];
    delete kopia[polska];
  }
  return kopia;
}

function poAngielsku(konfiguracja: unknown): unknown {
  const kopia = przełóż(konfiguracja, OPCJE_PLIKU_KONFIGURACJI);
  if (!zwykły(kopia)) return kopia;
  if (kopia.fakeTimers !== undefined) kopia.fakeTimers = przełóż(kopia.fakeTimers, OPCJE_FIKCYJNYCH_TIMERÓW);
  const progi = przełóż(kopia.coverageThreshold, { ogółem: 'global' });
  if (zwykły(progi)) kopia.coverageThreshold = Object.fromEntries(Object.entries(progi).map(([wzorzec, p]) => [wzorzec, przełóż(p, OPCJE_PROGÓW)]));
  if (Array.isArray(kopia.projects)) kopia.projects = kopia.projects.map(poAngielsku);
  return kopia;
}

/** Dodatkowe, opcjonalne polskie klucze obok angielskich. */
type ZPolskimi<T, M extends Record<string, string>> = T & { [P in keyof M as M[P] extends keyof T ? P : never]?: T[M[P] & keyof T] };
/** Osobno dla starej i nowej implementacji timerów, bo mają inne pola. */
type FikcyjneTimery<C> = C extends unknown ? ZPolskimi<C, typeof OPCJE_FIKCYJNYCH_TIMERÓW> : never;
type Progi = ZPolskimi<NonNullable<NonNullable<Config['coverageThreshold']>['global']>, typeof OPCJE_PROGÓW>;

/** `Config` Jesta z polskimi kluczami. */
export type KonfiguracjaPoPolsku = Omit<
  ZPolskimi<Config, typeof OPCJE_PLIKU_KONFIGURACJI>,
  'fikcyjneTimery' | 'progiPokrycia' | 'projekty' | 'coverageThreshold' | 'projects'
> & {
  fikcyjneTimery?: FikcyjneTimery<NonNullable<Config['fakeTimers']>>;
  coverageThreshold?: { [wzorzec: string]: Progi };
  /** Klucze to wzorce ścieżek albo `ogółem` (`global`). */
  progiPokrycia?: { [wzorzec: string]: Progi };
  projects?: (string | KonfiguracjaPoPolsku)[];
  projekty?: (string | KonfiguracjaPoPolsku)[];
};

/** Konfiguracja z polskimi kluczami: obiekt albo funkcja (także asynchroniczna), jak w `jest.config`. */
export function zdefiniujKonfigurację(konfiguracja: () => KonfiguracjaPoPolsku | Promise<KonfiguracjaPoPolsku>): () => Promise<Config>;
export function zdefiniujKonfigurację(konfiguracja: KonfiguracjaPoPolsku): Config;
export function zdefiniujKonfigurację(konfiguracja: KonfiguracjaPoPolsku | (() => KonfiguracjaPoPolsku | Promise<KonfiguracjaPoPolsku>)): unknown {
  if (typeof konfiguracja === 'function') return async () => poAngielsku(await konfiguracja());
  return poAngielsku(konfiguracja);
}

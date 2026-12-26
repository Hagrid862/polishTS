/**
 * Plik konfiguracji Vitest po polsku:
 *
 * ```ts
 * import { zdefiniujKonfigurację } from '@polishts/vitest/konfiguracja';
 * export default zdefiniujKonfigurację({ testy: { czyśćAtrapy: true, limitCzasuTestu: 10_000 } });
 * ```
 *
 * Przekładane są `testy` i ich opcje, w tym `pokrycie`, `fikcyjneTimery`, `kolejność` i `projekty`.
 * Opcje samego Vite (`plugins`, `resolve`…) zostają po angielsku.
 */
import { przełóż, type Schemat, type ZPolskimi } from '@polishts/klucze';
import { defineConfig, type ConfigEnv, type ViteUserConfig } from 'vitest/config';
import type { CoverageIstanbulOptions, CoverageV8Options, InlineConfig } from 'vitest/node';
import { OPCJE_FIKCYJNEGO_CZASU, OPCJE_KOLEJNOŚCI, OPCJE_KONFIGURACJI } from './opcje.js';

// Osobno, żeby licznik nazw widział tabelę samych napisów.
const RESZTA_OPCJI_PLIKU = {
  nazwa: 'name',
  pomiary: 'benchmark',
  dołącz: 'include',
  wyklucz: 'exclude',
  dołączŹródła: 'includeSource',
  zależności: 'deps',
  serwer: 'server',
  katalog: 'dir',
  globalne: 'globals',
  środowisko: 'environment',
  opcjeŚrodowiska: 'environmentOptions',
  wzorceŚrodowisk: 'environmentMatchGlobs',
  izoluj: 'isolate',
  pula: 'pool',
  opcjePuli: 'poolOptions',
  maksimumProcesów: 'maxWorkers',
  minimumProcesów: 'minWorkers',
  równoległośćPlików: 'fileParallelism',
  wzorcePul: 'poolMatchGlobs',
  projekty: 'projects',
  obszarRoboczy: 'workspace',
  aktualizujMigawki: 'update',
  obserwuj: 'watch',
  katalogGłówny: 'root',
  raportery: 'reporters',
  plikWyjściowy: 'outputFile',
  limitCzasuSprzątania: 'teardownTimeout',
  cicho: 'silent',
  ukryjPominięteTesty: 'hideSkippedTests',
  plikiPrzygotowujące: 'setupFiles',
  przygotowanieGlobalne: 'globalSetup',
  wyzwalaczePełnegoUruchomienia: 'forceRerunTriggers',
  wzorceWyzwalaczy: 'watchTriggerPatterns',
  pokrycie: 'coverage',
  wzorzecNazwyTestu: 'testNamePattern',
  zresetujAtrapy: 'mockReset',
  cofajPodmianyGlobalnych: 'unstubGlobals',
  cofajPodmianyŚrodowiska: 'unstubEnvs',
  interfejs: 'ui',
  przeglądarka: 'browser',
  otwórz: 'open',
  adresInterfejsu: 'uiBase',
  trybPrzekształcaniaTestów: 'testTransformMode',
  formatMigawek: 'snapshotFormat',
  różnice: 'diff',
  serializatoryMigawek: 'snapshotSerializers',
  ścieżkaMigawki: 'resolveSnapshotPath',
  środowiskoMigawek: 'snapshotEnvironment',
  zaliczBezTestów: 'passWithNoTests',
  wypisujZużyciePamięci: 'logHeapUsage',
  zmienneŚrodowiskowe: 'env',
  przyLoguKonsoli: 'onConsoleLog',
  przyŚladzieStosu: 'onStackTrace',
  pamięćPodręczna: 'cache',
  niebezpiecznieIgnorujNieobsłużoneBłędy: 'dangerouslyIgnoreUnhandledErrors',
  sprawdzanieTypów: 'typecheck',
  progWolnegoTestu: 'slowTestThreshold',
  wykonawca: 'runner',
  inspekcja: 'inspect',
  inspekcjaZPrzerwą: 'inspectBrk',
  inspektor: 'inspector',
  udostępnij: 'provide',
  sprawdź: 'expect',
  konfiguracjaChai: 'chaiConfig',
  przerwijPo: 'bail',
  ponawiaj: 'retry',
  rozwińRóżniceMigawek: 'expandSnapshotDiff',
  nieprzechwytujKonsoli: 'disableConsoleIntercept',
  dołączPołożenieZadań: 'includeTaskLocation',
  katalogZałączników: 'attachmentsDir',
} as const;

export const OPCJE_PLIKU_TESTÓW = { ...OPCJE_KONFIGURACJI, ...RESZTA_OPCJI_PLIKU } as const;

export const OPCJE_POKRYCIA = {
  dostawca: 'provider',
  włączone: 'enabled',
  dołącz: 'include',
  wyklucz: 'exclude',
  rozszerzenia: 'extension',
  wszystkie: 'all',
  wyczyść: 'clean',
  wyczyśćPrzyPonownymUruchomieniu: 'cleanOnRerun',
  katalogRaportów: 'reportsDirectory',
  raportery: 'reporter',
  raportujPrzyPorażce: 'reportOnFailure',
  progi: 'thresholds',
} as const;

export const OPCJE_PROGÓW = {
  wiersze: 'lines',
  funkcje: 'functions',
  gałęzie: 'branches',
  instrukcje: 'statements',
  naPlik: 'perFile',
  aktualizujSamoczynnie: 'autoUpdate',
} as const;

const TESTY: Schemat = {
  klucze: OPCJE_PLIKU_TESTÓW,
  wewnątrz: {
    fakeTimers: { klucze: OPCJE_FIKCYJNEGO_CZASU },
    sequence: { klucze: OPCJE_KOLEJNOŚCI },
    coverage: { klucze: OPCJE_POKRYCIA, wewnątrz: { thresholds: { klucze: OPCJE_PROGÓW } } },
  },
};
const PLIK: Schemat = { klucze: { testy: 'test' }, wewnątrz: { test: TESTY } };
// `projects` to lista konfiguracji tego samego kształtu co cały plik (albo wzorce ścieżek).
(TESTY.wewnątrz as Record<string, Schemat>).projects = PLIK;

// Jeden obiekt zamiast unii po `provider`: polski `dostawca` nie rozróżniałby jej członów.
type Pokrycie = CoverageV8Options & CoverageIstanbulOptions & { provider?: 'v8' | 'istanbul' | 'custom'; customProviderModule?: string };
type Progi = NonNullable<Pokrycie['thresholds']>;
type PokryciePoPolsku = ZPolskimi<Pokrycie, typeof OPCJE_POKRYCIA> & { progi?: ZPolskimi<Progi, typeof OPCJE_PROGÓW> };

/** Opcje `test` z polskimi kluczami; angielskie działają dalej. */
export type OpcjeTestówPoPolsku = Omit<ZPolskimi<InlineConfig, typeof OPCJE_PLIKU_TESTÓW>, 'pokrycie' | 'fikcyjneTimery' | 'kolejność' | 'projekty'> & {
  pokrycie?: PokryciePoPolsku;
  fikcyjneTimery?: ZPolskimi<NonNullable<InlineConfig['fakeTimers']>, typeof OPCJE_FIKCYJNEGO_CZASU>;
  kolejność?: ZPolskimi<NonNullable<InlineConfig['sequence']>, typeof OPCJE_KOLEJNOŚCI>;
  projekty?: (string | KonfiguracjaPoPolsku)[];
};

export type KonfiguracjaPoPolsku = ViteUserConfig & { testy?: OpcjeTestówPoPolsku };

type Wytwórnia = (środowisko: ConfigEnv) => KonfiguracjaPoPolsku | Promise<KonfiguracjaPoPolsku>;

const poAngielsku = (konfiguracja: KonfiguracjaPoPolsku): ViteUserConfig => przełóż(konfiguracja, PLIK) as ViteUserConfig;

/** `defineConfig` z polskimi kluczami: obiekt, obietnica albo funkcja środowiska. */
export function zdefiniujKonfigurację(konfiguracja: Wytwórnia): (środowisko: ConfigEnv) => Promise<ViteUserConfig>;
export function zdefiniujKonfigurację(konfiguracja: Promise<KonfiguracjaPoPolsku>): Promise<ViteUserConfig>;
export function zdefiniujKonfigurację(konfiguracja: KonfiguracjaPoPolsku): ViteUserConfig;
export function zdefiniujKonfigurację(konfiguracja: KonfiguracjaPoPolsku | Promise<KonfiguracjaPoPolsku> | Wytwórnia): unknown {
  if (typeof konfiguracja === 'function') return defineConfig(async (środowisko) => poAngielsku(await konfiguracja(środowisko)));
  if (konfiguracja instanceof Promise) return defineConfig(konfiguracja.then(poAngielsku));
  return defineConfig(poAngielsku(konfiguracja));
}

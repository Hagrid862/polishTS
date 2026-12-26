/**
 * Polskie klucze opcji i pola wyników API kompilatora. Angielskie nazwy zostają, bo czytają je
 * wtyczki i edytor; polskie pola wyników są niewyliczalne, więc nie zmieniają ich JSON-u.
 */
export const OPCJE_TŁUMACZENIA = { nazwaPliku: 'filename' } as const;
export const OPCJE_BŁĘDU = { rodzaj: 'kind', położenie: 'location', przyczyna: 'cause' } as const;
export const POLA_POŁOŻENIA = { wiersz: 'line', kolumna: 'column' } as const;
export const POLA_WYNIKU = { kod: 'code', mapa: 'map' } as const;
export const POLA_MAPY = { wersja: 'version', źródła: 'sources', treśćŹródeł: 'sourcesContent', nazwy: 'names', mapowania: 'mappings' } as const;
export const KLUCZE_KONFIGURACJI = { dołącz: 'include', wyklucz: 'exclude', katalogWyjściowy: 'outDir' } as const;
export const POLA_PROJEKTU = { plikiŹródłowe: 'sourceFiles', skopiowanePliki: 'copiedFiles', katalogWyjściowy: 'outputDirectory' } as const;

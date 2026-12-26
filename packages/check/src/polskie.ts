/**
 * Polskie klucze opcji i pola wyników. Angielskie nazwy zostają, bo czyta je rozszerzenie VS Code;
 * polskie pola wyników są niewyliczalne.
 */
export const OPCJE_PROJEKTU = { język: 'locale', projekt: 'project', pliki: 'files' } as const;
export const OPCJE_FORMATU = { katalogRoboczy: 'cwd', tekst: 'text', kolor: 'color' } as const;
export const POLA_POŁOŻENIA = {
  plik: 'file',
  początek: 'start',
  długość: 'length',
  wiersz: 'line',
  kolumna: 'column',
  wierszKońca: 'endLine',
  kolumnaKońca: 'endColumn',
} as const;
export const POLA_POZYCJI = { wiersz: 'line', kolumna: 'column' } as const;
export const POLA_ZAKRESU = { początek: 'start', długość: 'length' } as const;
export const POLA_DIAGNOSTYKI = { komunikat: 'message', kod: 'code', kategoria: 'category', położenie: 'location' } as const;
export const POLA_DYMKA = { tekst: 'text', dokumentacja: 'documentation', położenie: 'location' } as const;
export const POLA_PODPOWIEDZI = {
  etykieta: 'label',
  rodzaj: 'kind',
  szczegół: 'detail',
  tekstSortowania: 'sortText',
  wstawianyTekst: 'insertText',
} as const;
export const POLA_LISTY = { początek: 'start', długość: 'length', elementy: 'items' } as const;
export const POLA_TŁUMACZENIA = { kod: 'code', mapowanie: 'mapping', niepowodzenie: 'failure' } as const;
export const POLA_NIEPOWODZENIA = { komunikat: 'message', przesunięcie: 'offset' } as const;
export const POLA_PARY = {
  wygenerowane: 'generated',
  długośćWygenerowanego: 'generatedLength',
  źródło: 'source',
  długośćŹródła: 'sourceLength',
} as const;
export const POLA_MAPY = { wersja: 'version', źródła: 'sources', treśćŹródeł: 'sourcesContent', nazwy: 'names', mapowania: 'mappings' } as const;
export const POLA_SŁOWA = { polski: 'polish' } as const;

/** Polskie klucze opcji funkcji tabel i kolumn, wspólne dla dialektów. */
import { zKluczami } from '@polishts/klucze';

export const OPCJE = {
  tryb: 'mode',
  długość: 'length',
  wyliczenie: 'enum',
  precyzja: 'precision',
  skala: 'scale',
  zeStrefą: 'withTimezone',
  pola: 'fields',
  wymiary: 'dimensions',
  typ: 'type',
  bezZnaku: 'unsigned',
  ułamkiSekund: 'fsp',
  nazwa: 'name',
  kolumny: 'columns',
  kolumnyObce: 'foreignColumns',
  typDanych: 'dataType',
  doSterownika: 'toDriver',
  zeSterownika: 'fromDriver',
  zacznijOd: 'startWith',
  przyrost: 'increment',
  minimum: 'minValue',
  maksimum: 'maxValue',
  cykl: 'cycle',
  pamięć: 'cache',
  jako: 'as',
  dla: 'for',
  do: 'to',
  używając: 'using',
  zeSprawdzeniem: 'withCheck',
  utwórzBazy: 'createDb',
  utwórzRole: 'createRole',
  dziedziczy: 'inherit',
} as const;

/** Ta sama funkcja, która przyjmuje też polskie klucze opcji. Typ z polskimi kluczami podaje wywołujący. */
export const zOpcjami = (funkcja: (...argumenty: any[]) => unknown): any => zKluczami(funkcja, { argumenty: [OPCJE, OPCJE] });

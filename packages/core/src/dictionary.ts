export const DICTIONARY: Record<string, string> = {
  // Zmienne
  stała: 'const',
  zmienna: 'let',
  var: 'var',

  // Typy proste
  liczba: 'number',
  ciąg: 'string',
  łańcuch: 'string',
  logiczna: 'boolean',
  dowolny: 'any',
  nieznany: 'unknown',
  nic: 'void',
  nigdy: 'never',
  obiekt: 'object',
  symbol: 'symbol',
  duża_liczba: 'bigint',

  // Wartości
  pustka: 'null',
  prawda: 'true',
  fałsz: 'false',
  nieokreślony: 'undefined',

  // Operatory
  i: '&&',
  lub: '||',
  nie: '!',
  równa: '===',
  różne: '!==',
  mniejsze: '<',
  większe: '>',
  mniejsze_równe: '<=',
  większe_równe: '>=',
  przypisz: '=',
  plus_równa: '+=',
  minus_równa: '-=',
  razy_równa: '*=',
  podziel_równo: '/=',
  modulo_równa: '%=',
  pytajnik_kropka: '?.',
  podwójne_pytajnik: '??',

  // Sterowanie przepływem
  przełącz: 'switch',
  jeżeli: 'if',
  inaczej: 'else',
  dla: 'for',
  dopóki: 'while',
  zrób: 'do',
  przerwij: 'break',
  kontynuuj: 'continue',
  zwróć: 'return',
  przypadku: 'case',
  domyślny: 'default',

  // Obiekty
  nowy: 'new',
  nowa: 'new',
  usuń: 'delete',

  // Funkcje
  funkcja: 'function',
  asynchroniczna: 'async',
  oczekuj: 'await',

  // Programowanie obiektowe
  klasa: 'class',
  rozszerza: 'extends',
  konstruktor: 'constructor',
  modyfikator: 'readonly',
  publiczny: 'public',
  publiczne: 'public',
  prywatny: 'private',
  prywatne: 'private',
  chroniony: 'protected',
  chronione: 'protected',
  statyczny: 'static',
  abstrakcyjna: 'abstract',
  ten: 'this',
  rodzaj: 'typeof',
  instancja: 'instanceof',

  // Typy
  interfejs: 'interface',
  typ: 'type',
  enumeracja: 'enum',
  wyliczenie: 'enum',
  importuj: 'import',
  eksportuj: 'export',
  domyślny_eksport: 'export default',
  jako: 'as',
  z: 'from',
  narzędzie: 'keyof',
  klucze: 'keyof',
  spełnia: 'satisfies',
  tylko_czytelny: 'readonly',

  // Obsługa wyjątków
  spróbuj: 'try',
  złap: 'catch',
  na_koniec: 'finally',
  rzuć: 'throw',

  // Generyki
  implementuj: 'implements',

  // Klasy
  nadklasa: 'super',
  nadpisuje: 'override',
  akcesor: 'accessor',
  pobieracz: 'get',
  ustawiacz: 'set',
  cel: 'target', // tylko w `nowy.cel`

  // Pętle, generatory i instrukcje
  w: 'in',
  spośród: 'of',
  wydaj: 'yield',
  używając: 'using',
  debuguj: 'debugger',
  wraz_z: 'with',
  zmienna_funkcyjna: 'var',

  // Moduły i deklaracje
  zadeklaruj: 'declare',
  przestrzeń_nazw: 'namespace',
  moduł: 'module',
  globalny: 'global',
  wymagaj: 'require',
  z_asercją: 'assert',
  odroczony: 'defer',

  // Typy
  jest: 'is',
  wywnioskuj: 'infer',
  zapewnia: 'asserts',
  unikalny: 'unique',
  wyjściowy: 'out',
  wbudowany: 'intrinsic',
};

/**
 * Wbudowane typy generyczne. Są tłumaczone tylko tam, gdzie oczekiwany jest typ,
 * tylko przed argumentami typu (`Rekord<...>`) i tylko wtedy, gdy plik sam
 * nie deklaruje ani nie importuje tej nazwy.
 */
export const TYPE_NAMES: Record<string, string> = {
  Częściowy: 'Partial',
  Wymagany: 'Required',
  TylkoDoOdczytu: 'Readonly',
  Wybrane: 'Pick',
  Pomiń: 'Omit',
  Rekord: 'Record',
  Wyklucz: 'Exclude',
  Wyodrębnij: 'Extract',
  NiePusty: 'NonNullable',
  TypZwracany: 'ReturnType',
  Parametry: 'Parameters',
  ParametryKonstruktora: 'ConstructorParameters',
  TypInstancji: 'InstanceType',
  TypParametruTen: 'ThisParameterType',
  BezParametruTen: 'OmitThisParameter',
  TypTen: 'ThisType',
  WielkimiLiterami: 'Uppercase',
  MałymiLiterami: 'Lowercase',
  ZWielkiejLitery: 'Capitalize',
  ZMałejLitery: 'Uncapitalize',
  Oczekiwany: 'Awaited',
  BezWnioskowania: 'NoInfer',
  Obietnica: 'Promise',
  Tablica: 'Array',
  TablicaTylkoDoOdczytu: 'ReadonlyArray',
};

/** Wszystkie polskie formy, które translator potrafi zamienić. */
export const TRANSLATIONS: Record<string, string> = { ...DICTIONARY, ...TYPE_NAMES };

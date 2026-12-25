export const DICTIONARY: Record<string, string> = {
  // Variables
  stała: 'const',
  zmienna: 'let',
  var: 'var',

  // Primitives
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

  // Values
  pustka: 'null',
  prawda: 'true',
  fałsz: 'false',
  nieokreślony: 'undefined',

  // Operators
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

  // Control flow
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

  // Objects
  nowy: 'new',
  nowa: 'new',
  usuń: 'delete',

  // Functions
  funkcja: 'function',
  asynchroniczna: 'async',
  oczekuj: 'await',

  // OOP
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

  // Types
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

  // Exception handling
  spróbuj: 'try',
  złap: 'catch',
  na_koniec: 'finally',
  rzuć: 'throw',

  // Generics
  implementuj: 'implements',

  // Classes
  nadklasa: 'super',
  nadpisuje: 'override',
  akcesor: 'accessor',
  pobieracz: 'get',
  ustawiacz: 'set',
  cel: 'target', // only in `nowy.cel`

  // Loops, generators and statements
  w: 'in',
  spośród: 'of',
  wydaj: 'yield',
  używając: 'using',
  debuguj: 'debugger',
  wraz_z: 'with',
  zmienna_funkcyjna: 'var',

  // Modules and declarations
  zadeklaruj: 'declare',
  przestrzeń_nazw: 'namespace',
  moduł: 'module',
  globalny: 'global',
  wymagaj: 'require',
  z_asercją: 'assert',
  odroczony: 'defer',

  // Types
  jest: 'is',
  wywnioskuj: 'infer',
  zapewnia: 'asserts',
  unikalny: 'unique',
  wyjściowy: 'out',
  wbudowany: 'intrinsic',
};

/**
 * Built-in generic types. They are translated only where a type is expected,
 * only when type arguments follow (`Rekord<...>`) and only when the file does
 * not declare or import that name itself.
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

/** Every Polish spelling the translator can replace. */
export const TRANSLATIONS: Record<string, string> = { ...DICTIONARY, ...TYPE_NAMES };

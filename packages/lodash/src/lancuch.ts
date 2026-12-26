/**
 * Polskie nazwy metod łańcucha (`łańcuchWywołań(x).filtruj(f).wartość()` i `_(x).odwzoruj(f)`).
 * Nazwy stoją na `prototype` opakowania lodasha jako gettery czytające angielską metodę, więc ten moduł
 * nie dociąga żadnej funkcji lodasha: metody pojawiają się tak jak angielskie, razem z `lodash-es`.
 */
import { spolszcz, przełóż } from '@polishts/klucze';
import { chain, type DebouncedFunc } from 'lodash-es';
import { KLUCZE_ODBICIA, KLUCZE_DŁAWIENIA, KLUCZE_SKRACANIA, KLUCZE_SZABLONU, KLUCZE_USTAWIEŃ_SZABLONÓW, POLA_ODROCZONEJ, type OpcjeOdbicia, type OpcjeDławienia, type OpcjeSkracania, type OpcjeSzablonu, type PolaOdroczonej } from './opcje.js';

export const METODY_ŁAŃCUCHA = {
  podzielNaPorcje: 'chunk', bezPustych: 'compact', sklej: 'concat', różnica: 'difference',
  różnicaWedług: 'differenceBy', różnicaZ: 'differenceWith', pomińPierwsze: 'drop', pomińOstatnie: 'dropRight',
  pomińDopóki: 'dropWhile', weźDopóki: 'takeWhile', weź: 'take', weźOstatnie: 'takeRight',
  pierwszy: 'head', ostatni: 'last', bezOstatniego: 'initial', bezPierwszego: 'tail',
  element: 'nth', spłaszcz: 'flatten', spłaszczGłęboko: 'flattenDeep', spłaszczDoPoziomu: 'flattenDepth',
  zPar: 'fromPairs', indeks: 'indexOf', ostatniIndeks: 'lastIndexOf', znajdźIndeks: 'findIndex',
  znajdźOstatniIndeks: 'findLastIndex', częśćWspólna: 'intersection', częśćWspólnaWedług: 'intersectionBy', sumaZbiorów: 'union',
  sumaZbiorówWedług: 'unionBy', różnicaSymetryczna: 'xor', połącz: 'join', wytnijWartości: 'pull',
  bez: 'without', wytnij: 'remove', odwróć: 'reverse', wycinek: 'slice',
  bezPowtórzeń: 'uniq', bezPowtórzeńWedług: 'uniqBy', bezPowtórzeńZ: 'uniqWith', bezPowtórzeńZPosortowanej: 'sortedUniq',
  miejsceWstawienia: 'sortedIndex', spleć: 'zip', rozpleć: 'unzip', obiektZList: 'zipObject',
  splećPrzez: 'zipWith', dlaKażdego: 'forEach', odwzoruj: 'map', odwzorujISpłaszcz: 'flatMap',
  filtruj: 'filter', odrzuć: 'reject', rozdziel: 'partition', zredukuj: 'reduce',
  zredukujOdKońca: 'reduceRight', znajdź: 'find', znajdźOstatni: 'findLast', zawiera: 'includes',
  każdy: 'every', którykolwiek: 'some', grupujWedług: 'groupBy', indeksujWedług: 'keyBy',
  policzWedług: 'countBy', posortujWedług: 'sortBy', uporządkuj: 'orderBy', potasuj: 'shuffle',
  wylosujElement: 'sample', wylosujElementy: 'sampleSize', rozmiar: 'size', pobierz: 'get',
  ustaw: 'set', ma: 'has', skasujPole: 'unset', popraw: 'update',
  wybierz: 'pick', wybierzGdy: 'pickBy', pomiń: 'omit', pomińGdy: 'omitBy',
  kluczeObiektu: 'keys', wartości: 'values', paryObiektu: 'entries', naPary: 'toPairs',
  odwróćObiekt: 'invert', odwzorujKlucze: 'mapKeys', odwzorujWartości: 'mapValues', znajdźKlucz: 'findKey',
  dlaKażdegoPola: 'forOwn', przypiszPola: 'assign', scal: 'merge', scalPrzez: 'mergeWith',
  uzupełnij: 'defaults', uzupełnijGłęboko: 'defaultsDeep', klonuj: 'clone', klonujGłęboko: 'cloneDeep',
  przekształć: 'transform', naCamelCase: 'camelCase', naKebabCase: 'kebabCase', naSnakeCase: 'snakeCase',
  naNagłówkowe: 'startCase', naMałeSłowa: 'lowerCase', naWielkieSłowa: 'upperCase', małymiLiterami: 'toLower',
  wielkimiLiterami: 'toUpper', zWielkiejLitery: 'capitalize', pierwszaMała: 'lowerFirst', pierwszaWielka: 'upperFirst',
  przytnij: 'trim', przytnijPoczątek: 'trimStart', przytnijKoniec: 'trimEnd', dopełnij: 'pad',
  dopełnijZPrzodu: 'padStart', dopełnijZTyłu: 'padEnd', powtórz: 'repeat', zastąp: 'replace',
  rozdzielNapis: 'split', zaczynaSięOd: 'startsWith', kończySięNa: 'endsWith', skróć: 'truncate',
  słowa: 'words', bezOgonków: 'deburr', zakodujHtml: 'escape', odkodujHtml: 'unescape',
  zakodujRegExp: 'escapeRegExp', szablon: 'template', odbij: 'debounce', dławij: 'throttle',
  zapamiętaj: 'memoize', raz: 'once', poWywołaniach: 'after', przedWywołaniami: 'before',
  opóźnij: 'delay', odłóż: 'defer', rozwiń: 'curry', częściowo: 'partial',
  potok: 'flow', potokOdKońca: 'flowRight', zaprzecz: 'negate', tożsamość: 'identity',
  nicNieRób: 'noop', stałaFunkcja: 'constant', wypróbuj: 'attempt', suma: 'sum',
  sumaWedług: 'sumBy', średnia: 'mean', średniaWedług: 'meanBy', minimum: 'min',
  minimumWedług: 'minBy', maksimum: 'max', maksimumWedług: 'maxBy', zaokrąglij: 'round',
  zaokrąglijWDół: 'floor', zaokrąglijWGórę: 'ceil', ogranicz: 'clamp', wZakresie: 'inRange',
  losowa: 'random', zakres: 'range', zakresOdKońca: 'rangeRight', powtórzRazy: 'times',
  czyPusty: 'isEmpty', czyRówne: 'isEqual', czyRównePrzez: 'isEqualWith', czyPasuje: 'isMatch',
  czyBrak: 'isNil', czyPustka: 'isNull', czyNieokreślony: 'isUndefined', czyCiąg: 'isString',
  czyLiczba: 'isNumber', czyLogiczna: 'isBoolean', czyTablica: 'isArray', czyObiekt: 'isObject',
  czyZwykłyObiekt: 'isPlainObject', czyFunkcja: 'isFunction', czyData: 'isDate', czyWyrażenieRegularne: 'isRegExp',
  czyBłąd: 'isError', czyCałkowita: 'isInteger', czySkończona: 'isFinite', czyNieLiczba: 'isNaN',
  czyMapa: 'isMap', czyZbiór: 'isSet', jakoTablicę: 'castArray', naTablicę: 'toArray',
  naLiczbę: 'toNumber', naCałkowitą: 'toInteger', naCiąg: 'toString', parsujLiczbęCałkowitą: 'parseInt',
  unikalnyIdentyfikator: 'uniqueId', teraz: 'now', dodaj: 'add', ograniczArgumenty: 'ary',
  przypiszZDziedziczonymi: 'assignIn', przypiszZDziedziczonymiPrzez: 'assignInWith', przypiszPrzez: 'assignWith', wartościZPól: 'at',
  zwiąż: 'bind', zwiążMetody: 'bindAll', zwiążKlucz: 'bindKey', łańcuchWywołań: 'chain',
  klonujGłębokoPrzez: 'cloneDeepWith', klonujPrzez: 'cloneWith', warunki: 'cond', zgodnyZ: 'conforms',
  czyZgodny: 'conformsTo', utwórz: 'create', rozwińOdKońca: 'curryRight', albo: 'defaultTo',
  podziel: 'divide', pomińOstatnieDopóki: 'dropRightWhile', dlaKażdegoElementu: 'each', dlaKażdegoElementuOdKońca: 'eachRight',
  paryZDziedziczonymi: 'entriesIn', czyTożsame: 'eq', rozszerz: 'extend', rozszerzPrzez: 'extendWith',
  wypełnij: 'fill', znajdźOstatniKlucz: 'findLastKey', pierwszyElement: 'first', odwzorujISpłaszczGłęboko: 'flatMapDeep',
  odwzorujISpłaszczDoPoziomu: 'flatMapDepth', odwróćArgumenty: 'flip', dlaKażdegoOdKońca: 'forEachRight', dlaKażdegoKlucza: 'forIn',
  dlaKażdegoKluczaOdKońca: 'forInRight', dlaKażdegoPolaOdKońca: 'forOwnRight', nazwyFunkcji: 'functions', nazwyFunkcjiZDziedziczonymi: 'functionsIn',
  czyWiększe: 'gt', czyWiększeLubRówne: 'gte', maWŁańcuchu: 'hasIn', częśćWspólnaZ: 'intersectionWith',
  odwróćObiektWedług: 'invertBy', wywołaj: 'invoke', wywołajDlaKażdego: 'invokeMap', czyArgumenty: 'isArguments',
  czyBuforTablicy: 'isArrayBuffer', czyPodobnyDoTablicy: 'isArrayLike', czyObiektPodobnyDoTablicy: 'isArrayLikeObject', czyBufor: 'isBuffer',
  czyElement: 'isElement', czyDługość: 'isLength', czyPasujePrzez: 'isMatchWith', czyNatywna: 'isNative',
  czyPodobnyDoObiektu: 'isObjectLike', czyBezpiecznaCałkowita: 'isSafeInteger', czySymbol: 'isSymbol', czyTablicaTypowana: 'isTypedArray',
  czySłabaMapa: 'isWeakMap', czySłabyZbiór: 'isWeakSet', funkcjaIterująca: 'iteratee', kluczeZDziedziczonymi: 'keysIn',
  czyMniejsze: 'lt', czyMniejszeLubRówne: 'lte', pasujący: 'matches', pasującaWłaściwość: 'matchesProperty',
  metodaPod: 'method', metodaZ: 'methodOf', domieszaj: 'mixin', pomnóż: 'multiply',
  argumentNumer: 'nthArg', wywołajWszystkie: 'over', przekształćArgumenty: 'overArgs', spełniaWszystkie: 'overEvery',
  spełniaKtórykolwiek: 'overSome', częściowoOdKońca: 'partialRight', właściwość: 'property', właściwośćZ: 'propertyOf',
  wytnijWszystkie: 'pullAll', wytnijWszystkieWedług: 'pullAllBy', wytnijWszystkieZ: 'pullAllWith', wytnijZPozycji: 'pullAt',
  przestawArgumenty: 'rearg', resztaArgumentów: 'rest', wynik: 'result', ustawPrzez: 'setWith',
  miejsceWstawieniaWedług: 'sortedIndexBy', indeksWPosortowanej: 'sortedIndexOf', ostatnieMiejsceWstawienia: 'sortedLastIndex', ostatnieMiejsceWstawieniaWedług: 'sortedLastIndexBy',
  ostatniIndeksWPosortowanej: 'sortedLastIndexOf', bezPowtórzeńZPosortowanejWedług: 'sortedUniqBy', rozpakuj: 'spread', zawszePustaTablica: 'stubArray',
  zawszeFałsz: 'stubFalse', zawszePustyObiekt: 'stubObject', zawszePustyCiąg: 'stubString', zawszePrawda: 'stubTrue',
  odejmij: 'subtract', weźOstatnieDopóki: 'takeRightWhile', podejrzyj: 'tap', przepuść: 'thru',
  naSkończoną: 'toFinite', naDługość: 'toLength', naParyZDziedziczonymi: 'toPairsIn', naŚcieżkę: 'toPath',
  naZwykłyObiekt: 'toPlainObject', naBezpiecznąCałkowitą: 'toSafeInteger', jednoargumentowa: 'unary', sumaZbiorówZ: 'unionWith',
  rozplećPrzez: 'unzipWith', poprawPrzez: 'updateWith', wartościZDziedziczonymi: 'valuesIn', opakuj: 'wrap',
  różnicaSymetrycznaWedług: 'xorBy', różnicaSymetrycznaZ: 'xorWith', obiektZListGłęboko: 'zipObjectDeep', zdejmij: 'pop',
  dodajNaKoniec: 'push', zdejmijPierwszy: 'shift', sortuj: 'sort', zmodyfikuj: 'splice',
  dodajNaPoczątek: 'unshift', zatwierdź: 'commit', zWartością: 'plant', wartość: 'value',
} as const;

type Pole<T, K extends string> = T extends { [P in K]: infer W } ? W : never;

/** Polskie nazwy wspólne dla łańcucha i obiektu `_`; każda ma sygnatury angielskiej metody. */
export interface MetodyWspólne {
  podzielNaPorcje: Pole<this, 'chunk'>;
  bezPustych: Pole<this, 'compact'>;
  sklej: Pole<this, 'concat'>;
  różnica: Pole<this, 'difference'>;
  różnicaWedług: Pole<this, 'differenceBy'>;
  różnicaZ: Pole<this, 'differenceWith'>;
  pomińPierwsze: Pole<this, 'drop'>;
  pomińOstatnie: Pole<this, 'dropRight'>;
  pomińDopóki: Pole<this, 'dropWhile'>;
  weźDopóki: Pole<this, 'takeWhile'>;
  weź: Pole<this, 'take'>;
  weźOstatnie: Pole<this, 'takeRight'>;
  pierwszy: Pole<this, 'head'>;
  ostatni: Pole<this, 'last'>;
  bezOstatniego: Pole<this, 'initial'>;
  bezPierwszego: Pole<this, 'tail'>;
  element: Pole<this, 'nth'>;
  spłaszcz: Pole<this, 'flatten'>;
  spłaszczGłęboko: Pole<this, 'flattenDeep'>;
  spłaszczDoPoziomu: Pole<this, 'flattenDepth'>;
  zPar: Pole<this, 'fromPairs'>;
  indeks: Pole<this, 'indexOf'>;
  ostatniIndeks: Pole<this, 'lastIndexOf'>;
  znajdźIndeks: Pole<this, 'findIndex'>;
  znajdźOstatniIndeks: Pole<this, 'findLastIndex'>;
  częśćWspólna: Pole<this, 'intersection'>;
  częśćWspólnaWedług: Pole<this, 'intersectionBy'>;
  sumaZbiorów: Pole<this, 'union'>;
  sumaZbiorówWedług: Pole<this, 'unionBy'>;
  różnicaSymetryczna: Pole<this, 'xor'>;
  połącz: Pole<this, 'join'>;
  wytnijWartości: Pole<this, 'pull'>;
  bez: Pole<this, 'without'>;
  wytnij: Pole<this, 'remove'>;
  odwróć: Pole<this, 'reverse'>;
  wycinek: Pole<this, 'slice'>;
  bezPowtórzeń: Pole<this, 'uniq'>;
  bezPowtórzeńWedług: Pole<this, 'uniqBy'>;
  bezPowtórzeńZ: Pole<this, 'uniqWith'>;
  bezPowtórzeńZPosortowanej: Pole<this, 'sortedUniq'>;
  miejsceWstawienia: Pole<this, 'sortedIndex'>;
  spleć: Pole<this, 'zip'>;
  rozpleć: Pole<this, 'unzip'>;
  obiektZList: Pole<this, 'zipObject'>;
  splećPrzez: Pole<this, 'zipWith'>;
  dlaKażdego: Pole<this, 'forEach'>;
  odwzoruj: Pole<this, 'map'>;
  odwzorujISpłaszcz: Pole<this, 'flatMap'>;
  filtruj: Pole<this, 'filter'>;
  odrzuć: Pole<this, 'reject'>;
  rozdziel: Pole<this, 'partition'>;
  zredukuj: Pole<this, 'reduce'>;
  zredukujOdKońca: Pole<this, 'reduceRight'>;
  znajdź: Pole<this, 'find'>;
  znajdźOstatni: Pole<this, 'findLast'>;
  zawiera: Pole<this, 'includes'>;
  każdy: Pole<this, 'every'>;
  którykolwiek: Pole<this, 'some'>;
  grupujWedług: Pole<this, 'groupBy'>;
  indeksujWedług: Pole<this, 'keyBy'>;
  policzWedług: Pole<this, 'countBy'>;
  posortujWedług: Pole<this, 'sortBy'>;
  uporządkuj: Pole<this, 'orderBy'>;
  potasuj: Pole<this, 'shuffle'>;
  wylosujElement: Pole<this, 'sample'>;
  wylosujElementy: Pole<this, 'sampleSize'>;
  rozmiar: Pole<this, 'size'>;
  pobierz: Pole<this, 'get'>;
  ustaw: Pole<this, 'set'>;
  ma: Pole<this, 'has'>;
  skasujPole: Pole<this, 'unset'>;
  popraw: Pole<this, 'update'>;
  wybierz: Pole<this, 'pick'>;
  wybierzGdy: Pole<this, 'pickBy'>;
  pomiń: Pole<this, 'omit'>;
  pomińGdy: Pole<this, 'omitBy'>;
  kluczeObiektu: Pole<this, 'keys'>;
  wartości: Pole<this, 'values'>;
  paryObiektu: Pole<this, 'entries'>;
  naPary: Pole<this, 'toPairs'>;
  odwróćObiekt: Pole<this, 'invert'>;
  odwzorujKlucze: Pole<this, 'mapKeys'>;
  odwzorujWartości: Pole<this, 'mapValues'>;
  znajdźKlucz: Pole<this, 'findKey'>;
  dlaKażdegoPola: Pole<this, 'forOwn'>;
  przypiszPola: Pole<this, 'assign'>;
  scal: Pole<this, 'merge'>;
  scalPrzez: Pole<this, 'mergeWith'>;
  uzupełnij: Pole<this, 'defaults'>;
  uzupełnijGłęboko: Pole<this, 'defaultsDeep'>;
  klonuj: Pole<this, 'clone'>;
  klonujGłęboko: Pole<this, 'cloneDeep'>;
  przekształć: Pole<this, 'transform'>;
  naCamelCase: Pole<this, 'camelCase'>;
  naKebabCase: Pole<this, 'kebabCase'>;
  naSnakeCase: Pole<this, 'snakeCase'>;
  naNagłówkowe: Pole<this, 'startCase'>;
  naMałeSłowa: Pole<this, 'lowerCase'>;
  naWielkieSłowa: Pole<this, 'upperCase'>;
  małymiLiterami: Pole<this, 'toLower'>;
  wielkimiLiterami: Pole<this, 'toUpper'>;
  zWielkiejLitery: Pole<this, 'capitalize'>;
  pierwszaMała: Pole<this, 'lowerFirst'>;
  pierwszaWielka: Pole<this, 'upperFirst'>;
  przytnij: Pole<this, 'trim'>;
  przytnijPoczątek: Pole<this, 'trimStart'>;
  przytnijKoniec: Pole<this, 'trimEnd'>;
  dopełnij: Pole<this, 'pad'>;
  dopełnijZPrzodu: Pole<this, 'padStart'>;
  dopełnijZTyłu: Pole<this, 'padEnd'>;
  powtórz: Pole<this, 'repeat'>;
  zastąp: Pole<this, 'replace'>;
  rozdzielNapis: Pole<this, 'split'>;
  zaczynaSięOd: Pole<this, 'startsWith'>;
  kończySięNa: Pole<this, 'endsWith'>;
  słowa: Pole<this, 'words'>;
  bezOgonków: Pole<this, 'deburr'>;
  zakodujHtml: Pole<this, 'escape'>;
  odkodujHtml: Pole<this, 'unescape'>;
  zakodujRegExp: Pole<this, 'escapeRegExp'>;
  raz: Pole<this, 'once'>;
  poWywołaniach: Pole<this, 'after'>;
  przedWywołaniami: Pole<this, 'before'>;
  opóźnij: Pole<this, 'delay'>;
  odłóż: Pole<this, 'defer'>;
  rozwiń: Pole<this, 'curry'>;
  częściowo: Pole<this, 'partial'>;
  potok: Pole<this, 'flow'>;
  potokOdKońca: Pole<this, 'flowRight'>;
  zaprzecz: Pole<this, 'negate'>;
  tożsamość: Pole<this, 'identity'>;
  nicNieRób: Pole<this, 'noop'>;
  stałaFunkcja: Pole<this, 'constant'>;
  wypróbuj: Pole<this, 'attempt'>;
  suma: Pole<this, 'sum'>;
  sumaWedług: Pole<this, 'sumBy'>;
  średnia: Pole<this, 'mean'>;
  średniaWedług: Pole<this, 'meanBy'>;
  minimum: Pole<this, 'min'>;
  minimumWedług: Pole<this, 'minBy'>;
  maksimum: Pole<this, 'max'>;
  maksimumWedług: Pole<this, 'maxBy'>;
  zaokrąglij: Pole<this, 'round'>;
  zaokrąglijWDół: Pole<this, 'floor'>;
  zaokrąglijWGórę: Pole<this, 'ceil'>;
  ogranicz: Pole<this, 'clamp'>;
  wZakresie: Pole<this, 'inRange'>;
  losowa: Pole<this, 'random'>;
  zakres: Pole<this, 'range'>;
  zakresOdKońca: Pole<this, 'rangeRight'>;
  powtórzRazy: Pole<this, 'times'>;
  czyPusty: Pole<this, 'isEmpty'>;
  czyRówne: Pole<this, 'isEqual'>;
  czyRównePrzez: Pole<this, 'isEqualWith'>;
  czyPasuje: Pole<this, 'isMatch'>;
  czyBrak: Pole<this, 'isNil'>;
  czyPustka: Pole<this, 'isNull'>;
  czyNieokreślony: Pole<this, 'isUndefined'>;
  czyCiąg: Pole<this, 'isString'>;
  czyLiczba: Pole<this, 'isNumber'>;
  czyLogiczna: Pole<this, 'isBoolean'>;
  czyTablica: Pole<this, 'isArray'>;
  czyObiekt: Pole<this, 'isObject'>;
  czyZwykłyObiekt: Pole<this, 'isPlainObject'>;
  czyFunkcja: Pole<this, 'isFunction'>;
  czyData: Pole<this, 'isDate'>;
  czyWyrażenieRegularne: Pole<this, 'isRegExp'>;
  czyBłąd: Pole<this, 'isError'>;
  czyCałkowita: Pole<this, 'isInteger'>;
  czySkończona: Pole<this, 'isFinite'>;
  czyNieLiczba: Pole<this, 'isNaN'>;
  czyMapa: Pole<this, 'isMap'>;
  czyZbiór: Pole<this, 'isSet'>;
  jakoTablicę: Pole<this, 'castArray'>;
  naTablicę: Pole<this, 'toArray'>;
  naLiczbę: Pole<this, 'toNumber'>;
  naCałkowitą: Pole<this, 'toInteger'>;
  naCiąg: Pole<this, 'toString'>;
  parsujLiczbęCałkowitą: Pole<this, 'parseInt'>;
  unikalnyIdentyfikator: Pole<this, 'uniqueId'>;
  teraz: Pole<this, 'now'>;
  dodaj: Pole<this, 'add'>;
  ograniczArgumenty: Pole<this, 'ary'>;
  przypiszZDziedziczonymi: Pole<this, 'assignIn'>;
  przypiszZDziedziczonymiPrzez: Pole<this, 'assignInWith'>;
  przypiszPrzez: Pole<this, 'assignWith'>;
  wartościZPól: Pole<this, 'at'>;
  zwiąż: Pole<this, 'bind'>;
  zwiążMetody: Pole<this, 'bindAll'>;
  zwiążKlucz: Pole<this, 'bindKey'>;
  łańcuchWywołań: Pole<this, 'chain'>;
  klonujGłębokoPrzez: Pole<this, 'cloneDeepWith'>;
  klonujPrzez: Pole<this, 'cloneWith'>;
  warunki: Pole<this, 'cond'>;
  zgodnyZ: Pole<this, 'conforms'>;
  czyZgodny: Pole<this, 'conformsTo'>;
  utwórz: Pole<this, 'create'>;
  rozwińOdKońca: Pole<this, 'curryRight'>;
  albo: Pole<this, 'defaultTo'>;
  podziel: Pole<this, 'divide'>;
  pomińOstatnieDopóki: Pole<this, 'dropRightWhile'>;
  dlaKażdegoElementu: Pole<this, 'each'>;
  dlaKażdegoElementuOdKońca: Pole<this, 'eachRight'>;
  paryZDziedziczonymi: Pole<this, 'entriesIn'>;
  czyTożsame: Pole<this, 'eq'>;
  rozszerz: Pole<this, 'extend'>;
  rozszerzPrzez: Pole<this, 'extendWith'>;
  wypełnij: Pole<this, 'fill'>;
  znajdźOstatniKlucz: Pole<this, 'findLastKey'>;
  pierwszyElement: Pole<this, 'first'>;
  odwzorujISpłaszczGłęboko: Pole<this, 'flatMapDeep'>;
  odwzorujISpłaszczDoPoziomu: Pole<this, 'flatMapDepth'>;
  odwróćArgumenty: Pole<this, 'flip'>;
  dlaKażdegoOdKońca: Pole<this, 'forEachRight'>;
  dlaKażdegoKlucza: Pole<this, 'forIn'>;
  dlaKażdegoKluczaOdKońca: Pole<this, 'forInRight'>;
  dlaKażdegoPolaOdKońca: Pole<this, 'forOwnRight'>;
  nazwyFunkcji: Pole<this, 'functions'>;
  nazwyFunkcjiZDziedziczonymi: Pole<this, 'functionsIn'>;
  czyWiększe: Pole<this, 'gt'>;
  czyWiększeLubRówne: Pole<this, 'gte'>;
  maWŁańcuchu: Pole<this, 'hasIn'>;
  częśćWspólnaZ: Pole<this, 'intersectionWith'>;
  odwróćObiektWedług: Pole<this, 'invertBy'>;
  wywołaj: Pole<this, 'invoke'>;
  wywołajDlaKażdego: Pole<this, 'invokeMap'>;
  czyArgumenty: Pole<this, 'isArguments'>;
  czyBuforTablicy: Pole<this, 'isArrayBuffer'>;
  czyPodobnyDoTablicy: Pole<this, 'isArrayLike'>;
  czyObiektPodobnyDoTablicy: Pole<this, 'isArrayLikeObject'>;
  czyBufor: Pole<this, 'isBuffer'>;
  czyElement: Pole<this, 'isElement'>;
  czyDługość: Pole<this, 'isLength'>;
  czyPasujePrzez: Pole<this, 'isMatchWith'>;
  czyNatywna: Pole<this, 'isNative'>;
  czyPodobnyDoObiektu: Pole<this, 'isObjectLike'>;
  czyBezpiecznaCałkowita: Pole<this, 'isSafeInteger'>;
  czySymbol: Pole<this, 'isSymbol'>;
  czyTablicaTypowana: Pole<this, 'isTypedArray'>;
  czySłabaMapa: Pole<this, 'isWeakMap'>;
  czySłabyZbiór: Pole<this, 'isWeakSet'>;
  funkcjaIterująca: Pole<this, 'iteratee'>;
  kluczeZDziedziczonymi: Pole<this, 'keysIn'>;
  czyMniejsze: Pole<this, 'lt'>;
  czyMniejszeLubRówne: Pole<this, 'lte'>;
  pasujący: Pole<this, 'matches'>;
  pasującaWłaściwość: Pole<this, 'matchesProperty'>;
  metodaPod: Pole<this, 'method'>;
  metodaZ: Pole<this, 'methodOf'>;
  domieszaj: Pole<this, 'mixin'>;
  pomnóż: Pole<this, 'multiply'>;
  argumentNumer: Pole<this, 'nthArg'>;
  wywołajWszystkie: Pole<this, 'over'>;
  przekształćArgumenty: Pole<this, 'overArgs'>;
  spełniaWszystkie: Pole<this, 'overEvery'>;
  spełniaKtórykolwiek: Pole<this, 'overSome'>;
  częściowoOdKońca: Pole<this, 'partialRight'>;
  właściwość: Pole<this, 'property'>;
  właściwośćZ: Pole<this, 'propertyOf'>;
  wytnijWszystkie: Pole<this, 'pullAll'>;
  wytnijWszystkieWedług: Pole<this, 'pullAllBy'>;
  wytnijWszystkieZ: Pole<this, 'pullAllWith'>;
  wytnijZPozycji: Pole<this, 'pullAt'>;
  przestawArgumenty: Pole<this, 'rearg'>;
  resztaArgumentów: Pole<this, 'rest'>;
  wynik: Pole<this, 'result'>;
  ustawPrzez: Pole<this, 'setWith'>;
  miejsceWstawieniaWedług: Pole<this, 'sortedIndexBy'>;
  indeksWPosortowanej: Pole<this, 'sortedIndexOf'>;
  ostatnieMiejsceWstawienia: Pole<this, 'sortedLastIndex'>;
  ostatnieMiejsceWstawieniaWedług: Pole<this, 'sortedLastIndexBy'>;
  ostatniIndeksWPosortowanej: Pole<this, 'sortedLastIndexOf'>;
  bezPowtórzeńZPosortowanejWedług: Pole<this, 'sortedUniqBy'>;
  rozpakuj: Pole<this, 'spread'>;
  zawszePustaTablica: Pole<this, 'stubArray'>;
  zawszeFałsz: Pole<this, 'stubFalse'>;
  zawszePustyObiekt: Pole<this, 'stubObject'>;
  zawszePustyCiąg: Pole<this, 'stubString'>;
  zawszePrawda: Pole<this, 'stubTrue'>;
  odejmij: Pole<this, 'subtract'>;
  weźOstatnieDopóki: Pole<this, 'takeRightWhile'>;
  podejrzyj: Pole<this, 'tap'>;
  przepuść: Pole<this, 'thru'>;
  naSkończoną: Pole<this, 'toFinite'>;
  naDługość: Pole<this, 'toLength'>;
  naParyZDziedziczonymi: Pole<this, 'toPairsIn'>;
  naŚcieżkę: Pole<this, 'toPath'>;
  naZwykłyObiekt: Pole<this, 'toPlainObject'>;
  naBezpiecznąCałkowitą: Pole<this, 'toSafeInteger'>;
  jednoargumentowa: Pole<this, 'unary'>;
  sumaZbiorówZ: Pole<this, 'unionWith'>;
  rozplećPrzez: Pole<this, 'unzipWith'>;
  poprawPrzez: Pole<this, 'updateWith'>;
  wartościZDziedziczonymi: Pole<this, 'valuesIn'>;
  opakuj: Pole<this, 'wrap'>;
  różnicaSymetrycznaWedług: Pole<this, 'xorBy'>;
  różnicaSymetrycznaZ: Pole<this, 'xorWith'>;
  obiektZListGłęboko: Pole<this, 'zipObjectDeep'>;
}

/** Polskie nazwy metod opakowania: wspólne i te, które są tylko w łańcuchu. */
export interface MetodyŁańcucha extends MetodyWspólne {
  zapamiętaj: Pole<this, 'memoize'>;
  zdejmij: Pole<this, 'pop'>;
  dodajNaKoniec: Pole<this, 'push'>;
  zdejmijPierwszy: Pole<this, 'shift'>;
  sortuj: Pole<this, 'sort'>;
  zmodyfikuj: Pole<this, 'splice'>;
  dodajNaPoczątek: Pole<this, 'unshift'>;
  zatwierdź: Pole<this, 'commit'>;
  zWartością: Pole<this, 'plant'>;
  wartość: Pole<this, 'value'>;
}

type Funkcja = (...args: any) => any;
type Odroczona<F> = F extends Funkcja ? DebouncedFunc<F> & PolaOdroczonej<F> : never;

declare module 'lodash' {
  interface LoDashImplicitWrapper<TValue> extends MetodyŁańcucha {
    odbij(czekaj?: number, opcje?: OpcjeOdbicia): TValue extends Funkcja ? Function<Odroczona<TValue>> : never;
    dławij(czekaj?: number, opcje?: OpcjeDławienia): TValue extends Funkcja ? Function<Odroczona<TValue>> : never;
    skróć(opcje?: OpcjeSkracania): string;
    szablon(opcje?: OpcjeSzablonu): TemplateExecutor;
  }
  interface LoDashExplicitWrapper<TValue> extends MetodyŁańcucha {
    odbij(czekaj?: number, opcje?: OpcjeOdbicia): TValue extends Funkcja ? FunctionChain<Odroczona<TValue>> : never;
    dławij(czekaj?: number, opcje?: OpcjeDławienia): TValue extends Funkcja ? FunctionChain<Odroczona<TValue>> : never;
    skróć(opcje?: OpcjeSkracania): StringChain;
    szablon(opcje?: OpcjeSzablonu): FunctionChain<TemplateExecutor>;
  }
}

const prototyp = Object.getPrototypeOf(Object.getPrototypeOf(chain(0))) as object;

/** Metody z polskimi opcjami: numer argumentu z opcjami i tabela jego kluczy. */
const Z_OPCJAMI = {
  odbij: ['debounce', 1, KLUCZE_ODBICIA],
  dławij: ['throttle', 1, KLUCZE_DŁAWIENIA],
  skróć: ['truncate', 0, KLUCZE_SKRACANIA],
  szablon: ['template', 0, KLUCZE_SZABLONU],
} as const;

for (const [polska, [angielska, numer, klucze]] of Object.entries(Z_OPCJAMI)) {
  Object.defineProperty(prototyp, polska, {
    configurable: true,
    writable: true,
    value: function (this: Record<string, (...args: unknown[]) => unknown>, ...args: unknown[]) {
      if (args.length > numer) args[numer] = przełóż(args[numer], klucze);
      const wynik = this[angielska]!(...args);
      // `odbij` i `dławij` oddają opakowanie z funkcją, która ma dostać `anuluj` i `opróżnij`.
      if (angielska !== 'debounce' && angielska !== 'throttle') return wynik;
      return (wynik as { thru(f: (funkcja: unknown) => unknown): unknown }).thru((funkcja) => spolszcz(funkcja, POLA_ODROCZONEJ));
    },
  });
}
// Pozostałe (i nic więcej: nazwy z `Z_OPCJAMI` już tu są).
spolszcz(prototyp, METODY_ŁAŃCUCHA);

/* Obiekt `_` (domyślny eksport lodash-es) to sama funkcja opakowująca: dostaje te same nazwy. */
const lodash = (prototyp as { constructor: unknown }).constructor as Record<string, any>;
const TYLKO_ŁAŃCUCH: ReadonlySet<string> = new Set(['zdejmij', 'dodajNaKoniec', 'zdejmijPierwszy', 'sortuj', 'zmodyfikuj', 'dodajNaPoczątek', 'zatwierdź', 'zWartością', 'wartość']);

const zdefiniuj = (nazwa: string, opis: PropertyDescriptor): void => {
  if (!(nazwa in lodash)) Object.defineProperty(lodash, nazwa, { configurable: true, ...opis });
};
for (const [polska, [angielska, numer, klucze]] of Object.entries(Z_OPCJAMI)) {
  // Na `_` pierwszym argumentem jest wartość, więc opcje stoją o jeden dalej niż w łańcuchu.
  zdefiniuj(polska, {
    writable: true,
    value(this: Record<string, any>, ...args: unknown[]) {
      if (args.length > numer + 1) args[numer + 1] = przełóż(args[numer + 1], klucze);
      const wynik = this[angielska](...args);
      return angielska === 'debounce' || angielska === 'throttle' ? spolszcz(wynik, POLA_ODROCZONEJ) : wynik;
    },
  });
}
zdefiniuj('zapamiętaj', {
  writable: true,
  value(this: Record<string, any>, ...args: unknown[]) {
    return spolszcz(this.memoize(...args), { pamięćPodręczna: 'cache' });
  },
});
zdefiniuj('ustawieniaSzablonów', { get() { return spolszcz(lodash.templateSettings, KLUCZE_USTAWIEŃ_SZABLONÓW); } });
zdefiniuj('WERSJA', { get() { return lodash.VERSION; } });
spolszcz(lodash, Object.fromEntries(Object.entries(METODY_ŁAŃCUCHA).filter(([polska]) => !TYLKO_ŁAŃCUCH.has(polska))));

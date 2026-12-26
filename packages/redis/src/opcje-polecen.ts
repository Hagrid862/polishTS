/**
 * Polskie klucze opcji poleceń node-redis. Plik wygenerowany z typów node-redis: dla każdej metody
 * opisuje, które argumenty są obiektami opcji i jakie klucze przyjmują. Wartości (`'EX'`, `'NX'`)
 * i Twoje dane (pola haszy, `PARAMS`, nazwy pól w schemacie) zostają bez zmian.
 */

/**
 * Klucze obiektu opcji (angielskie, rozdzielone spacją) i obiekty zagnieżdżone; `*` to dowolny klucz.
 * Krotka, a nie obiekt z napisami, żeby licznik nazw nie brał tego za tabelę tłumaczeń.
 */
export type Kształt = readonly [klucze: string, wewnątrz?: Readonly<Record<string, Kształt>>];

const NAZWY_1 = {
  rodzaj: 'TYPE',
  wzorzec: 'MATCH',
  ile: 'COUNT',
  kursor: 'cursor',
  zaplanuj: 'SCHEDULE',
  początek: 'start',
  koniec: 'end',
  tryb: 'mode',
  kodowanie: 'encoding',
  przesunięcie: 'offset',
  operacja: 'operation',
  wartość: 'value',
  przyrost: 'increment',
  zachowanie: 'behavior',
  identyfikator: 'id',
  pomińMnie: 'skipMe',
  maksWiek: 'maxAge',
  identyfikatory: 'ID',
  przekieruj: 'REDIRECT',
  bezPętli: 'NOLOOP',
  rozgłaszanie: 'BCAST',
  przedrostek: 'PREFIX',
  zaZgodą: 'OPTIN',
  bezSprzeciwu: 'OPTOUT',
  filtrujWedług: 'FILTERBY',
  bazaDanych: 'DB',
  zastąp: 'REPLACE',
  warunek: 'condition',
  wartośćPorównania: 'matchValue',
  argumenty: 'arguments',
  klucze: 'keys',
  nazwaBiblioteki: 'LIBRARYNAME',
  element: 'member',
  długośćGeograficzna: 'longitude',
  szerokośćGeograficzna: 'latitude',
  tylkoGdyBrak: 'NX',
  tylkoGdyIstnieje: 'XX',
  liczZmienione: 'CH',
  kolejność: 'SORT',
  dowolne: 'ANY',
  zapiszOdległości: 'STOREDIST',
  promień: 'radius',
  jednostka: 'unit',
  szerokość: 'width',
  wysokość: 'height',
  wygasaZa: 'EX',
  wygasaZaMs: 'PX',
  wygasaO: 'EXAT',
  wygasaOMs: 'PXAT',
  utrwal: 'PERSIST',
  wersjaProtokołu: 'protover',
  uwierzytelnienie: 'AUTH',
  ustawNazwę: 'SETNAME',
  wygasanie: 'expiration',
  miary: 'METRICS',
  liczba: 'count',
  procesor: 'CPU',
  sieć: 'NET',
  czasTrwania: 'DURATION',
  próbkowanie: 'SAMPLE',
  sloty: 'SLOTS',
  minDługośćDopasowania: 'MINMATCHLEN',
  pozycja: 'RANK',
  maksDługość: 'MAXLEN',
  próbki: 'SAMPLES',
  kopiuj: 'COPY',
  bezwzględnyCzasŻycia: 'ABSTTL',
  czasBezczynności: 'IDLETIME',
  częstość: 'FREQ',
  zachowajCzasŻycia: 'KEEPTTL',
  pobierz: 'GET',
  według: 'BY',
  kierunek: 'DIRECTION',
  alfabetycznie: 'ALPHA',
  zasada: 'policy',
  autoIdempotencja: 'IDMPAUTO',
  producent: 'pid',
  idempotencja: 'IDMP',
  identyfikatorWiadomości: 'iid',
  przytnij: 'TRIM',
  strategia: 'strategy',
  modyfikatorStrategii: 'strategyModifier',
  próg: 'threshold',
  bezczynność: 'IDLE',
  czas: 'TIME',
  liczbaPonowień: 'RETRYCOUNT',
  wymuś: 'FORCE',
  ostatniIdentyfikator: 'LASTID',
  czasIdempotencji: 'IDMP_DURATION',
  maksRozmiarIdempotencji: 'IDMP_MAXSIZE',
  utwórzStrumień: 'MKSTREAM',
  przeczytaneWpisy: 'ENTRIESREAD',
  konsument: 'consumer',
  czekaj: 'BLOCK',
  bezPotwierdzenia: 'NOACK',
  przejmij: 'CLAIM',
  dodaneWpisy: 'ENTRIESADDED',
  największySkasowanyIdentyfikator: 'MAXDELETEDID',
  wynik: 'score',
  porównanie: 'comparison',
  tylkoMniejsze: 'LT',
  tylkoWiększe: 'GT',
  waga: 'weight',
  agreguj: 'AGGREGATE',
  odwrotnie: 'REV',
  zredukuj: 'REDUCE',
  porównajIZamień: 'CAS',
  kwantyzacja: 'QUANT',
  ustawAtrybuty: 'SETATTR',
  filtr: 'FILTER',
  maksSprawdzeńFiltra: 'FILTER-EF',
  dokładnie: 'TRUTH',
  bezWątku: 'NOTHREAD',
  zakres: 'range',
  indeks: 'index',
  bezRdzeniowania: 'NOSTEM',
  fonetycznie: 'PHONETIC',
  zDrzewemSufiksów: 'WITHSUFFIXTRIE',
  indeksujPuste: 'INDEXEMPTY',
  sortowalne: 'SORTABLE',
  bezIndeksowania: 'NOINDEX',
  jako: 'AS',
  indeksujBrakujące: 'INDEXMISSING',
  rozróżniajWielkość: 'CASESENSITIVE',
  algorytm: 'ALGORITHM',
  rozmiarBloku: 'BLOCK_SIZE',
  wymiary: 'DIM',
  miaraOdległości: 'DISTANCE_METRIC',
  pojemnośćPoczątkowa: 'INITIAL_CAP',
  efBudowy: 'EF_CONSTRUCTION',
  efZapytania: 'EF_RUNTIME',
  kompresja: 'COMPRESSION',
  oknoBudowy: 'CONSTRUCTION_WINDOW_SIZE',
  maksStopieńGrafu: 'GRAPH_MAX_DEGREE',
  oknoWyszukiwania: 'SEARCH_WINDOW_SIZE',
  progTreningu: 'TRAINING_THRESHOLD',
  układWspółrzędnych: 'COORD_SYSTEM',
  maksBezczynność: 'MAXIDLE',
  dosłownie: 'VERBATIM',
  dodajWyniki: 'ADDSCORES',
  wczytaj: 'LOAD',
  limitCzasu: 'TIMEOUT',
  kroki: 'STEPS',
  właściwości: 'properties',
  właściwość: 'property',
  kwantyl: 'quantile',
  rozmiarPróby: 'sampleSize',
  maksimum: 'MAX',
  wyrażenie: 'expression',
  z: 'from',
  parametry: 'PARAMS',
  dialekt: 'DIALECT',
  dla: 'ON',
  język: 'LANGUAGE',
  poleJęzyka: 'LANGUAGE_FIELD',
  ocena: 'SCORE',
  poleOceny: 'SCORE_FIELD',
  wielePólTekstowych: 'MAXTEXTFIELDS',
  tymczasowy: 'TEMPORARY',
  bezPozycji: 'NOOFFSETS',
  bezPodświetlania: 'NOHL',
  bezPól: 'NOFIELDS',
  bezCzęstości: 'NOFREQS',
  pomińPoczątkoweSkanowanie: 'SKIPINITIALSCAN',
  słowaPomijane: 'STOPWORDS',
  zDokumentami: 'DD',
  wyszukiwanie: 'SEARCH',
  zapytanie: 'query',
  punktacja: 'SCORER',
  zwróćWynikJako: 'YIELD_SCORE_AS',
  podobieństwoWektorów: 'VSIM',
  pole: 'field',
  wektor: 'vector',
  metoda: 'method',
  łączenie: 'COMBINE',
  stała: 'CONSTANT',
  okno: 'WINDOW',
  grupujWedług: 'GROUPBY',
  pola: 'fields',
  zastosuj: 'APPLY',
  sortujWedług: 'SORTBY',
  bezSortowania: 'NOSORT',
  skrócone: 'LIMITED',
  bezSłówPomijanych: 'NOSTOPWORDS',
  wKluczach: 'INKEYS',
  wPolach: 'INFIELDS',
  zwróć: 'RETURN',
  streszczenie: 'SUMMARIZE',
  fragmenty: 'FRAGS',
  długość: 'LEN',
  podświetlenie: 'HIGHLIGHT',
  znaczniki: 'TAGS',
  otwierający: 'open',
  zamykający: 'close',
  luz: 'SLOP',
  wKolejności: 'INORDER',
  rozszerzacz: 'EXPANDER',
  odległość: 'DISTANCE',
  terminy: 'TERMS',
  słownik: 'dictionary',
  zwiększ: 'INCR',
  dane: 'PAYLOAD',
  rozmyte: 'FUZZY',
  przechowywanie: 'RETENTION',
  kodowanieDanych: 'ENCODING',
  rozmiarPorcji: 'CHUNK_SIZE',
  przyDuplikacie: 'ON_DUPLICATE',
  etykiety: 'LABELS',
  ignoruj: 'IGNORE',
  maksRóżnicaCzasu: 'maxTimeDiff',
  maksRóżnicaWartości: 'maxValDiff',
  zasadaDuplikatów: 'DUPLICATE_POLICY',
  sygnaturaCzasowa: 'TIMESTAMP',
  bezKompresji: 'UNCOMPRESSED',
  najnowsze: 'LATEST',
  wybraneEtykiety: 'SELECTED_LABELS',
  etykieta: 'label',
  filtrujWedługCzasu: 'FILTER_BY_TS',
  filtrujWedługWartości: 'FILTER_BY_VALUE',
  minimum: 'min',
  wyrównanie: 'ALIGN',
  agregacja: 'AGGREGATION',
  przedziałCzasu: 'timeBucket',
  czasPrzedziału: 'BUCKETTIMESTAMP',
  zPustymi: 'EMPTY',
  pojemność: 'CAPACITY',
  błądDopuszczalny: 'ERROR',
  rozrost: 'EXPANSION',
  bezTworzenia: 'NOCREATE',
  bezSkalowania: 'NONSCALING',
  rozmiarKubełka: 'BUCKETSIZE',
  maksIteracji: 'MAXITERATIONS',
  zwiększO: 'incrementBy',
  głębokość: 'depth',
  zanikanie: 'decay',
  nadpisz: 'OVERRIDE',
  adres: 'address',
  adresLokalny: 'localAddress',
  użytkownik: 'username',
  hasło: 'password',
  klucz: 'key',
  ścieżka: 'path',
  rozmiar: 'size',
  nazwa: 'name',
} as const;

const NAZWY_2 = {
  sloty: 'slots',
  koniec: 'stop',
  waga: 'WEIGHT',
  identyfikator: 'identifier',
  kierunek: 'direction',
  promień: 'RADIUS',
  pola: 'FIELDS',
  sygnaturaCzasowa: 'timestamp',
  maksimum: 'max',
  element: 'item',
  rodzaj: 'type',
  filtr: 'filter',
} as const;

export const TABELE_NAZW = [NAZWY_1, NAZWY_2] as const;

type Odwrócona<T> = { [P in keyof T as T[P] & string]: P };
/** Angielski klucz → polski. */
export type PolskieKlucze = Odwrócona<typeof NAZWY_1> &
  Odwrócona<typeof NAZWY_2>;

const K1: Kształt = ['TYPE MATCH COUNT cursor'];
const K2: Kształt = ['MATCH COUNT cursor'];
const K3: Kształt = ['username password'];
const K4: Kształt = ['SCHEDULE'];
const K5: Kształt = ['start end mode'];
const K6: Kształt = ['encoding offset'];
const K7: Kształt = ['encoding offset operation value increment behavior'];
const K8: Kształt = ['COUNT'];
const K9: Kształt = ['address filter localAddress id type username skipMe maxAge'];
const K10: Kształt = ['TYPE ID'];
const K11: Kształt = ['REDIRECT NOLOOP BCAST PREFIX OPTIN OPTOUT'];
const K12: Kształt = ['start end'];
const K13: Kształt = ['mode'];
const K14: Kształt = ['FILTERBY',{FILTERBY:['type value']}];
const K15: Kształt = ['DB REPLACE'];
const K16: Kształt = ['condition matchValue'];
const K17: Kształt = ['keys arguments'];
const K18: Kształt = ['LIBRARYNAME'];
const K19: Kształt = ['REPLACE'];
const K20: Kształt = ['member longitude latitude'];
const K21: Kształt = ['condition NX XX CH'];
const K22: Kształt = ['longitude latitude'];
const K23: Kształt = ['SORT COUNT',{COUNT:['value ANY']}];
const K24: Kształt = ['STOREDIST SORT COUNT',{COUNT:['value ANY']}];
const K25: Kształt = ['radius unit width height'];
const K26: Kształt = ['type value EX PX EXAT PXAT PERSIST'];
const K27: Kształt = ['protover AUTH SETNAME',{AUTH:['username password']}];
const K28: Kształt = ['expiration',{expiration:['type value']}];
const K29: Kształt = ['MATCH COUNT'];
const K30: Kształt = ['expiration mode',{expiration:['type value']}];
const K31: Kształt = ['METRICS COUNT DURATION SAMPLE SLOTS',{METRICS:['count CPU NET'],SLOTS:['count slots']}];
const K32: Kształt = ['MINMATCHLEN'];
const K33: Kształt = ['RANK MAXLEN'];
const K34: Kształt = ['SAMPLES'];
const K35: Kształt = ['COPY REPLACE AUTH',{AUTH:['username password']}];
const K36: Kształt = ['REPLACE ABSTTL IDLETIME FREQ'];
const K37: Kształt = ['TYPE MATCH COUNT'];
const K38: Kształt = ['expiration EX PX EXAT PXAT KEEPTTL condition matchValue NX XX GET',{expiration:['type value']}];
const K39: Kształt = ['BY GET DIRECTION ALPHA',{LIMIT:['offset count']}];
const K40: Kształt = ['policy IDMPAUTO IDMP TRIM',{IDMPAUTO:['pid'],IDMP:['pid iid'],TRIM:['strategy strategyModifier threshold policy']}];
const K41: Kształt = ['IDLE TIME RETRYCOUNT FORCE LASTID'];
const K42: Kształt = ['IDMP_DURATION IDMP_MAXSIZE'];
const K43: Kształt = ['MKSTREAM ENTRIESREAD'];
const K44: Kształt = ['ENTRIESREAD'];
const K45: Kształt = ['IDLE consumer'];
const K46: Kształt = ['key id'];
const K47: Kształt = ['COUNT BLOCK'];
const K48: Kształt = ['COUNT BLOCK NOACK CLAIM'];
const K49: Kształt = ['ENTRIESADDED MAXDELETEDID'];
const K50: Kształt = ['strategyModifier policy'];
const K51: Kształt = ['value score'];
const K52: Kształt = ['condition comparison CH'];
const K53: Kształt = ['condition NX XX comparison LT GT CH'];
const K54: Kształt = ['key weight'];
const K55: Kształt = ['AGGREGATE'];
const K56: Kształt = ['BY REV',{LIMIT:['offset count']}];
const K57: Kształt = ['',{LIMIT:['offset count']}];
const K58: Kształt = ['REDUCE CAS QUANT SETATTR'];
const K59: Kształt = ['COUNT FILTER FILTER-EF TRUTH NOTHREAD'];
const K60: Kształt = ['range',{range:['start stop']}];
const K61: Kształt = ['path'];
const K62: Kształt = ['path index'];
const K63: Kształt = ['key path value'];
const K64: Kształt = ['condition NX XX'];
const K65: Kształt = ['',{'*':['NOSTEM WEIGHT PHONETIC WITHSUFFIXTRIE INDEXEMPTY SORTABLE NOINDEX type AS INDEXMISSING CASESENSITIVE ALGORITHM BLOCK_SIZE TYPE DIM DISTANCE_METRIC INITIAL_CAP EF_CONSTRUCTION EF_RUNTIME COMPRESSION CONSTRUCTION_WINDOW_SIZE GRAPH_MAX_DEGREE SEARCH_WINDOW_SIZE TRAINING_THRESHOLD REDUCE COORD_SYSTEM']}];
const K66: Kształt = ['COUNT MAXIDLE VERBATIM ADDSCORES LOAD TIMEOUT STEPS PARAMS DIALECT',{LOAD:['identifier AS'],STEPS:['properties REDUCE type BY MAX expression AS from size',{REDUCE:['type AS property quantile BY sampleSize',{BY:['property direction']}],BY:['BY DIRECTION']}]}];
const K67: Kształt = ['VERBATIM ADDSCORES LOAD TIMEOUT STEPS PARAMS DIALECT',{LOAD:['identifier AS'],STEPS:['properties REDUCE type BY MAX expression AS from size',{REDUCE:['type AS property quantile BY sampleSize',{BY:['property direction']}],BY:['BY DIRECTION']}]}];
const K68: Kształt = ['ON PREFIX FILTER LANGUAGE LANGUAGE_FIELD SCORE SCORE_FIELD MAXTEXTFIELDS TEMPORARY NOOFFSETS NOHL NOFIELDS NOFREQS SKIPINITIALSCAN STOPWORDS'];
const K69: Kształt = ['DD'];
const K70: Kształt = ['PARAMS DIALECT'];
const K71: Kształt = ['DIALECT'];
const K72: Kształt = ['SEARCH VSIM COMBINE LOAD GROUPBY APPLY SORTBY NOSORT FILTER PARAMS TIMEOUT',{SEARCH:['query SCORER YIELD_SCORE_AS'],VSIM:['field vector method FILTER YIELD_SCORE_AS',{method:['type EF_RUNTIME RADIUS']}],COMBINE:['method YIELD_SCORE_AS',{method:['type CONSTANT WINDOW ALPHA']}],GROUPBY:['fields REDUCE',{REDUCE:['type AS property quantile BY sampleSize',{BY:['property direction']}]}],APPLY:['expression AS'],SORTBY:['fields',{fields:['field direction']}],LIMIT:['offset count']}];
const K73: Kształt = ['LIMITED VERBATIM NOSTOPWORDS INKEYS INFIELDS RETURN SUMMARIZE HIGHLIGHT SLOP TIMEOUT INORDER LANGUAGE EXPANDER SCORER SORTBY PARAMS DIALECT',{SUMMARIZE:['FIELDS FRAGS LEN'],HIGHLIGHT:['FIELDS TAGS',{TAGS:['open close']}],SORTBY:['BY DIRECTION'],LIMIT:['from size']}];
const K74: Kształt = ['LIMITED VERBATIM ADDSCORES LOAD TIMEOUT STEPS PARAMS DIALECT',{LOAD:['identifier AS'],STEPS:['properties REDUCE type BY MAX expression AS from size',{REDUCE:['type AS property quantile BY sampleSize',{BY:['property direction']}],BY:['BY DIRECTION']}]}];
const K75: Kształt = ['VERBATIM NOSTOPWORDS INKEYS INFIELDS RETURN SUMMARIZE HIGHLIGHT SLOP TIMEOUT INORDER LANGUAGE EXPANDER SCORER SORTBY PARAMS DIALECT',{SUMMARIZE:['FIELDS FRAGS LEN'],HIGHLIGHT:['FIELDS TAGS',{TAGS:['open close']}],SORTBY:['BY DIRECTION'],LIMIT:['from size']}];
const K76: Kształt = ['DISTANCE TERMS DIALECT',{TERMS:['mode dictionary']}];
const K77: Kształt = ['INCR PAYLOAD'];
const K78: Kształt = ['FUZZY MAX'];
const K79: Kształt = ['SKIPINITIALSCAN'];
const K80: Kształt = ['RETENTION ENCODING CHUNK_SIZE ON_DUPLICATE LABELS IGNORE',{IGNORE:['maxTimeDiff maxValDiff']}];
const K81: Kształt = ['RETENTION CHUNK_SIZE DUPLICATE_POLICY LABELS IGNORE',{IGNORE:['maxTimeDiff maxValDiff']}];
const K82: Kształt = ['RETENTION ENCODING CHUNK_SIZE DUPLICATE_POLICY LABELS IGNORE',{IGNORE:['maxTimeDiff maxValDiff']}];
const K83: Kształt = ['TIMESTAMP RETENTION UNCOMPRESSED CHUNK_SIZE LABELS IGNORE',{IGNORE:['maxTimeDiff maxValDiff']}];
const K84: Kształt = ['LATEST'];
const K85: Kształt = ['key timestamp value'];
const K86: Kształt = ['SELECTED_LABELS LATEST'];
const K87: Kształt = ['label REDUCE'];
const K88: Kształt = ['LATEST FILTER_BY_TS FILTER_BY_VALUE COUNT ALIGN AGGREGATION',{FILTER_BY_VALUE:['min max'],AGGREGATION:['ALIGN type timeBucket BUCKETTIMESTAMP EMPTY']}];
const K89: Kształt = ['CAPACITY ERROR EXPANSION NOCREATE NONSCALING'];
const K90: Kształt = ['EXPANSION NONSCALING'];
const K91: Kształt = ['CAPACITY NOCREATE'];
const K92: Kształt = ['BUCKETSIZE MAXITERATIONS EXPANSION'];
const K93: Kształt = ['item incrementBy'];
const K94: Kształt = ['name weight'];
const K95: Kształt = ['width depth decay'];
const K96: Kształt = ['COMPRESSION'];
const K97: Kształt = ['COMPRESSION OVERRIDE'];

/** Metoda klienta → numer argumentu → kształt jego opcji. */
export const OPCJE_METOD = {
  scanIterator: { 0: K1 },
  hScanIterator: { 1: K2 },
  hScanValuesIterator: { 1: K2 },
  hScanNoValuesIterator: { 1: K2 },
  sScanIterator: { 1: K2 },
  zScanIterator: { 1: K2 },
  auth: { 0: K3 },
  bgSave: { 0: K4 },
  bitCount: { 1: K5 },
  bitFieldRo: { 1: K6 },
  bitField: { 1: K7 },
  blmPop: { 3: K8 },
  bzmPop: { 3: K8 },
  clientKill: { 0: K9 },
  clientList: { 0: K10 },
  clientTracking: { 1: K11 },
  clusterAddSlotsRange: { 0: K12 },
  clusterDelSlotsRange: { 0: K12 },
  clusterFailover: { 0: K13 },
  clusterReset: { 0: K13 },
  commandList: { 0: K14 },
  copy: { 2: K15 },
  delEx: { 1: K16 },
  evalRo: { 1: K17 },
  eval: { 1: K17 },
  evalShaRo: { 1: K17 },
  evalSha: { 1: K17 },
  fCall: { 1: K17 },
  fCallRo: { 1: K17 },
  functionListWithCode: { 0: K18 },
  functionList: { 0: K18 },
  functionLoad: { 1: K19 },
  functionRestore: { 1: K13 },
  geoAdd: { 1: K20, 2: K21 },
  geoRadiusRoWith: { 1: K22, 5: K23 },
  geoRadiusRo: { 1: K22, 4: K23 },
  geoRadiusStore: { 1: K22, 5: K24 },
  geoRadiusWith: { 1: K22, 5: K23 },
  geoRadius: { 1: K22, 4: K23 },
  geoRadiusByMemberRoWith: { 5: K23 },
  geoRadiusByMemberRo: { 4: K23 },
  geoRadiusByMemberStore: { 5: K24 },
  geoRadiusByMemberWith: { 5: K23 },
  geoRadiusByMember: { 4: K23 },
  geoSearchWith: { 1: K22, 2: K25, 4: K23 },
  geoSearch: { 1: K22, 2: K25, 3: K23 },
  geoSearchStore: { 2: K22, 3: K25, 4: K24 },
  getEx: { 1: K26 },
  hello: { 1: K27 },
  hGetEx: { 2: K28 },
  hScan: { 2: K29 },
  hScanNoValues: { 2: K29 },
  hSetEx: { 2: K30 },
  hotkeysStart: { 0: K31 },
  lcsIdxWithMatchLen: { 2: K32 },
  lcsIdx: { 2: K32 },
  lmPop: { 2: K8 },
  lPosCount: { 3: K33 },
  lPos: { 2: K33 },
  memoryUsage: { 1: K34 },
  migrate: { 5: K35 },
  mSetEx: { 1: K30 },
  restore: { 3: K36 },
  scan: { 1: K37 },
  set: { 2: K38 },
  sortRo: { 1: K39 },
  sortStore: { 2: K39 },
  sort: { 1: K39 },
  sScan: { 2: K29 },
  xAddNoMkStream: { 3: K40 },
  xAdd: { 3: K40 },
  xAutoClaimJustId: { 5: K8 },
  xAutoClaim: { 5: K8 },
  xClaimJustId: { 5: K41 },
  xClaim: { 5: K41 },
  xCfgSet: { 1: K42 },
  xGroupCreate: { 3: K43 },
  xGroupSetId: { 3: K44 },
  xPendingRange: { 5: K45 },
  xRange: { 3: K8 },
  xRead: { 0: K46, 1: K47 },
  xReadGroup: { 2: K46, 3: K48 },
  xRevRange: { 3: K8 },
  xSetId: { 2: K49 },
  xTrim: { 3: K50 },
  zAddIncr: { 1: K51, 2: K52 },
  zAdd: { 1: K51, 2: K53 },
  zInterWithScores: { 0: K54, 1: K55 },
  zInter: { 0: K54, 1: K55 },
  zInterStore: { 1: K54, 2: K55 },
  zmPop: { 2: K8 },
  zRangeWithScores: { 3: K56 },
  zRange: { 3: K56 },
  zRangeByLex: { 3: K57 },
  zRangeByScoreWithScores: { 3: K57 },
  zRangeByScore: { 3: K57 },
  zRangeStore: { 4: K56 },
  zScan: { 2: K29 },
  zUnionWithScores: { 0: K54, 1: K55 },
  zUnion: { 0: K54, 1: K55 },
  zUnionStore: { 1: K54, 2: K55 },
  vAdd: { 3: K58 },
  vSim: { 2: K59 },
  vSimWithScores: { 2: K59 },
} as const;

/** To samo dla modułów (`json`, `ft`, `ts`…). */
export const OPCJE_MODUŁÓW = {
  json: {
    arrIndex: { 3: K60 },
    arrLen: { 1: K61 },
    arrPop: { 1: K62 },
    clear: { 1: K61 },
    debugMemory: { 1: K61 },
    del: { 1: K61 },
    forget: { 1: K61 },
    get: { 1: K61 },
    mSet: { 0: K63 },
    objKeys: { 1: K61 },
    objLen: { 1: K61 },
    set: { 3: K64 },
    strAppend: { 2: K61 },
    strLen: { 1: K61 },
    type: { 1: K61 },
  },
  ft: {
    alter: { 1: K65 },
    aggregateWithCursor: { 2: K66 },
    aggregate: { 2: K67 },
    create: { 1: K65, 2: K68 },
    cursorRead: { 2: K8 },
    dropIndex: { 1: K69 },
    explain: { 2: K70 },
    explainCli: { 2: K71 },
    hybrid: { 1: K72 },
    profileSearch: { 2: K73 },
    profileAggregate: { 2: K74 },
    searchNoContent: { 2: K75 },
    search: { 2: K75 },
    spellCheck: { 2: K76 },
    sugAdd: { 3: K77 },
    sugGetWithPayloads: { 2: K78 },
    sugGetWithScoresWithPayloads: { 2: K78 },
    sugGetWithScores: { 2: K78 },
    sugGet: { 2: K78 },
    synUpdate: { 3: K79 },
  },
  ts: {
    add: { 3: K80 },
    alter: { 1: K81 },
    create: { 1: K82 },
    decrBy: { 2: K83 },
    get: { 1: K84 },
    incrBy: { 2: K83 },
    mAdd: { 0: K85 },
    mGetSelectedLabels: { 2: K84 },
    mGetWithLabels: { 1: K86 },
    mGet: { 1: K84 },
    mRangeGroupBy: { 3: K87, 4: K88 },
    mRangeSelectedLabelsGroupBy: { 4: K87, 5: K88 },
    mRangeSelectedLabels: { 4: K88 },
    mRangeWithLabelsGroupBy: { 3: K87, 4: K88 },
    mRangeWithLabels: { 3: K88 },
    mRange: { 3: K88 },
    mRevRangeGroupBy: { 3: K87, 4: K88 },
    mRevRangeSelectedLabelsGroupBy: { 4: K87, 5: K88 },
    mRevRangeSelectedLabels: { 4: K88 },
    mRevRangeWithLabelsGroupBy: { 3: K87, 4: K88 },
    mRevRangeWithLabels: { 3: K88 },
    mRevRange: { 3: K88 },
    range: { 3: K88 },
    revRange: { 3: K88 },
  },
  bf: {
    insert: { 2: K89 },
    reserve: { 3: K90 },
  },
  cf: {
    insert: { 2: K91 },
    insertNX: { 2: K91 },
    reserve: { 2: K92 },
  },
  cms: {
    incrBy: { 1: K93 },
    merge: { 1: K94 },
  },
  topK: {
    incrBy: { 1: K93 },
    reserve: { 2: K95 },
  },
  tDigest: {
    create: { 1: K96 },
    merge: { 2: K97 },
  },
} as const;

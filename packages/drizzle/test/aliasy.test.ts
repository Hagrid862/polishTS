import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as oryginał from 'drizzle-orm';
import * as polskie from '../dist/index.js';

const NAZWY = [
  ['KonfiguracjaBazowaWidoku', 'ViewBaseConfig'],
  ['relacjaZAliasem', 'aliasedRelation'],
  ['zwiążJeśliParametr', 'bindIfParam'],
  ['utwórzPomocnikiRelacjiTabeli', 'createTableRelationsHelpers'],
  ['rodzajEncji', 'entityKind'],
  ['wyodrębnijKonfiguracjęRelacjiTabel', 'extractTablesRelationalConfig'],
  ['pobierzOperatory', 'getOperators'],
  ['pobierzOperatorySortowania', 'getOrderByOperators'],
  ['maWłasnyRodzajEncji', 'hasOwnEntityKind'],
  ['czyMająTeSameKlucze', 'haveSameKeys'],
  ['czyKoderWartościSterownika', 'isDriverValueEncoder'],
  ['przypiszAliasKolumnomWSqlZAliasem', 'mapColumnsInAliasedSQLToAlias'],
  ['przypiszAliasKolumnomWSql', 'mapColumnsInSQLToAlias'],
  ['odwzorujWierszRelacyjny', 'mapRelationalRow'],
  ['pustyDekoder', 'noopDecoder'],
  ['pustyKoder', 'noopEncoder'],
  ['pusteOdwzorowanie', 'noopMapper'],
  ['znormalizujRelację', 'normalizeRelation'],
  ['dekoderTekstu', 'textDecoder'],
] as const;

test('wewnętrzne eksporty drizzle mają polskie nazwy', () => {
  for (const [polska, angielska] of NAZWY) {
    assert.notEqual(oryginał[angielska], undefined, angielska);
    assert.equal(polskie[polska], oryginał[angielska], polska);
  }
});

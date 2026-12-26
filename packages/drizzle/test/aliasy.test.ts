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

// Te dwie dokładają polskie klucze do operatorów, więc nie są tą samą funkcją co w drizzle.
test('pobierzOperatory oddaje operatory drizzle z polskimi nazwami', () => {
  const operatory = polskie.pobierzOperatory();
  assert.ok(operatory.eq === oryginał.eq);
  assert.ok(operatory.równe === oryginał.eq);
  assert.ok(polskie.pobierzOperatorySortowania().rosnąco === oryginał.asc);
});

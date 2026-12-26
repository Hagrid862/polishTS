import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzPolecenie } from '../src/index.js';

test('polskie nazwy haków i aliasy składowych', () => {
  let ślad = '';
  const główne = utwórzPolecenie('x');
  główne.dodajHak('przedAkcją', () => { ślad += '>'; }).dodajHak('poAkcji', () => { ślad += '<'; });
  const pod = główne.polecenie('kup').opcja('-i, --ile <n>', 'liczba', '1').akcja(() => { ślad += 'a'; });
  główne.parsuj(['kup'], { from: 'user' });
  assert.equal(ślad, '>a<');
  assert.deepEqual(główne.polecenia, [pod]);
  assert.equal(pod.nadrzędne, główne);
  assert.equal(pod.listaOpcji[0]!.flags, '-i, --ile <n>');
});

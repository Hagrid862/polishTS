import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { describe, it } from 'node:test';
import { BłądPołączeniaPrismy, BłądWalidacjiPrismy, BłądZapytaniaPrismy, czyBrakRekordu, czyNaruszaKluczObcy, czyNaruszaUnikalność, spolszcz } from '../src/index.js';
import { AtrapaKlienta, type User } from './atrapa.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const skrypt = `
const { przykład } = await import('./test/przyklad.plts');
const { AtrapaKlienta } = await import('./test/atrapa.ts');
console.log(JSON.stringify(await przykład(new AtrapaKlienta())));
`;

describe('@polishts/prisma', () => {
  it('uruchamia przykład napisany w PolishTS', () => {
    const wynik = spawnSync(process.execPath, ['--experimental-strip-types', '--import', '@polishts/node/register', '--input-type=module', '-e', skrypt], { encoding: 'utf8', timeout: 20000 });
    assert.equal(wynik.status, 0, wynik.stderr);
    assert.deepEqual(JSON.parse(wynik.stdout), { email: 'ola@example.com', powtórzony: true, suma: 4, imiona: ['Ola', null], brak: null });
  });

  it('zachowuje generyczne typy operacji', async () => {
    const baza = spolszcz(new AtrapaKlienta());
    await baza.user.utwórz({ data: { email: 'a@b.pl' } });
    const całe = await baza.user.znajdźWiele();
    potwierdź<Równe<typeof całe, User[]>>();
    const wybrane = await baza.user.znajdźWiele({ select: { id: true } });
    potwierdź<Równe<keyof (typeof wybrane)[number], 'id'>>();
    assert.deepEqual(wybrane, [{ id: 1 }]);
    assert.equal(await baza.user.count(), 1);
    // Atrapa nie ma `$connect` ani `update`, więc ich polskich nazw też nie ma w typie.
    potwierdź<Równe<Extract<keyof typeof baza, 'połącz'>, never>>();
    potwierdź<Równe<Extract<keyof typeof baza.user, 'popraw'>, never>>();
  });

  it('rozpoznaje błędy ze środowiska CommonJS używanego przez wygenerowanych klientów', () => {
    const runtime: typeof import('@prisma/client/runtime/library') = createRequire(import.meta.url)('@prisma/client/runtime/library');
    for (const [code, check] of [['P2002', czyNaruszaUnikalność], ['P2003', czyNaruszaKluczObcy], ['P2025', czyBrakRekordu]] as const) {
      const error = new runtime.PrismaClientKnownRequestError('test', { code, clientVersion: '6' });
      assert.ok(error instanceof BłądZapytaniaPrismy);
      assert.ok(check(error));
      assert.equal(check({ code }), false);
    }
    assert.ok(new runtime.PrismaClientInitializationError('test', '6') instanceof BłądPołączeniaPrismy);
    assert.ok(new runtime.PrismaClientValidationError('test', { clientVersion: '6' }) instanceof BłądWalidacjiPrismy);
  });

  it('wycofuje zmiany przez opakowaną transakcję i rozpoznaje kody błędów', async () => {
    const baza = spolszcz(new AtrapaKlienta());
    await assert.rejects(
      baza.transakcja(async (transakcja) => {
        await transakcja.user.utwórz({ data: { email: 'a@b.pl' } });
        await transakcja.user.utwórz({ data: { email: 'a@b.pl' } });
      }),
      (błąd) => czyNaruszaUnikalność(błąd) && błąd instanceof BłądZapytaniaPrismy,
    );
    assert.equal(await baza.user.zlicz(), 0);
    await assert.rejects(baza.user.skasuj({ where: { id: 9 } }), czyBrakRekordu);
  });
});

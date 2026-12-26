import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { BłądZapytaniaPrismy, czyNaruszaUnikalność, spolszcz } from '../src/index.js';

/** Nie przechodzi sprawdzania typów, jeśli te dwa typy nie są identyczne. */
type Równe<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
const potwierdź = <T extends true>(): T | void => {};

const pole = (name: string, type: string, kind = 'scalar', isList = false) => ({ name, type, kind, isList });
/** Kształt `_runtimeDataModel` wygenerowanego klienta. Pole `dane` celowo nazywa się jak słowo kluczowe. */
const MODELE = {
  User: { fields: [pole('id', 'Int'), pole('email', 'String'), pole('dane', 'Json'), pole('wiek', 'Int'), pole('posty', 'Post', 'object', true)] },
  Post: { fields: [pole('id', 'Int'), pole('tytuł', 'String'), pole('autor', 'User', 'object')] },
};

/** Klient, który tylko zapamiętuje, z czym wywołano operację. */
function atrapa(wynik: () => unknown = () => null) {
  const wywołania: unknown[] = [];
  const operacja = (argumenty?: unknown) => {
    wywołania.push(argumenty);
    return { then: (tak: (w: unknown) => unknown, nie?: (b: unknown) => unknown) => Promise.resolve(wynik()).then(tak, nie) };
  };
  const user = Object.fromEntries(['findMany', 'update', 'create', 'createMany', 'groupBy', 'aggregate'].map((n) => [n, operacja]));
  const klient = { _runtimeDataModel: { models: MODELE }, user };
  return { baza: spolszcz(klient) as any, wywołania };
}

/** Model z typami w tym samym miejscu, co w wygenerowanym kliencie. */
interface Delegat {
  [K: symbol]: {
    types: {
      payload: { name: 'User'; objects: {}; scalars: { id: number; email: string }; composites: {} };
      operations: { findMany: { args: { where?: { email?: string | { endsWith?: string } }; select?: { id?: boolean; email?: boolean } | null; take?: number }; result: unknown } };
    };
  };
  findMany(args?: { take?: number }): Promise<string>;
}

describe('@polishts/prisma: argumenty po polsku', () => {
  it('przekłada warunki, wybór i sortowanie, a pól schematu i wartości nie rusza', async () => {
    const { baza, wywołania } = atrapa();
    await baza.user.znajdźWiele({
      gdzie: { dane: { równy: { gdzie: 1 } }, lub: [{ wiek: { większeNiż: 1 } }], przeczenie: { email: { kończySięNa: '.pl' } }, posty: { którykolwiek: { tytuł: { zawiera: 'a' } } } },
      wybierz: { email: true, posty: { gdzie: { autor: { jest: { wiek: { równy: 2 } } } }, weź: 2 }, _zlicz: { wybierz: { posty: true } } },
      uporządkuj: [{ email: { kierunek: 'asc', puste: 'last' } }, { posty: { _zlicz: 'desc' } }],
      przeskocz: 1,
    });
    assert.deepEqual(wywołania[0], {
      where: { dane: { equals: { gdzie: 1 } }, OR: [{ wiek: { gt: 1 } }], NOT: { email: { endsWith: '.pl' } }, posty: { some: { tytuł: { contains: 'a' } } } },
      select: { email: true, posty: { where: { autor: { is: { wiek: { equals: 2 } } } }, take: 2 }, _count: { select: { posty: true } } },
      orderBy: [{ email: { sort: 'asc', nulls: 'last' } }, { posty: { _count: 'desc' } }],
      skip: 1,
    });
  });

  it('przekłada dane, także zapisy zagnieżdżone, a zawartości JSON nie rusza', async () => {
    const { baza, wywołania } = atrapa();
    await baza.user.popraw({
      gdzie: { id: 1 },
      dane: { dane: { ustaw: 1 }, wiek: { zwiększ: 1 }, posty: { poprawWiele: { gdzie: { id: 2 }, dane: { tytuł: { ustaw: 'x' } } }, utwórz: [{ tytuł: 'y' }], połączLubUtwórz: { gdzie: { id: 3 }, utwórz: { tytuł: 'z' } }, rozłącz: [{ id: 4 }] } },
    });
    assert.deepEqual(wywołania[0], {
      where: { id: 1 },
      data: { dane: { ustaw: 1 }, wiek: { increment: 1 }, posty: { updateMany: { where: { id: 2 }, data: { tytuł: { set: 'x' } } }, create: [{ tytuł: 'y' }], connectOrCreate: { where: { id: 3 }, create: { tytuł: 'z' } }, disconnect: [{ id: 4 }] } },
    });
  });

  it('dodaje polskie nazwy pól wyników bez zmiany wartości', async () => {
    const paczka = atrapa(() => ({ count: 2 }));
    assert.equal((await paczka.baza.user.utwórzWiele({ dane: [] })).liczba, 2);
    const grupy = atrapa(() => [{ wiek: 1, _count: { _all: 3 }, _avg: { wiek: 1 } }]);
    const [grupa] = await grupy.baza.user.grupuj({ według: ['wiek'], _zlicz: { _all: true }, mając: { wiek: { _średnia: { większeNiż: 0 } } } });
    assert.deepEqual(grupy.wywołania[0], { by: ['wiek'], _count: { _all: true }, having: { wiek: { _avg: { gt: 0 } } } });
    assert.equal(grupa._zlicz._all, 3);
    assert.equal(grupa._średnia.wiek, 1);
    assert.deepEqual(Object.keys(grupa), ['wiek', '_count', '_avg']);
    const rekordy = atrapa(() => [{ dane: { _count: 1 }, posty: [{ id: 1 }], _count: { posty: 1 } }]);
    const [rekord] = await rekordy.baza.user.znajdźWiele({ dołącz: { posty: true, _zlicz: true } });
    assert.equal(rekord._zlicz.posty, 1);
    assert.equal(rekord.dane._zlicz, undefined);
  });

  it('przekłada opcje transakcji, pola zdarzeń i pola błędów', async () => {
    let opcje: unknown;
    let obsługa!: (zdarzenie: object) => void;
    const baza = spolszcz({
      $transaction: async (_: unknown, o?: unknown) => ((opcje = o), []),
      $on: (nazwa: 'query', f: (zdarzenie: object) => void) => void (nazwa === 'query' && (obsługa = f)),
    });
    await baza.transakcja([], { poziomIzolacji: 'Serializable' });
    assert.deepEqual(opcje, { isolationLevel: 'Serializable' });
    const zapytania: unknown[] = [];
    baza.gdy('zapytanie', (z) => zapytania.push([z.zapytanie, z.czasTrwania]));
    obsługa({ query: 'SELECT 1', duration: 3 });
    assert.deepEqual(zapytania, [['SELECT 1', 3]]);
    const błąd: unknown = new PrismaClientKnownRequestError('x', { code: 'P2002', clientVersion: '6', meta: { target: ['email'] } });
    assert.ok(czyNaruszaUnikalność(błąd));
    assert.ok(błąd instanceof BłądZapytaniaPrismy);
    potwierdź<Równe<typeof błąd.kod, string>>();
    assert.equal(błąd.kod, 'P2002');
    assert.equal(błąd.wersjaKlienta, '6');
    assert.deepEqual(błąd.metadane, { target: ['email'] });
  });

  it('typy przyjmują polskie klucze i zawężają wynik', async () => {
    const baza = spolszcz({ user: null as unknown as Delegat });
    const sprawdź = async () => {
      const wybrane = await baza.user.znajdźWiele({ gdzie: { email: { kończySięNa: '.pl' } }, wybierz: { id: true }, weź: 1 });
      potwierdź<Równe<keyof (typeof wybrane)[number], 'id'>>();
      potwierdź<Równe<Awaited<ReturnType<typeof angielskie>>, string>>();
      // @ts-expect-error nieznany klucz
      await baza.user.znajdźWiele({ gdzie: { emial: 'a' } });
      // @ts-expect-error zły typ wartości
      await baza.user.znajdźWiele({ weź: '1' });
    };
    const angielskie = () => baza.user.znajdźWiele({ take: 1 });
    assert.equal(typeof sprawdź, 'function');
  });
});

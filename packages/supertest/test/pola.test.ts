import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import express from 'express';
import { żądanie } from '../dist/index.js';

const aplikacja = express();
aplikacja.get('/', (_req, res) => void res.send('ok'));

describe('pola żądania', () => {
  it('udostępnia pod polskimi nazwami serwer, żądanie i odpowiedź', async () => {
    const zapytanie = żądanie(aplikacja).pobierz('/').agent(false);
    assert.equal(zapytanie.żądanie, undefined);
    const wynik = await zapytanie;
    assert.equal(wynik.tekst, 'ok');
    assert.equal(zapytanie.aplikacja, (zapytanie.oryginał as any).app);
    assert.equal(zapytanie.żądanie, (zapytanie.oryginał as any).req);
    assert.equal(zapytanie.żądanie!.method, 'GET');
    assert.equal(zapytanie.odpowiedź, (zapytanie.oryginał as any).res);
    assert.equal(zapytanie.odpowiedź!.statusCode, 200);
  });
});

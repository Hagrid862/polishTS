import { test } from 'node:test';
import assert from 'node:assert/strict';
import { utwórzSerwer } from '../src/index.js';

test('default 404 and schema validation messages are Polish', async () => {
  const serwer = utwórzSerwer();
  serwer.post('/a', { schema: { body: { type: 'object', required: ['imię'], properties: { imię: { type: 'string', minLength: 2 } } } } }, async () => 'ok');
  const brak = await serwer.inject('/nie-ma');
  assert.deepEqual(brak.json(), { message: 'Nie znaleziono trasy GET:/nie-ma', error: 'Nie znaleziono', statusCode: 404 });
  const złe = await serwer.inject({ method: 'POST', url: '/a', payload: {} });
  assert.equal(złe.statusCode, 400);
  assert.equal(złe.json().message, "treść brakuje wymaganej właściwości 'imię'");
  const krótkie = await serwer.inject({ method: 'POST', url: '/a', payload: { imię: 'a' } });
  assert.equal(krótkie.json().message, 'treść/imię nie może być krótsze niż 2 znaków');
  await serwer.close();
});

test('a custom not-found handler replaces the default', async () => {
  const serwer = utwórzSerwer();
  serwer.setNotFoundHandler((_żądanie, odpowiedź) => odpowiedź.code(404).send('własne'));
  assert.equal((await serwer.inject('/nie-ma')).body, 'własne');
  await serwer.close();
});

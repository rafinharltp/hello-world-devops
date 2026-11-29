const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createApp } = require('./server');

test('a aplicação responde Hello World na rota principal', async (context) => {
  const server = createApp().listen(0, '127.0.0.1');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const home = await fetch(baseUrl);
  assert.equal(home.status, 200);
  assert.match(home.headers.get('content-type'), /^text\/html/);
  assert.match(await home.text(), /<h1>Hello World<\/h1>/);

  const missing = await fetch(`${baseUrl}/inexistente`);
  assert.equal(missing.status, 404);
  assert.equal(await missing.text(), 'Not Found');
});

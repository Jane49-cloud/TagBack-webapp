import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';

const { outputFiles } = await build({
  stdin: { contents: "export * from './lib/api'; export * from './lib/utils';", resolveDir: process.cwd() }, bundle: true, write: false, platform: 'node', format: 'esm',
});
const { api, ApiError, safeNext } = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));

test('finder requests omit the session and owner requests include it', async t => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    calls.push(options);
    return Response.json({ ok: true });
  });
  await api('/public/tags/sample/messages', { anonymous: true, method: 'POST', body: { body: 'Found' } });
  await api('/auth/me');
  assert.equal(calls[0].credentials, 'omit');
  assert.equal(calls[0].body, '{"body":"Found"}');
  assert.equal(calls[1].credentials, 'include');
});

for (const [name, response, status] of [
  ['expired session', () => new Response('', { status: 401 }), 401],
  ['gateway failure', () => new Response('<html>bad gateway</html>', { status: 503 }), 503],
  ['invalid success body', () => new Response('bad data'), 502],
  ['lost connection', () => { throw new TypeError('Offline'); }, 0],
]) {
  test(name, async t => {
    t.mock.method(globalThis, 'fetch', async () => response());
    await assert.rejects(api('/auth/me'), err => err instanceof ApiError && err.status === status);
  });
}

test('stalled requests time out and release the timer', async t => {
  let timer;
  t.mock.method(globalThis, 'setTimeout', (fn, ms) => {
    timer = { fn, ms };
    return timer;
  });
  const clear = t.mock.method(globalThis, 'clearTimeout', () => {});
  t.mock.method(globalThis, 'fetch', (_, { signal }) => new Promise((_, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), {once:true});
  }));
  const pending = api('/auth/me');
  assert.equal(timer.ms, 15000);
  timer.fn();
  await assert.rejects(pending, err => err instanceof ApiError && err.status === 408);
  assert.equal(clear.mock.calls[0].arguments[0], timer);
});

test('login returns to an internal page and retains the selected section', () => {
  assert.equal(safeNext('/account?tab=profile#name'), '/account?tab=profile#name');
  for (const value of [null, 'https://example.org', '//example.org', '/\\example.org', '/a/..//example.org']) {
    assert.equal(safeNext(value), '/dashboard');
  }
});

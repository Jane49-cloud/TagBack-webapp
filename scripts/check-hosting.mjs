import assert from 'node:assert/strict';
import { test } from 'node:test';

async function config(t, env) {
  const values = { ...process.env };
  for (const key of ['NEXT_PUBLIC_API_URL', 'NEXT_PUBLIC_SITE_URL', 'HOMUWAY_API_ORIGIN',
    'VERCEL_ENV', 'VERCEL_URL', 'VERCEL_PROJECT_PRODUCTION_URL']) delete values[key];
  const original = process.env;
  process.env = { ...values, ...env };
  t.after(() => { process.env = original; });
  const { default: load } = await import('../next.config.mjs?' + encodeURIComponent(t.name));
  return load('phase-production-build');
}

test('Vercel production proxies the three customer route groups and uses the stable QR domain', async t => {
  const c = await config(t, {
    VERCEL_ENV: 'production', VERCEL_URL: 'preview.example.org',
    VERCEL_PROJECT_PRODUCTION_URL: 'app.example.org',
  });
  assert.equal(c.env.NEXT_PUBLIC_SITE_URL, 'https://app.example.org');
  assert.equal(c.env.NEXT_PUBLIC_API_URL, '/api');
  assert.deepEqual(await c.redirects(), []);
  assert.deepEqual(await c.rewrites(), ['auth','tags','public'].map(prefix => ({
    source: '/api/' + prefix + '/:path*',
    destination: 'https://backend-kappa-seven-82.vercel.app/' + prefix + '/:path*',
  })));
});

test('unconfigured preview stays independent of production accounts', async t => {
  const c = await config(t, { VERCEL_ENV: 'preview', VERCEL_URL: 'preview.example.org' });
  assert.equal(c.env.NEXT_PUBLIC_API_URL, '');
  assert.deepEqual(await c.rewrites(), []);
  assert.ok((await c.redirects()).some(r => r.source === '/login' && r.destination === '/demo'));
});

test('explicit site and API settings preserve local development', async t => {
  const c = await config(t, { NEXT_PUBLIC_API_URL: 'http://localhost:4000/', NEXT_PUBLIC_SITE_URL: 'http://localhost:3000/' });
  assert.equal(c.env.NEXT_PUBLIC_API_URL, 'http://localhost:4000');
  assert.deepEqual(await c.redirects(), []);
  assert.deepEqual(await c.rewrites(), []);
});

test('Android preview downloads as an APK attachment', async t => {
  const c = await config(t, {});
  const route = (await c.headers()).find(entry => entry.source === '/downloads/homuway.apk');
  const headers = Object.fromEntries(route.headers.map(({ key, value }) => [key, value]));
  assert.equal(headers['Content-Type'], 'application/vnd.android.package-archive');
  assert.equal(headers['Content-Disposition'], 'attachment; filename="Homuway.apk"');
});

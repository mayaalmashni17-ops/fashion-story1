// Run against a running production server, locally or on Render.
// Does not create users, change rows, or print any secret values.
import assert from 'node:assert/strict';
const base = (process.env.SMOKE_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
for (const route of ['/', '/shop', '/sizes', '/login', '/cart', '/shop/linen-shirt']) {
  const r = await fetch(base + route, { redirect: 'manual' });
  assert.equal(r.status, 200, route);
  await r.body?.cancel();
  console.log('PASS', route);
}
const health = await fetch(base + '/healthz');
assert.equal(health.status, 200);
assert.deepEqual(await health.json(), { ok: true });
console.log('PASS PostgreSQL health');
const protectedPage = await fetch(base + '/dashboard/invoices', { redirect: 'manual' });
assert.ok([302, 303, 307, 308].includes(protectedPage.status));
assert.match(protectedPage.headers.get('location') || '', /\/login/);
console.log('PASS unauthenticated dashboard redirects to login');
for (const route of ['/seed', '/query', '/shop/this-product-does-not-exist']) {
  const r = await fetch(base + route, { redirect: 'manual' });
  assert.equal(r.status, 404, route);
  await r.body?.cancel();
  console.log('PASS 404', route);
}

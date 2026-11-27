import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveSiteConfig } from '../src/lib/site-config.mjs';

test('local development never indexes', () => {
  const config = resolveSiteConfig({ NODE_ENV: 'development' });
  assert.equal(config.origin, 'http://localhost:3000');
  assert.equal(config.indexable, false);
});
test('production with no domain stays noindex', () => {
  assert.equal(resolveSiteConfig({ NODE_ENV: 'production' }).indexable, false);
});
test('public HTTPS production domain enables indexing', () => {
  const config = resolveSiteConfig({ NODE_ENV: 'production', SITE_URL: 'https://example.com/' });
  assert.equal(config.indexable, true);
  assert.equal(config.origin, 'https://example.com');
});
test('explicit disable and Vercel previews stay noindex', () => {
  assert.equal(resolveSiteConfig({ NODE_ENV: 'production', SITE_URL: 'https://example.com', INDEXING_ENABLED: 'false' }).indexable, false);
  assert.equal(resolveSiteConfig({ NODE_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'example.com', VERCEL_ENV: 'preview' }).indexable, false);
});
test('public development server cannot accidentally index', () => {
  assert.equal(resolveSiteConfig({ NODE_ENV: 'development', SITE_URL: 'https://example.com', INDEXING_ENABLED: 'true' }).indexable, false);
});
test('invalid origins and unsafe forced indexing fail clearly', () => {
  for (const SITE_URL of ['javascript:alert(1)', 'https://user:password@example.com', 'https://example.com/page', 'https://example.com?query=1', 'https://example.com#hash']) {
    assert.throws(() => resolveSiteConfig({ SITE_URL }));
  }
  assert.throws(() => resolveSiteConfig({ NODE_ENV: 'production', SITE_URL: 'http://localhost:3000', INDEXING_ENABLED: 'true' }));
  assert.throws(() => resolveSiteConfig({ NODE_ENV: 'production', SITE_URL: 'http://example.com', INDEXING_ENABLED: 'true' }));
});
test('verification is a trimmed optional token', () => {
  assert.equal(resolveSiteConfig({ GOOGLE_SITE_VERIFICATION: ' abc123 ' }).verification, 'abc123');
  assert.equal(resolveSiteConfig({ GOOGLE_SITE_VERIFICATION: '  ' }).verification, undefined);
});

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const content = JSON.parse(await readFile(new URL('../src/data/pages.json', import.meta.url), 'utf8'));
const base = process.env.AUDIT_BASE_URL || 'http://127.0.0.1:3000';
const origin = process.env.AUDIT_CANONICAL_ORIGIN || 'http://localhost:3000';
const indexable = process.env.AUDIT_EXPECT_INDEX === 'true';
const paths = [...Object.values(content.pages).map(p => p.path), ...content.serviceDetails.map(s => `/dich-vu/${s.slug}`)];
const seenTitles = new Set();
const seenDescriptions = new Set();
for (const path of paths) {
  const response = await fetch(`${base}${path}`, { headers: { 'user-agent': 'Googlebot' } });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/ )?.[1];
  assert.ok(title && !seenTitles.has(title), `${path}: missing or duplicate title`);
  assert.ok(description && !seenDescriptions.has(description), `${path}: missing or duplicate description`);
  seenTitles.add(title); seenDescriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: expected one H1`);
  const canonical = path === '/' ? origin : new URL(path, `${origin}/`).href;
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${path}: expected one canonical`);
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`), `${path}: canonical`);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`), `${path}: og:url`);
  assert.ok(html.includes(`property="og:image" content="${origin}/images/brand/social-cover.jpg"`), `${path}: og:image`);
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1];
  assert.ok(robots && (indexable ? !robots.includes('noindex') : robots.includes('noindex')), `${path}: robots`);
  if (process.env.AUDIT_VERIFICATION) assert.ok(html.includes(`name="google-site-verification" content="${process.env.AUDIT_VERIFICATION}"`), `${path}: verification`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const nodes = schemas.flatMap(schema => schema['@graph'] || [schema]);
  const types = nodes.map(node => node['@type']);
  assert.equal(types.filter(type => type === 'Organization').length, 1, `${path}: Organization`);
  assert.ok(types.includes('WebSite') && types.some(type => ['WebPage','AboutPage','ContactPage'].includes(type)), `${path}: WebSite/WebPage`);
  if (path !== '/') assert.ok(types.includes('BreadcrumbList'), `${path}: BreadcrumbList`);
  if (path.startsWith('/dich-vu/')) assert.ok(types.includes('Service'), `${path}: Service`);
  assert.equal(nodes.length, new Set(nodes.map(node => node['@id'])).size, `${path}: duplicate Schema identities`);
  console.log(`PASS ${path}: status, SSR, unique metadata, canonical, OG, robots, JSON-LD`);
}
const robotsResponse = await fetch(`${base}/robots.txt`);
assert.equal(robotsResponse.status, 200);
const robots = await robotsResponse.text();
assert.match(robots, /User-Agent: \*/i);
if (indexable) {
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Disallow: \/admin/);
  assert.match(robots, /Disallow: \/api/);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
} else {
  assert.match(robots, /Allow: \//);
  assert.ok(!robots.includes('Sitemap:'), 'preview must not advertise a sitemap');
}
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(locations.sort(), indexable ? paths.map(path => path === '/' ? origin : new URL(path, `${origin}/`).href).sort() : []);
for (const path of ['/images/brand/social-cover.jpg', '/favicon.ico']) assert.equal((await fetch(`${base}${path}`)).status, 200, path);
const trackedHtml = await (await fetch(`${base}/dich-vu?utm_source=audit`, { headers: { 'user-agent': 'Googlebot' } })).text();
assert.ok(trackedHtml.includes(`rel="canonical" href="${origin}/dich-vu"`), 'tracking query must not change canonical');
for (const path of ['/admin', '/api/audit-private-route']) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 404, path);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow', path);
}
for (const path of ['/this-page-does-not-exist', '/dich-vu/this-service-does-not-exist']) {
  const response = await fetch(`${base}${path}`, { headers: { 'user-agent': 'Googlebot' } });
  assert.equal(response.status, 404, path);
  assert.match(await response.text(), /name="robots" content="noindex"/);
}
console.log(`PASS robots, sitemap (${locations.length} URLs), favicon, sharing image, true 404/noindex`);

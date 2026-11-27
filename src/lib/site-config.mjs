export function resolveSiteConfig(env = process.env) {
  const configured = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
  const url = new URL(configured);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/') {
    throw new Error('SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.');
  }
  const local = url.hostname === 'localhost' || url.hostname === '::1' || url.hostname === '[::1]' || /^127\./.test(url.hostname) || url.hostname.endsWith('.local');
  const production = env.NODE_ENV === 'production' && (!env.VERCEL_ENV || env.VERCEL_ENV === 'production');
  const indexable = production && !local && url.protocol === 'https:' && env.INDEXING_ENABLED !== 'false';
  if (env.INDEXING_ENABLED === 'true' && production && !indexable) {
    throw new Error('Indexing requires a public HTTPS SITE_URL and a production deployment.');
  }
  return { origin: url.origin, indexable, verification: env.GOOGLE_SITE_VERIFICATION?.trim() || undefined };
}

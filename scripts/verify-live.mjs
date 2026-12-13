/**
 * Smoke-test production URLs (HTTP status + redirect loop guard).
 * Usage: node scripts/verify-live.mjs [baseUrl]
 */
const base = (process.argv[2] ?? 'https://buymarathoncheats.com').replace(/\/$/, '');
const paths = ['/', '/robots.txt', '/sitemap-index.xml', '/blog/esp/', '/products/marathon-cheats/'];
const fetchOpts = {
  redirect: 'follow',
  headers: {
    'User-Agent': 'buymarathoncheats-verify-live/1.0',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  },
  signal: AbortSignal.timeout(25_000),
};

let failed = 0;

for (const p of paths) {
  const url = `${base}${p}`;
  try {
    const res = await fetch(url, fetchOpts);
    const ok = res.status >= 200 && res.status < 400;
    if (res.redirected && res.url === url) {
      console.error(`FAIL redirect-loop ${url}`);
      failed++;
      continue;
    }
    if (!ok) {
      console.error(`FAIL ${res.status} ${url}`);
      failed++;
    } else {
      console.log(`OK   ${res.status} ${url}`);
    }
  } catch (err) {
    console.error(`FAIL fetch ${url} — ${err.message}`);
    failed++;
  }
}

if (failed) process.exit(1);
console.log(`\nLive check passed (${paths.length} URLs).`);
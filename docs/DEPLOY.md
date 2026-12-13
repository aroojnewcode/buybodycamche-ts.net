# Deploy buymarathoncheats.com (Cloudflare Worker)

## Cloudflare Workers build (Git)

In **Workers Builds → Settings → Build**, set:

- **Node version:** `22` (or add repo file `.nvmrc` / `.node-version`)

The production build must **not** use Node 24 with a broken `sharp` native bind—this project pins Node 22 and skips `sharp` when images are already in git.

## Environment variables (Production)

Set in **Cloudflare dashboard → Workers & Pages → buymarathoncheats-net → Settings → Variables and secrets**:

| Name | Type | Purpose |
|------|------|---------|
| `INDEXNOW_KEY` | **Secret** | 8–128 char IndexNow key; build writes `public/{key}.txt` and pings Bing/Yandex after deploy |
| `INDEXNOW_HOST` | Plain | `buymarathoncheats.com` (optional; default in scripts) |

For **GitHub Actions** deploy (`.github/workflows/deploy.yml`), add repository secrets:

- `INDEXNOW_KEY`
- `CLOUDFLARE_API_TOKEN` (Workers deploy)
- `CLOUDFLARE_ACCOUNT_ID`

Generate a key: `openssl rand -hex 16` (or any unique string). Submit the same value to [IndexNow](https://www.indexnow.org/documentation) hosts; the file `https://buymarathoncheats.com/{INDEXNOW_KEY}.txt` must return the key as plain text (created at build time).

After deploy, run live audits:

```bash
npm run audit:post-deploy
# or: npm run verify:live && npm run audit:deploy && npm run audit:security && npm run audit:eeat && npm run audit:psi
```

Security headers (HSTS, Referrer-Policy, X-Frame-Options, Permissions-Policy, `nosniff`) are set in `src/worker.ts` on HTML/asset responses.

**If the live site returns HTTP 500:** redeploy after fixing `src/worker.ts` — the canonical host must **not** be listed in `LEGACY_HOSTS` (that caused a redirect loop on `buymarathoncheats.com`).

## Deploy

```bash
npm ci
# optional local: set INDEXNOW_KEY in .env (see .env.example)
npm run build
npx wrangler deploy
```

## Post-deploy checks

```bash
npm run verify:live
npm run qa:full
```

Expect HTTP **200** for `/`, `/robots.txt`, and `/sitemap-index.xml`.
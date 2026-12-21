# Deploy buybodycamcheats.net (Cloudflare Worker)

Production serves the Astro static build from `dist/` via `src/worker.ts`.

## Build & deploy

```bash
npm ci
npm run deploy
```

`npm run deploy` runs the Astro build then `wrangler deploy`. Wrangler also runs `npm run build` from `wrangler.toml` `[build]` when you use `npx wrangler deploy` alone.

### Cloudflare Workers (Git connected)

In **Workers Builds** settings:

| Field | Value |
|-------|--------|
| **Build command** | `npm run build` *(optional if deploy uses wrangler `[build]`)* |
| **Deploy command** | `npx wrangler deploy` or `npm run deploy` |

Do **not** deploy with `npx wrangler deploy` unless `[build] command` is set in `wrangler.toml` (this repo sets it to `npm run build`).

## Worker settings

In **Cloudflare → Workers & Pages → buybodycamcheats → Settings**:

| Variable | Type | Value |
|----------|------|--------|
| `INDEXNOW_KEY` | Secret | Random hex (optional; enables IndexNow on build) |
| `INDEXNOW_HOST` | Plain | `buybodycamcheats.net` (default in `wrangler.toml`) |

Build publishes `https://buybodycamcheats.net/{INDEXNOW_KEY}.txt` when the secret is set.

## Canonical host

- Canonical: `https://buybodycamcheats.net`
- Legacy hosts (including `buybodycamcheats.org`) redirect in `src/worker.ts` (`LEGACY_HOSTS`) and in `public/_redirects` (BF6-era URLs → bodycam routes).
- **Do not** add `buybodycamcheats.net` to `LEGACY_HOSTS` (redirect loop).
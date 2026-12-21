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
| **Deploy command** | `npm run deploy` (recommended) or `npx wrangler deploy` |
| **Node.js version** | **22.19.0+** (`.nvmrc` in repo; or set env `NODE_VERSION=22.19.0` in Builds) |

Wrangler 4.176+ requires Node ≥22.19.0. This repo pins **wrangler@4.172.1** for compatibility; prefer upgrading the build image to 22.19+ via `.nvmrc`.

`wrangler.toml` `[build]` runs `npm run build` before deploy so `dist/` exists.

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
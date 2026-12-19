# Deploy cheats-isle.net (Cloudflare Worker)

Production serves the Astro static build from `dist/` via `src/worker.ts`.

## Build & deploy

```bash
npm ci
npm run build
npx wrangler deploy
```

## Worker settings

In **Cloudflare → Workers & Pages → che-ts-isle → Settings**:

| Variable | Type | Value |
|----------|------|--------|
| `INDEXNOW_KEY` | Secret | Random hex (optional; enables IndexNow on build) |
| `INDEXNOW_HOST` | Plain | `cheats-isle.net` (default in `wrangler.toml`) |

Build publishes `https://cheats-isle.net/{INDEXNOW_KEY}.txt` when the secret is set.

## Canonical host

- Canonical: `https://cheats-isle.net`
- Legacy game domains redirect in `src/worker.ts` (`LEGACY_HOSTS`) and in `public/_redirects` (BF6-era URLs → Isle routes).
- **Do not** add `cheats-isle.net` to `LEGACY_HOSTS` (redirect loop).
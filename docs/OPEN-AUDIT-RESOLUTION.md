# Open audit items — resolution log (2026-12-12)

## Completed in repo (no production access required)

| Item | Fix |
|------|-----|
| Astro `/go/*` route warnings | Removed duplicate `src/pages/go/[slug].astro`; checkout uses `astro.config.mjs` redirects only (warnings gone). |
| Mobile LCP payload | Hero srcset/preload now lead with **400w** (`HERO_IMAGE_WIDTHS`); lab mobile perf **91**, TBT **50 ms** (`lighthouse-lcp-400-summary.json`). Mobile **LCP still ~3.2 s** (hero image below H1 on narrow viewports). |
| Security headers | `src/worker.ts` adds HSTS, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, plus existing `nosniff` + cache rules. |
| Security audit script | `npm run audit:security` → `docs/security-headers-audit.json` |
| Deploy fingerprint | `npm run audit:deploy` → `docs/deploy-fingerprint.json` |
| E-E-A-T (local) | `npm run audit:eeat` — **PASS** on `dist/about/index.html` |
| PageSpeed API wrapper | `npm run audit:psi` → `docs/psi-summary.json` (needs `PAGESPEED_API_KEY` to avoid 429) |
| Post-deploy bundle | `npm run audit:post-deploy` chains live checks |
| IndexNow wiring | `INDEXNOW_KEY` via `.env` or CI secret; `prepare-indexnow-key.mjs` + `indexnow.mjs` already in `npm run build` |
| `.env.example` | Documents `INDEXNOW_KEY`, `PAGESPEED_API_KEY` |

## Blocked — needs your environment

| Item | Blocker | What you do |
|------|---------|-------------|
| Live HTTP / deploy confirm | `buymarathoncheats.com` → **ERR_NAME_NOT_RESOLVED** from this agent (DNS/network) | From your machine: `npm run audit:post-deploy` or open the site in a browser. |
| Latest build on production | Cannot compare live HTML to fingerprint until DNS works | `npm run deploy` (or your CI), then `npm run audit:deploy` — all checks must **PASS**. |
| PageSpeed / field CWV | PSI API **HTTP 429** without API key; browser PSI not automated here | Add `PAGESPEED_API_KEY` to `.env`, run `npm run audit:psi`, or use [PageSpeed Insights](https://pagespeed.web.dev/). |
| IndexNow ping | **`INDEXNOW_KEY` not set** locally or in CI | Generate key → Cloudflare/GitHub **secret** → rebuild/deploy so `/{key}.txt` is live; build logs `IndexNow: submitted …`. |
| Security headers on live | Worker must be **deployed** | After `wrangler deploy`, `npm run audit:security` should show HSTS + policy headers. |
| External Python SEO scripts | Optional | Use `npm run audit:eeat` (Node) or clone Agentic SEO Skill separately if needed |

## Mobile LCP / FCP note

Lab after 400w + self-hosted fonts + inlined CSS:

- FCP **2.1 s** (still above 1.8 s “good”)
- LCP **3.2 s** (still above 2.5 s “good”) — LCP element remains hero `<img>` discovered after first column content

Further gains without changing layout would need CDN/edge tuning or smaller hero assets; reordering columns would change mobile UI (not done).

## Quick commands after you deploy

```bash
cd w-rframehacks.org-main
# set INDEXNOW_KEY and PAGESPEED_API_KEY in .env or CI secrets first
npm run build && npm run deploy
npm run audit:post-deploy
```
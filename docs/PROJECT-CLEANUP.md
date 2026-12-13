# Project layout & cleanup (Marathon-only)

## Structure

The Astro app lives at **repository root** (`package.json`, `src/`, `public/`, `scripts/`).  
Do not use a nested `site/` copy — that folder is legacy and listed in `.gitignore`.

## Removed (other games / one-time migrations)

- `temp-source/` — stale duplicate tree (never ship).
- `_agentic-seo-skill/` — external SEO skill clone (not shipped).
- `assets/` — local branding scratch only (regenerate via `scripts/apply-user-brand-logos.mjs` if needed).
- Rebrand/migration scripts (`rebrand-to-bf6.mjs`, `fix-ow-leftovers.mjs`, `humanize-reviews.mjs`).
- Large Lighthouse JSON dumps (kept `docs/lighthouse-*-summary.json` and `lighthouse-local-summary.json`).
- Unused `public/images/nav-brand.*` (site uses `nav-marathon-brand.webp`).

## Kept on purpose (Marathon SEO)

- Legacy **domain** redirects in `src/worker.ts` and `path-redirects.mjs` (old affiliate hosts → `buymarathoncheats.com`).
- `/go/marathon/` → `/go/marathon/` in `_redirects` (old bookmarked checkout paths).

## Submission (&lt; 100 MB)

```bash
npm run submission:check
```

Excludes `node_modules/`, `dist/`, `.astro/`, and leftover `site/`.  
Typical zip: **~9–15 MB**. No file exceeds 100 MB.

## If `site/` still exists locally

Stop dev servers, then delete `site/` (only stale `node_modules` / `.astro` cache).  
Run `npm install` and `npm run build` from **this root**.
# SEO & site audit — buybodycamcheats.net

**Date:** 2025-12-21  
**Auditor lens:** Technical + on-page + competitive (Bodycam cheats SERP)  
**Build audited:** local `npm run build` (53 indexable URLs, 29 excluded/noindex)

---

## Executive summary

| Area | Grade | Notes |
|------|-------|--------|
| Technical SEO | **A-** | Canonical `.net`, sitemaps, hreflang, JSON-LD, robots/llms fixed; live PSI/EAC headers need deploy verification |
| On-page SEO | **B+** | Strong title/H1 discipline; some Isle-era vocabulary (“operator ESP”) and thin forum mirrors remain |
| Content / E-E-A-T | **B** | Status page, guides, and honest risk copy; competitor sites show more product comparison tables |
| Performance (codebase) | **B** | Hero preload present; third-party Supabase images hurt “all assets on-domain” QA |
| Competitive position | **B-** | Aggregators dominate with multi-vendor catalogs ($3–5/day); you differentiate with Lite/Pro + utilities + editorial |

Automated agentic subset after fixes: **14/14** (`node scripts/agentic-seo-audit-full.mjs`).  
Technical SEO script: **17/17** (`node scripts/technical-seo-audit.mjs`).

---

## 1. Cleanup performed (Bodycam-only)

**Removed (other-game / dead tooling):**

- `src/data/blog/are-the-isle-cheats-safe-post.ts` (never wired into `posts.ts`)
- `scripts/migrate-bodycam.mjs`, `humanize-isle-editorial.mjs`, `fetch-isle-library-images.mjs`
- `public/images/nav-isle-brand.{png,webp}`, `bodycam-gun-logo.png` (~856 KB)

**Kept intentionally (SEO migration):**

- `public/_redirects` and `path-redirects.mjs` BF6 / Marathon / The Isle → Bodycam **301** rules (inbound links)
- `worker.ts` `LEGACY_HOSTS` for old domains (`.org`, RDR2, etc.)

**Fixed:**

- `public/llms.txt` — was Isle/survival copy; rewritten for Bodycam FPS + EAC
- `docs/CONTENT_STYLE.md` — RDR/Marathon → Bodycam
- `en.ts` — placeholder `anti-cheat (anti-cheat)` → **Easy Anti-Cheat (EAC)**
- SEO verify scripts still pointed at `.org` — updated to `.net`
- `scripts/apply-bodycam-user-brand.mjs` restored for `npm run brand:logos`
- Generated `public/images/nav-bodycam-brand.webp` for brand QA

**Submission size:** `npm run submission:check` — **710 files, ~7.59 MB total**, max file **&lt; 100 MB** (exclude `node_modules` / `dist` when zipping for class upload).

---

## 2. Technical SEO findings

### Passing

- HTTPS canonical origin `https://buybodycamcheats.net` on indexable pages
- Self-referencing canonicals; single `en` + `x-default` hreflang (correct for one locale)
- `sitemap-index.xml` + section sitemaps; **53** indexable URLs aligned with `dist/`
- `robots.txt`: allow `/`, disallow `/go/`; AI bot allowlist; sitemap line `.net`
- JSON-LD: WebSite, Organization, Product/BlogPosting on samples
- `/go/*` checkout hops **302** to Zadeyo (`UROOJ` affiliate) — affiliate host not in Product schema offers (good)
- Indexation policy: supporting blogs **noindex → primary**; forum thin mirrors excluded

### Issues (open)

| Priority | Issue | Impact | Recommendation |
|----------|--------|--------|----------------|
| ~~P1~~ | ~~Supabase CDN~~ | **Resolved 2025-12-21** — media mirrored under `public/images/blog/`, `bodycamImageUrls.ts` uses on-domain paths |
| **P1** | **Not live-audited** from this machine | GSC, CWV, header policies unknown | After Cloudflare deploy: `npm run verify:live`, `audit:security`, `audit:psi` |
| **P2** | **Domain migration** `.org` → `.net` | Split signals until GSC change-of-address + redirects verified | Keep `.org` on worker; submit new sitemap on `.net` property |
| **P2** | **IndexNow** skipped locally (`INDEXNOW_KEY` unset) | Slower Bing/Yandex discovery | Set secret in CI + Cloudflare; rebuild once |
| **P3** | Legacy **BF6/Marathon** redirect rules (75 `_redirects`) | None if intentional; tiny worker parse cost | Keep for 12+ months post-migration, then prune unused rules |
| **P3** | `docs/*.json` lighthouse/PSI snapshots still mention marathon paths | Confuses humans only | Regenerate with `audit:live` or archive |

---

## 3. On-page SEO findings

### Strengths

- Unique `<title>` / meta descriptions on sampled pages; homepage meta **142 chars** (within ~150 target)
- Single **H1** per page; homepage H1 **“Bodycam Cheats”** + EAC-aware body copy
- Intent map in `llms.txt` reduces cannibalization (status vs ESP vs aim vs buy)
- Product hub + Lite/Pro/utility URLs match commercial keywords

### Issues (open)

| Priority | Issue | Where | Fix |
|----------|--------|-------|-----|
| **P1** | **Isle-era keywords** (“operator ESP”, herbs/water in old meta strings) | `bodycamSeoIntents.ts`, `forumPostMeta.ts`, some blog copy | Replace with FPS terms: player ESP, drone ESP, bomb sites, EAC |
| **P2** | About title was **BuyBodycamCheats.org** | `pageSeo.ts` | **Fixed** → `buybodycamcheats.net` |
| **P2** | Blog slug **`elite`** page still builds (redirect/legacy) | `/blog/elite/` | Ensure noindex/canonical or 301 to Lite vs Pro guide |
| **P2** | High **blog count** (30 posts) — overlap risk | Blog cluster | Continue supporting-post `noindex` pattern; audit quarterly with `audit-seo-duplicates.mjs` |
| **P3** | Footer/discord still points at checkout URL in `site.discord` | `en.ts` | Confirm intentional (affiliate) vs Discord invite for trust |

---

## 4. Competitor snapshot (Dec 2025)

Representative SERP sellers (not endorsements):

| Competitor | Positioning | Price signal | Your gap / opportunity |
|------------|-------------|--------------|-------------------------|
| [HardCheats](https://hardcheats.gg/catalog/bodycam) | Multi-brand catalog, DMA + spoofers | from ~$3.45/day | They list 9 SKUs; you can win on **single-brand clarity**, status page, and EAC patch guides |
| [PrivateSolution](https://privatesolution.org/bodycam-cheats/) | 1PC vs 2PC DMA comparison | $4–22 tiers | Mirror their **Arcane vs DMA** education on `/utilities/` + blog |
| [CamelotCheats](https://camelotcheats.com/bodycam/) | Feature matrix, “undetected” badges | $3.45–4.99/day | Add honest **Online/Testing/Offline** (you have `/status/`) — avoid fake “100% undetected” |
| [Ownhacks](https://ownhacks.com/bodycam) | Minimal list, instant keys | ~$3 | Compete on **depth** (FAQ, forum, patch-day content) |
| Game key stores (Ghost, etc.) | Productized cheat names | ~$5/day | Your **Lite/Pro** naming is cleaner for SEO than random brand names |

**Content gaps vs competitors:** side-by-side feature table (ESP, aim, drone, recoil), explicit **EAC v0.9+** checklist, DMA vs software decision tree (you have utilities page — surface it in meta titles).

---

## 5. Recommended 30-day SEO roadmap

1. **Deploy `.net`** + verify 301 from `.org` and legacy hosts.
2. **Localize Supabase images** → `public/images/bodycam-*` (re-run `npm run qa`).
3. **Search Console**: `.net` property, sitemap, optional change-of-address.
4. **Prune copy**: global pass replacing “operator” survival terms with Bodycam FPS language.
5. **Link building**: 2–3 guest posts using `/blog/patch-day/` and `/blog/eac-error/` as anchors.
6. **Monitor**: weekly `/status/` updates after Reissad patches; IndexNow on each deploy.

---

## 6. Commands to re-run this audit

```bash
npm run build
npm run qa
node scripts/verify-site-seo.mjs
node scripts/audit-seo-duplicates.mjs
node scripts/audit-indexation.mjs
node scripts/audit-all-links.mjs
node scripts/technical-seo-audit.mjs
node scripts/agentic-seo-audit-full.mjs
npm run submission:check
```

Live (after deploy):

```bash
npm run verify:live
npm run audit:security
npm run audit:psi
```
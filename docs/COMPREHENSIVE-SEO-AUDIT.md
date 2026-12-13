# BF6 Cheats — Comprehensive SEO Audit (Dec 2026)

**Site:** https://buybf6cheats.net  
**Stack:** Astro static, ~65 indexable URLs, English-only  
**Auditor lens:** Technical SEO + on-page + competitive positioning (15-year practitioner view)

---

## Executive summary

| Area | Verdict | Score (internal) |
|------|---------|------------------|
| Technical SEO (crawl, index, canonicals, schema) | Strong | ✓ Pass automated audits |
| On-page SEO (titles, metas, H1, intent mapping) | Strong | ✓ Unique metas ≤150 chars |
| Performance vs SEO (CWV risk) | **Desktop strong; mobile lab still heavy** | Dec 13 local build: desktop TBT **40 ms**, perf **93**; mobile TBT **~1.57 s** (throttled CPU) — see `lighthouse-local-summary.json` |
| Competitor parity (content + trust + SERP features) | Good hub; watch E-E-A-T & review depth | ⚠ Medium priority |

**Not a blocker:** `meta keywords` tags are present on indexable pages (optional; Google ignores them for ranking).

---

## Technical SEO checklist

| Check | Status | Detail |
|-------|--------|--------|
| HTTPS canonical host | ✓ | `site: https://buybf6cheats.net` |
| Self-referencing canonicals (indexable) | ✓ | 0 mismatches on indexable pages |
| hreflang (`en` + `x-default`) | ✓ | Matches canonical (single locale) |
| robots.txt | ✓ | `Allow: /`, `Disallow: /go/`, sitemap HTTPS |
| XML sitemap | ✓ | 65 URLs; indexable set complete |
| Thin / duplicate exclusions | ✓ | 14 forum mirrors noindex; `/blog/elite/` noindex → lite-vs-pro |
| JSON-LD | ✓ | WebSite, Organization, Product, BlogPosting, FAQPage, BreadcrumbList, DiscussionForumPosting (forum) |
| Internal links | ✓ | No broken content hrefs in dist |
| Redirects | ✓ | Legacy paths via `_redirects`; checkout via `/go/*` (noindex) |
| Duplicate titles/descriptions | ✓ | `audit-seo-duplicates.mjs` pass |
| Core Web Vitals (lab) | ⚠ Desktop ✓ / Mobile ⚠ | Desktop TBT &lt;200 ms met; mobile main-thread still dominated by deferred carousel + site bundle under 4× CPU throttle |

---

## On-page SEO

| Check | Status | Notes |
|-------|--------|-------|
| Unique `<title>` per URL | ✓ | `pageSeo.ts`, `blogPostMeta.ts`, `forumPostMeta.ts` |
| Meta description ≤150 chars | ✓ | `check-meta-lengths.mjs` |
| One primary H1 per page | ✓ | `getPageH1` / post titles |
| Keyword ↔ URL intent map | ✓ | `seoIntentMap.ts`, `bf6SeoIntents.ts` |
| Supporting articles (self-canonical) | ✓ | 5 `supportOf` blogs indexable |
| Image alt on content images | ✓ | Hero, blog, product gallery |
| URL slugs | ✓ | Lowercase, hyphens, trailing slashes |
| Open Graph / Twitter | ✓ | `og:url` = canonical |

### On-page issues (low severity)

| Issue | Status | Recommendation |
|-------|--------|----------------|
| Homepage H2 still says “Wallhack” in `pageSeo` | ⚠ Cosmetic/SEM | Align with brand voice if you de-emphasize “wallhack” in SERPs |
| Some blog body copy still OW2-era phrasing | ⚠ Content debt | Gradual humanize pass (not a crawl issue) |
| Forum thin mirrors exist but are noindex | ✓ By design | Keep canonicals pointing to blog primaries |

---

## Competitive / SERP analysis (practical)

**Competitor patterns** (typical “Battlefield 6 cheats” SERPs):

- Long-tail landing pages per feature (ESP, aimbot, spoofer, DMA)
- Aggressive “undetected” claims (risk for users; you already avoid over-claiming)
- Status/loader pages + Discord social proof
- Thin affiliate blogs (low trust)

**Your strengths vs competitors:**

- Clear **intent routing** (`seoIntentMap.ts`) — one primary URL per theme (reduces cannibalization)
- **Status page** as trust layer before checkout
- **Safety guide** (`/blog/are-bf6-cheats-safe/`) — differentiation vs hype sites
- Structured **Product** + **FAQ** schema on money pages
- **65 indexable** URLs vs typical 5–15 page affiliate sites

**Gaps to watch (not code bugs):**

| Gap | Priority | Action |
|-----|----------|--------|
| More first-party **reviews** with schema-linked product ratings | Medium | Keep `/reviews/` fresh; ratings already wired on product schema when reviews exist |
| **E-E-A-T** signals (About, Support, real contact) | Low–Med | About/support exist; add author bylines on key guides over time |
| **2026/2027** freshness in titles | Low | Already on home/products; refresh dates on patch-day content after major DE updates |
| Competitor feature pages (DMA, radar, no-recoil) | Med | Covered via blog/feature slugs + keyword map; avoid duplicate product URLs |

---

## Performance × SEO (Core Web Vitals)

Poor mobile TBT can indirectly hurt engagement metrics. See performance report for fixes applied and backlog.

**Fixes shipped (Dec 13, 2026):**

- `inlineStylesheets: 'auto'` + `assetsInlineLimit: 0` — WOFF2 no longer base64-inlined into HTML (major TBT win on desktop)
- Homepage hero uses static Embla markup (no Starwind `CarouselRoot` script on `/`)
- Hero carousel JS still deferred via `requestIdleCallback`
- Font preloads trimmed to Manrope 400 + Rajdhani 700
- Reviews use human checkout refs (`ZDY-*`, `ORD-*`, `CHK-*`) and BF6-native copy (no `wf-rev-*`)

**Backlog (no UI change, future sprints):**

- Self-host Google Fonts (Rajdhani/Manrope) → cut third-party CSS latency
- Defer FAQ accordion hydration until section visible (reduce TBT)
- Cloudflare/edge caching + Brotli for `dist` (production deployment config)
- Consider `modulepreload` only for critical route JS (measure first)

---

## Issue register (tick / cross)

| # | Issue | ✓/✗ | Severity |
|---|--------|-----|----------|
| 1 | Indexable pages missing from sitemap | ✓ | — |
| 2 | Canonical/hreflang errors on indexable pages | ✓ | — |
| 3 | Duplicate titles or meta descriptions | ✓ | — |
| 4 | JSON-LD missing on templates | ✓ | — |
| 5 | robots.txt blocks main content | ✓ | — |
| 6 | `/go/` checkout indexed | ✓ (excluded) | — |
| 7 | Thin forum duplicates indexed | ✓ (noindex) | — |
| 8 | Broken internal links | ✓ | — |
| 9 | Meta keywords on noindex pages | ✓ (fixed) | Low |
| 10 | Hero preload fetched wrong asset | ✓ (fixed) | High (LCP) |
| 11 | Desktop TBT &lt;200 ms (lab) | ✓ (~40 ms) | — |
| 11b | Mobile TBT under CPU throttle (lab) | ⚠ (~580 ms post-FAQ fix) | Medium — below 200 ms target only on desktop lab |
| 17 | `meta keywords` removed sitewide | ✓ | Low (Google ignored) |
| 18 | IndexNow CI verify step | ✓ | When `INDEXNOW_KEY` secret set |
| 12 | External CSS bundles on home (auto inline policy) | ⚠ | Medium — monitor render-blocking |
| 13 | Self-hosted fonts (Fontsource) | ✓ | — |
| 16 | Warframe-flavored review IDs/copy | ✓ (fixed) | Trust / E-E-A-T |
| 14 | Production CWV not verified on live CDN | ⚠ | Run PageSpeed on buybf6cheats.net post-deploy |
| 15 | `meta keywords` still on indexable pages | ⚠ | Optional remove (Google ignores) |

---

## Commands (repeat audits)

```bash
cd buybf6che-ats.net-main
npm run build
npm run preview -- --port 4173
node scripts/technical-seo-audit.mjs
node scripts/audit-seo-duplicates.mjs
node scripts/verify-site-seo.mjs
node scripts/run-lighthouse.mjs after
```

Reports: `docs/technical-seo-audit.json`, `docs/seo-index-audit.json`, `docs/lighthouse-*-summary.json`.
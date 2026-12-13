# Marathon Cheats — Technical SEO audit (Dec 2026)

**Site:** https://buymarathoncheats.com  
**Stack:** Astro static · 65 indexable URLs · English (`en` + `x-default`)  
**Last build audit:** automated scripts on `dist/` after latest performance pass

---

## Executive summary

| Area | Verdict |
|------|---------|
| Crawl & index | ✓ Pass |
| Canonicals, hreflang, HTTPS | ✓ Pass |
| Sitemap & robots.txt | ✓ Pass |
| Duplicates (titles/metas) | ✓ Pass |
| Schema (JSON-LD) | ✓ Pass |
| LLMs.txt & AI crawlers | ✓ Pass |
| On-page uniqueness / intent map | ✓ Pass |
| Live PageSpeed field data | ⚠ Re-test after deploy (PSI API 429 without key) |

---

## Full issue register (✓ = pass, ✗ = fail)

### Crawlability & indexation

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 1 | Indexable URLs in XML sitemap | ✓ | 65 URLs; matches built routes |
| 2 | Intentional noindex preserved | ✓ | 21 excluded (forum mirrors, `/blog/elite/`, `/go/*`, etc.) |
| 3 | Self-canonical on indexable pages | ✓ | 0 mismatches (`audit-indexation.mjs`) |
| 4 | `/go/` checkout hops not indexed | ✓ | `Disallow: /go/` + noindex stubs |
| 5 | Thin forum mirrors | ✓ | noindex + canonical to primary guides |
| 6 | Supporting blogs (`supportOf`) | ✓ | Self-canonical indexable; editorial link to primary intent URL |
| 7 | Broken internal links | ✓ | `verify-site-seo.mjs` |
| 8 | Trailing-slash URL consistency | ✓ | Friendly slugs, lowercase |

### HTTP, redirects, canonicals

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 9 | Canonical host HTTPS | ✓ | `site: https://buymarathoncheats.com` |
| 10 | www / http → canonical | ✓ | [worker.ts](src/worker.ts) 301 |
| 11 | Legacy BF6/product/blog 301s | ✓ | `path-redirects.mjs` + `public/_redirects` |
| 12 | hreflang `en` + `x-default` | ✓ | Match canonical URL per page |
| 13 | og:url = canonical | ✓ | Technical audit |

### robots.txt & LLMs

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 14 | robots.txt Allow / | ✓ | |
| 15 | Sitemap line `.com` | ✓ | `https://buymarathoncheats.com/sitemap-index.xml` |
| 16 | Training scrapers blocked (Bytespider, CCBot) | ✓ | |
| 17 | Citation bots allowed (GPTBot, ClaudeBot, etc.) | ✓ | |
| 18 | llms.txt on-domain only | ✓ | Linked from `<head>` |
| 19 | llms intent table matches routes | ✓ | Updated Bungie/patch wording |

### Metadata & duplicates

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 20 | Unique `<title>` per URL | ✓ | `pageSeo.ts`, blog/forum meta |
| 21 | Meta description ≤150 chars | ✓ | Per-route config |
| 22 | Duplicate titles/descriptions | ✓ | `audit-seo-duplicates.mjs` |
| 23 | Meta keywords in HTML | ✓ | Removed (agentic check) |
| 24 | One H1 per page | ✓ | `getPageH1` / post titles |
| 25 | Keyword cannibalization control | ✓ | `seoIntentMap.ts` — one primary URL per theme |

### Structured data

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 26 | WebSite + Organization (home) | ✓ | JSON-LD |
| 27 | Product / Offer (catalog) | ✓ | Money pages |
| 28 | BlogPosting (guides) | ✓ | |
| 29 | FAQPage (FAQ + eligible posts) | ✓ | |
| 30 | BreadcrumbList | ✓ | |
| 31 | DiscussionForumPosting (forum) | ✓ | Indexable threads |
| 32 | JSON-LD URLs HTTPS origin | ✓ | Technical audit |

### Social & trust

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 33 | Open Graph + Twitter cards | ✓ | |
| 34 | RSS + sitemap link tags | ✓ | |
| 35 | About / support / terms | ✓ | E-E-A-T baseline |
| 36 | Image alt on content images | ✓ | Hero, blog, product gallery |

### Performance × SEO (lab)

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 37 | Homepage LCP preload matches srcset | ✓ | `heroLcpPreload` |
| 38 | Hero image variants optimized | ✓ | `optimize-images.mjs` marathon-hero masters |
| 39 | Local mobile CWV (Lighthouse) | ✓ | See `docs/PERFORMANCE-PLAN-RESULTS.md` |
| 40 | Live PSI vs your 9s+ report | ⚠ | Deploy + `PAGESPEED_API_KEY` for API re-test |

### Content quality (non-technical)

| # | Check | Status | Notes |
|---|--------|--------|-------|
| 41 | Blog run-on / legacy game phrasing | ⚠ | Ongoing polish via `polish-blog-prose.mjs` |
| 42 | Competitor keywords in body | ✓ | Product hub + intent-mapped guides; not stuffed in metas |
| 43 | Duplicate body copy across URLs | ✓ | Supporting articles differ; thin mirrors noindex |

---

## Automated commands

```bash
npm run build
node scripts/verify-site-seo.mjs
node scripts/technical-seo-audit.mjs
node scripts/audit-seo-duplicates.mjs
node scripts/audit-indexation.mjs
node scripts/agentic-seo-audit.mjs
npm run preview -- --port 4173
node scripts/run-lighthouse.mjs plan-after
```

Reports: `docs/technical-seo-audit.json`, `dist/_reports/indexation.json`, `docs/AGENTIC-SEO-AUDIT-REPORT.md`, `docs/PERFORMANCE-PLAN-RESULTS.md`.
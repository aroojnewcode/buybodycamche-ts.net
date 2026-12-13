# SEO engineer audit — buymarathoncheats.com (Dec 2026)

**Perspective:** Technical + on-page + competitive positioning for “Marathon cheats” SERPs.  
**Build:** Automated checks on latest `dist/` · 65 indexable URLs · English only.

---

## 1. Executive verdict

| Layer | Grade | Summary |
|-------|-------|---------|
| Technical SEO | **A** | Crawl, index, canonicals, schema, sitemap — all automated checks pass |
| On-page SEO | **A-** | Unique metas, intent map, strong hubs; minor blog copy debt |
| Content / E-E-A-T | **B+** | Status + safety guides beat affiliates; deepen reviews/authors over time |
| vs competitors | **Advantage** | One URL per intent, 65 URLs, Product/FAQ schema, no hype-only thin pages |
| Core Web Vitals (lab) | **A** | Mobile LCP ~1.8s local after CSS/JS fixes — verify live post-deploy |

---

## 2. Technical SEO — issue list (✓ / ✗)

| # | Check | ✓/✗ | Notes |
|---|--------|-----|-------|
| 1 | HTTPS canonical host | ✓ | `https://buymarathoncheats.com` |
| 2 | www / http → 301 | ✓ | Cloudflare worker |
| 3 | Legacy BF6 / old paths 301 | ✓ | `_redirects` + `path-redirects.mjs` |
| 4 | Self-referencing canonicals | ✓ | 0 mismatches on indexable pages |
| 5 | hreflang `en` + `x-default` | ✓ | Match canonical (single locale) |
| 6 | robots.txt Allow /, Disallow /go/ | ✓ | |
| 7 | Sitemap HTTPS .com, 65 URLs | ✓ | Matches indexable set |
| 8 | Noindex: forum mirrors, elite, go | ✓ | 21 excluded by design |
| 9 | Duplicate titles / descriptions | ✓ | 85 HTML files audited |
| 10 | Broken internal links | ✓ | |
| 11 | JSON-LD (site, product, blog, FAQ, forum) | ✓ | Valid on templates |
| 12 | OG / Twitter parity with canonical | ✓ | |
| 13 | Image alts (content images) | ✓ | Decorative nav marks `aria-hidden` |
| 14 | `/go/` not in sitemap | ✓ | |
| 15 | llms.txt + robots AI policy | ✓ | On-domain; citation bots allowed |
| 16 | Meta keywords in HTML | ✓ | Absent (correct for Google) |
| 17 | Live PSI / CrUX field data | ✗ | Re-test after deploy; API 429 without key |
| 18 | Blog run-on / legacy phrasing | ✓ | `fix-blog-runons.mjs` in build; pillar posts updated |
| 19 | Broken links / sitemap 404s in dist | ✓ | `audit-all-links.mjs` — 65 URLs, 86 HTML files |
| 20 | Live origin HTTP 500 | ✗ | Redeploy fresh `dist/` + `worker.ts`; verify after push |

**Automated suite:** `verify-site-seo` 7/7 · `technical-seo-audit` 17/17 · duplicates pass · indexation pass · agentic 11/11.

---

## 3. On-page SEO

| # | Check | ✓/✗ | Notes |
|---|--------|-----|-------|
| 1 | Unique `<title>` per URL | ✓ | `pageSeo.ts`, blog/forum meta |
| 2 | Meta description ≤150 chars | ✓ | Route-level |
| 3 | One H1 per page | ✓ | Home: Marathon Cheats + Aimbot, ESP & Wallhack |
| 4 | Primary keyword ↔ URL | ✓ | `seoIntentMap.ts` / `marathonSeoIntents.ts` |
| 5 | Supporting articles (not duplicates) | ✓ | Self-canonical; `supportOf` editorial link only |
| 6 | Cannibalization control | ✓ | e.g. aimbot → `/blog/aimbot/` + product pro/lite |
| 7 | Competitor terms in copy (natural) | ✓ | Product hub, guides — not stuffed in metas |
| 8 | Thin affiliate-style pages | ✓ | Avoided; depth on blog + status |

---

## 4. Competitor analysis (practical SERP)

**Typical “Marathon cheats” competitors**

- 5–15 page sites: one lander per feature (ESP, aimbot, spoofer).
- Heavy “undetected forever” claims and Discord-only proof.
- Duplicate spun blogs; no live status or patch discipline.
- Weak schema (or none); checkout off-domain with no canonical strategy.

**Your strengths**

- **Trust:** `/status/` before checkout; safety guide `/blog/are-marathon-cheats-safe/`.
- **Architecture:** 65 indexable URLs with **one primary URL per intent** (reduces self-competition).
- **Schema:** Product, FAQ, BlogPosting, DiscussionForumPosting where relevant.
- **Technical:** Clean redirects from BF6-era URLs; forum thin content noindexed correctly.

**Gaps to close (business/content, not blockers)**

| Gap | Priority | Action |
|-----|----------|--------|
| Fresh reviews on `/reviews/` | Medium | Keeps Product rating schema credible |
| Author bylines on pillar guides | Low | E-E-A-T |
| Post-patch content dates | Low | Update patch-day / status copy after Bungie drops |
| Live CWV proof | Medium | Deploy + PageSpeed after CDN warm |

---

## 5. Duplicate content (Google lens)

| Scenario | Risk | Mitigation |
|----------|------|------------|
| Forum mirror threads | ✓ Low | noindex + canonical to blog primaries |
| `/blog/elite/` | ✓ Low | noindex → lite-vs-pro |
| Supporting blogs (e.g. marathon-esp-wallhack) | ✓ Low | Unique body; different long-tail; self-canonical |
| Product vs blog ESP/aimbot | ✓ Low | Intent split: buy vs how-to |
| Same meta across pages | ✓ None | Audit pass |

---

## 6. Commands

```bash
npm run build
node scripts/verify-site-seo.mjs
node scripts/technical-seo-audit.mjs
node scripts/audit-seo-duplicates.mjs
node scripts/audit-indexation.mjs
node scripts/agentic-seo-audit.mjs
```

Reports: `docs/COMPREHENSIVE-SEO-AUDIT.md`, `docs/AGENTIC-SEO-AUDIT-REPORT.md`, `dist/_reports/indexation.json`.
# Supporting blog indexation (cannibalization review)

Five long-tail URLs are **indexable** with **self-canonicals** (see `scripts/seo-support-config.mjs`).

| URL | Primary guide | Unique query angle | Decision |
|-----|---------------|-------------------|----------|
| `/blog/undetected-bf6-cheats/` | `/blog/are-bf6-cheats-safe/` | “undetected overwatch 2 cheats” + status labels | **Keep indexable** (~1k words) |
| `/blog/bf6-anti-cheat-undetected/` | same | “anti-cheat undetected” / DICE stack | **Keep indexable** (distinct title & SERP intent) |
| `/blog/bf6-aimbot-silent-magic-bullet/` | `/blog/aimbot/` | silent aim / magic bullet myths | **Keep indexable** |
| `/blog/bf6-esp-wallhack/` | `/blog/esp/` | ranked ESP / wallhack + checkout intent | **Keep indexable** |
| `/blog/bf6-loot-aim/` | `/blog/loot/` | loot ESP + aim combo | **Keep indexable** |

Re-run after content changes:

```bash
npm run build
node scripts/audit-supporting-blogs.mjs
```

Report: `dist/_reports/supporting-blogs-audit.json`
# buybodycamcheats.org — bodycam Cheats

Storefront for **bodycam** on Windows PC (Windows): operator ESP, bite assist, utilities, guides, and loader status.

- **Domain:** [buybodycamcheats.org](https://buybodycamcheats.org)
- **Local dev:** `npm install` → `npm run dev` → [http://localhost:4321/](http://localhost:4321/)
- **Production build:** `npm run build` → static output in `dist/`
- **QA:** `npm run qa:full` (build + SEO/indexing checks)

Stack: Astro 7, Tailwind, Cloudflare Workers (`wrangler deploy`). See [docs/DEPLOY.md](docs/DEPLOY.md).

## Submission / zip size (100 MB limit)

Before uploading the project folder:

1. Run `npm run submission:check` — verifies **no file > 100 MB** and total **< 100 MB** (excludes `node_modules`, `dist`, `.astro`, `.git`).
2. Do **not** include `node_modules/` or `dist/` in classroom/host uploads; reviewers run `npm install` and `npm run build` locally.
3. Brand source PNG lives in `assets/` (gitignored); shipped favicons/logos are under `public/`.
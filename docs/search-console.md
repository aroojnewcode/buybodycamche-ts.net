# Search Console workflow (buybodycamcheats.net)

1. Add the **domain** property for `buybodycamcheats.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://buybodycamcheats.net/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/bodycam-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-bodycam-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/bodycam-cheats/hwid-spoofer/` |

Legacy BF6-era URLs 301 to bodycam routes via `public/_redirects`; no Marathon product URLs are published.
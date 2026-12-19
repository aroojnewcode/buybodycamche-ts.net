# Search Console workflow (cheats-isle.net)

1. Add the **domain** property for `cheats-isle.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://cheats-isle.net/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/the-isle-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-the-isle-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/the-isle-cheats/hwid-spoofer/` |

Legacy BF6-era URLs 301 to Isle routes via `public/_redirects`; no Marathon product URLs are published.
/**
 * Unique titles, meta descriptions (≤150 chars), and on-page H1/H2 per route.
 */
export interface PageSeoEntry {
  title: string;
  description: string;
  h1: string;
  /** Optional visible subheading (e.g. blog index). */
  h2?: string;
}

export const META_DESC_MAX = 150;

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Buy BF6 Cheats 2026 | ESP, Soft Aim & Loader',
    description:
      'Buy Battlefield 6 cheats on Windows PC—ESP, soft aim & utilities. Check loader status after patch day; checkout when your build shows online.',
    h1: 'Battlefield 6 Cheats',
    h2: 'Undetected ESP for Windows PC',
  },
  '/products/bf6-cheats/': {
    title: 'Buy Battlefield 6 Cheats | Lite ESP & Pro Aimbot',
    description:
      'Private BF6 cheats in one place—Lite ESP wallhack vs Pro smoothing aimbot. Compare cheat subscription tiers & loader status before checkout.',
    h1: 'Buy Battlefield 6 Cheats',
    h2: 'ESP, Aimbot & HWID Spoofer',
  },
  '/products/bf6-cheats/lite/': {
    title: 'Battlefield 6 ESP Cheat | Box & Skeleton Wallhack',
    description:
      'Battlefield 6 ESP cheat on Lite—box ESP, skeleton ESP, loot radar & stream-proof overlay. Wallhack awareness without soft aim; check status first.',
    h1: 'Battlefield 6 ESP Cheat — Wallhack & Radar',
  },
  '/products/bf6-cheats/pro/': {
    title: 'Battlefield 6 Aimbot Cheats | Pro Soft Aim 2026',
    description:
      'Pro Battlefield 6 aimbot hack—external soft aim, FOV settings, trigger aim & full Lite ESP. See undetected loader status before you launch.',
    h1: 'Battlefield 6 Aimbot Cheats — Soft Aim & ESP',
  },
  '/products/bf6-cheats/unlock-all/': {
    title: 'Battlefield 6 Skin Changer | Local Preview 2026',
    description:
      'Battlefield 6 skin changer for local cosmetic preview—clips & loadouts on your PC. Standalone checkout; not a live unlock for online play.',
    h1: 'Battlefield 6 Skin Changer Hack — Unlock Skins',
  },
  '/products/bf6-cheats/hwid-spoofer/': {
    title: 'Battlefield 6 HWID Spoofer | Hardware Ban Fix',
    description:
      'Battlefield 6 HWID spoofer after hardware bans—disk & NIC rotation plus setup guide. No guaranteed unban; read our HWID banned fix guide first.',
    h1: 'Battlefield 6 HWID Spoofer — Bypass Hardware Ban',
  },
  '/products/bf6-cheats/ugc/': {
    title: 'Battlefield 6 UGC | Appeals & Account Recovery',
    description:
      'Battlefield 6 UGC tools for ban appeals & account recovery—notes, documents & follow-ups. Outcomes not guaranteed; pair with honest ban-risk guides.',
    h1: 'Battlefield 6 Ban Appeal & Account Recovery Tools',
  },
  '/products/bf6-cheats/utilities/': {
    title: 'BF6 Utilities | HWID Spoofer, UGC & Cloud DMA',
    description:
      'Compare Battlefield 6 HWID spoofer, UGC recovery & cloud DMA—hardware-ban fixes vs appeals in one utilities hub with clear checkout paths.',
    h1: 'BF6 Cheats Utilities — Spoofer & Recovery',
  },
  '/products/bf6-cheats/details/': {
    title: 'Battlefield 6 Cheats Price | How to Buy 2026',
    description:
      'Battlefield 6 cheats price & buy guide—Lite vs Pro, cheat subscription value, status checks & checkout steps for hacks on Steam or EA App PC.',
    h1: 'Battlefield 6 Cheats Price & Checkout',
    h2: 'Included features & secure delivery',
  },
  '/blog/': {
    title: 'BF6 Hacks Guides 2026 | ESP, Aimbot & Patch Day',
    description:
      'Battlefield 6 buy guide, ESP wallhack tuning, Javelin patch-day tips, HWID help & ban risk—guides for cheats on Windows PC.',
    h1: 'Battlefield 6 hacks guides',
    h2: 'Aimbot, ESP wallhack & loader setup',
  },
  '/forum/': {
    title: 'Battlefield 6 Cheats Forum | Loader & ESP Q&A',
    description:
      'BF6 cheats forum—Lite vs Pro, loader status, HWID bans & ESP setup threads with links to full guides on buybf6cheats.net.',
    h1: 'Battlefield 6 Cheats Forum',
    h2: 'ESP, loader & patch talk',
  },
  '/reviews/': {
    title: 'Battlefield 6 Cheats Reviews | Buyer Ratings 2026',
    description:
      'Battlefield 6 cheats 2026 reviews—Lite, Pro, spoofer & utilities: setup time, loader updates, support speed & honest buyer notes.',
    h1: 'Battlefield 6 Cheats Reviews',
    h2: 'Verified Buyer Ratings',
  },
  '/faq/': {
    title: 'BF6 Cheats FAQ | Loader, Bans & Checkout',
    description:
      'FAQ on Battlefield 6 loader status, cheat subscription, external loader delivery, HWID tools, ban risk & refunds—read before you buy cheats.',
    h1: 'BF6 Cheats FAQ',
    h2: 'Setup, Loader & Tiers',
  },
  '/terms/': {
    title: 'Terms of Sale | BF6 Cheats Store',
    description:
      'Terms for Battlefield 6 cheat purchases—personal license, delivery, refunds, ban disclaimer & site rules on buybf6cheats.net.',
    h1: 'Terms of Sale',
  },
  '/about/': {
    title: 'About buybf6cheats.net | BF6 External Loaders',
    description:
      'Tiered Battlefield 6 external hacks & utilities—loader rebuilds after DICE patches, portal updates & Discord support when builds break.',
    h1: 'About BF6 Cheats',
  },
  '/status/': {
    title: 'Battlefield 6 Loader Status | BF6 Hacks Online',
    description:
      'Live Battlefield 6 loader status—online, testing or offline flags for Lite, Pro, spoofer & utilities. Check last update after every patch.',
    h1: 'BF6 Cheats Loader Status — Live Online Check',
  },
  '/support/': {
    title: 'BF6 Cheats Support | Loader & Checkout Help',
    description:
      'Support for Battlefield 6 loader errors, Javelin anti-cheat startup issues, spoofer setup & checkout—open Discord with your order ID ready.',
    h1: 'Battlefield 6 Cheats Support',
    h2: 'Loader & Checkout Help',
  },
  '/privacy/': {
    title: 'Privacy Policy | buybf6cheats.net',
    description:
      'How buybf6cheats.net handles cookies, analytics, Discord tickets & checkout partners—what we store when you browse or buy BF6 cheats.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | BF6 Cheats',
    description:
      'Page missing—return to Battlefield 6 cheats, guides, loader status or support on buybf6cheats.net.',
    h1: 'Page not found',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}

export function getPageH1(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h1;
}

export function getPageH2(pathname: string): string | undefined {
  return getPageSeoEntry(pathname)?.h2;
}
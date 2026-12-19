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
    title: 'The Isle Cheats 2026 | Evrima ESP & Bite Assist',
    description:
      'Buy The Isle cheats on Steam PC—dino ESP, bite assist, HWID spoofer & utilities. Check live loader status after EAC patches, then checkout.',
    h1: 'The Isle Cheats',
    h2: 'ESP, bite assist & survival tools',
  },
  '/products/the-isle-cheats/': {
    title: 'Buy The Isle Cheats | Novax Loader & Tiers',
    description:
      'Shop The Isle cheats—Lite dino ESP, Pro bite assist, spoofer, skin preview & Cloud DMA. Compare modules, live status & secure checkout on PC.',
    h1: 'Buy The Isle Cheats',
    h2: 'ESP, bite assist & utilities',
  },
  '/products/the-isle-cheats/lite/': {
    title: 'The Isle ESP Cheats | Dino & World Radar',
    description:
      'Lite tier: player dino ESP, growth readouts, water & carcass markers, map overlay & stream-proof display. Check loader status, then buy access.',
    h1: 'The Isle ESP — Dino Awareness & Radar',
  },
  '/products/the-isle-cheats/pro/': {
    title: 'The Isle Pro Cheats | Bite Assist & ESP',
    description:
      'Pro adds bite assist & combat tuning to full Lite ESP—FOV, smoothing & bone select for grow fights. Verify Online status on cheats-isle.net, then buy.',
    h1: 'The Isle Pro — Bite Assist & Full ESP',
  },
  '/products/the-isle-cheats/unlock-all/': {
    title: 'The Isle Skin Changer | Local Preview',
    description:
      'Preview dinosaur skins on your PC with the Isle skin changer. Client-side only—separate utility checkout from combat modules on cheats-isle.net.',
    h1: 'Isle Skin Changer — Local Cosmetic Preview',
  },
  '/products/the-isle-cheats/hwid-spoofer/': {
    title: 'The Isle HWID Spoofer | EAC Hardware Ban',
    description:
      'Reset hardware flags after EAC HWID bans—disk, MAC & GPU steps via the portal. Read the HWID guide first; not for account-only Steam bans.',
    h1: 'Isle HWID Spoofer — Hardware Ban Recovery',
  },
  '/products/the-isle-cheats/ugc/': {
    title: 'The Isle UGC Tools | Ban Appeal Workspace',
    description:
      'Organize Steam & EAC ban appeals with notes, evidence & timelines. UGC does not guarantee unban—use alongside honest status checks before you play.',
    h1: 'The Isle Ban Appeal & Account Recovery',
  },
  '/products/the-isle-cheats/utilities/': {
    title: 'The Isle Utilities | Spoofer, UGC & DMA',
    description:
      'Compare HWID spoofer, UGC appeals & Cloud DMA in one hub. Pick the utility that matches hardware vs account issues before checkout on cheats-isle.net.',
    h1: 'The Isle Utilities — Spoofer & Recovery',
  },
  '/products/the-isle-cheats/details/': {
    title: 'The Isle Cheats Pricing | Delivery & Checkout',
    description:
      'See what Lite vs Pro includes, how loader delivery works, status checks & checkout steps for Steam PC buyers—before your first Evrima session.',
    h1: 'The Isle Cheats Price & Checkout',
    h2: 'Modules included & secure delivery',
  },
  '/blog/': {
    title: 'The Isle Cheat Guides | ESP, EAC & Grow Tips',
    description:
      'Guides for The Isle cheats—buy tips, dino ESP setup, patch day, HWID help, EAC errors & ban risk. Read on cheats-isle.net before you buy or launch.',
    h1: 'The Isle cheat guides',
    h2: 'ESP, loader setup & patch day',
  },
  '/forum/': {
    title: 'The Isle Cheats Forum | Loader & ESP Help',
    description:
      'Community Q&A on The Isle loaders—ESP tuning, bite assist, spoofer choice & patch-day habits. Links to full guides on cheats-isle.net.',
    h1: 'The Isle Cheats Forum',
    h2: 'Loader, ESP & grow talk',
  },
  '/reviews/': {
    title: 'The Isle Cheats Reviews | Buyer Feedback',
    description:
      'Real buyer reviews for The Isle cheats—setup speed, loader updates, ESP quality & support after checkout on cheats-isle.net.',
    h1: 'The Isle Cheats Reviews',
    h2: 'Verified buyer ratings',
  },
  '/faq/': {
    title: 'The Isle Cheats FAQ | Buy, Bans & Loader',
    description:
      'FAQ on The Isle cheat tiers, EAC ban risk, loader status, HWID spoofer vs UGC & what you get in the portal after payment on cheats-isle.net.',
    h1: 'The Isle Cheats FAQ',
    h2: 'Setup, loader & recovery',
  },
  '/terms/': {
    title: 'Terms of Sale | The Isle Cheats Store',
    description:
      'Terms for buying The Isle cheats on cheats-isle.net—license use, delivery, refunds, ban disclaimer & acceptable use of loader software.',
    h1: 'Terms of Sale',
  },
  '/about/': {
    title: 'About The Isle Cheats | cheats-isle.net',
    description:
      'About cheats-isle.net—The Isle ESP & bite assist loaders, patch-day updates, honest EAC risk notes & Discord support for buyers on Steam PC.',
    h1: 'About The Isle Cheats',
  },
  '/status/': {
    title: 'The Isle Loader Status | Live Online Check',
    description:
      'Live loader status for The Isle cheats—Lite, Pro, spoofer & utilities marked Online, Updating or Offline. Check here before you buy or inject.',
    h1: 'The Isle Cheats Loader Status',
  },
  '/support/': {
    title: 'The Isle Support | Loader & Checkout Help',
    description:
      'Help with The Isle loader install, checkout access, HWID spoofer setup & EAC errors. Open Discord with order ID, Windows build & screenshots ready.',
    h1: 'The Isle Cheats Support',
    h2: 'Loader & checkout help',
  },
  '/privacy/': {
    title: 'Privacy Policy | The Isle Cheats Site',
    description:
      'Privacy policy for cheats-isle.net—cookies, analytics, Discord tickets & checkout partners when you browse or buy The Isle cheat software.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | The Isle Cheats',
    description:
      'Page not found. Return to The Isle cheats, guides, live loader status or support on cheats-isle.net.',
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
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
    title: 'Buy Marathon Cheats 2026 | Lite, Pro & ESP',
    description:
      'Buy undetected Marathon cheats on Steam PC—Lite ESP, Pro soft aim, spoofer & utilities. Check loader status after patches, checkout when online.',
    h1: 'Marathon Cheats',
    h2: 'Aimbot, ESP & Wallhack',
  },
  '/products/marathon-cheats/': {
    title: 'Buy Marathon Cheats | Lite, Pro & Utilities',
    description:
      'Shop Marathon cheats Lite & Pro plus HWID spoofer, skin preview, UGC & Cloud DMA. Compare tiers, live status, secure checkout on Steam PC.',
    h1: 'Buy Marathon Cheats',
    h2: 'ESP, Aimbot & HWID Spoofer',
  },
  '/products/marathon-cheats/lite/': {
    title: 'Marathon Lite Cheats | ESP Wallhack 2026',
    description:
      'Marathon Lite ESP wallhack—player boxes, loot & extraction markers, map overlay. No aimbot; ideal awareness for runs. Check loader status first.',
    h1: 'Marathon ESP Cheat — Wallhack & Radar',
  },
  '/products/marathon-cheats/pro/': {
    title: 'Buy Marathon Pro Cheats | Soft Aim 2026',
    description:
      'Marathon Pro adds soft aim & aimbot to full Lite ESP. Tune FOV & smoothing for PvP extracts—verify undetected loader status, then buy access.',
    h1: 'Marathon Aimbot Cheats — Soft Aim & ESP',
  },
  '/products/marathon-cheats/unlock-all/': {
    title: 'Marathon Skin Changer | Cosmetic Preview',
    description:
      'Marathon skin changer for local cosmetic preview on your PC. Browse skins & loadouts client-side; separate utility checkout from combat tiers.',
    h1: 'Marathon Skin Changer Hack — Unlock Skins',
  },
  '/products/marathon-cheats/hwid-spoofer/': {
    title: 'Marathon HWID Spoofer | Hardware Ban Reset',
    description:
      'Marathon HWID spoofer after hardware flags—disk, MAC & GPU rotation with portal steps. Read the guide; not a fix for account-only bans.',
    h1: 'Marathon HWID Spoofer — Bypass Hardware Ban',
  },
  '/products/marathon-cheats/ugc/': {
    title: 'Marathon UGC Tools | Ban Appeal Workspace',
    description:
      'Marathon UGC for structured Steam ban appeals & account holds—case notes, docs & tracking. Organizes recovery; does not guarantee unban.',
    h1: 'Marathon Ban Appeal & Account Recovery Tools',
  },
  '/products/marathon-cheats/utilities/': {
    title: 'Marathon Utilities | Spoofer, UGC & DMA',
    description:
      'Compare Marathon HWID spoofer, UGC recovery & Cloud DMA in one hub. Pick the utility that matches hardware vs account issues before checkout.',
    h1: 'Marathon Cheats Utilities — Spoofer & Recovery',
  },
  '/products/marathon-cheats/details/': {
    title: 'Marathon Cheats Price | Buy & Delivery 2026',
    description:
      'Marathon cheats pricing—what Lite vs Pro includes, loader delivery, status checks & checkout flow for Steam PC buyers before first launch.',
    h1: 'Marathon Cheats Price & Checkout',
    h2: 'Included features & secure delivery',
  },
  '/blog/': {
    title: 'Marathon Cheat Guides | ESP, Aimbot & Patches',
    description:
      'Marathon hacks guides—buy tips, ESP wallhack setup, patch day, HWID help, BattlEye basics & ban risk. Read before you buy cheats on Steam.',
    h1: 'Marathon hacks guides',
    h2: 'Aimbot, ESP wallhack & loader setup',
  },
  '/forum/': {
    title: 'Marathon Cheats Forum | Loader & ESP Help',
    description:
      'Community Q&A on Marathon cheats—tiers, loader errors, ESP tuning & spoofer choice. Links to full guides on buymarathoncheats.com.',
    h1: 'Marathon Cheats Forum',
    h2: 'ESP, loader & patch talk',
  },
  '/reviews/': {
    title: 'Marathon Cheats Reviews | Buyer Feedback',
    description:
      'Real Marathon cheats reviews—Lite, Pro, spoofer & utilities after checkout. Setup speed, loader updates & support notes from buyers.',
    h1: 'Marathon Cheats Reviews',
    h2: 'Verified Buyer Ratings',
  },
  '/faq/': {
    title: 'Marathon Cheats FAQ | Buy, Bans & Loader',
    description:
      'Answers on Marathon cheat tiers, loader status, Steam PC setup, HWID spoofer vs UGC, ban risk & what you get in the portal after pay.',
    h1: 'Marathon Cheats FAQ',
    h2: 'Setup, Loader & Tiers',
  },
  '/terms/': {
    title: 'Terms of Sale | Marathon Cheats Store',
    description:
      'Terms for buying Marathon cheats—license use, delivery, refunds, ban disclaimer & acceptable use on buymarathoncheats.com.',
    h1: 'Terms of Sale',
  },
  '/about/': {
    title: 'About Marathon Cheats | buymarathoncheats.com',
    description:
      'Who runs buymarathoncheats.com—Marathon ESP & soft aim tiers, patch-day loader updates, honest risk notes & Discord buyer support.',
    h1: 'About Marathon Cheats',
  },
  '/status/': {
    title: 'Marathon Loader Status | Live Online Check',
    description:
      'Live Marathon loader status for Lite, Pro, spoofer & utilities—online, updating or offline. Check here before you buy or launch cheats.',
    h1: 'Marathon Cheats Loader Status — Live Online Check',
  },
  '/support/': {
    title: 'Marathon Support | Loader & Checkout Help',
    description:
      'Get help with Marathon loader install, checkout access, HWID spoofer setup & errors. Open Discord with order ID & screenshots ready.',
    h1: 'Marathon Cheats Support',
    h2: 'Loader & Checkout Help',
  },
  '/privacy/': {
    title: 'Privacy Policy | Marathon Cheats Site',
    description:
      'Privacy for buymarathoncheats.com—cookies, analytics, Discord tickets & checkout partners when you browse or buy Marathon cheats.',
    h1: 'Privacy Policy',
  },
  '/404/': {
    title: 'Page Not Found | Marathon Cheats',
    description:
      'That page is missing. Head back to Marathon cheats, guides, loader status or support on buymarathoncheats.com.',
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
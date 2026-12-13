import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const BF6_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'Battlefield 6 hack status, Battlefield 6 loader status, Battlefield 6 loader update, Battlefield 6 hacks online, undetected Battlefield 6 hacks, anti-cheat, patch notes, Windows 10 11',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'Battlefield 6 ESP, Battlefield 6 ESP cheat, Battlefield 6 ESP wallhack, Battlefield 6 wallhack, box ESP, skeleton ESP, loot radar, 2D radar, map overlay hack, ammo ESP, streamproof ESP',
    path: '/products/bf6-cheats/lite/',
    note: 'Awareness tier; no soft aim.',
  },
  {
    id: 'pro-aim',
    terms:
      'Battlefield 6 smoothing aimbot, FOV aimbot settings, trigger aim, no recoil cheat, no spread hack, recoil control, RCS cheat, stream proof cheat, soft aim',
    path: '/products/bf6-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms: 'Battlefield 6 skin changer, skin cosmetics hack, cosmetic preview, unlock all',
    path: '/products/bf6-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'Battlefield 6 HWID spoofer, spoofer setup, HWID ban, HWID banned fix, hardware ban, anti-cheat HWID',
    path: '/products/bf6-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'Battlefield 6 UGC, account recovery, appeal, ban dispute',
    path: '/products/bf6-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'buy Battlefield 6 hacks, buy Battlefield 6 cheats, cheats for Battlefield 6, hacks for Battlefield 6, how to buy Battlefield 6 hacks, Battlefield 6 buy guide, Battlefield 6 cheat subscription, Battlefield 6 private cheats',
    path: '/products/bf6-cheats/',
    note: 'On-site /go/* hops to partner checkout.',
  },
  {
    id: 'external',
    terms: 'Battlefield 6 external hack, Battlefield 6 external cheat, private loader, portal updates',
    path: '/blog/external/',
    note: 'Architecture; pairs with product hub.',
  },
  {
    id: 'blog-safe',
    terms:
      'Battlefield 6 hacks safe, are Battlefield 6 cheats safe, Battlefield 6 ban risk, undetected Battlefield 6 hacks',
    path: '/blog/are-bf6-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'blog-eac',
    terms:
      'Battlefield 6 anti cheat, DICE anti cheat, patch day hack, patch day checklist',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'Battlefield 6 anti cheat undetected, ban waves, kernel anti-cheat',
    path: '/blog/bf6-anti-cheat-undetected/',
    note: 'Secondary AC intent.',
  },
  {
    id: 'blog-aim',
    terms:
      'FOV aimbot settings, smoothing aimbot, trigger aim, silent aim, aimbot setup',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms:
      'Battlefield 6 ESP wallhack, box ESP, skeleton ESP, wallhack undetected, player ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-stream',
    terms: 'Battlefield 6 stream proof cheat, streamproof ESP, OBS overlay',
    path: '/blog/stream-proof/',
    note: 'Creators; stream-proof toggle.',
  },
  {
    id: 'blog-radar',
    terms: 'Battlefield 6 loot radar, 2D radar, radar hack, map overlay hack',
    path: '/blog/map-overlay/',
    note: 'Map overlay vs on-screen ESP.',
  },
  {
    id: 'cloud-dma',
    terms: 'Battlefield 6 cloud DMA',
    path: '/products/bf6-cheats/',
    note: 'Separate checkout; linked from shop cards.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'buy BF6 cheats',
    'Battlefield 6 cheats 2026',
    'Battlefield 6 cheats Windows PC',
    'undetected Battlefield 6 cheats',
    'Battlefield 6 private cheats',
    'Battlefield 6 loader status',
    'cheats for Battlefield 6',
    'instant delivery Battlefield 6 cheat',
  ],
  '/status/': [
    'Battlefield 6 loader status',
    'Battlefield 6 hack status',
    'Battlefield 6 loader update',
    'Battlefield 6 patch day',
    'undetected Battlefield 6 hacks',
    'bf6 anti cheat',
    'Battlefield 6 hacks online',
    'Battlefield 6 external loader',
  ],
  '/products/bf6-cheats/': [
    'buy Battlefield 6 cheats',
    'buy BF6 cheats',
    'how to buy Battlefield 6 cheats',
    'Battlefield 6 cheat subscription',
    'Battlefield 6 private hacks',
    'cheats for Battlefield 6',
    'Battlefield 6 cheats 2026',
    'Battlefield 6 external cheat',
  ],
  '/products/bf6-cheats/details/': [
    'Battlefield 6 buy guide',
    'how to buy Battlefield 6 hacks',
    'Battlefield 6 cheats 2026',
    'Lite vs Pro',
    'Battlefield 6 cheat subscription',
    'checkout',
    'Battlefield 6 hack status',
    'buy Battlefield 6 cheats',
  ],
  '/products/bf6-cheats/lite/': [
    'Battlefield 6 ESP cheat',
    'Battlefield 6 ESP wallhack',
    'Battlefield 6 box ESP',
    'Battlefield 6 skeleton ESP',
    'Battlefield 6 distance ESP',
    'Battlefield 6 loot radar',
    'Battlefield 6 stream proof',
    'Battlefield 6 wallhack',
  ],
  '/products/bf6-cheats/pro/': [
    'Battlefield 6 aimbot',
    'Battlefield 6 aimbot hack',
    'Battlefield 6 soft aim',
    'Battlefield 6 smoothing aimbot',
    'Battlefield 6 triggerbot',
    'Battlefield 6 no recoil cheat',
    'Battlefield 6 prediction aimbot',
    'Battlefield 6 external cheat',
  ],
  '/products/bf6-cheats/unlock-all/': [
    'Battlefield 6 skin changer',
    'skin cosmetics hack',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/bf6-cheats/hwid-spoofer/': [
    'Battlefield 6 HWID spoofer',
    'Battlefield 6 spoofer setup',
    'Battlefield 6 HWID banned fix',
    'Battlefield 6 hardware ban',
    'HWID ban',
    'hardware ban',
  ],
  '/products/bf6-cheats/ugc/': [
    'Battlefield 6 UGC',
    'Battlefield 6 account recovery',
    'ban appeal',
    'account recovery',
  ],
  '/products/bf6-cheats/utilities/': [
    'Battlefield 6 HWID spoofer',
    'Battlefield 6 UGC',
    'Battlefield 6 cloud DMA',
    'hardware ban',
    'account recovery',
  ],
  '/blog/': [
    'Battlefield 6 buy guide',
    'how to buy Battlefield 6 hacks',
    'Battlefield 6 hacks safe',
    'Battlefield 6 ban risk',
    'Battlefield 6 ESP cheat',
    'patch day hack',
    'undetected Battlefield 6 hacks',
    'Battlefield 6 external hack',
  ],
  '/forum/': [
    'Battlefield 6 hacks',
    'Battlefield 6 private cheats',
    'Battlefield 6 loader status',
    'Lite vs Pro',
    'Battlefield 6 HWID ban',
    'Battlefield 6 ESP',
  ],
  '/faq/': [
    'Battlefield 6 hacks safe',
    'Battlefield 6 ban risk',
    'Battlefield 6 cheat subscription',
    'Battlefield 6 loader status',
    'Battlefield 6 external hack',
    'buy Battlefield 6 hacks',
  ],
  '/reviews/': [
    'Battlefield 6 hacks',
    'Battlefield 6 cheats 2026',
    'buy Battlefield 6 cheats',
    'Battlefield 6 private cheats',
  ],
  '/support/': [
    'bf6 javelin anti cheat error',
    'Battlefield 6 loader',
    'Battlefield 6 spoofer setup',
    'buy Battlefield 6 cheats',
    'Battlefield 6 external loader',
    'bf6 anti cheat',
    'Battlefield 6 HWID ban',
    'how to buy Battlefield 6 hacks',
  ],
};

/** Per-article keywords (≤8) for indexable blog URLs. */
export const BLOG_META_KEYWORDS: Record<string, readonly string[]> = {
  'are-bf6-cheats-safe': [
    'Battlefield 6 hacks safe',
    'are Battlefield 6 cheats safe',
    'Battlefield 6 ban risk',
    'undetected Battlefield 6 hacks',
    'Battlefield 6 anti cheat',
    'hardware ban',
    'buy Battlefield 6 hacks',
  ],
  'buy-guide': [
    'Battlefield 6 buy guide',
    'Battlefield 6 cheat subscription',
    'how to buy Battlefield 6 hacks',
    'buy Battlefield 6 cheats',
    'cheats for Battlefield 6',
  ],
  'patch-day': [
    'Battlefield 6 patch day hack',
    'Battlefield 6 loader update',
    'Battlefield 6 anti cheat',
    'Battlefield 6 hack status',
  ],
  hwid: [
    'Battlefield 6 HWID ban',
    'Battlefield 6 HWID banned fix',
    'Battlefield 6 spoofer setup',
    'Battlefield 6 hardware ban',
  ],
  external: [
    'Battlefield 6 external hack',
    'Battlefield 6 external cheat',
    'Battlefield 6 private cheats',
    'Battlefield 6 loader update',
  ],
  'stream-proof': [
    'Battlefield 6 stream proof cheat',
    'Battlefield 6 streamproof ESP',
    'Battlefield 6 ESP',
  ],
  esp: [
    'Battlefield 6 ESP cheat',
    'Battlefield 6 ESP wallhack',
    'Battlefield 6 wallhack',
    'box ESP',
    'skeleton ESP',
  ],
  aimbot: [
    'Battlefield 6 smoothing aimbot',
    'FOV aimbot settings',
    'trigger aim',
    'no recoil cheat',
  ],
  'map-overlay': [
    'Battlefield 6 map overlay hack',
    'Battlefield 6 2D radar',
    'loot radar',
    'radar hack',
  ],
  loot: ['Battlefield 6 loot radar', 'ammo ESP', 'loot ESP', 'map overlay hack'],
  settings: [
    'Battlefield 6 ESP',
    'FOV aimbot settings',
    'loot radar',
    'Battlefield 6 wallhack',
  ],
  recoil: [
    'Battlefield 6 recoil control',
    'Battlefield 6 no recoil cheat',
    'Battlefield 6 RCS cheat',
    'no spread hack',
  ],
  'bf6-anti-cheat-undetected': [
    'Battlefield 6 anti cheat',
    'DICE anti cheat',
    'undetected Battlefield 6 hacks',
    'Battlefield 6 ban risk',
  ],
  'eac-error': [
    'bf6 javelin anti cheat error',
    'bf6 anti cheat',
    'Battlefield 6 anti cheat',
    'Battlefield 6 HWID ban',
    'Battlefield 6 loader status',
    'hydra cheat bf6',
    'Battlefield 6 hardware ban',
  ],
};

const BLOG_KEYWORD_FALLBACK: readonly string[] = [
  'Battlefield 6 cheats',
  'BF6 cheats',
  'cheats for Battlefield 6',
  'buy Battlefield 6 cheats',
  'Battlefield 6 cheats 2026',
  'undetected Battlefield 6 cheats',
  'Battlefield 6 private cheats',
  'Battlefield 6 loader status',
];

export function getMetaKeywordsForPath(pathname: string): string | undefined {
  const path = normalizeSeoPath(pathname);
  let terms = PAGE_META_KEYWORDS[path];

  if (!terms && path.startsWith('/blog/') && path !== '/blog/') {
    const slug = path.replace(/^\/blog\//, '').replace(/\/$/, '');
    terms = BLOG_META_KEYWORDS[slug] ?? BLOG_KEYWORD_FALLBACK;
  }

  if (!terms?.length) return undefined;
  return terms.slice(0, 8).join(', ');
}
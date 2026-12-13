import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const MARATHON_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'Marathon hack status, Marathon loader status, Marathon loader update, Marathon hacks online, undetected Marathon hacks, anti-cheat, patch notes, Windows 10 11',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'Marathon ESP, Marathon ESP cheat, Marathon ESP wallhack, Marathon wallhack, box ESP, skeleton ESP, loot radar, 2D radar, map overlay hack, ammo ESP, streamproof ESP',
    path: '/products/marathon-cheats/lite/',
    note: 'Awareness tier; no soft aim.',
  },
  {
    id: 'pro-aim',
    terms:
      'Marathon smoothing aimbot, FOV aimbot settings, trigger aim, no recoil cheat, no spread hack, recoil control, RCS cheat, stream proof cheat, soft aim',
    path: '/products/marathon-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms: 'Marathon skin changer, skin cosmetics hack, cosmetic preview, unlock all',
    path: '/products/marathon-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'Marathon HWID spoofer, spoofer setup, HWID ban, HWID banned fix, hardware ban, anti-cheat HWID',
    path: '/products/marathon-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'Marathon UGC, account recovery, appeal, ban dispute',
    path: '/products/marathon-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'buy Marathon hacks, buy Marathon cheats, cheats for Marathon, hacks for Marathon, how to buy Marathon hacks, Marathon buy guide, Marathon cheat subscription, Marathon private cheats',
    path: '/products/marathon-cheats/',
    note: 'On-site /go/* hops to partner checkout.',
  },
  {
    id: 'external',
    terms: 'Marathon external hack, Marathon external cheat, private loader, portal updates',
    path: '/blog/external/',
    note: 'Architecture; pairs with product hub.',
  },
  {
    id: 'blog-safe',
    terms:
      'Marathon hacks safe, are Marathon cheats safe, Marathon ban risk, undetected Marathon hacks',
    path: '/blog/are-marathon-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'blog-eac',
    terms:
      'Marathon anti cheat, DICE anti cheat, patch day hack, patch day checklist',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'Marathon anti cheat undetected, ban waves, kernel anti-cheat',
    path: '/blog/marathon-anti-cheat-undetected/',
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
      'Marathon ESP wallhack, box ESP, skeleton ESP, wallhack undetected, player ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-stream',
    terms: 'Marathon stream proof cheat, streamproof ESP, OBS overlay',
    path: '/blog/stream-proof/',
    note: 'Creators; stream-proof toggle.',
  },
  {
    id: 'blog-radar',
    terms: 'Marathon loot radar, 2D radar, radar hack, map overlay hack',
    path: '/blog/map-overlay/',
    note: 'Map overlay vs on-screen ESP.',
  },
  {
    id: 'cloud-dma',
    terms: 'Marathon cloud DMA',
    path: '/products/marathon-cheats/',
    note: 'Separate checkout; linked from shop cards.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'buy Marathon cheats',
    'Marathon cheats 2026',
    'Marathon cheats Windows PC',
    'undetected Marathon cheats',
    'Marathon private cheats',
    'Marathon loader status',
    'cheats for Marathon',
    'instant delivery Marathon cheat',
  ],
  '/status/': [
    'Marathon loader status',
    'Marathon hack status',
    'Marathon loader update',
    'Marathon patch day',
    'undetected Marathon hacks',
    'Marathon anti cheat',
    'Marathon hacks online',
    'Marathon external loader',
  ],
  '/products/marathon-cheats/': [
    'buy Marathon cheats',
    'buy Marathon cheats',
    'how to buy Marathon cheats',
    'Marathon cheat subscription',
    'Marathon private hacks',
    'cheats for Marathon',
    'Marathon cheats 2026',
    'Marathon external cheat',
  ],
  '/products/marathon-cheats/details/': [
    'Marathon buy guide',
    'how to buy Marathon hacks',
    'Marathon cheats 2026',
    'Lite vs Pro',
    'Marathon cheat subscription',
    'checkout',
    'Marathon hack status',
    'buy Marathon cheats',
  ],
  '/products/marathon-cheats/lite/': [
    'Marathon ESP cheat',
    'Marathon ESP wallhack',
    'Marathon box ESP',
    'Marathon skeleton ESP',
    'Marathon distance ESP',
    'Marathon loot radar',
    'Marathon stream proof',
    'Marathon wallhack',
  ],
  '/products/marathon-cheats/pro/': [
    'Marathon aimbot',
    'Marathon aimbot hack',
    'Marathon soft aim',
    'Marathon smoothing aimbot',
    'Marathon triggerbot',
    'Marathon no recoil cheat',
    'Marathon prediction aimbot',
    'Marathon external cheat',
  ],
  '/products/marathon-cheats/unlock-all/': [
    'Marathon skin changer',
    'skin cosmetics hack',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/marathon-cheats/hwid-spoofer/': [
    'Marathon HWID spoofer',
    'Marathon spoofer setup',
    'Marathon HWID banned fix',
    'Marathon hardware ban',
    'HWID ban',
    'hardware ban',
  ],
  '/products/marathon-cheats/ugc/': [
    'Marathon UGC',
    'Marathon account recovery',
    'ban appeal',
    'account recovery',
  ],
  '/products/marathon-cheats/utilities/': [
    'Marathon HWID spoofer',
    'Marathon UGC',
    'Marathon cloud DMA',
    'hardware ban',
    'account recovery',
  ],
  '/blog/': [
    'Marathon buy guide',
    'how to buy Marathon hacks',
    'Marathon hacks safe',
    'Marathon ban risk',
    'Marathon ESP cheat',
    'patch day hack',
    'undetected Marathon hacks',
    'Marathon external hack',
  ],
  '/forum/': [
    'Marathon hacks',
    'Marathon private cheats',
    'Marathon loader status',
    'Lite vs Pro',
    'Marathon HWID ban',
    'Marathon ESP',
  ],
  '/faq/': [
    'Marathon hacks safe',
    'Marathon ban risk',
    'Marathon cheat subscription',
    'Marathon loader status',
    'Marathon external hack',
    'buy Marathon hacks',
  ],
  '/reviews/': [
    'Marathon hacks',
    'Marathon cheats 2026',
    'buy Marathon cheats',
    'Marathon private cheats',
  ],
  '/support/': [
    'Marathon javelin anti cheat error',
    'Marathon loader',
    'Marathon spoofer setup',
    'buy Marathon cheats',
    'Marathon external loader',
    'Marathon anti cheat',
    'Marathon HWID ban',
    'how to buy Marathon hacks',
  ],
};

/** Per-article keywords (≤8) for indexable blog URLs. */
export const BLOG_META_KEYWORDS: Record<string, readonly string[]> = {
  'are-marathon-cheats-safe': [
    'Marathon hacks safe',
    'are Marathon cheats safe',
    'Marathon ban risk',
    'undetected Marathon hacks',
    'Marathon anti cheat',
    'hardware ban',
    'buy Marathon hacks',
  ],
  'buy-guide': [
    'Marathon buy guide',
    'Marathon cheat subscription',
    'how to buy Marathon hacks',
    'buy Marathon cheats',
    'cheats for Marathon',
  ],
  'patch-day': [
    'Marathon patch day hack',
    'Marathon loader update',
    'Marathon anti cheat',
    'Marathon hack status',
  ],
  hwid: [
    'Marathon HWID ban',
    'Marathon HWID banned fix',
    'Marathon spoofer setup',
    'Marathon hardware ban',
  ],
  external: [
    'Marathon external hack',
    'Marathon external cheat',
    'Marathon private cheats',
    'Marathon loader update',
  ],
  'stream-proof': [
    'Marathon stream proof cheat',
    'Marathon streamproof ESP',
    'Marathon ESP',
  ],
  esp: [
    'Marathon ESP cheat',
    'Marathon ESP wallhack',
    'Marathon wallhack',
    'box ESP',
    'skeleton ESP',
  ],
  aimbot: [
    'Marathon smoothing aimbot',
    'FOV aimbot settings',
    'trigger aim',
    'no recoil cheat',
  ],
  'map-overlay': [
    'Marathon map overlay hack',
    'Marathon 2D radar',
    'loot radar',
    'radar hack',
  ],
  loot: ['Marathon loot radar', 'ammo ESP', 'loot ESP', 'map overlay hack'],
  settings: [
    'Marathon ESP',
    'FOV aimbot settings',
    'loot radar',
    'Marathon wallhack',
  ],
  recoil: [
    'Marathon recoil control',
    'Marathon no recoil cheat',
    'Marathon RCS cheat',
    'no spread hack',
  ],
  'marathon-anti-cheat-undetected': [
    'Marathon anti cheat',
    'DICE anti cheat',
    'undetected Marathon hacks',
    'Marathon ban risk',
  ],
  'eac-error': [
    'Marathon javelin anti cheat error',
    'Marathon anti cheat',
    'Marathon anti cheat',
    'Marathon HWID ban',
    'Marathon loader status',
    'hydra cheat Marathon',
    'Marathon hardware ban',
  ],
};

const BLOG_KEYWORD_FALLBACK: readonly string[] = [
  'Marathon cheats',
  'Marathon cheats',
  'cheats for Marathon',
  'buy Marathon cheats',
  'Marathon cheats 2026',
  'undetected Marathon cheats',
  'Marathon private cheats',
  'Marathon loader status',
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
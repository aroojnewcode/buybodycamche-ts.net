import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const ISLE_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'The Isle cheat status, loader status, undetected The Isle cheats, patch day, patch day checklist, live status, The Isle cheats online, EAC patch, loader update, testing status',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'The Isle ESP, player ESP, dino ESP, item ESP, loot ESP, skeleton ESP, growth ESP, growth percentage ESP, carcass ESP, water ESP, herb ESP, world ESP, bleed ESP, stamina ESP, box ESP, streamproof ESP',
    path: '/products/the-isle-cheats/lite/',
    note: 'Awareness tier; no bite assist.',
  },
  {
    id: 'pro-aim',
    terms:
      'The Isle aimbot, soft aim, smoothing aimbot, FOV aimbot, prediction aimbot, humanized aimbot, melee aimbot, dinosaur aimbot, bite assist, triggerbot, smoothing combat assist, stream proof cheat',
    path: '/products/the-isle-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms:
      'The Isle skin changer, unlock all, skin preview, cosmetic preview local, skin cosmetics hack',
    path: '/products/the-isle-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'HWID spoofer The Isle, Isle HWID spoofer, EAC spoofer, spoofer setup, HWID ban, HWID banned fix, hardware ban, EAC hardware ban',
    path: '/products/the-isle-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'Isle UGC, account recovery, appeal, ban dispute, account ban vs HWID ban',
    path: '/products/the-isle-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'buy The Isle cheats, The Isle cheats 2026, The Isle cheats 2027, isle cheats 2027, cheats for The Isle, how to buy, how to buy The Isle cheats, The Isle buy guide, single checkout, Evrima, EAC',
    path: '/products/the-isle-cheats/',
    note: 'Tier table + partner checkout (Novaxware).',
  },
  {
    id: 'evrima-horde',
    terms:
      'The Isle Evrima cheat, The Isle Horde cheat, Evrima hacks, bite, growth percentage, stamina, bleed, dinosaur combat',
    path: '/products/the-isle-cheats/',
    note: 'Same hub as buy; melee/dino vocabulary in copy.',
  },
  {
    id: 'external',
    terms: 'The Isle external hack, The Isle external cheat, private loader, portal updates',
    path: '/blog/external/',
    note: 'Architecture; pairs with product hub.',
  },
  {
    id: 'blog-safe',
    terms:
      'are The Isle cheats safe, The Isle cheats safe, ban risk, EAC ban, undetected The Isle cheats, HWID vs account ban',
    path: '/blog/are-the-isle-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'blog-eac',
    terms:
      'The Isle anti cheat, EAC, patch day, patch day checklist, patch day hack, loader status after update',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'The Isle anti cheat undetected, ban waves, kernel anti-cheat',
    path: '/blog/isle-anti-cheat-undetected/',
    note: 'Secondary AC intent.',
  },
  {
    id: 'blog-aim',
    terms:
      'The Isle aimbot, soft aim, smoothing aimbot, FOV aimbot, prediction, triggerbot, humanized smoothing, melee tuning',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms:
      'The Isle ESP, player ESP, dino ESP, item ESP, loot ESP, skeleton ESP, growth ESP, carcass water herb world ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-stream',
    terms: 'The Isle stream proof cheat, streamproof ESP, OBS overlay',
    path: '/blog/stream-proof/',
    note: 'Creators; stream-proof toggle.',
  },
  {
    id: 'blog-radar',
    terms:
      '2D radar, map overlay, web radar second screen, 360 degree radar, loot radar, radar hack',
    path: '/blog/map-overlay/',
    note: 'Map overlay vs on-screen ESP.',
  },
  {
    id: 'blog-compare',
    terms: 'lite vs pro, internal vs external, DMA vs external, external loader',
    path: '/blog/lite-vs-pro/',
    note: 'Single comparison URL; hub links here.',
  },
  {
    id: 'blog-settings',
    terms:
      'best settings The Isle, grow faster, official vs community servers, community server cheats',
    path: '/blog/settings/',
    note: 'Informational; one CTA to products.',
  },
  {
    id: 'cloud-dma',
    terms: 'The Isle cloud DMA, DMA vs external, hardware bridge',
    path: '/products/the-isle-cheats/utilities/',
    note: 'Utilities compare + shop card.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'buy The Isle cheats',
    'The Isle cheats 2026',
    'The Isle cheats 2027',
    'cheats for The Isle',
    'The Isle Evrima cheat',
    'undetected The Isle cheats',
    'The Isle loader status',
    'how to buy The Isle cheats',
  ],
  '/status/': [
    'The Isle loader status',
    'The Isle cheat status',
    'The Isle loader update',
    'The Isle patch day',
    'undetected The Isle cheats',
    'The Isle anti cheat',
    'The Isle cheats online',
    'The Isle external loader',
  ],
  '/products/the-isle-cheats/': [
    'buy The Isle cheats',
    'The Isle cheats 2027',
    'cheats for The Isle',
    'how to buy The Isle cheats',
    'The Isle Evrima cheat',
    'The Isle Horde cheat',
    'undetected The Isle cheats',
    'The Isle EAC',
  ],
  '/products/the-isle-cheats/details/': [
    'The Isle buy guide',
    'how to buy The Isle cheats',
    'The Isle cheats 2026',
    'Lite vs Pro',
    'The Isle cheat subscription',
    'checkout',
    'The Isle cheat status',
    'buy The Isle cheats',
  ],
  '/products/the-isle-cheats/lite/': [
    'The Isle ESP',
    'The Isle dino ESP',
    'The Isle player ESP',
    'The Isle item ESP',
    'The Isle growth ESP',
    'The Isle carcass ESP',
    'The Isle 2D radar',
    'The Isle stream proof',
  ],
  '/products/the-isle-cheats/pro/': [
    'The Isle aimbot',
    'The Isle soft aim',
    'The Isle smoothing aimbot',
    'The Isle FOV aimbot',
    'The Isle bite assist',
    'The Isle triggerbot',
    'The Isle prediction aimbot',
    'humanized aimbot',
  ],
  '/products/the-isle-cheats/unlock-all/': [
    'The Isle skin changer',
    'skin cosmetics hack',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/the-isle-cheats/hwid-spoofer/': [
    'Isle HWID spoofer',
    'The Isle spoofer setup',
    'Isle HWID banned fix',
    'The Isle hardware ban',
    'HWID ban',
    'hardware ban',
  ],
  '/products/the-isle-cheats/ugc/': [
    'Isle UGC',
    'The Isle account recovery',
    'ban appeal',
    'account recovery',
  ],
  '/products/the-isle-cheats/utilities/': [
    'Isle HWID spoofer',
    'Isle UGC',
    'The Isle cloud DMA',
    'hardware ban',
    'account recovery',
  ],
  '/blog/': [
    'The Isle buy guide',
    'how to buy The Isle cheats',
    'The Isle cheats safe',
    'The Isle ban risk',
    'The Isle ESP cheat',
    'patch day hack',
    'undetected The Isle cheats',
    'The Isle external hack',
  ],
  '/forum/': [
    'The Isle cheats',
    'The Isle private cheats',
    'The Isle loader status',
    'Lite vs Pro',
    'Isle HWID ban',
    'The Isle ESP',
  ],
  '/faq/': [
    'The Isle cheats safe',
    'The Isle ban risk',
    'The Isle cheat subscription',
    'The Isle loader status',
    'The Isle external hack',
    'buy The Isle cheats',
  ],
  '/reviews/': [
    'The Isle cheats',
    'The Isle cheats 2026',
    'buy The Isle cheats',
    'The Isle private cheats',
  ],
  '/support/': [
    'The Isle javelin anti cheat error',
    'The Isle loader',
    'The Isle spoofer setup',
    'buy The Isle cheats',
    'The Isle external loader',
    'The Isle anti cheat',
    'Isle HWID ban',
    'how to buy The Isle cheats',
  ],
};

/** Per-article keywords (≤8) for indexable blog URLs. */
export const BLOG_META_KEYWORDS: Record<string, readonly string[]> = {
  'are-the-isle-cheats-safe': [
    'are The Isle cheats safe',
    'The Isle ban risk',
    'EAC ban',
    'HWID vs account ban',
    'undetected The Isle cheats',
    'The Isle anti cheat',
    'hardware ban',
  ],
  'buy-guide': [
    'The Isle buy guide',
    'The Isle cheat subscription',
    'how to buy The Isle cheats',
    'buy The Isle cheats',
    'cheats for The Isle',
  ],
  'patch-day': [
    'The Isle patch day checklist',
    'patch day',
    'The Isle loader status',
    'The Isle cheat status',
    'EAC patch',
  ],
  hwid: [
    'Isle HWID ban',
    'Isle HWID banned fix',
    'The Isle spoofer setup',
    'The Isle hardware ban',
  ],
  external: [
    'The Isle external hack',
    'The Isle external cheat',
    'The Isle private cheats',
    'The Isle loader update',
  ],
  'stream-proof': [
    'The Isle stream proof cheat',
    'The Isle streamproof ESP',
    'The Isle ESP',
  ],
  esp: [
    'The Isle ESP',
    'The Isle dino ESP',
    'player ESP',
    'item ESP',
    'growth ESP',
    'world ESP',
    'skeleton ESP',
  ],
  aimbot: [
    'The Isle aimbot',
    'soft aim',
    'smoothing aimbot',
    'FOV aimbot',
    'prediction aimbot',
    'triggerbot',
    'melee aimbot',
  ],
  'map-overlay': [
    'The Isle map overlay',
    '2D radar',
    '360 degree radar',
    'web radar',
    'loot radar',
  ],
  'lite-vs-pro': [
    'lite vs pro The Isle',
    'internal vs external',
    'DMA vs external',
    'Lite ESP',
    'Pro aimbot',
  ],
  loot: ['The Isle loot ESP', 'carcass ESP', 'water ESP', 'herb ESP', 'loot radar'],
  settings: [
    'best settings The Isle',
    'The Isle grow faster',
    'official vs community servers',
    'The Isle ESP',
    'FOV aimbot',
  ],
  recoil: [
    'The Isle strike timing control',
    'The Isle no strike timing cheat',
    'The Isle RCS cheat',
    'no spread hack',
  ],
  'isle-anti-cheat-undetected': [
    'The Isle anti cheat',
    'The Isle devs anti cheat',
    'undetected The Isle cheats',
    'The Isle ban risk',
  ],
  'eac-error': [
    'The Isle javelin anti cheat error',
    'The Isle anti cheat',
    'The Isle anti cheat',
    'Isle HWID ban',
    'The Isle loader status',
    'hydra cheat scam',
    'The Isle hardware ban',
  ],
};

const BLOG_KEYWORD_FALLBACK: readonly string[] = [
  'The Isle cheats',
  'cheats for The Isle',
  'buy The Isle cheats',
  'The Isle cheats 2026',
  'The Isle cheats 2027',
  'The Isle Evrima cheat',
  'undetected The Isle cheats',
  'The Isle loader status',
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
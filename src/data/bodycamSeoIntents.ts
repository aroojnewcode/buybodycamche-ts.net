import { normalizeSeoPath } from '../config/pageSeo';

/** One canonical URL per search theme — avoids keyword cannibalization. */
export const BODYCAM_SEO_INTENTS = [
  {
    id: 'status',
    terms:
      'Bodycam cheat status, loader status, undetected Bodycam cheats, patch day, patch day checklist, status page, Bodycam cheats online, EAC patch, loader update, testing status',
    path: '/status/',
    note: 'Per-product online state before checkout or launch.',
  },
  {
    id: 'lite-esp',
    terms:
      'Bodycam ESP, player ESP, operator ESP, objective ESP, player ESP, skeleton ESP, player ESP, distance ESP, weapon ESP, drone ESP, bomb ESP, player ESP, bleed ESP, stamina ESP, box ESP, streamproof ESP',
    path: '/products/bodycam-cheats/lite/',
    note: 'Awareness tier; no aim assist.',
  },
  {
    id: 'pro-aim',
    terms:
      'Bodycam aimbot, soft aim, smoothing aimbot, FOV aimbot, prediction aimbot, humanized aimbot, melee aimbot, operator aimbot, aim assist, triggerbot, smoothing combat assist, stream proof cheat',
    path: '/products/bodycam-cheats/pro/',
    note: 'Soft aim and assist on top of Lite ESP.',
  },
  {
    id: 'skin',
    terms:
      'Bodycam skin changer, unlock all, skin preview, cosmetic preview local, skin cosmetics hack',
    path: '/products/bodycam-cheats/unlock-all/',
    note: 'Local preview; standalone checkout.',
  },
  {
    id: 'hwid',
    terms:
      'HWID spoofer Bodycam, bodycam HWID spoofer, EAC spoofer, spoofer setup, HWID ban, HWID banned fix, hardware ban, EAC hardware ban',
    path: '/products/bodycam-cheats/hwid-spoofer/',
    note: 'Recovery after hardware flags; not account-only bans.',
  },
  {
    id: 'ugc',
    terms: 'bodycam UGC, account recovery, appeal, ban dispute, account ban vs HWID ban',
    path: '/products/bodycam-cheats/ugc/',
    note: 'Structured appeals; no guaranteed unban.',
  },
  {
    id: 'buy',
    terms:
      'buy Bodycam cheats, Bodycam cheats 2026, Bodycam cheats 2027, Bodycam cheats 2027, cheats for Bodycam, how to buy, how to buy Bodycam cheats, Bodycam buy guide, single checkout, Bodycam, EAC',
    path: '/products/bodycam-cheats/',
    note: 'Tier table + partner checkout (Zadeyo).',
  },
  {
    id: 'Bodycam-horde',
    terms:
      'Bodycam PC cheat, Bodycam Horde cheat, Bodycam hacks, player ESP, drone awareness, aim assist, recoil control',
    path: '/products/bodycam-cheats/',
    note: 'Same hub as buy; melee/operator vocabulary in copy.',
  },
  {
    id: 'external',
    terms: 'Bodycam external hack, Bodycam external cheat, private loader, portal updates',
    path: '/blog/external/',
    note: 'Architecture; pairs with product hub.',
  },
  {
    id: 'blog-safe',
    terms:
      'are Bodycam cheats safe, Bodycam cheats safe, ban risk, EAC ban, undetected Bodycam cheats, HWID vs account ban',
    path: '/blog/are-bodycam-cheats-safe/',
    note: 'Primary safety intent URL.',
  },
  {
    id: 'blog-eac',
    terms:
      'Bodycam anti cheat, EAC, patch day, patch day checklist, patch day hack, loader status after update',
    path: '/blog/patch-day/',
    note: 'Patch-day workflow + status.',
  },
  {
    id: 'blog-anticheat-deep',
    terms: 'Bodycam anti cheat undetected, ban waves, kernel anti-cheat',
    path: '/blog/bodycam-anti-cheat-undetected/',
    note: 'Secondary AC intent.',
  },
  {
    id: 'blog-aim',
    terms:
      'Bodycam aimbot, soft aim, smoothing aimbot, FOV aimbot, prediction, triggerbot, humanized smoothing, melee tuning',
    path: '/blog/aimbot/',
    note: 'Deep guide; product page stays commercial.',
  },
  {
    id: 'blog-esp',
    terms:
      'Bodycam ESP, player ESP, operator ESP, objective ESP, player ESP, skeleton ESP, player ESP, dropped equipment water herb player ESP',
    path: '/blog/esp/',
    note: 'Educational; links to Lite.',
  },
  {
    id: 'blog-stream',
    terms: 'Bodycam stream proof cheat, streamproof ESP, OBS overlay',
    path: '/blog/stream-proof/',
    note: 'Creators; stream-proof toggle.',
  },
  {
    id: 'blog-radar',
    terms:
      '2D radar, map overlay, web radar second screen, 360 degree radar, player radar, radar hack',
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
      'best settings Bodycam, improve aim, official vs community servers, community server cheats',
    path: '/blog/settings/',
    note: 'Informational; one CTA to products.',
  },
  {
    id: 'cloud-dma',
    terms: 'Bodycam cloud DMA, DMA vs external, hardware bridge',
    path: '/products/bodycam-cheats/utilities/',
    note: 'Utilities compare + shop card.',
  },
] as const;

/** ≤8 terms per route for `<meta name="keywords">` — never paste into body copy. */
export const PAGE_META_KEYWORDS: Record<string, readonly string[]> = {
  '/': [
    'buy Bodycam cheats',
    'Bodycam cheats 2026',
    'Bodycam cheats 2027',
    'cheats for Bodycam',
    'Bodycam PC cheat',
    'undetected Bodycam cheats',
    'Bodycam loader status',
    'how to buy Bodycam cheats',
  ],
  '/status/': [
    'Bodycam loader status',
    'Bodycam cheat status',
    'Bodycam loader update',
    'Bodycam patch day',
    'undetected Bodycam cheats',
    'Bodycam anti cheat',
    'Bodycam cheats online',
    'Bodycam external loader',
  ],
  '/products/bodycam-cheats/': [
    'buy Bodycam cheats',
    'Bodycam cheats 2027',
    'cheats for Bodycam',
    'how to buy Bodycam cheats',
    'Bodycam PC cheat',
    'Bodycam Horde cheat',
    'undetected Bodycam cheats',
    'Bodycam EAC',
  ],
  '/products/bodycam-cheats/details/': [
    'Bodycam buy guide',
    'how to buy Bodycam cheats',
    'Bodycam cheats 2026',
    'Lite vs Pro',
    'Bodycam cheat subscription',
    'checkout',
    'Bodycam cheat status',
    'buy Bodycam cheats',
  ],
  '/products/bodycam-cheats/lite/': [
    'Bodycam ESP',
    'Bodycam operator ESP',
    'Bodycam player ESP',
    'Bodycam objective ESP',
    'Bodycam player ESP',
    'Bodycam weapon ESP',
    'Bodycam 2D radar',
    'Bodycam stream proof',
  ],
  '/products/bodycam-cheats/pro/': [
    'Bodycam aimbot',
    'Bodycam soft aim',
    'Bodycam smoothing aimbot',
    'Bodycam FOV aimbot',
    'Bodycam aim assist',
    'Bodycam triggerbot',
    'Bodycam prediction aimbot',
    'humanized aimbot',
  ],
  '/products/bodycam-cheats/unlock-all/': [
    'Bodycam skin changer',
    'skin cosmetics hack',
    'cosmetic preview',
    'unlock all',
  ],
  '/products/bodycam-cheats/hwid-spoofer/': [
    'bodycam HWID spoofer',
    'Bodycam spoofer setup',
    'bodycam HWID banned fix',
    'Bodycam hardware ban',
    'HWID ban',
    'hardware ban',
  ],
  '/products/bodycam-cheats/ugc/': [
    'bodycam UGC',
    'Bodycam account recovery',
    'ban appeal',
    'account recovery',
  ],
  '/products/bodycam-cheats/utilities/': [
    'bodycam HWID spoofer',
    'bodycam UGC',
    'Bodycam cloud DMA',
    'hardware ban',
    'account recovery',
  ],
  '/blog/': [
    'Bodycam buy guide',
    'how to buy Bodycam cheats',
    'Bodycam cheats safe',
    'Bodycam ban risk',
    'Bodycam ESP cheat',
    'patch day hack',
    'undetected Bodycam cheats',
    'Bodycam external hack',
  ],
  '/forum/': [
    'Bodycam cheats',
    'Bodycam private cheats',
    'Bodycam loader status',
    'Lite vs Pro',
    'bodycam HWID ban',
    'Bodycam ESP',
  ],
  '/faq/': [
    'Bodycam cheats safe',
    'Bodycam ban risk',
    'Bodycam cheat subscription',
    'Bodycam loader status',
    'Bodycam external hack',
    'buy Bodycam cheats',
  ],
  '/reviews/': [
    'Bodycam cheats',
    'Bodycam cheats 2026',
    'buy Bodycam cheats',
    'Bodycam private cheats',
  ],
  '/support/': [
    'Bodycam javelin anti cheat error',
    'Bodycam loader',
    'Bodycam spoofer setup',
    'buy Bodycam cheats',
    'Bodycam external loader',
    'Bodycam anti cheat',
    'bodycam HWID ban',
    'how to buy Bodycam cheats',
  ],
};

/** Per-article keywords (≤8) for indexable blog URLs. */
export const BLOG_META_KEYWORDS: Record<string, readonly string[]> = {
  'are-bodycam-cheats-safe': [
    'are Bodycam cheats safe',
    'Bodycam ban risk',
    'EAC ban',
    'HWID vs account ban',
    'undetected Bodycam cheats',
    'Bodycam anti cheat',
    'hardware ban',
  ],
  'buy-guide': [
    'Bodycam buy guide',
    'Bodycam cheat subscription',
    'how to buy Bodycam cheats',
    'buy Bodycam cheats',
    'cheats for Bodycam',
  ],
  'patch-day': [
    'Bodycam patch day checklist',
    'patch day',
    'Bodycam loader status',
    'Bodycam cheat status',
    'EAC patch',
  ],
  hwid: [
    'bodycam HWID ban',
    'bodycam HWID banned fix',
    'Bodycam spoofer setup',
    'Bodycam hardware ban',
  ],
  external: [
    'Bodycam external hack',
    'Bodycam external cheat',
    'Bodycam private cheats',
    'Bodycam loader update',
  ],
  'stream-proof': [
    'Bodycam stream proof cheat',
    'Bodycam streamproof ESP',
    'Bodycam ESP',
  ],
  esp: [
    'Bodycam ESP',
    'Bodycam operator ESP',
    'player ESP',
    'objective ESP',
    'player ESP',
    'player ESP',
    'skeleton ESP',
  ],
  aimbot: [
    'Bodycam aimbot',
    'soft aim',
    'smoothing aimbot',
    'FOV aimbot',
    'prediction aimbot',
    'triggerbot',
    'melee aimbot',
  ],
  'map-overlay': [
    'Bodycam map overlay',
    '2D radar',
    '360 degree radar',
    'web radar',
    'player radar',
  ],
  'lite-vs-pro': [
    'lite vs pro Bodycam',
    'internal vs external',
    'DMA vs external',
    'Lite ESP',
    'Pro aimbot',
  ],
  loot: ['Bodycam player ESP', 'weapon ESP', 'drone ESP', 'bomb ESP', 'player radar'],
  settings: [
    'best settings Bodycam',
    'Bodycam aim settings',
    'official vs community servers',
    'Bodycam ESP',
    'FOV aimbot',
  ],
  recoil: [
    'Bodycam strike timing control',
    'Bodycam no strike timing cheat',
    'Bodycam RCS cheat',
    'no spread hack',
  ],
  'bodycam-anti-cheat-undetected': [
    'Bodycam anti cheat',
    'Reissad anti cheat',
    'undetected Bodycam cheats',
    'Bodycam ban risk',
  ],
  'eac-error': [
    'Bodycam javelin anti cheat error',
    'Bodycam anti cheat',
    'Bodycam anti cheat',
    'bodycam HWID ban',
    'Bodycam loader status',
    'hydra cheat scam',
    'Bodycam hardware ban',
  ],
};

const BLOG_KEYWORD_FALLBACK: readonly string[] = [
  'Bodycam cheats',
  'cheats for Bodycam',
  'buy Bodycam cheats',
  'Bodycam cheats 2026',
  'Bodycam cheats 2027',
  'Bodycam PC cheat',
  'undetected Bodycam cheats',
  'Bodycam loader status',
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
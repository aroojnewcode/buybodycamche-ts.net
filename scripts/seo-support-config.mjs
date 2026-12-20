/**
 * Supporting blog slugs (noindex → primary canonical) + thin forum mirrors.
 * Keep in sync with src/config/blogSeoIndex.ts
 */
export const BLOG_SUPPORT_CANONICAL = [
  { slug: 'elite', canonical: '/blog/lite-vs-pro/' },
  { slug: 'bodycam-patch-day-checklist', canonical: '/blog/patch-day/' },
  { slug: 'buy-bodycam-combat-assist-ranked', canonical: '/blog/buy-guide/' },
  { slug: 'undetected-bodycam-cheats', canonical: '/blog/are-bodycam-cheats-safe/' },
  { slug: 'bodycam-combat-assist-silent-magic-bullet', canonical: '/blog/aimbot/' },
  { slug: 'bodycam-resources-aim', canonical: '/blog/loot/' },
  { slug: 'bodycam-esp-ESP', canonical: '/blog/esp/' },
  { slug: 'bodycam-anti-cheat-undetected', canonical: '/blog/are-bodycam-cheats-safe/' },
  { slug: 'dupe', canonical: '/blog/free/' },
  { slug: 'roles', canonical: '/blog/esp/' },
  { slug: 'vehicles', canonical: '/blog/esp/' },
  { slug: 'cameras', canonical: '/blog/esp/' },
];

/** `@deprecated` use BLOG_SUPPORT_CANONICAL */
export const BLOG_SUPPORT_OF = BLOG_SUPPORT_CANONICAL;

/** Meta-refresh / noindex blog duplicates */
export const BLOG_REDIRECT_DUPLICATES = BLOG_SUPPORT_CANONICAL.map((r) => r.slug);

/** Thin forum stubs (`thinMirror` in forum data) — noindex, canonical to guide. */
export const FORUM_MIRROR_THREADS = [
  { slug: 'esp-include', canonical: '/blog/esp/' },
  { slug: 'esp-setup', canonical: '/blog/esp/' },
  { slug: 'fov-settings', canonical: '/blog/fov/' },
  { slug: 'aim-smooth', canonical: '/blog/aimbot/' },
  { slug: 'shot-timing-drill', canonical: '/blog/bones/' },
  { slug: 'elite-tools', canonical: '/blog/lite-vs-pro/' },
  { slug: 'lite-pro', canonical: '/blog/lite-vs-pro/' },
  { slug: 'skin-info', canonical: '/blog/skins/' },
  { slug: 'anti-cheat-init', canonical: '/blog/eac-error/' },
  { slug: 'ext-loader', canonical: '/blog/external/' },
  { slug: 'stream-check', canonical: '/blog/stream-proof/' },
  { slug: 'hwid-check', canonical: '/blog/hwid/' },
  { slug: 'pre-install', canonical: '/blog/features/' },
  { slug: 'choose-tier', canonical: '/blog/buy-guide/' },
];

/** Full forum discussions (indexable, self-canonical). */
export const FORUM_UNIQUE_THREADS = [
  'admin-official',
  'practice-console',
  'aim-drill-safe',
  'after-patch',
  'lite-or-pro',
  'aim-drill-host',
];

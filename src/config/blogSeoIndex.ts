/**
 * Thin or supporting blog URLs: noindex + canonical to the primary guide (avoids cannibalization).
 */
export const BLOG_CANONICAL_ALIASES: Record<string, string> = {
  elite: '/blog/lite-vs-pro/',
  'bodycam-patch-day-checklist': '/blog/patch-day/',
  'buy-bodycam-combat-assist-ranked': '/blog/buy-guide/',
  'undetected-bodycam-cheats': '/blog/are-bodycam-cheats-safe/',
  'bodycam-combat-assist-silent-magic-bullet': '/blog/aimbot/',
  'bodycam-resources-aim': '/blog/loot/',
  'bodycam-esp-ESP': '/blog/esp/',
  'bodycam-anti-cheat-undetected': '/blog/are-bodycam-cheats-safe/',
  dupe: '/blog/free/',
  roles: '/blog/esp/',
  vehicles: '/blog/esp/',
  cameras: '/blog/esp/',
};

function normalizeBlogPath(path: string): string {
  let p = path.trim();
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

/** Canonical target when this slug should not compete in the index; undefined = self-canonical indexable. */
export function getBlogCanonicalPolicy(slug: string, supportOf?: string): string | undefined {
  const alias = BLOG_CANONICAL_ALIASES[slug];
  if (alias) return alias;
  if (supportOf?.trim()) return normalizeBlogPath(supportOf);
  return undefined;
}

export function isBlogSeoAlias(slug: string, supportOf?: string): boolean {
  return Boolean(getBlogCanonicalPolicy(slug, supportOf));
}
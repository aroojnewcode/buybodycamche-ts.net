/** Editorial attribution for E-E-A-T (named staff, on-site profiles only). */
export interface SiteAuthor {
  name: string;
  role: string;
  /** On-site profile anchor — not a fake external bio. */
  profilePath: string;
  bio?: string;
}

export const EDITORIAL_TEAM: SiteAuthor = {
  name: 'The Isle Cheats Editorial',
  role: 'Loader documentation, tier comparisons, and patch-day buyer guides',
  profilePath: '/about/#editorial-standards',
};

export const JAMIE_COLE: SiteAuthor = {
  name: 'Jamie Cole',
  role: 'Patch-day procedures, loader status, and checkout guides',
  profilePath: '/about/#author-jamie-cole',
  bio: 'Documents buyer-portal steps and pause rules after The Isle team and Javelin updates.',
};

export const RILEY_NGUYEN: SiteAuthor = {
  name: 'Riley Nguyen',
  role: 'ESP, loot radar, map overlay, and strike timing preset guides',
  profilePath: '/about/#author-riley-nguyen',
  bio: 'Writes feature tuning guides for Lite and Pro tiers using the same UI labels as the loader.',
};

export const ALEX_MERCER: SiteAuthor = {
  name: 'Alex Mercer',
  role: 'Ban risk, HWID recovery, and responsible-use documentation',
  profilePath: '/about/#author-alex-mercer',
  bio: 'Covers HWID spoofer workflows, appeal hygiene, and honest safety expectations before checkout.',
};

/** Primary byline for high-intent guides (no extra URLs). */
export const BLOG_POST_AUTHORS: Record<string, SiteAuthor> = {
  'buy-guide': JAMIE_COLE,
  'patch-day': JAMIE_COLE,
  'isle-patch-day-checklist': JAMIE_COLE,
  'are-the-isle-cheats-safe': ALEX_MERCER,
  hwid: ALEX_MERCER,
  external: RILEY_NGUYEN,
  'map-overlay': RILEY_NGUYEN,
  loot: RILEY_NGUYEN,
  cameras: RILEY_NGUYEN,
  recoil: RILEY_NGUYEN,
  'isle-resources-aim': RILEY_NGUYEN,
  features: RILEY_NGUYEN,
  esp: RILEY_NGUYEN,
  aimbot: RILEY_NGUYEN,
};

export const EDITORIAL_AUTHORS: SiteAuthor[] = [JAMIE_COLE, RILEY_NGUYEN, ALEX_MERCER];

export function resolveBlogAuthor(displayName?: string, slug?: string): SiteAuthor {
  if (slug && BLOG_POST_AUTHORS[slug]) return BLOG_POST_AUTHORS[slug];
  const raw = displayName?.trim();
  if (!raw || raw === 'Editorial team') return EDITORIAL_TEAM;
  return {
    name: raw,
    role: EDITORIAL_TEAM.role,
    profilePath: EDITORIAL_TEAM.profilePath,
  };
}
/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Admin Commands on Official The Isle?',
    description:
      'Do admin commands work on official The Isle servers? Thread links to external loader & ESP setup guides on cheats-isle.net instead of console myths.',
  },
  'practice-console': {
    title: 'Forum: Practice Mode vs Live Cheats',
    description:
      'Offline practice vs paid ESP loaders—how buyers separate drills from live Evrima cheats before joining public grow servers.',
  },
  'aim-drill-safe': {
    title: 'Forum: Bite Assist Without Reports',
    description:
      'Smoothing, bite-assist FOV & timing so The Isle combat help stays subtle—community tips for heated official and community fights.',
  },
  'after-patch': {
    title: 'Forum: After a The Isle Patch',
    description:
      'Post-update ritual—loader status, portal version, EAC errors & when to pause cheats until cheats-isle.net shows Online again.',
  },
  'lite-or-pro': {
    title: 'Forum: First Buy — Lite or Pro?',
    description:
      'ESP-only Lite vs Pro bite assist—thread links to buy guide, products hub & live loader status before you checkout on Steam PC.',
  },
  'aim-drill-host': {
    title: 'Forum: Private Bite-Assist Drills',
    description:
      'Low-pressure grow drills before enabling Pro bite assist on public The Isle servers—hosting tips from buyers on cheats-isle.net.',
  },
  'esp-include': {
    title: 'Forum: What Lite ESP Includes',
    description:
      'Boxes, species tags, distance & world ESP—what Lite shows in Evrima grows and which modules need Pro checkout.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & herd filters—first-time The Isle ESP layout advice before you grow on public servers.',
  },
  'fov-settings': {
    title: 'Forum: Bite Assist FOV That Feels Natural',
    description:
      'Soft bite cones & FOV limits that avoid snaps—pair search radius with in-game sensitivity for believable The Isle grow fights.',
  },
  'aim-smooth': {
    title: 'Forum: Bite Assist Smoothing Explained',
    description:
      'What smoothing sliders do for The Isle bite assist—delay, humanization & report hygiene when testing private loaders.',
  },
  'shot-timing-drill': {
    title: 'Forum: Melee Timing Drills in PvP',
    description:
      'Practice bite timing without rage toggles—forum notes on keeping The Isle cheats believable in public Evrima queues.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro Upgrades',
    description:
      'World ESP, grow helpers & skin tools vs full Pro bite assist—community picks for daily The Isle subscriptions in 2026.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro in Plain English',
    description:
      'ESP-only vs bite assist pricing—who should buy HWID spoofer utilities instead of upgrading combat tiers on cheats-isle.net.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how Isle skin changer checkout works & what streams still show on recordings.',
  },
  'eac-init': {
    title: 'Forum: EAC Init Failed on The Isle?',
    description:
      'EAC startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need on Steam PC.',
  },
  'ext-loader': {
    title: 'Forum: External The Isle Loader FAQ',
    description:
      'External loader basics—overlay process, portal updates after patches & why official delivery beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for The Isle ESP—OBS, Discord share & capture cards before you go live with overlays enabled.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after EAC bans on The Isle.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—loader status, tier pick, EAC acceptance & avoiding leaked loader downloads before first inject.',
  },
  'choose-tier': {
    title: 'Forum: Which The Isle Tier to Buy?',
    description:
      'Community tier advice for buy intent—Lite dino ESP vs Pro bite assist plus links to live loader status on cheats-isle.net.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}
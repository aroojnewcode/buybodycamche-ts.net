/**
 * Meta titles & descriptions (≤150 chars) for forum threads (index uses PAGE_SEO).
 */
export interface ForumPostMeta {
  title: string;
  description: string;
}

export const FORUM_POST_META: Record<string, ForumPostMeta> = {
  'admin-official': {
    title: 'Forum: Admin Commands on Live Battlefield 6?',
    description:
      'Do admin-style commands work on official DICE servers? Thread points to real Battlefield 6 external hack setup guides instead.',
  },
  'practice-console': {
    title: 'Forum: Practice Tools vs Battlefield 6 Cheats',
    description:
      'Offline practice vs paid ESP loaders—how buyers separate drills from Battlefield 6 private cheats before queuing public missions.',
  },
  'aim-drill-safe': {
    title: 'Forum: Soft Aim Without Reports',
    description:
      'Smoothing aimbot, FOV aimbot settings & shot timing so Battlefield 6 trigger aim stays subtle—community tips for heated missions.',
  },
  'after-patch': {
    title: 'Forum: After a Battlefield 6 Patch',
    description:
      'Post-update ritual—Battlefield 6 loader status, portal version, anti-cheat errors & when to pause undetected Battlefield 6 hacks.',
  },
  'lite-or-pro': {
    title: 'Forum: First Buy — Lite or Pro?',
    description:
      'Battlefield 6 ESP-only Lite vs Pro soft aim debate—thread links to buy guide, products hub & live hack status checks.',
  },
  'aim-drill-host': {
    title: 'Forum: Private Aim Drill Sessions',
    description:
      'Low-pressure aim practice before enabling Pro smoothing aimbot on public Battlefield 6 servers—hosting tips from buyers.',
  },
  'esp-include': {
    title: 'Forum: What Lite ESP Includes',
    description:
      'Boxes, roles, distance, loot radar—what Battlefield 6 ESP cheat Lite shows in missions and which modules need Pro checkout.',
  },
  'esp-setup': {
    title: 'Forum: First ESP Overlay Setup',
    description:
      'Loader order, opacity, distance caps & party filters—first-time Battlefield 6 wallhack layout advice before you farm publicly.',
  },
  'fov-settings': {
    title: 'Forum: Aim FOV That Feels Natural',
    description:
      'Soft aim cone sizes & FOV aimbot settings that avoid snaps—pair targeting FOV with sensitivity for Battlefield 6 PvP.',
  },
  'aim-smooth': {
    title: 'Forum: Smoothing Aimbot Explained',
    description:
      'What smoothing sliders do for Battlefield 6 trigger aim—delay, humanization & report hygiene when testing private cheats.',
  },
  'shot-timing-drill': {
    title: 'Forum: Shot Timing Drills in PvP',
    description:
      'Practice Pro shot helpers without rage toggles—forum notes on keeping Battlefield 6 cheats believable in public queues.',
  },
  'elite-tools': {
    title: 'Forum: Lite vs Pro Upgrades',
    description:
      'Loot radar, ult ESP & skin tools vs full Pro aimbot—community picks for daily Battlefield 6 cheat subscriptions in 2026.',
  },
  'lite-pro': {
    title: 'Forum: Lite vs Pro in Plain English',
    description:
      'ESP-only vs smoothing aimbot pricing sense—who should buy utilities like HWID spoofer instead of upgrading tiers.',
  },
  'skin-info': {
    title: 'Forum: Skin Changer Expectations',
    description:
      'Client preview vs online cosmetics—how Battlefield 6 skin changer checkout ties to unlock-all & what streams still show.',
  },
  'eac-init': {
    title: 'Forum: Anti-Cheat Init Failed?',
    description:
      'Battlefield anti-cheat startup errors—repair steps before assuming HWID ban or buying spoofer tools you may not need.',
  },
  'ext-loader': {
    title: 'Forum: External Battlefield 6 Loader FAQ',
    description:
      'Battlefield 6 external hack basics—overlay process, loader updates after patches & why portal beats random forum links.',
  },
  'stream-check': {
    title: 'Forum: Hide ESP from OBS',
    description:
      'Stream proof tests for Battlefield 6 streamproof ESP—OBS, Discord share & capture cards before you go live with cheats.',
  },
  'hwid-check': {
    title: 'Forum: HWID Ban — Spoofer or New PC?',
    description:
      'Hardware flag symptoms, spoofer setup order & when to open HWID tickets after Battlefield 6 HWID banned fix attempts.',
  },
  'pre-install': {
    title: 'Forum: Read This Before Installing',
    description:
      'Pre-install checklist—Battlefield 6 hack status, tier pick, anti-cheat acceptance & avoiding leaked loader downloads.',
  },
  'choose-tier': {
    title: 'Forum: Which Battlefield 6 Tier to Buy?',
    description:
      'Community tier advice for buy Battlefield 6 hacks intent—ESP wallhack Lite vs Pro aimbot plus links to live loader status.',
  },
};

export function getForumPostMeta(slug: string): ForumPostMeta | undefined {
  return FORUM_POST_META[slug];
}
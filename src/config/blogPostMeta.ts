/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-the-isle-cheats': {
    title: 'What Are The Isle Cheats? ESP & Loader Basics',
    description:
      'What The Isle cheats are on PC—external loaders vs trainer myths, Lite ESP vs Pro bite assist, and realistic EAC ban risk before you buy.',
  },
  'isle-combat-assist-esp-explained': {
    title: 'The Isle Cheats Guide | ESP & Bite Assist',
    description:
      'Tune dino ESP and bite assist for Evrima grows—FOV, smoothing & presets that stay readable on official and community servers without rage snaps.',
  },
  'undetected-the-isle-cheats': {
    title: 'Undetected The Isle Cheats? Loader Status Truth',
    description:
      'What “undetected” means for The Isle—loader pauses, Online/Testing flags & EAC limits. No forever-safe hype; check status before every session.',
  },
  'the-isle-cheats-missions-squad': {
    title: 'The Isle ESP Presets | Herd & Solo Grows',
    description:
      'ESP distance, water callouts & bite smoothing for herd play vs solo grows—mode presets when The Isle cheats feel too loud or too quiet on Evrima.',
  },
  'are-the-isle-cheats-safe': {
    title: 'Are The Isle Cheats Safe? Ban Risk Before You Buy',
    description:
      'Are The Isle cheats safe? Real EAC account, report & HWID ban risk, spoofer limits & what loader status means—no “unbannable” sales talk.',
  },
  'cheat-codes': {
    title: 'The Isle Cheat Codes vs Real Hacks Online',
    description:
      'Why admin console codes fail on live The Isle—what private ESP & external loaders change on Steam PC when you buy maintained cheat software.',
  },
  'console-tips': {
    title: 'The Isle PC Setup vs Live Match Cheats',
    description:
      'Legit graphics, FPS & controls vs The Isle cheats on PC—when a private loader with ESP beats offline tricks and ToS-safe practice only.',
  },
  'use-codes': {
    title: 'Activate The Isle Cheats After Checkout',
    description:
      'Portal login, loader download & first-session checks after you buy The Isle cheats—preset saves without sketchy Discord build links.',
  },
  features: {
    title: 'The Isle Cheat Features | Lite vs Pro Modules',
    description:
      'Full module list for The Isle cheats—dino ESP, bite assist, stream proof & utilities mapped to Lite, Pro & add-ons before you checkout.',
  },
  'console-cmds': {
    title: 'The Isle Admin Commands vs Paid Cheats',
    description:
      'Admin tools on private hosts are not live Evrima cheats—why buyers choose external ESP loaders with portal updates instead of console lists.',
  },
  'lite-vs-pro': {
    title: 'Isle Lite vs Pro | ESP or Bite Assist?',
    description:
      'Lite dino ESP vs Pro bite assist—who should buy which tier, upgrade path & live status checks on cheats-isle.net before checkout.',
  },
  elite: {
    title: 'Isle Elite Tier Retired | Lite vs Pro Now',
    description:
      'Legacy Elite bookmarks now map to Lite ESP & Pro bite assist. Compare tiers & checkout when loader status shows Online on cheats-isle.net.',
  },
  aimbot: {
    title: 'The Isle Bite Assist Setup | FOV & Smoothing',
    description:
      'Bite assist FOV, hold-key discipline, bone select & smoothing defaults for The Isle grow fights—start conservative, then tune in community servers.',
  },
  esp: {
    title: 'The Isle ESP Guide | Dino & World Markers',
    description:
      'Set up The Isle ESP—boxes, skeletons, growth %, distance caps & carcass/water markers for farming and PvP without unreadable screen clutter.',
  },
  fov: {
    title: 'The Isle Bite Assist FOV | Natural Circles',
    description:
      'Separate camera FOV from bite-assist search radius—tight circles, timing & map overlay scale so The Isle ESP stays believable in replays.',
  },
  skins: {
    title: 'Isle Skin Changer Guide | Local Preview',
    description:
      'The Isle skin preview basics—what skin changer shows on your PC vs what other players see online, plus stream recording caveats.',
  },
  'patch-day': {
    title: 'The Isle Patch Day Checklist | Loader Pause',
    description:
      'Patch-day checklist—check loader status, wait for rebuilds & when to pause cheats after The Isle or EAC updates before you queue Evrima.',
  },
  hwid: {
    title: 'Isle HWID Ban Fix | Spoofer vs New Account',
    description:
      'Hardware bans vs account bans on The Isle—spoofer setup order & when Isle HWID spoofer beats a fresh Steam login after EAC flags.',
  },
  'buy-guide': {
    title: 'How to Buy The Isle Cheats | 2026 Guide',
    description:
      'How to buy The Isle cheats—pick Lite ESP or Pro bite assist, verify loader status, portal delivery & what to expect on first launch.',
  },
  bones: {
    title: 'The Isle Bone Select | Head vs Body',
    description:
      'Bone select for bite assist—head vs chest for different dinos, visibility checks & per-species presets so locks stay believable in grow fights.',
  },
  'eac-error': {
    title: 'The Isle EAC Error | Fix or HWID Ban',
    description:
      'EAC startup errors vs HWID bans on The Isle—verify game files, repair the service & when to buy spoofer or UGC instead of mod menus.',
  },
  external: {
    title: 'The Isle External Loader | Cloud DMA 101',
    description:
      'External The Isle loaders—portal delivery, cloud configs, stream-proof paths & safer installs than free mod menus from random links.',
  },
  'stream-proof': {
    title: 'The Isle Stream Proof ESP | OBS Safe',
    description:
      'Hide The Isle ESP from OBS & capture cards—toggle tests, what still shows on stream & creator-friendly presets for private cheats.',
  },
  'map-overlay': {
    title: 'The Isle Map Overlay | 2D Dino Radar',
    description:
      'Map overlay & 2D radar—zoom rings, threat dots & view cones paired with dino ESP for route planning across Evrima and Horde maps.',
  },
  loot: {
    title: 'The Isle World ESP | Water, Carcass & Herbs',
    description:
      'World ESP for water, carcass, herbs & nests—distance caps and filters so resource markers stay readable on long grow sessions.',
  },
  vehicles: {
    title: 'The Isle ESP Boxes | Colors & Skeletons',
    description:
      'Box vs skeleton ESP, species colors & snaplines—readable The Isle player layouts for open terrain without tanking FPS on low-end PCs.',
  },
  cameras: {
    title: 'The Isle ESP Distance & Radar Zoom',
    description:
      'Draw distance, radar zoom & overlay opacity—performance-friendly ESP settings before you raise dino marker range on Evrima servers.',
  },
  recoil: {
    title: 'The Isle Melee Timing & Bite Assist',
    description:
      'Melee timing myths & bite-assist helpers for The Isle—what actually helps tracking in grow fights without blatant auto-bite toggles.',
  },
  roles: {
    title: 'The Isle ESP Filters | Species & Threat',
    description:
      'Species-colored ESP for carnivores, herbivores & threats—priority filters so skeleton ESP stays legible in crowded herd fights.',
  },
  'buy-isle-combat-assist-ranked': {
    title: 'Buy The Isle Bite Assist | Pro Checkout',
    description:
      'Buy flow for Pro bite assist—status check, smoothing presets & checkout steps before high-stakes Evrima or official server grows.',
  },
  dupe: {
    title: 'The Isle Dupe Scams vs Real Cheats',
    description:
      'Dupe exploit rumors vs server-side checks—why The Isle account scams fail & buyers stick to maintained private loaders on cheats-isle.net.',
  },
  free: {
    title: 'Free The Isle Cheats? Mod Menu Risks',
    description:
      'Free mod menus & scam loaders—malware, stale offsets & EAC bans. Use official checkout & live loader status on cheats-isle.net instead.',
  },
  steam: {
    title: 'The Isle Cheats on Steam PC',
    description:
      'Run The Isle on Windows Steam—EAC expectations, PC specs & baseline prep before installing external ESP or bite assist loaders.',
  },
  settings: {
    title: 'Best The Isle Settings | FPS & Controls 2026',
    description:
      'Graphics, sensitivity & keybind baselines for The Isle—stable FPS and readable HUD before you tune ESP or bite assist modules.',
  },
  'isle-combat-assist-silent-magic-bullet': {
    title: 'Silent Aim Myths on The Isle | EAC Risk',
    description:
      'Silent aim & magic bullet claims in The Isle—server validation, visible bites & why extreme toggles spike EAC report risk vs soft assist.',
  },
  'isle-resources-aim': {
    title: 'The Isle Loot ESP + Bite Assist Combo',
    description:
      'Pair world ESP with bite assist for faster grow routes—ranges, herd callouts & when carcass markers matter more than combat locks.',
  },
  'isle-esp-ESP': {
    title: 'Buy The Isle ESP | Lite Checkout Path',
    description:
      'Buy The Isle ESP on Lite—growth readouts, world markers & checkout flow. Add Pro bite assist after status shows Online.',
  },
  'isle-movement-macros': {
    title: 'The Isle Macros vs Bite Assist',
    description:
      'Movement macros vs Pro bite assist—what to avoid in Evrima PvP & when to disable automation during heavy EAC patch weeks.',
  },
  'isle-patch-day-checklist': {
    title: 'The Isle Patch Day Steps | Dec 2026',
    description:
      'Quick patch-day steps—status page, portal rebuild timing & when to queue after The Isle or EAC updates. Full checklist on /blog/patch-day/.',
  },
  'isle-anti-cheat-undetected': {
    title: 'EAC & Undetected Labels on The Isle',
    description:
      'How EAC and server checks interact with external cheats—what loaders can still do, what gets blocked & how status updates after patches.',
  },
  'isle-accounts': {
    title: 'The Isle Accounts After Bans | HWID Tips',
    description:
      'Fresh accounts after HWID bans—hardware flags, spoofer timing, UGC appeals & habits before you buy The Isle cheats on a rebuilt PC.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}
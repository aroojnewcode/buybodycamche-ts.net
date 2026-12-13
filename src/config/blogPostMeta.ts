/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-bf6-cheats': {
    title: 'What Are BF6 Cheats? ESP & Loader Basics',
    description:
      'What Battlefield 6 hacks mean on PC—external loaders vs trainer codes, Lite ESP vs Pro soft aim, and realistic ban risk before you buy cheats.',
  },
  'bf6-aimbot-esp-explained': {
    title: 'Battlefield 6 Aimbot Guide | Hitscan & Projectile',
    description:
      'Tune Battlefield 6 smoothing aimbot for hitscan, projectile & shotgun fights—FOV aimbot settings, bones & presets that read human in PvP.',
  },
  'undetected-bf6-cheats': {
    title: 'Undetected BF6 Cheats? Loader Status Truth',
    description:
      'Undetected Battlefield 6 cheats explained—loader pauses, online/testing flags & bf6 anti-cheat limits without fake “forever safe” hype.',
  },
  'bf6-cheats-missions-squad': {
    title: 'Battlefield 6 Hack Presets | Squad & Solo Modes',
    description:
      'ESP distance, loot radar & aim smoothing for squad play vs solo queues—mode presets when cheats for Battlefield 6 feel too loud or too quiet.',
  },
  'are-bf6-cheats-safe': {
    title: 'Are BF6 Cheats Safe? Ban Risk Before You Buy',
    description:
      'Are Battlefield 6 cheats safe? Real account, report & HWID ban risk, spoofer limits & what loader status means—no “unbannable” sales talk.',
  },
  'cheat-codes': {
    title: 'Battlefield 6 Cheat Codes vs Real Hacks Online',
    description:
      'Why console “codes” fail on live Battlefield 6—what private ESP & external cheats change on Steam, Epic, or launcher PC when you buy real tools.',
  },
  'console-tips': {
    title: 'Battlefield 6 Console Tips vs PC Cheats',
    description:
      'Legit settings vs Battlefield 6 hacks on PC—graphics, FPS & controls that help without third-party loaders or DICE ToS traps.',
  },
  'use-codes': {
    title: 'Activate BF6 Cheats After Checkout',
    description:
      'Portal login, loader download & first-match checks after you buy Battlefield 6 hacks—preset saves without sketchy Discord builds.',
  },
  features: {
    title: 'Battlefield 6 Hack Features | Lite vs Pro Modules',
    description:
      'Full module list for Battlefield 6 private cheats—ESP wallhack, smoothing aimbot, stream proof & utilities—mapped to Lite, Pro & add-ons.',
  },
  'console-cmds': {
    title: 'Battlefield 6 Admin Commands vs Paid Cheats',
    description:
      'Admin tools on private hosts are not live-match Battlefield 6 hacks—why buyers choose external ESP loaders with portal updates instead.',
  },
  'lite-vs-pro': {
    title: 'Battlefield 6 Lite vs Pro | ESP or Soft Aim?',
    description:
      'Lite ESP vs Pro aimbot—who should buy which Battlefield 6 cheat tier, upgrade path & links to status before checkout on buybf6cheats.net.',
  },
  elite: {
    title: 'Battlefield 6 Elite Tier Retired | Lite vs Pro Now',
    description:
      'Legacy Elite bookmarks—current Battlefield 6 cheats split into Lite ESP & Pro soft aim. Compare tiers & checkout when loader status is Online.',
  },
  aimbot: {
    title: 'Battlefield 6 Soft Aim Setup | FOV & Smoothing',
    description:
      'FOV aimbot settings, trigger aim discipline, bone select & smoothing aimbot defaults for Battlefield 6 fights—start conservative, then tune.',
  },
  esp: {
    title: 'Battlefield 6 ESP Wallhack | Box & Skeleton ESP',
    description:
      'Battlefield 6 ESP cheat setup—box ESP, skeleton ESP, distance caps & loot radar reads for farming and PvP without unreadable screen clutter.',
  },
  fov: {
    title: 'Battlefield 6 Aim FOV Settings | Soft Aim Circles',
    description:
      'Separate camera FOV from aimbot FOV—tight circles, trigger aim timing & map overlay scale so Battlefield 6 wallhack info stays believable.',
  },
  skins: {
    title: 'Battlefield 6 Skin Changer Guide | Local Preview',
    description:
      'Battlefield 6 skin cosmetics hack basics—what skin changer previews on your PC vs what squadmates see online & stream recording caveats.',
  },
  'patch-day': {
    title: 'Battlefield 6 Patch Day Dec 2026 | Javelin Pause',
    description:
      'Battlefield 6 patch day Dec 2026 checklist—loader status, external rebuilds & when to pause cheats after Javelin hotfixes.',
  },
  hwid: {
    title: 'Battlefield 6 HWID Ban Fix | Spoofer vs New Account',
    description:
      'Spot hardware bans vs account bans, spoofer setup order & when Battlefield 6 HWID spoofer beats a fresh Steam, Epic, or launcher login.',
  },
  'buy-guide': {
    title: 'How to Buy Battlefield 6 Cheats | 2026 Guide',
    description:
      'How to buy Battlefield 6 cheats—cheat subscription vs keys, Lite ESP vs Pro aimbot, loader status checks & instant delivery expectations.',
  },
  bones: {
    title: 'Battlefield 6 Aimbot Bones | Head vs Chest',
    description:
      'Bone select for Battlefield 6 smoothing aimbot—head, chest & shotgun profiles with visibility checks so trigger aim stays believable.',
  },
  'eac-error': {
    title: 'BF6 Javelin Anti-Cheat Error | Fix or HWID Ban',
    description:
      'bf6 Javelin anti-cheat error vs hardware ban—repair steps, overlay conflicts & when to use HWID spoofer instead of random “hydra” menus.',
  },
  external: {
    title: 'Battlefield 6 External & Cloud DMA | Loader 101',
    description:
      'Battlefield 6 external hack & cloud DMA basics—portal delivery, loader updates, stream-proof paths & safer installs than free mod menus.',
  },
  'stream-proof': {
    title: 'Battlefield 6 Stream Proof Cheat | OBS Safe ESP',
    description:
      'Hide Battlefield 6 streamproof ESP from OBS & capture cards—toggle tests, what still shows on stream & creator tier picks for private cheats.',
  },
  'map-overlay': {
    title: 'Battlefield 6 Map Overlay Hack | 2D Radar ESP',
    description:
      'Battlefield 6 map overlay hack & 2D radar—zoom rings, loot radar dots & FOV cones paired with box ESP for route planning in dense tiles.',
  },
  loot: {
    title: 'Battlefield 6 Loot Radar & Ammo ESP Guide',
    description:
      'Loot radar, ammo ESP & container markers—distance caps and filters so Battlefield 6 ESP cheats stay readable during long farm sessions.',
  },
  vehicles: {
    title: 'Battlefield 6 ESP Boxes | Colors & Skeletons',
    description:
      'Box ESP vs skeleton ESP, team colors & snaplines—readable Battlefield 6 wallhack layouts for open maps without tanking FPS.',
  },
  cameras: {
    title: 'Battlefield 6 ESP Distance & Radar Zoom',
    description:
      'Draw distance, loot radar zoom & overlay opacity—performance-friendly Battlefield 6 ESP cheat settings before you raise radar hack range.',
  },
  recoil: {
    title: 'Battlefield 6 No Recoil & RCS Control Guide',
    description:
      'No recoil cheat myths, recoil control & RCS-style helpers with soft aim—what helps tracking in Battlefield 6 without blatant no-spread hacks.',
  },
  roles: {
    title: 'Battlefield 6 ESP Filters by Role & Faction',
    description:
      'Role-colored ESP for enemies, objectives & allies—priority filters so Battlefield 6 skeleton ESP stays legible in crowded defense waves.',
  },
  'buy-bf6-aimbot-ranked': {
    title: 'Buy Battlefield 6 Aimbot | Pro Checkout Path',
    description:
      'High-intent buy flow for Battlefield 6 Pro aimbot—status check, smoothing aimbot presets & checkout steps before ranked-style content.',
  },
  dupe: {
    title: 'Battlefield 6 Dupe Rumors | Scam vs Real Cheats',
    description:
      'Dupe exploit chatter vs server-side checks—why Battlefield 6 hacked account scams fail & buyers stick to maintained private loaders instead.',
  },
  free: {
    title: 'Free BF6 Cheats? Risks of Mod Menus & Hydra',
    description:
      'Free Battlefield 6 mod menu links & “hydra cheat bf6” scams—malware, stale offsets & bans. Use official checkout & loader status instead.',
  },
  steam: {
    title: 'BF6 Cheats on Steam, Epic & Launcher',
    description:
      'Launch Battlefield 6 through Steam, Epic, or official launcher—anti-cheat EULA, Windows specs & baseline prep before installing external cheats.',
  },
  settings: {
    title: 'Battlefield 6 Cheat Settings | ESP & Aimbot 2026',
    description:
      'Starter presets for Battlefield 6 ESP, loot radar, smoothing aimbot FOV & map overlay—safe defaults for your first session with private cheats.',
  },
  'bf6-aimbot-silent-magic-bullet': {
    title: 'Battlefield 6 Silent Aim & Magic Bullet Myths',
    description:
      'Silent aim claims in Battlefield 6—server validation, visible shots & why magic bullet toggles spike ban risk vs light smoothing aimbot.',
  },
  'bf6-loot-aim': {
    title: 'Battlefield 6 Loot ESP + Soft Aim Combo',
    description:
      'Pair loot radar with soft aim for fast pickup routes—ranges, party callouts & when ammo ESP matters more than trigger aim.',
  },
  'bf6-esp-wallhack': {
    title: 'Buy Battlefield 6 ESP | Lite Wallhack Checkout',
    description:
      'Buy Battlefield 6 ESP wallhack on Lite—what shows in missions, checkout flow & when to add Pro smoothing aimbot after status is Online.',
  },
  'bf6-movement-macros': {
    title: 'Battlefield 6 Auto-Parry vs Soft Aim (Pro)',
    description:
      'Melee timing scripts vs Pro soft aim—what to enable in close combat & when to disable helpers during heavy anti-cheat weeks.',
  },
  'bf6-patch-day-checklist': {
    title: 'BF6 Javelin Patch Day Checklist | Dec 2026',
    description:
      'Patch-day checklist for Battlefield 6 cheats Dec 2026—status page, Discord #status, loader rebuild timing & when to queue after Javelin updates.',
  },
  'bf6-anti-cheat-undetected': {
    title: 'Battlefield Anti-Cheat vs “Undetected” Cheats',
    description:
      'DICE anti-cheat plus server checks—what Battlefield 6 external hacks can still do, what gets blocked & how loader status updates.',
  },
  'bf6-cheats-aimbot-esp': {
    title: 'Buy Battlefield 6 Cheats | ESP + Aim Path 2026',
    description:
      'Featured Battlefield 6 cheats 2026 path—check hack status, pick Lite ESP or Pro aimbot, checkout safely & tune presets before public play.',
  },
  'bf6-accounts': {
    title: 'Battlefield 6 Accounts After Bans | HWID & Fresh IDs',
    description:
      'New accounts after HWID bans—hardware flags, spoofer timing, UGC appeals & habits before you buy Battlefield 6 hacks on a rebuilt PC.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}
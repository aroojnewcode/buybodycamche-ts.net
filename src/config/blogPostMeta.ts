/**
 * Unique meta titles & descriptions (≤150 chars) for each blog article.
 * On-page H1 stays `post.title`; meta title can differ for SERP fit.
 */
export interface BlogPostMeta {
  title: string;
  description: string;
}

export const BLOG_POST_META: Record<string, BlogPostMeta> = {
  'what-are-marathon-cheats': {
    title: 'What Are Marathon Cheats? ESP & Loader Basics',
    description:
      'What Marathon hacks mean on PC—external loaders vs trainer codes, Lite ESP vs Pro soft aim, and realistic ban risk before you buy cheats.',
  },
  'marathon-aimbot-esp-explained': {
    title: 'Marathon Aimbot Guide | Hitscan & Projectile',
    description:
      'Tune Marathon smoothing aimbot for hitscan, projectile & shotgun fights—FOV aimbot settings, bones & presets that read human in PvP.',
  },
  'undetected-marathon-cheats': {
    title: 'Undetected Marathon Cheats? Loader Status Truth',
    description:
      'Undetected Marathon cheats explained—loader pauses, online/testing flags & Marathon anti-cheat limits without fake “forever safe” hype.',
  },
  'marathon-cheats-missions-squad': {
    title: 'Marathon Hack Presets | Squad & Solo Modes',
    description:
      'ESP distance, loot radar & aim smoothing for squad play vs solo queues—mode presets when cheats for Marathon feel too loud or too quiet.',
  },
  'are-marathon-cheats-safe': {
    title: 'Are Marathon Cheats Safe? Ban Risk Before You Buy',
    description:
      'Are Marathon cheats safe? Real account, report & HWID ban risk, spoofer limits & what loader status means—no “unbannable” sales talk.',
  },
  'cheat-codes': {
    title: 'Marathon Cheat Codes vs Real Hacks Online',
    description:
      'Why console “codes” fail on live Marathon—what private ESP & external cheats change on Steam, Epic, or launcher PC when you buy real tools.',
  },
  'console-tips': {
    title: 'Marathon Console Tips vs PC Cheats',
    description:
      'Legit settings vs Marathon hacks on PC—graphics, FPS & controls that help without third-party loaders or Bungie ToS traps.',
  },
  'use-codes': {
    title: 'Activate Marathon Cheats After Checkout',
    description:
      'Portal login, loader download & first-match checks after you buy Marathon hacks—preset saves without sketchy Discord builds.',
  },
  features: {
    title: 'Marathon Hack Features | Lite vs Pro Modules',
    description:
      'Full module list for Marathon private cheats—ESP wallhack, smoothing aimbot, stream proof & utilities—mapped to Lite, Pro & add-ons.',
  },
  'console-cmds': {
    title: 'Marathon Admin Commands vs Paid Cheats',
    description:
      'Admin tools on private hosts are not live-match Marathon hacks—why buyers choose external ESP loaders with portal updates instead.',
  },
  'lite-vs-pro': {
    title: 'Marathon Lite vs Pro | ESP or Soft Aim?',
    description:
      'Lite ESP vs Pro aimbot—who should buy which Marathon cheat tier, upgrade path & links to status before checkout on buymarathoncheats.com.',
  },
  elite: {
    title: 'Marathon Elite Tier Retired | Lite vs Pro Now',
    description:
      'Legacy Elite bookmarks—current Marathon cheats split into Lite ESP & Pro soft aim. Compare tiers & checkout when loader status is Online.',
  },
  aimbot: {
    title: 'Marathon Soft Aim Setup | FOV & Smoothing',
    description:
      'FOV aimbot settings, trigger aim discipline, bone select & smoothing aimbot defaults for Marathon fights—start conservative, then tune.',
  },
  esp: {
    title: 'Marathon ESP Wallhack | Box & Skeleton ESP',
    description:
      'Marathon ESP cheat setup—box ESP, skeleton ESP, distance caps & loot radar reads for farming and PvP without unreadable screen clutter.',
  },
  fov: {
    title: 'Marathon Aim FOV Settings | Soft Aim Circles',
    description:
      'Separate camera FOV from aimbot FOV—tight circles, trigger aim timing & map overlay scale so Marathon wallhack info stays believable.',
  },
  skins: {
    title: 'Marathon Skin Changer Guide | Local Preview',
    description:
      'Marathon skin cosmetics hack basics—what skin changer previews on your PC vs what squadmates see online & stream recording caveats.',
  },
  'patch-day': {
    title: 'Marathon Patch Day Checklist | Loader Pause',
    description:
      'Marathon patch day checklist—check loader status, wait for rebuilds & when to pause cheats after Bungie updates & BattlEye bumps.',
  },
  hwid: {
    title: 'Marathon HWID Ban Fix | Spoofer vs New Account',
    description:
      'Spot hardware bans vs account bans, spoofer setup order & when Marathon HWID spoofer beats a fresh Steam, Epic, or launcher login.',
  },
  'buy-guide': {
    title: 'How to Buy Marathon Cheats | 2026 Guide',
    description:
      'How to buy Marathon cheats—cheat subscription vs keys, Lite ESP vs Pro aimbot, loader status checks & instant delivery expectations.',
  },
  bones: {
    title: 'Marathon Aimbot Bones | Head vs Chest',
    description:
      'Bone select for Marathon smoothing aimbot—head, chest & shotgun profiles with visibility checks so trigger aim stays believable.',
  },
  'eac-error': {
    title: 'Marathon BattlEye Error | Fix or HWID Ban',
    description:
      'BattlEye launch errors vs Marathon HWID bans—driver checks, overlay conflicts & when HWID spoofer beats random free mod menus.',
  },
  external: {
    title: 'Marathon External & Cloud DMA | Loader 101',
    description:
      'Marathon external hack & cloud DMA basics—portal delivery, loader updates, stream-proof paths & safer installs than free mod menus.',
  },
  'stream-proof': {
    title: 'Marathon Stream Proof Cheat | OBS Safe ESP',
    description:
      'Hide Marathon streamproof ESP from OBS & capture cards—toggle tests, what still shows on stream & creator tier picks for private cheats.',
  },
  'map-overlay': {
    title: 'Marathon Map Overlay Hack | 2D Radar ESP',
    description:
      'Marathon map overlay hack & 2D radar—zoom rings, loot radar dots & FOV cones paired with box ESP for route planning in dense tiles.',
  },
  loot: {
    title: 'Marathon Loot Radar & Ammo ESP Guide',
    description:
      'Loot radar, ammo ESP & container markers—distance caps and filters so Marathon ESP cheats stay readable during long farm sessions.',
  },
  vehicles: {
    title: 'Marathon ESP Boxes | Colors & Skeletons',
    description:
      'Box ESP vs skeleton ESP, team colors & snaplines—readable Marathon wallhack layouts for open maps without tanking FPS.',
  },
  cameras: {
    title: 'Marathon ESP Distance & Radar Zoom',
    description:
      'Draw distance, loot radar zoom & overlay opacity—performance-friendly Marathon ESP cheat settings before you raise radar hack range.',
  },
  recoil: {
    title: 'Marathon No Recoil & RCS Control Guide',
    description:
      'No recoil cheat myths, recoil control & RCS-style helpers with soft aim—what helps tracking in Marathon without blatant no-spread hacks.',
  },
  roles: {
    title: 'Marathon ESP Filters by Role & Faction',
    description:
      'Role-colored ESP for enemies, objectives & allies—priority filters so Marathon skeleton ESP stays legible in crowded defense waves.',
  },
  'buy-marathon-aimbot-ranked': {
    title: 'Buy Marathon Aimbot | Pro Checkout Path',
    description:
      'High-intent buy flow for Marathon Pro aimbot—status check, smoothing aimbot presets & checkout steps before ranked-style content.',
  },
  dupe: {
    title: 'Marathon Dupe Rumors | Scam vs Real Cheats',
    description:
      'Dupe exploit chatter vs server-side checks—why Marathon hacked account scams fail & buyers stick to maintained private loaders instead.',
  },
  free: {
    title: 'Free Marathon Cheats? Risks of Mod Menus & Hydra',
    description:
      'Free Marathon mod menu links & “hydra cheat Marathon” scams—malware, stale offsets & bans. Use official checkout & loader status instead.',
  },
  steam: {
    title: 'Marathon Cheats on Steam, Epic & Launcher',
    description:
      'Launch Marathon through Steam on Windows PC—anti-cheat EULA, Windows specs & baseline prep before installing external cheats.',
  },
  settings: {
    title: 'Marathon Cheat Settings | ESP & Aimbot 2026',
    description:
      'Starter presets for Marathon ESP, loot radar, smoothing aimbot FOV & map overlay—safe defaults for your first session with private cheats.',
  },
  'marathon-aimbot-silent-magic-bullet': {
    title: 'Marathon Silent Aim & Magic Bullet Myths',
    description:
      'Silent aim claims in Marathon—server validation, visible shots & why magic bullet toggles spike ban risk vs light smoothing aimbot.',
  },
  'marathon-loot-aim': {
    title: 'Marathon Loot ESP + Soft Aim Combo',
    description:
      'Pair loot radar with soft aim for fast pickup routes—ranges, party callouts & when ammo ESP matters more than trigger aim.',
  },
  'marathon-esp-wallhack': {
    title: 'Buy Marathon ESP | Lite Wallhack Checkout',
    description:
      'Buy Marathon ESP wallhack on Lite—what shows in missions, checkout flow & when to add Pro smoothing aimbot after status is Online.',
  },
  'marathon-movement-macros': {
    title: 'Marathon Auto-Parry vs Soft Aim (Pro)',
    description:
      'Melee timing scripts vs Pro soft aim—what to enable in close combat & when to disable helpers during heavy anti-cheat weeks.',
  },
  'marathon-patch-day-checklist': {
    title: 'Marathon Javelin Patch Day Checklist | Dec 2026',
    description:
      'Patch-day checklist for Marathon cheats Dec 2026—status page, Discord #status, loader rebuild timing & when to queue after Javelin updates.',
  },
  'marathon-anti-cheat-undetected': {
    title: 'Marathon Anti-Cheat vs “Undetected” Cheats',
    description:
      'Bungie anti-cheat plus server checks—what Marathon external hacks can still do, what gets blocked & how loader status updates.',
  },
  'marathon-cheats-aimbot-esp': {
    title: 'Buy Marathon Cheats | ESP + Aim Path 2026',
    description:
      'Featured Marathon cheats 2026 path—check hack status, pick Lite ESP or Pro aimbot, checkout safely & tune presets before public play.',
  },
  'marathon-accounts': {
    title: 'Marathon Accounts After Bans | HWID & Fresh IDs',
    description:
      'New accounts after HWID bans—hardware flags, spoofer timing, UGC appeals & habits before you buy Marathon hacks on a rebuilt PC.',
  },
};

export function getBlogPostMeta(slug: string): BlogPostMeta | undefined {
  return BLOG_POST_META[slug];
}
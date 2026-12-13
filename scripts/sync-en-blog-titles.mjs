import fs from 'node:fs';

const map = {
  'cheat-codes': 'Buy BF6 Cheats vs Console Codes — What Works Online',
  'console-tips': 'BF6 Cheats Setup Tips — From Practice to Live PvP',
  'use-codes': 'How to Buy & Activate BF6 Cheats After Checkout',
  features: 'BF6 Cheats Features — ESP Soft Aim & Utilities',
  'console-cmds': 'Battlefield 6 Private Loader vs Offline Trainers — Buy the Right Tool',
  'lite-vs-pro': 'Buy Battlefield 6 Lite vs Pro Cheats — Which Tier?',
  elite: 'Buy Battlefield 6 Elite Cheats — Full Competitive Suite',
  aimbot: 'Buy Battlefield 6 Soft Aim & Aim Assist — Undetected Pro Tools',
  esp: 'Buy Battlefield 6 ESP & Radar Cheats — Undetected Lite Setup',
  fov: 'Buy Battlefield 6 FOV Camera Cheats with ESP Awareness',
  skins: 'Buy Battlefield 6 Unlock All — Skin & Cosmetic Preview Utility',
  'patch-day': 'Battlefield 6 Patch Day Checklist Before You Buy Hacks',
  hwid: 'Buy Battlefield 6 HWID Spoofer After an Game Ban — Reset Guide',
  'buy-guide': 'How to Buy BF6 Cheats in 2026 — Lite Pro Elite',
  bones: 'Buy Battlefield 6 Soft Aim Profiles — Target Select & Weapon loadouts',
  'valve-error': 'Battlefield anti-cheat Errors vs Buying Battlefield 6 UGC or HWID Help',
  external: 'Buy External BF6 Cheats — External Loader Delivery',
  'stream-proof': 'Buy Stream-Proof BF6 Cheats for Creators — OBS Safe Overlay',
};

const seoMap = {
  'cheat-codes': 'Buy BF6 Cheats vs Console Codes | Online Guide',
  'console-tips': 'BF6 Cheats Setup Tips | Practice to Live PvP',
  'use-codes': 'How to Buy & Activate BF6 Cheats | Setup',
  features: 'BF6 Cheats Features | ESP Soft Aim',
  'console-cmds': 'Battlefield 6 Private Loader vs Offline Trainers',
  'lite-vs-pro': 'Buy Battlefield 6 Lite vs Pro Cheats | Tier Guide',
  elite: 'Buy Battlefield 6 Elite Cheats | Undetected ranked Suite',
  aimbot: 'Buy Battlefield 6 Soft Aim & Aim Assist | Pro Tier',
  esp: 'Buy Battlefield 6 ESP & Radar Cheats | Lite Setup',
  fov: 'Buy Battlefield 6 FOV Camera Cheats | ESP Awareness',
  skins: 'Buy Battlefield 6 Unlock All | Kit Skin Preview',
  'patch-day': 'Battlefield 6 Patch Day Checklist | Before You Buy',
  hwid: 'Buy Battlefield 6 HWID Spoofer After Ban | Reset Guide',
  'buy-guide': 'How to Buy BF6 Cheats 2026',
  bones: 'Buy Battlefield 6 Soft Aim Profiles | Target Select',
  'valve-error': 'Battlefield anti-cheat Errors | Battlefield 6 UGC & HWID Help',
  external: 'Buy External BF6 Cheats | Undetected Loader',
  'stream-proof': 'Buy Stream-Proof BF6 Cheats | OBS Safe',
};

let posts = fs.readFileSync('src/data/blog/posts.ts', 'utf8');
let en = fs.readFileSync('src/i18n/en.ts', 'utf8');

for (const [slug, title] of Object.entries(map)) {
  // posts: title may use " or '; slug may use " or '
  posts = posts.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
  posts = posts.replace(
    new RegExp(`(slug:\\s*["']${slug}["']\\s*,\\s*\\n\\s*seoTitle:\\s*["'])([^"']*)(["'])`),
    `$1${seoMap[slug]}$3`,
  );

  en = en.replace(
    new RegExp(`(title:\\s*["'])([^"']*)(["']\\s*,\\s*\\n\\s*slug:\\s*["']${slug}["'])`),
    `$1${title}$3`,
  );
}

fs.writeFileSync('src/data/blog/posts.ts', posts);
fs.writeFileSync('src/i18n/en.ts', en);
console.log('Synced remaining titles/seoTitles');

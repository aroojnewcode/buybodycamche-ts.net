import fs from 'node:fs';

const map = {
  'cheat-codes': 'Buy Marathon Cheats vs Console Codes — What Works Online',
  'console-tips': 'Marathon Cheats Setup Tips — From Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Marathon Cheats After Checkout',
  features: 'Marathon Cheats Features — ESP Soft Aim & Utilities',
  'console-cmds': 'Marathon Private Loader vs Offline Trainers — Buy the Right Tool',
  'lite-vs-pro': 'Buy Marathon Lite vs Pro Cheats — Which Tier?',
  elite: 'Buy Marathon Elite Cheats — Full Competitive Suite',
  aimbot: 'Buy Marathon Soft Aim & Aim Assist — Undetected Pro Tools',
  esp: 'Buy Marathon ESP & Radar Cheats — Undetected Lite Setup',
  fov: 'Buy Marathon FOV Camera Cheats with ESP Awareness',
  skins: 'Buy Marathon Unlock All — Skin & Cosmetic Preview Utility',
  'patch-day': 'Marathon Patch Day Checklist Before You Buy Hacks',
  hwid: 'Buy Marathon HWID Spoofer After an Game Ban — Reset Guide',
  'buy-guide': 'How to Buy Marathon Cheats in 2026 — Lite Pro Elite',
  bones: 'Buy Marathon Soft Aim Profiles — Target Select & Weapon loadouts',
  'valve-error': 'Marathon anti-cheat Errors vs Buying Marathon UGC or HWID Help',
  external: 'Buy External Marathon Cheats — External Loader Delivery',
  'stream-proof': 'Buy Stream-Proof Marathon Cheats for Creators — OBS Safe Overlay',
};

const seoMap = {
  'cheat-codes': 'Buy Marathon Cheats vs Console Codes | Online Guide',
  'console-tips': 'Marathon Cheats Setup Tips | Practice to Live PvP',
  'use-codes': 'How to Buy & Activate Marathon Cheats | Setup',
  features: 'Marathon Cheats Features | ESP Soft Aim',
  'console-cmds': 'Marathon Private Loader vs Offline Trainers',
  'lite-vs-pro': 'Buy Marathon Lite vs Pro Cheats | Tier Guide',
  elite: 'Buy Marathon Elite Cheats | Undetected ranked Suite',
  aimbot: 'Buy Marathon Soft Aim & Aim Assist | Pro Tier',
  esp: 'Buy Marathon ESP & Radar Cheats | Lite Setup',
  fov: 'Buy Marathon FOV Camera Cheats | ESP Awareness',
  skins: 'Buy Marathon Unlock All | Kit Skin Preview',
  'patch-day': 'Marathon Patch Day Checklist | Before You Buy',
  hwid: 'Buy Marathon HWID Spoofer After Ban | Reset Guide',
  'buy-guide': 'How to Buy Marathon Cheats 2026',
  bones: 'Buy Marathon Soft Aim Profiles | Target Select',
  'valve-error': 'Marathon anti-cheat Errors | Marathon UGC & HWID Help',
  external: 'Buy External Marathon Cheats | Undetected Loader',
  'stream-proof': 'Buy Stream-Proof Marathon Cheats | OBS Safe',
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

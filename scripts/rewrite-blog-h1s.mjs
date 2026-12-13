import fs from 'node:fs';

const postsPath = 'src/data/blog/posts.ts';
const enPath = 'src/i18n/en.ts';
let text = fs.readFileSync(postsPath, 'utf8');
let en = fs.readFileSync(enPath, 'utf8');

const updates = [
  {
    slug: 'cheat-codes',
    title: 'Buy BF6 Cheats vs Console Codes — What Works Online',
    seoTitle: 'Buy BF6 Cheats vs Console Codes | Online Guide',
  },
  {
    slug: 'console-tips',
    title: 'BF6 Cheats Setup Tips — From Practice to Live PvP',
    seoTitle: 'BF6 Cheats Setup Tips | Practice to Live PvP',
  },
  {
    slug: 'use-codes',
    title: 'How to Buy & Activate BF6 Cheats After Checkout',
    seoTitle: 'How to Buy & Activate BF6 Cheats | Setup',
  },
  {
    slug: 'features',
    title: 'BF6 Cheats Features — ESP Soft Aim & Utilities',
    seoTitle: 'BF6 Cheats Features | ESP Soft Aim',
  },
  {
    slug: 'console-cmds',
    title: 'Battlefield 6 Private Loader vs Offline Trainers — Buy the Right Tool',
    seoTitle: 'Battlefield 6 Private Loader vs Offline Trainers',
  },
  {
    slug: 'lite-vs-pro',
    title: 'Buy Battlefield 6 Lite vs Pro Cheats — Which Tier?',
    seoTitle: 'Buy Battlefield 6 Lite vs Pro Cheats | Tier Guide',
  },
  {
    slug: 'elite',
    title: 'Buy Battlefield 6 Elite Cheats — Full Competitive Suite',
    seoTitle: 'Buy Battlefield 6 Elite Cheats | Undetected ranked Suite',
  },
  {
    slug: 'aimbot',
    title: 'Buy Battlefield 6 Soft Aim & Aim Assist — Undetected Pro Tools',
    seoTitle: 'Buy Battlefield 6 Soft Aim & Aim Assist | Pro Tier',
  },
  {
    slug: 'esp',
    title: 'Buy Battlefield 6 ESP & Radar Cheats — Undetected Lite Setup',
    seoTitle: 'Buy Battlefield 6 ESP & Radar Cheats | Lite Setup',
  },
  {
    slug: 'fov',
    title: 'Buy Battlefield 6 FOV Camera Cheats with ESP Awareness',
    seoTitle: 'Buy Battlefield 6 FOV Camera Cheats | ESP Awareness',
  },
  {
    slug: 'skins',
    title: 'Buy Battlefield 6 Unlock All — Skin & Cosmetic Preview Utility',
    seoTitle: 'Buy Battlefield 6 Unlock All | Kit Skin Preview',
  },
  {
    slug: 'patch-day',
    title: 'Battlefield 6 Patch Day Checklist Before You Buy Hacks',
    seoTitle: 'Battlefield 6 Patch Day Checklist | Before You Buy',
  },
  {
    slug: 'hwid',
    title: 'Buy Battlefield 6 HWID Spoofer After an Game Ban — Reset Guide',
    seoTitle: 'Buy Battlefield 6 HWID Spoofer After Ban | Reset Guide',
  },
  {
    slug: 'buy-guide',
    title: 'How to Buy BF6 Cheats in 2026 — Lite Pro Elite',
    seoTitle: 'How to Buy BF6 Cheats 2026',
  },
  {
    slug: 'bones',
    title: 'Buy Battlefield 6 Soft Aim Profiles — Target Select & Weapon loadouts',
    seoTitle: 'Buy Battlefield 6 Soft Aim Profiles | Target Select',
  },
  {
    slug: 'valve-error',
    title: 'Battlefield anti-cheat Errors vs Buying Battlefield 6 UGC or HWID Help',
    seoTitle: 'Battlefield anti-cheat Errors | Battlefield 6 UGC & HWID Help',
  },
  {
    slug: 'external',
    title: 'Buy External BF6 Cheats — External Loader Delivery',
    seoTitle: 'Buy External BF6 Cheats | Undetected Loader',
  },
  {
    slug: 'stream-proof',
    title: 'Buy Stream-Proof BF6 Cheats for Creators — OBS Safe Overlay',
    seoTitle: 'Buy Stream-Proof BF6 Cheats | OBS Safe',
  },
];

for (const u of updates) {
  const titleBeforeSlug = new RegExp(
    `(title:\\s*")([^"]*)("\\s*,\\s*\\n\\s*slug:\\s*"${u.slug}")`,
  );
  const seoAfterSlug = new RegExp(
    `(slug:\\s*"${u.slug}"\\s*,\\s*\\n\\s*seoTitle:\\s*")([^"]*)(")`,
  );
  const titleBeforeSlugSingle = new RegExp(
    `(title:\\s*')([^']*)('\\s*,\\s*\\n\\s*slug:\\s*'${u.slug}')`,
  );

  if (titleBeforeSlug.test(text)) {
    text = text.replace(titleBeforeSlug, `$1${u.title}$3`);
  } else {
    console.warn('title miss posts', u.slug);
  }

  if (seoAfterSlug.test(text)) {
    text = text.replace(seoAfterSlug, `$1${u.seoTitle}$3`);
  } else {
    console.warn('seo miss posts', u.slug);
  }

  // Sync en.ts blog card titles when slug matches
  if (titleBeforeSlugSingle.test(en)) {
    en = en.replace(titleBeforeSlugSingle, `$1${u.title}$3`);
  }
}

fs.writeFileSync(postsPath, text);
fs.writeFileSync(enPath, en);
console.log('Updated blog H1s in posts.ts and synced en.ts card titles where matched.');

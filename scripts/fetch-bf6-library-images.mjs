/**
 * Fetch Battlefield 6 Supabase library images:
 * - Hero masters (homepage carousel): legacy local ids — fetch only if missing.
 * - Blog / product galleries: user WF library — always refresh when FORCE_WF_BLOG_FETCH=1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];
const WF =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/bf6';
const G = `${WF}/05c202fe-8171-4881-bc3a-b25833919850`;
const ARCANE = `${WF}/ad4c79ec-795c-4c4f-b7f2-4126c15eb0d4`;
/** Homepage hero carousel — Arcane BF6 + tactical alley Supabase shots */
const HERO_FETCH = [
  {
    id: 'bf6-hero-1',
    url: `${ARCANE}/1796505976592-xtsrp7-arcane-bf6-s1.webp`,
    alt: 'Battlefield 6 urban firefight with player ESP boxes and squad HUD overlays',
    caption: 'Urban ESP',
    captionDesc: 'Enemy boxes and distance readouts in city combat',
  },
  {
    id: 'bf6-hero-2',
    url: `${ARCANE}/1796505967999-a8b5sv-arcane-bf6-s3.webp`,
    alt: 'Battlefield 6 squad assault with minimap overlay and soft aim FOV',
    caption: 'Squad push',
    captionDesc: 'Map awareness before you commit to the objective',
  },
  {
    id: 'bf6-hero-3',
    url: `${ARCANE}/1796505955671-yduq21-arcane-bf6-s4.webp`,
    alt: 'Battlefield 6 objective fight with wallhack-style soldier outlines',
    caption: 'Objective control',
    captionDesc: 'See defenders through smoke and cover',
  },
  {
    id: 'bf6-hero-4',
    url: `${ARCANE}/1796505939698-l4a58s-arcane-bf6-s6.webp`,
    alt: 'Battlefield 6 long-range engagement with ESP and aim assist tuning',
    caption: 'Range duels',
    captionDesc: 'Soft aim and FOV tuned for DMR fights',
  },
  {
    id: 'bf6-hero-5',
    url: `${G}/1794152936855-nxc1ve-tactical-alleyway-assault-with-hud-overlays.webp`,
    alt: 'Battlefield 6 tactical alleyway assault with cheat HUD overlays on PC',
    caption: 'Alley CQC',
    captionDesc: 'Close-quarters ESP and overlay HUD in tight lanes',
  },
];

/** Blogs, product slides, OG defaults — same Arcane / tactical library */
const BLOG_FETCH = [
  {
    id: 'bf6-shot-1',
    url: `${ARCANE}/1796505976592-xtsrp7-arcane-bf6-s1.webp`,
    alt: 'Battlefield 6 urban firefight with player ESP boxes and squad HUD overlays',
  },
  {
    id: 'bf6-shot-2',
    url: `${ARCANE}/1796505967999-a8b5sv-arcane-bf6-s3.webp`,
    alt: 'Battlefield 6 squad assault with minimap overlay and soft aim FOV',
  },
  {
    id: 'bf6-shot-3',
    url: `${ARCANE}/1796505955671-yduq21-arcane-bf6-s4.webp`,
    alt: 'Battlefield 6 objective fight with wallhack-style soldier outlines',
  },
  {
    id: 'bf6-shot-4',
    url: `${ARCANE}/1796505939698-l4a58s-arcane-bf6-s6.webp`,
    alt: 'Battlefield 6 long-range engagement with ESP and aim assist tuning',
  },
  {
    id: 'bf6-shot-5',
    url: `${G}/1794152936855-nxc1ve-tactical-alleyway-assault-with-hud-overlays.webp`,
    alt: 'Battlefield 6 tactical alleyway assault with cheat HUD overlays on PC',
  },
  {
    id: 'bf6-shot-6',
    url: `${ARCANE}/1796505967999-a8b5sv-arcane-bf6-s3.webp`,
    alt: 'Battlefield 6 close-quarters combat with ESP health bars and aim assist',
  },
  {
    id: 'bf6-shot-7',
    url: `${ARCANE}/1796505955671-yduq21-arcane-bf6-s4.webp`,
    alt: 'Battlefield 6 Conquest flag fight with enemy soldier markers',
  },
];

/** Products hub — In-raid look flip cards */
const GALLERY_FETCH = [
  {
    id: 'bf6-gallery-1',
    url: `${G}/1794152954650-sj2hog-tactical-esp-in-concrete-stronghold.webp`,
    alt: 'Battlefield 6 wallhack ESP boxes on soldiers inside a concrete stronghold',
  },
  {
    id: 'bf6-gallery-2',
    url: `${G}/1794152960095-dwzw3o-luxury-biscuit-urban-battlefront-hud.webp`,
    alt: 'Battlefield 6 urban firefight with aimbot HUD, soft aim FOV and overlay menu',
  },
  {
    id: 'bf6-gallery-3',
    url: `${G}/1794152945666-3qtfch-dusty-alleyway-sniper-sightline.webp`,
    alt: 'Battlefield 6 dusty alley sniper lane with long-range ESP sightline and distance markers',
  },
];

fs.mkdirSync(blogDir, { recursive: true });

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function writeDerivatives(item, buf, sharp) {
  const master = path.join(blogDir, `${item.id}.webp`);
  await sharp(buf).webp({ quality: 82, effort: 6 }).toFile(master);
  await sharp(buf)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .webp({ quality: 78 })
    .toFile(path.join(blogDir, `${item.id}-og.webp`));
  for (const width of widths) {
    await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 68 })
      .toFile(path.join(blogDir, `${item.id}-${width}.webp`));
  }
}

async function fetchSet(list, { skipIfPresent, label }) {
  const { default: sharp } = await import('sharp');
  for (const item of list) {
    const master = path.join(blogDir, `${item.id}.webp`);
    if (skipIfPresent && fs.existsSync(master)) {
      process.stdout.write(`${item.id} (cached) `);
      continue;
    }
    process.stdout.write(item.id);
    const buf = await download(item.url);
    await writeDerivatives(item, buf, sharp);
    process.stdout.write(' ok ');
  }
  console.log(`\n${label}`);
}

const forceBlog = process.env.FORCE_WF_BLOG_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';
const forceHero = process.env.FORCE_WF_HERO_FETCH === '1' || process.env.FORCE_OW2_FETCH === '1';

const heroMissing = HERO_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (heroMissing || forceHero) {
  await fetchSet(HERO_FETCH, { skipIfPresent: false, label: `Hero carousel (${HERO_FETCH.length} shots).` });
} else {
  console.log('Hero masters present; set FORCE_WF_HERO_FETCH=1 to refresh.');
}

const blogMissing = BLOG_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (blogMissing || forceBlog) {
  await fetchSet(BLOG_FETCH, { skipIfPresent: false, label: `Blog WF library (${BLOG_FETCH.length} shots).` });
} else {
  console.log('Blog WF masters present; set FORCE_WF_BLOG_FETCH=1 to refresh from Supabase.');
}

const galleryMissing = GALLERY_FETCH.some((item) => !fs.existsSync(path.join(blogDir, `${item.id}.webp`)));
if (galleryMissing || forceBlog) {
  await fetchSet(GALLERY_FETCH, { skipIfPresent: false, label: `Gallery WF shots (${GALLERY_FETCH.length}).` });
} else {
  console.log('Gallery masters present; set FORCE_WF_BLOG_FETCH=1 to refresh.');
}

/** Remove stale blog files not in hero or blog sets. */
const keep = new Set([
  ...HERO_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...BLOG_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
  ...GALLERY_FETCH.flatMap((i) => [
    `${i.id}.webp`,
    `${i.id}-og.webp`,
    ...widths.map((w) => `${i.id}-${w}.webp`),
  ]),
]);

let pruned = 0;
for (const name of fs.readdirSync(blogDir)) {
  if (!/\.webp$/i.test(name)) continue;
  if (keep.has(name)) continue;
  if (!name.startsWith('bf6-')) continue;
  fs.unlinkSync(path.join(blogDir, name));
  pruned++;
}
console.log(`Pruned ${pruned} unused bf6 blog derivative(s).`);
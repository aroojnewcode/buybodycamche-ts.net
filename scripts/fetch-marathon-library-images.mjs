/**
 * Fetch Marathon Supabase library images:
 * - Hero masters (homepage carousel): legacy local ids — fetch only if missing.
 * - Blog / product galleries: user WF library — always refresh when FORCE_WF_BLOG_FETCH=1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const blogDir = path.join(root, 'public', 'images', 'blog');
const widths = [320, 400, 512, 640, 960];
const MARATHON =
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/marathon';
/** Homepage hero carousel — user Marathon Supabase library */
const HERO_FETCH = [
  {
    id: 'marathon-hero-1',
    url: `${MARATHON}/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797192591738-rrtq5s-marathon2.webp`,
    alt: 'Marathon gameplay screenshot with ESP overlay on PC',
    caption: 'In-run ESP',
    captionDesc: 'See contacts and loot before you commit to a fight',
  },
  {
    id: 'marathon-hero-2',
    url: `${MARATHON}/7a5973f7-2cf8-4de3-90ea-2060bf036d16/1797019646516-m5ns9n-m3.webp`,
    alt: 'Marathon firefight with cheat HUD and player markers',
    caption: 'Mid-raid clarity',
    captionDesc: 'Markers and distance readouts when it gets chaotic',
  },
  {
    id: 'marathon-hero-3',
    url: `${MARATHON}/7a5973f7-2cf8-4de3-90ea-2060bf036d16/1797019600268-f7byee-m1.webp`,
    alt: 'Marathon on-foot combat with overlay and squad positioning',
    caption: 'Push or peel',
    captionDesc: 'Enough info to rotate without playing blind',
  },
  {
    id: 'marathon-hero-4',
    url: `${MARATHON}/cca2201a-cc10-4e8d-8111-5846274d9396/1796382453261-u419lu-marathon-has-cheaters-now-13-57-screenshot.webp`,
    alt: 'Marathon PvP moment with wallhack-style outlines',
    caption: 'PvP reads',
    captionDesc: 'Spot angles early instead of guessing',
  },
];

/** Blogs, product slides — marathon Supabase masters (5–7 reuse 1–3). */
const BLOG_FETCH = [
  {
    id: 'marathon-shot-1',
    url: HERO_FETCH[0].url,
    alt: HERO_FETCH[0].alt,
  },
  {
    id: 'marathon-shot-2',
    url: HERO_FETCH[1].url,
    alt: HERO_FETCH[1].alt,
  },
  {
    id: 'marathon-shot-3',
    url: HERO_FETCH[2].url,
    alt: HERO_FETCH[2].alt,
  },
  {
    id: 'marathon-shot-4',
    url: HERO_FETCH[3].url,
    alt: HERO_FETCH[3].alt,
  },
  {
    id: 'marathon-shot-5',
    url: HERO_FETCH[0].url,
    alt: HERO_FETCH[0].alt,
  },
  {
    id: 'marathon-shot-6',
    url: HERO_FETCH[1].url,
    alt: HERO_FETCH[1].alt,
  },
  {
    id: 'marathon-shot-7',
    url: HERO_FETCH[2].url,
    alt: HERO_FETCH[2].alt,
  },
];

/** Products hub in-raid flip cards + blog guide card covers (dedicated marathon raid art). */
const GALLERY_FETCH = [
  {
    id: 'marathon-gallery-1',
    url: `${MARATHON}/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1797192586982-3qh2x8-marathon1.webp`,
    alt: 'Marathon aimbot gameplay with soft aim FOV circle and crosshair assist on PC',
  },
  {
    id: 'marathon-gallery-2',
    url: `${MARATHON}/7a5973f7-2cf8-4de3-90ea-2060bf036d16/1797019619094-k84iiv-m2.webp`,
    alt: 'Marathon wallhack ESP with player boxes and distance through cover',
  },
  {
    id: 'marathon-gallery-3',
    url: `${MARATHON}/7a5973f7-2cf8-4de3-90ea-2060bf036d16/1797019369091-ln6p2d-marathon-gameplay-aimbot-ads.webp`,
    alt: 'Marathon down-sight aimbot with overlay HUD while aiming in',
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
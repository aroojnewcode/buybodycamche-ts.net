/**
 * Regenerate navbar + favicon assets from Marathon brand masters in /assets.
 * Used by: npm run brand:logos
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'assets');
const markSrc =
  [path.join(assets, 'marathon-round-logo.png'), path.join(assets, 'bf6-brand-logo.png')].find((p) =>
    fs.existsSync(p),
  ) ?? path.join(assets, 'bf6-brand-logo.png');
const navSrc =
  [path.join(assets, 'bf6-compass-logo.png'), path.join(assets, 'bf6-brand-logo.png')].find((p) =>
    fs.existsSync(p),
  ) ?? path.join(assets, 'bf6-brand-logo.png');
const pub = path.join(root, 'public');

function isCheckerBg(r, g, b) {
  const avg = (r + g + b) / 3;
  const spread = Math.max(r, g, b) - Math.min(r, g, b);
  return avg >= 195 && spread <= 28;
}

function isBlackBg(r, g, b) {
  return r <= 28 && g <= 28 && b <= 28;
}

async function loadRgba(file) {
  const { default: sharp } = await import('sharp');
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, sharp };
}

async function processMark() {
  const { data, width, height, sharp } = await loadRgba(markSrc);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (isCheckerBg(r, g, b) || isBlackBg(r, g, b)) data[i + 3] = 0;
  }
  const transparent = path.join(pub, 'images', 'marathon-mark-transparent.png');
  fs.mkdirSync(path.dirname(transparent), { recursive: true });
  await sharp(data, { raw: { width, height, channels: 4 } })
    .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(transparent);

  const sizes = [
    [16, 'favicon-16.png'],
    [32, 'favicon-32.png'],
    [48, 'favicon-48.png'],
    [192, 'android-chrome-192.png'],
    [512, 'android-chrome-512.png'],
    [180, 'apple-touch-icon.png'],
  ];
  for (const [size, name] of sizes) {
    await sharp(transparent)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(pub, name));
  }
  await sharp(transparent)
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toFile(path.join(pub, 'favicon.ico'));
  console.log('Wrote favicon + touch icons from Marathon mark.');
}

async function processNav() {
  const { data, width, height, sharp } = await loadRgba(navSrc);
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (isBlackBg(r, g, b)) data[i + 3] = 0;
  }
  const out = path.join(pub, 'images', 'nav-marathon-brand.webp');
  await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ quality: 88, alphaQuality: 100 })
    .toFile(out);
  console.log(`Wrote ${path.relative(root, out)} (navbar).`);
}

if (!fs.existsSync(markSrc) || !fs.existsSync(navSrc)) {
  console.error('Missing Marathon logo masters in assets/ (bf6-brand-logo.png or round/compass).');
  process.exit(1);
}

await processMark();
await processNav();
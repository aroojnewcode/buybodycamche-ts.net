/**
 * Site-wide brand (NOT navbar): strip bg → marathon-mark-transparent, favicons, forum/logo assets.
 * Navbar keeps public/images/nav-marathon-brand.webp unchanged.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const defaultSrc = path.join(root, 'assets', 'user-site-logo.jpg');
const srcPath = process.argv[2] ? path.resolve(process.argv[2]) : defaultSrc;

if (!fs.existsSync(srcPath)) {
  console.error('Source image not found:', srcPath);
  process.exit(1);
}

function isBlackBg(r, g, b) {
  return r <= 32 && g <= 32 && b <= 32;
}

function isCheckerBg(r, g, b) {
  const avg = (r + g + b) / 3;
  const spread = Math.max(r, g, b) - Math.min(r, g, b);
  return avg >= 195 && spread <= 28;
}

const { default: sharp } = await import('sharp');
const { data, info } = await sharp(srcPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const lum = r * 0.299 + g * 0.587 + b * 0.114;
  if (isBlackBg(r, g, b) || isCheckerBg(r, g, b) || lum <= 28) {
    data[i + 3] = 0;
  }
}

const pub = path.join(root, 'public');
const images = path.join(pub, 'images');
fs.mkdirSync(images, { recursive: true });

const pipeline = sharp(data, { raw: { width, height, channels: 4 } }).trim({ threshold: 10 });

const transparent = path.join(images, 'marathon-mark-transparent.png');
await pipeline
  .clone()
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toFile(transparent);

await pipeline
  .clone()
  .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(images, 'marathon-logo.png'));

await pipeline
  .clone()
  .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(images, 'marathon-round-logo.png'));

const iconSizes = [
  [16, 'favicon-16.png'],
  [32, 'favicon-32.png'],
  [48, 'favicon-48.png'],
  [192, 'android-chrome-192.png'],
  [512, 'android-chrome-512.png'],
  [180, 'apple-touch-icon.png'],
];

for (const [size, name] of iconSizes) {
  await sharp(transparent)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(pub, name));
}

await sharp(transparent)
  .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toFile(path.join(pub, 'favicon.ico'));

const mark128 = await sharp(transparent)
  .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Marathon Cheats">
  <image href="/images/marathon-mark-transparent.png" width="128" height="128"/>
</svg>
`;
fs.writeFileSync(path.join(pub, 'favicon.svg'), svg);
fs.writeFileSync(path.join(pub, 'logo.svg'), svg);

await sharp(transparent)
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(pub, 'logo.png'));

await sharp(transparent)
  .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(pub, 'forum-logo.png'));

await sharp(path.join(pub, 'forum-logo.png'))
  .webp({ quality: 90, alphaQuality: 100 })
  .toFile(path.join(pub, 'forum-logo.webp'));

console.log('Site logo assets updated (navbar unchanged). Source:', srcPath);
/**
 * Process user brand image: strip dark background → navbar mark + favicon assets only.
 * Usage: node scripts/apply-navbar-logo.mjs [path-to-source-image]
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const defaultSrc = path.join(
  root,
  'assets',
  'user-navbar-logo.jpg',
);
const srcPath = process.argv[2] ? path.resolve(process.argv[2]) : defaultSrc;

if (!fs.existsSync(srcPath)) {
  console.error('Source image not found:', srcPath);
  process.exit(1);
}

async function stripDarkBackground(input) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const threshold = 32;
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = r * 0.299 + g * 0.587 + b * 0.114;
    if (lum <= threshold) {
      data[i + 3] = 0;
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png();
}

async function resizeLogo(pngPipeline, size, fill = 1.1) {
  const inner = Math.round(size * fill);
  const mark = await pngPipeline
    .clone()
    .trim({ threshold: 8 })
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  return sharp(mark)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png();
}

const base = await stripDarkBackground(srcPath);
fs.mkdirSync(path.join(root, 'assets'), { recursive: true });
fs.mkdirSync(path.join(root, 'public', 'images'), { recursive: true });

const trimmed = base.clone().trim({ threshold: 8 });
await trimmed
  .clone()
  .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(root, 'assets', 'brand-logo.png'));

await trimmed
  .clone()
  .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .webp({ quality: 92, alphaQuality: 100 })
  .toFile(path.join(root, 'public', 'images', 'nav-marathon-brand.webp'));

await trimmed
  .clone()
  .resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(root, 'public', 'images', 'nav-marathon-brand.png'));

const sizes = [
  ['favicon-16.png', 16],
  ['favicon-32.png', 32],
  ['favicon-48.png', 48],
  ['apple-touch-icon.png', 180],
];

for (const [name, size] of sizes) {
  await (await resizeLogo(trimmed, size)).toFile(path.join(root, `public/${name}`));
}

function pngToIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);
  let offset = 6 + count * 16;
  const entries = [];
  for (const png of pngBuffers) {
    const w = png.readUInt32BE(16);
    const h = png.readUInt32BE(20);
    const meta = Buffer.alloc(16);
    meta[0] = w >= 256 ? 0 : w;
    meta[1] = h >= 256 ? 0 : h;
    meta.writeUInt16LE(1, 4);
    meta.writeUInt16LE(32, 6);
    meta.writeUInt32LE(png.length, 8);
    meta.writeUInt32LE(offset, 12);
    entries.push(meta);
    offset += png.length;
  }
  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

const p16 = await (await resizeLogo(trimmed, 16)).png().toBuffer();
const p32 = await (await resizeLogo(trimmed, 32)).png().toBuffer();
const p48 = await (await resizeLogo(trimmed, 48)).png().toBuffer();
fs.writeFileSync(path.join(root, 'public/favicon.ico'), pngToIco([p16, p32, p48]));

const mark128 = await (await resizeLogo(trimmed, 128)).png().toBuffer();
const png64 = mark128.toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Marathon Cheats">
  <image href="data:image/png;base64,${png64}" width="128" height="128"/>
</svg>
`;
fs.writeFileSync(path.join(root, 'public/favicon.svg'), svg);

console.log('Navbar logo + favicons updated from', srcPath);
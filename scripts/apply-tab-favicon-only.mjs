/**
 * Browser tab icons only (Google tab / favicon). Does not change footer, navbar, or schema logos.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const defaultSrc = path.join(root, 'assets', 'tab-favicon-source.png');
const srcPath = process.argv[2] ? path.resolve(process.argv[2]) : defaultSrc;

if (!fs.existsSync(srcPath)) {
  console.error('Missing favicon source:', srcPath);
  process.exit(1);
}

const { default: sharp } = await import('sharp');

function stripBlack(data, width, height) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r <= 36 && g <= 36 && b <= 36) data[i + 3] = 0;
  }
}

const { data, info } = await sharp(srcPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
stripBlack(data, info.width, info.height);

let pipeline = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({
  threshold: 12,
});

const meta = await pipeline.metadata();
const w = meta.width ?? info.width;
const h = meta.height ?? info.height;
const cropLeft = Math.floor(w * 0.52);
const cropWidth = w - cropLeft;
pipeline = pipeline.extract({
  left: Math.max(0, cropLeft),
  top: 0,
  width: Math.max(1, cropWidth),
  height: h,
});

const pub = path.join(root, 'public');
const tabOnly = path.join(pub, 'tab-favicon-source.png');
await pipeline
  .clone()
  .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(tabOnly);

async function squarePng(size) {
  return sharp(tabOnly)
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

const sizes = [
  ['favicon-16.png', 16],
  ['favicon-32.png', 32],
  ['favicon-48.png', 48],
];

for (const [name, size] of sizes) {
  await sharp(await squarePng(size)).toFile(path.join(pub, name));
}

function pngToIco(buffers) {
  const count = buffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);
  let offset = 6 + count * 16;
  const entries = [];
  for (const png of buffers) {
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
  return Buffer.concat([header, ...entries, ...buffers]);
}

const p16 = await squarePng(16);
const p32 = await squarePng(32);
const p48 = await squarePng(48);
fs.writeFileSync(path.join(pub, 'favicon.ico'), pngToIco([p16, p32, p48]));

const mark32 = await squarePng(32);
const b64 = mark32.toString('base64');
fs.writeFileSync(
  path.join(pub, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="Marathon Cheats">
  <image href="data:image/png;base64,${b64}" width="32" height="32"/>
</svg>
`,
);

console.log('Tab favicons only (cropped BF6 mark) → public/favicon.* and tab-favicon-source.png');
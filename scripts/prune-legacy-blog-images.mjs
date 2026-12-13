/**
 * Remove legacy BF6-era blog derivatives from public/ and dist/.
 * Keep current Marathon masters (marathon-*, gallery-*).
 */
import fs from 'node:fs';
import path from 'node:path';

const roots = [
  path.resolve('public/images/blog'),
  path.resolve('dist/images/blog'),
];

const KEEP_PREFIXES = ['marathon-', 'gallery-'];

let removed = 0;
for (const dir of roots) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!/\.webp$/i.test(name)) continue;
    if (KEEP_PREFIXES.some((p) => name.startsWith(p))) continue;
    fs.unlinkSync(path.join(dir, name));
    removed++;
  }
}

console.log(`Pruned ${removed} legacy blog image file(s) (kept marathon-* / gallery-*).`);
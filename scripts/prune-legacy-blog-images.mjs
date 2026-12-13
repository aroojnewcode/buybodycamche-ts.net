/**
 * Remove rebrand-era blog images (Rob Run menus, GTA-style gameplay) from public/ and dist/.
 * Only /images/blog/bf6-*.{webp} should ship.
 */
import fs from 'node:fs';
import path from 'node:path';

const roots = [
  path.resolve('public/images/blog'),
  path.resolve('dist/images/blog'),
];

let removed = 0;
for (const dir of roots) {
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!/\.webp$/i.test(name)) continue;
    if (name.startsWith('bf6-')) continue;
    fs.unlinkSync(path.join(dir, name));
    removed++;
  }
}

console.log(`Pruned ${removed} legacy blog image file(s) (kept bf6-* only).`);
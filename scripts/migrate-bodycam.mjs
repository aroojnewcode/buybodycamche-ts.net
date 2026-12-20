import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const skip = new Set(['.git', 'node_modules', 'dist', '.astro']);
const textExtensions = new Set(['.astro', '.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.txt', '.html', '.xml', '.toml', '.yml', '.yaml', '.css', '.svg', '.webmanifest', '.example']);
const replacements = [
  [/Bodycam/gi, 'Bodycam'],
  [/cheats-bodycam\.net/gi, 'buybodycamcheats.org'],
  [/buybodycamcheats/gi, 'buybodycamcheats'],
  [/Bodycam-Cheats/gi, 'Bodycam-Cheats'],
  [/bodycam-novaxware/gi, 'bodycam-novaxware'],
  [/bodycam/gi, 'bodycam'],
  [/\bisle\b/gi, 'bodycam'],
  [/\bEvrima\b/gi, 'Bodycam'],
  [/\bOffworld Industries\b/gi, 'Bodycam developers'],
  [/\bdino(s)?\b/gi, 'operator$1'],
  [/\bdinosaur(s)?\b/gi, 'operator$1'],
  [/\bherd(s)?\b/gi, 'squad$1'],
  [/\bwaterhole(s)?\b/gi, 'objective$1'],
  [/\bnest defense(s)?/gi, 'objective defense$1'],
  [/\bSteam on Windows PC\b/gi, 'Windows PC'],
  [/\bSteam PC\b/gi, 'PC'],
  [/\bSteam\b/gi, 'Windows'],
  [/anti-cheat/gi, 'anti-cheat'],
  [/\bEAC\b/gi, 'anti-cheat'],
];

function visit(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(item.name)) continue;
    const file = path.join(dir, item.name);
    if (item.isDirectory()) {
      visit(file);
      continue;
    }
    const ext = path.extname(item.name).toLowerCase();
    if (!textExtensions.has(ext) && !item.name.endsWith('.example')) continue;
    let content;
    try { content = fs.readFileSync(file, 'utf8'); } catch { continue; }
    let updated = content;
    for (const [pattern, replacement] of replacements) updated = updated.replace(pattern, replacement);
    if (updated !== content) fs.writeFileSync(file, updated, 'utf8');
  }
}

visit(root);

for (const [from, to] of [
  ['src/data/isleCheckoutDetails.ts', 'src/data/bodycamCheckoutDetails.ts'],
  ['src/data/isleMasterKeywords.ts', 'src/data/bodycamMasterKeywords.ts'],
  ['src/data/isleSeoIntents.ts', 'src/data/bodycamSeoIntents.ts'],
  ['src/data/isleSeoKeywords.ts', 'src/data/bodycamSeoKeywords.ts'],
  ['src/data/blog/are-Bodycam-Cheats-safe-post.ts', 'src/data/blog/are-bodycam-cheats-safe-post.ts'],
]) {
  const oldPath = path.join(root, from);
  if (fs.existsSync(oldPath)) fs.renameSync(oldPath, path.join(root, to));
}

const redirects = path.join(root, 'src/config/path-redirects.mjs');
if (fs.existsSync(redirects)) {
  let content = fs.readFileSync(redirects, 'utf8');
  content = content.replace("export const PATH_REDIRECTS = new Map([", "export const PATH_REDIRECTS = new Map([\n  ['/products/Bodycam-Cheats', '/products/bodycam-cheats/'],\n  ['/products/Bodycam-Cheats/', '/products/bodycam-cheats/'],");
  fs.writeFileSync(redirects, content, 'utf8');
}

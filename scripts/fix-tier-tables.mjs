/**
 * Collapse retired Elite column in blog tier tables (Lite + Pro only).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const targets = [
  'src/data/blog/posts.ts',
  'src/data/blog/keyword-posts.ts',
  'src/data/blog/feature-guide-posts.ts',
];

function collapseEliteColumn(text) {
  let out = text;
  out = out.replace(/headers: \["Feature", "Lite", "Pro", "Elite"\]/g, 'headers: ["Feature", "Lite", "Pro"]');
  out = out.replace(/headers: \["Module", "Lite", "Pro", "Elite"\]/g, 'headers: ["Module", "Lite", "Pro"]');
  out = out.replace(/headers: \["Tier", "Lite", "Pro", "Elite"\]/g, 'headers: ["Tier", "Lite", "Pro"]');

  out = out.replace(
    /\[\s*((?:"[^"]*"|'[^']*'|\{[^}]*\}),?\s*){3}"([^"]*)",?\s*\]/g,
    (row) => {
      if (!row.startsWith('[')) return row;
      const cells = [...row.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
      if (cells.length !== 4) return row;
      const [a, lite, pro, elite] = cells;
      const proCell = pro === 'No' && elite !== 'No' ? elite : pro;
      return `["${a}", "${lite}", "${proCell}"]`;
    },
  );
  return out;
}

let n = 0;
for (const rel of targets) {
  const file = path.join(root, rel);
  const before = fs.readFileSync(file, 'utf8');
  const after = collapseEliteColumn(before);
  if (after !== before) {
    fs.writeFileSync(file, after);
    n++;
  }
}
console.log(`Tier tables collapsed in ${n} file(s).`);
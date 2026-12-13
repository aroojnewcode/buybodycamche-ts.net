/**
 * Light-touch blog copy polish: brand terms, sentence breaks in run-on paragraphs,
 * split very long paragraphs for readability. Does not change slugs or structure.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const blogDir = path.join(__dirname, '../src/data/blog');

const FILES = [
  'feature-guide-posts.ts',
  'keyword-posts.ts',
  'posts.ts',
  'are-marathon-cheats-safe-post.ts',
  'buy-guide-post.ts',
  'context-notes.ts',
];

const SENTENCE_STARTERS = [
  'That',
  'When',
  'If',
  'We',
  'You',
  'The',
  'After',
  'Before',
  'During',
  'Every',
  'Most',
  'Some',
  'Keep',
  'This',
  'These',
  'Those',
  'Once',
  'While',
  'Because',
  'Not',
  'Never',
  'Always',
  'Private',
  'Public',
  'Marathon',
  'Lite',
  'Pro',
  'ESP',
  'Ranked',
  'Patch',
  'Loader',
  'Status',
  'Checkout',
  'Windows',
  'Steam',
  'Bungie',
  'But',
  'Still',
  'Also',
  'Instead',
  'However',
  'First',
  'Second',
  'Finally',
  'Remember',
];

const RUNON_FIXES = [
  [/ favor That /gi, ' favor. That '],
  [/ answer But /gi, ' answer. But '],
  [/ soft aim It /gi, ' soft aim. It '],
  [/ walls\. /gi, ' walls. '],
  [/ game: player/gi, ' game: player'],
  [/ codes A private/gi, ' codes. A private'],
  [/ markers soft aim/gi, ' markers, soft aim'],
  [/ overlay on PC and /gi, ' overlay on PC, and '],
  [/ Spawn room at Arcade/gi, ' Marathon spawn encounter'],
  [/ enemy soldier/gi, ' enemy runner'],
  [/ single-player trainer codes /gi, 'single-player trainer codes. '],
];

function brandFix(text) {
  let out = text
    .replace(/\bDICE\b/g, 'Bungie')
    .replace(/\bBattlefield\s*6\b/gi, 'Marathon')
    .replace(/\bBF6\b/g, 'Marathon')
    .replace(/\bOverwatch\b/gi, 'Marathon')
    .replace(/Windows on Windows PC PC/g, 'Windows PC');
  for (const [re, rep] of RUNON_FIXES) {
    out = out.replace(re, rep);
  }
  return out;
}

function addSentenceBreaks(text) {
  let out = text;
  for (const w of SENTENCE_STARTERS) {
    out = out.replace(new RegExp(`([a-z]) (${w}\\b)`, 'g'), '$1. $2');
  }
  out = out.replace(/([a-z]) (\d)/g, '$1. $2');
  out = out.replace(/\.{2,}/g, '.');
  out = out.replace(/\s+\./g, '.');
  out = out.replace(/\.\s*\./g, '. ');
  return out;
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function splitParagraphText(text, maxWords = 95) {
  const polished = addSentenceBreaks(brandFix(text));
  if (wordCount(polished) <= maxWords) return [polished];

  const parts = polished.split(/(?<=\.)\s+/).filter(Boolean);
  if (parts.length <= 1) return [polished];

  const chunks = [];
  let current = '';
  for (const part of parts) {
    const candidate = current ? `${current} ${part}` : part;
    if (wordCount(candidate) > maxWords && current) {
      chunks.push(current.trim());
      current = part;
    } else {
      current = candidate;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks.length ? chunks : [polished];
}

function polishParagraphBlocks(source) {
  const blockRe =
    /\{\s*type:\s*"(p|h2|h3)",\s*text:\s*"((?:\\.|[^"\\])*)"\s*\}/g;

  return source.replace(blockRe, (full, kind, raw) => {
    const text = raw.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    if (kind !== 'p') {
      const fixed = addSentenceBreaks(brandFix(text));
      const escaped = fixed.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      return `{ type: "${kind}", text: "${escaped}" }`;
    }

    const chunks = splitParagraphText(text);
    if (chunks.length === 1) {
      const escaped = chunks[0].replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      return `{ type: "p", text: "${escaped}" }`;
    }
    return chunks
      .map((chunk) => {
        const escaped = chunk.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        return `{ type: "p", text: "${escaped}" }`;
      })
      .join(', ');
  });
}

let changed = 0;
for (const name of FILES) {
  const filePath = path.join(blogDir, name);
  if (!fs.existsSync(filePath)) continue;
  const before = fs.readFileSync(filePath, 'utf8');
  const after = polishParagraphBlocks(before);
  if (after !== before) {
    fs.writeFileSync(filePath, after, 'utf8');
    changed++;
    console.log(`polish-blog-prose: updated ${name}`);
  }
}

console.log(changed ? `polish-blog-prose: ${changed} file(s)` : 'polish-blog-prose: no changes');
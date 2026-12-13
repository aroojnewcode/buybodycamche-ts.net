/** Blog covers — Supabase WF library (not used on homepage hero carousel). */
export const BLOG_GUIDE_COVER_IMAGES = [
  '/images/blog/bf6-shot-1.webp',
  '/images/blog/bf6-shot-2.webp',
  '/images/blog/bf6-shot-3.webp',
  '/images/blog/bf6-shot-4.webp',
  '/images/blog/bf6-shot-5.webp',
  '/images/blog/bf6-shot-6.webp',
  '/images/blog/bf6-shot-7.webp',
] as const;

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function resolveBlogGuideCover(slug: string, _current?: string): string {
  const idx = hashSlug(slug) % BLOG_GUIDE_COVER_IMAGES.length;
  return BLOG_GUIDE_COVER_IMAGES[idx]!;
}

export function defaultBlogCoverAlt(title: string): string {
  return `${title} — Battlefield 6 hacks guide screenshot on Steam, Epic, or official launcher PC`;
}

export function resolveBlogOgImage(image: string): string {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.replace(/\.webp$/i, '-og.webp');
}

export function altForBlogCoverPath(imagePath: string, title: string): string {
  const base = imagePath.split('/').pop()?.replace(/\.webp$/i, '') ?? '';
  const alts: Record<string, string> = {
    'bf6-shot-1': 'Battlefield 6 urban firefight with player ESP boxes and squad HUD overlays',
    'bf6-shot-2': 'Battlefield 6 squad assault with minimap overlay and soft aim FOV',
    'bf6-shot-3': 'Battlefield 6 objective fight with wallhack-style soldier outlines',
    'bf6-shot-4': 'Battlefield 6 long-range engagement with ESP and aim assist tuning',
    'bf6-shot-5': 'Battlefield 6 tactical alleyway assault with cheat HUD overlays on PC',
    'bf6-shot-6': 'Battlefield 6 close-quarters combat with ESP health bars and aim assist',
    'bf6-shot-7': 'Battlefield 6 Conquest flag fight with enemy soldier markers',
  };
  return alts[base] ?? defaultBlogCoverAlt(title);
}
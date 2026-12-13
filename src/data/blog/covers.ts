/**
 * Blog card covers — same three in-raid masters as product flip cards only.
 * (Hero carousel and article bodies use marathon-shot / marathon-hero assets.)
 */
export const BLOG_GUIDE_COVER_IMAGES = [
  '/images/blog/marathon-gallery-1.webp',
  '/images/blog/marathon-gallery-2.webp',
  '/images/blog/marathon-gallery-3.webp',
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
  return `${title} — Marathon cheat guide screenshot on Steam PC`;
}

export function resolveBlogOgImage(image: string): string {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.replace(/\.webp$/i, '-og.webp');
}

export function altForBlogCoverPath(imagePath: string, title: string): string {
  const base = imagePath.split('/').pop()?.replace(/\.webp$/i, '') ?? '';
  const alts: Record<string, string> = {
    'marathon-gallery-1': 'Marathon aimbot gameplay with soft aim FOV circle and crosshair assist on PC',
    'marathon-gallery-2': 'Marathon wallhack ESP with player boxes and distance through cover',
    'marathon-gallery-3': 'Marathon down-sight aimbot with overlay HUD while aiming in',
  };
  return alts[base] ?? defaultBlogCoverAlt(title);
}
/**
 * Blog card covers — same three in-raid masters as product flip cards only.
 * (Hero carousel and article bodies use isle-shot / isle-dino assets.)
 */
export const BLOG_GUIDE_COVER_IMAGES = [
  '/images/blog/isle-gallery-1.webp',
  '/images/blog/isle-gallery-2.webp',
  '/images/blog/isle-gallery-3.webp',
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
  return `${title} — The Isle cheat guide screenshot on Steam PC`;
}

export function resolveBlogOgImage(image: string): string {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.replace(/\.webp$/i, '-og.webp');
}

export function altForBlogCoverPath(imagePath: string, title: string): string {
  const base = imagePath.split('/').pop()?.replace(/\.webp$/i, '') ?? '';
  const alts: Record<string, string> = {
    'isle-gallery-1': 'The Isle in-raid screenshot with cheat overlay isle1',
    'isle-gallery-2': 'The Isle in-raid gameplay with ESP markers isle2',
    'isle-gallery-3': 'The Isle in-raid combat with overlay HUD isle3',
  };
  return alts[base] ?? defaultBlogCoverAlt(title);
}
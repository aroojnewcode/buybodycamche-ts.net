import { BODYCAM_IMAGE_URLS } from '../bodycamImageUrls';

/**
 * Blog card covers — same three in-raid masters as product flip cards only.
 * (Hero carousel and article bodies use bodycam-shot / bodycam-operator assets.)
 */
export const BLOG_GUIDE_COVER_IMAGES = [
  ...BODYCAM_IMAGE_URLS,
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
  return `${title} — bodycam cheat guide screenshot on PC`;
}

export function resolveBlogOgImage(image: string): string {
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return image.replace(/\.webp$/i, '-og.webp');
}

export function altForBlogCoverPath(imagePath: string, title: string): string {
  return defaultBlogCoverAlt(title);
}

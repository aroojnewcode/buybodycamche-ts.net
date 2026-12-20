/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/bodycam).
 */
import { BODYCAM_IMAGE_URLS } from './bodycamImageUrls';

export const heroMediaLibrary = [
  {
    id: 'bodycam-hero-1',
    hero: true,
    src: BODYCAM_IMAGE_URLS[0],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-hero-2',
    hero: true,
    src: BODYCAM_IMAGE_URLS[1],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-hero-3',
    hero: true,
    src: BODYCAM_IMAGE_URLS[2],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-hero-4',
    hero: true,
    src: BODYCAM_IMAGE_URLS[3],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-hero-5',
    hero: true,
    src: BODYCAM_IMAGE_URLS[4],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
] as const;

/** Blog / product galleries — five bodycam Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'bodycam-shot-1',
    src: BODYCAM_IMAGE_URLS[0],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-shot-2',
    src: BODYCAM_IMAGE_URLS[1],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-shot-3',
    src: BODYCAM_IMAGE_URLS[2],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-shot-4',
    src: BODYCAM_IMAGE_URLS[3],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-shot-5',
    src: BODYCAM_IMAGE_URLS[4],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-shot-6',
    src: BODYCAM_IMAGE_URLS[5],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
  {
    id: 'bodycam-shot-7',
    src: BODYCAM_IMAGE_URLS[0],
    alt: 'Bodycam gameplay screenshot',
    caption: 'Bodycam gameplay',
    captionDesc: 'Bodycam gameplay view',
  },
] as const;

export type HeroMediaAsset = (typeof heroMediaLibrary)[number];
export type BlogMediaAsset = (typeof blogMediaLibrary)[number];
export type MediaAsset = HeroMediaAsset | BlogMediaAsset;

function findMedia(id: string): MediaAsset | undefined {
  return (
    heroMediaLibrary.find((m) => m.id === id) ?? blogMediaLibrary.find((m) => m.id === id)
  );
}

export function mediaById(id: string): MediaAsset {
  const hit = findMedia(id);
  if (!hit) throw new Error(`Unknown media id: ${id}`);
  return hit;
}

export function blogMediaById(id: string): BlogMediaAsset {
  const hit = blogMediaLibrary.find((m) => m.id === id);
  if (!hit) throw new Error(`Unknown blog media id: ${id}`);
  return hit;
}

/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/the-isle).
 */
export const heroMediaLibrary = [
  {
    id: 'isle-hero-1',
    hero: true,
    src: '/images/blog/isle-hero-1.webp',
    alt: 'The Isle Evrima cheat showcase with ESP overlay and HUD on PC',
    caption: 'Loader view',
    captionDesc: 'ESP and menu layers over live Evrima gameplay',
  },
  {
    id: 'isle-hero-2',
    hero: true,
    src: '/images/blog/isle-hero-2.webp',
    alt: 'Tropical dinosaur survival beach gameplay on The Isle',
    caption: 'Shoreline grow',
    captionDesc: 'Read the beach before you commit to a hunt',
  },
  {
    id: 'isle-hero-3',
    hero: true,
    src: '/images/blog/isle-hero-3.webp',
    alt: 'Tropical dinosaur shoreline adventure on The Isle Evrima',
    caption: 'Coast rotation',
    captionDesc: 'Spot subs and ambush lanes along the water',
  },
  {
    id: 'isle-hero-4',
    hero: true,
    src: '/images/blog/isle-hero-4.webp',
    alt: 'The Isle jungle hunt with root hunter HUD and overlay markers',
    caption: 'Jungle reads',
    captionDesc: 'HUD cues when roots and cover get dense',
  },
  {
    id: 'isle-hero-5',
    hero: true,
    src: '/images/blog/isle-hero-5.webp',
    alt: 'The Isle gameplay screenshot with cheat overlay on PC',
    caption: 'Field ESP',
    captionDesc: 'Player and threat markers in open terrain',
  },
] as const;

/** Blog / product galleries — five Isle Supabase masters */
export const blogMediaLibrary = [
  {
    id: 'isle-shot-1',
    src: '/images/blog/isle-shot-1.webp',
    alt: 'The Isle Evrima cheat showcase with ESP overlay and HUD on PC',
    caption: 'Showcase',
    captionDesc: 'Undetected-style overlay on Evrima',
  },
  {
    id: 'isle-shot-2',
    src: '/images/blog/isle-shot-2.webp',
    alt: 'Tropical dinosaur survival beach gameplay on The Isle',
    caption: 'Beach',
    captionDesc: 'Survival positioning on the shore',
  },
  {
    id: 'isle-shot-3',
    src: '/images/blog/isle-shot-3.webp',
    alt: 'Tropical dinosaur shoreline adventure on The Isle Evrima',
    caption: 'Shoreline',
    captionDesc: 'Coastal routes and grow checks',
  },
  {
    id: 'isle-shot-4',
    src: '/images/blog/isle-shot-4.webp',
    alt: 'The Isle jungle hunt with root hunter HUD and overlay markers',
    caption: 'Jungle HUD',
    captionDesc: 'Root-hunter overlay in thick cover',
  },
  {
    id: 'isle-shot-5',
    src: '/images/blog/isle-shot-5.webp',
    alt: 'The Isle gameplay screenshot with cheat overlay on PC',
    caption: 'Open terrain',
    captionDesc: 'ESP markers across the map',
  },
  {
    id: 'isle-shot-6',
    src: '/images/blog/isle-shot-6.webp',
    alt: 'The Isle Evrima cheat showcase with ESP overlay and HUD on PC',
    caption: 'Menu + ESP',
    captionDesc: 'Same stack as the homepage showcase shot',
  },
  {
    id: 'isle-shot-7',
    src: '/images/blog/isle-shot-7.webp',
    alt: 'The Isle jungle hunt with root hunter HUD and overlay markers',
    caption: 'Hunter stack',
    captionDesc: 'Jungle HUD for ambush setups',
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
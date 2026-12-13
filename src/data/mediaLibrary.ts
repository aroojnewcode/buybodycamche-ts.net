/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/bf6).
 */
export const heroMediaLibrary = [
  {
    id: 'bf6-hero-1',
    hero: true,
    src: '/images/blog/bf6-hero-1.webp',
    alt: 'Battlefield 6 urban firefight with player ESP boxes and squad HUD overlays',
    caption: 'Urban ESP',
    captionDesc: 'Enemy boxes and distance readouts in city combat',
  },
  {
    id: 'bf6-hero-2',
    hero: true,
    src: '/images/blog/bf6-hero-2.webp',
    alt: 'Battlefield 6 squad assault with minimap overlay and soft aim FOV',
    caption: 'Squad push',
    captionDesc: 'Map awareness before you commit to the objective',
  },
  {
    id: 'bf6-hero-3',
    hero: true,
    src: '/images/blog/bf6-hero-3.webp',
    alt: 'Battlefield 6 objective fight with wallhack-style soldier outlines',
    caption: 'Objective control',
    captionDesc: 'See defenders through smoke and cover',
  },
  {
    id: 'bf6-hero-4',
    hero: true,
    src: '/images/blog/bf6-hero-4.webp',
    alt: 'Battlefield 6 long-range engagement with ESP and aim assist tuning',
    caption: 'Range duels',
    captionDesc: 'Soft aim and FOV tuned for DMR fights',
  },
  {
    id: 'bf6-hero-5',
    hero: true,
    src: '/images/blog/bf6-hero-5.webp',
    alt: 'Battlefield 6 tactical alleyway assault with cheat HUD overlays on PC',
    caption: 'Alley CQC',
    captionDesc: 'Close-quarters ESP and overlay HUD in tight lanes',
  },
] as const;

/** Blog / product galleries — matches Supabase Arcane BF6 library */
export const blogMediaLibrary = [
  {
    id: 'bf6-shot-1',
    src: '/images/blog/bf6-shot-1.webp',
    alt: 'Battlefield 6 urban firefight with player ESP boxes and squad HUD overlays',
    caption: 'Urban combat',
    captionDesc: 'ESP and markers in a city firefight',
  },
  {
    id: 'bf6-shot-2',
    src: '/images/blog/bf6-shot-2.webp',
    alt: 'Battlefield 6 squad assault with minimap overlay and soft aim FOV',
    caption: 'Squad assault',
    captionDesc: 'Map overlay during a coordinated push',
  },
  {
    id: 'bf6-shot-3',
    src: '/images/blog/bf6-shot-3.webp',
    alt: 'Battlefield 6 objective fight with wallhack-style soldier outlines',
    caption: 'Flag fight',
    captionDesc: 'Soldier outlines on Conquest objectives',
  },
  {
    id: 'bf6-shot-4',
    src: '/images/blog/bf6-shot-4.webp',
    alt: 'Battlefield 6 long-range engagement with ESP and aim assist tuning',
    caption: 'Long range',
    captionDesc: 'DMR duels with soft aim helpers',
  },
  {
    id: 'bf6-shot-5',
    src: '/images/blog/bf6-shot-5.webp',
    alt: 'Battlefield 6 tactical alleyway assault with cheat HUD overlays on PC',
    caption: 'Alley assault',
    captionDesc: 'Tight lane CQC with HUD overlays',
  },
  {
    id: 'bf6-shot-6',
    src: '/images/blog/bf6-shot-6.webp',
    alt: 'Battlefield 6 close-quarters combat with ESP health bars and aim assist',
    caption: 'CQC ESP',
    captionDesc: 'Health bars and aim assist in close fights',
  },
  {
    id: 'bf6-shot-7',
    src: '/images/blog/bf6-shot-7.webp',
    alt: 'Battlefield 6 Conquest flag fight with enemy soldier markers',
    caption: 'Conquest',
    captionDesc: 'Enemy markers on capture points',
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

export function getMediaById(id: string): MediaAsset {
  return mediaById(id);
}
/**
 * Hero carousel vs blog/product imagery (Supabase seo-media-library/marathon).
 */
export const heroMediaLibrary = [
  {
    id: 'marathon-hero-1',
    hero: true,
    src: '/images/blog/marathon-hero-1.webp',
    alt: 'Marathon gameplay screenshot with ESP overlay on PC',
    caption: 'In-run ESP',
    captionDesc: 'See contacts and loot before you commit to a fight',
  },
  {
    id: 'marathon-hero-2',
    hero: true,
    src: '/images/blog/marathon-hero-2.webp',
    alt: 'Marathon firefight with cheat HUD and player markers',
    caption: 'Mid-raid clarity',
    captionDesc: 'Markers and distance readouts when it gets chaotic',
  },
  {
    id: 'marathon-hero-3',
    hero: true,
    src: '/images/blog/marathon-hero-3.webp',
    alt: 'Marathon on-foot combat with overlay and squad positioning',
    caption: 'Push or peel',
    captionDesc: 'Enough info to rotate without playing blind',
  },
  {
    id: 'marathon-hero-4',
    hero: true,
    src: '/images/blog/marathon-hero-4.webp',
    alt: 'Marathon PvP moment with wallhack-style outlines',
    caption: 'PvP reads',
    captionDesc: 'Spot angles early instead of guessing',
  },
] as const;

/** Blog / product galleries — first four match hero masters */
export const blogMediaLibrary = [
  {
    id: 'marathon-shot-1',
    src: '/images/blog/marathon-shot-1.webp',
    alt: 'Marathon gameplay screenshot with ESP overlay on PC',
    caption: 'Run overview',
    captionDesc: 'ESP layer during a live extraction',
  },
  {
    id: 'marathon-shot-2',
    src: '/images/blog/marathon-shot-2.webp',
    alt: 'Marathon firefight with cheat HUD and player markers',
    caption: 'Contact',
    captionDesc: 'HUD markers in a heated exchange',
  },
  {
    id: 'marathon-shot-3',
    src: '/images/blog/marathon-shot-3.webp',
    alt: 'Marathon on-foot combat with overlay and squad positioning',
    caption: 'Rotations',
    captionDesc: 'Positioning info when the lobby gets loud',
  },
  {
    id: 'marathon-shot-4',
    src: '/images/blog/marathon-shot-4.webp',
    alt: 'Marathon PvP moment with wallhack-style outlines',
    caption: 'PvP',
    captionDesc: 'Outlines before you swing a corner',
  },
  {
    id: 'marathon-shot-5',
    src: '/images/blog/marathon-shot-1.webp',
    alt: 'Marathon gameplay screenshot with ESP overlay on PC',
    caption: 'Map read',
    captionDesc: 'Overlay view during a contract run',
  },
  {
    id: 'marathon-shot-6',
    src: '/images/blog/marathon-shot-2.webp',
    alt: 'Marathon firefight with cheat HUD and player markers',
    caption: 'CQC',
    captionDesc: 'Close fight with ESP and aim tuning',
  },
  {
    id: 'marathon-shot-7',
    src: '/images/blog/marathon-shot-3.webp',
    alt: 'Marathon on-foot combat with overlay and squad positioning',
    caption: 'Extract push',
    captionDesc: 'Lane info on the way out',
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
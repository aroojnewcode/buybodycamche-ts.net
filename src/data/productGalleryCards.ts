export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
}

/** In-raid flip cards on the products hub — feature-focused copy only. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'isle-combat-assist',
    title: 'Bite assist and soft aim',
    image: '/images/blog/isle-gallery-1.webp',
    imageAlt: 'The Isle in-raid screenshot with cheat overlay isle1',
    tag: 'Aim',
    points: [
      'Smoothing for carnivore bites and ambush fights, not snap-heavy pulls',
      'FOV ring and bone pick so you choose head, body, or nearest threat',
      'Visibility checks before the assist commits on Evrima and community servers',
      'Tune strength in the portal and save profiles per dino you main',
    ],
  },
  {
    id: 'isle-esp',
    title: 'Player and dino ESP',
    image: '/images/blog/isle-gallery-2.webp',
    imageAlt: 'The Isle in-raid gameplay with ESP markers isle2',
    tag: 'Vision',
    points: [
      'Boxes, names, distance, and growth readouts through brush and slopes',
      'Stamina and bleed cues when you are deciding whether to commit to a fight',
      'Filters for herd mates vs unknown subs so nesting nights stay readable',
      'Map overlay and 2D radar when you want space without crowding the screen',
    ],
  },
  {
    id: 'isle-world-esp',
    title: 'World calls and map read',
    image: '/images/blog/isle-gallery-3.webp',
    imageAlt: 'The Isle in-raid combat with overlay HUD isle3',
    tag: 'Survival',
    points: [
      'Water, carcass, and plant markers when you are growing herb or carn paths',
      'Distance rings on the overlay so you spot flanks before you leave cover',
      'Optional web radar on a phone or second monitor for a clean main display',
      'Stream-proof overlay so recordings stay normal if you clip or stream',
    ],
  },
];
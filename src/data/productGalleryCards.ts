export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
}

/** In-raid flip cards on the products hub — marathon-gallery masters only. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'marathon-aimbot',
    title: 'Marathon Pro — soft aim & ADS lock',
    image: '/images/blog/marathon-gallery-1.webp',
    imageAlt: 'Marathon aimbot gameplay with soft aim FOV circle and crosshair assist on PC',
    tag: 'Aimbot',
    points: [
      'Bone select: head, chest, or closest runner in your FOV ring',
      'Smoothing and ADS-aware pull so flicks still look like you',
      'Snaplines and visibility checks before the assist commits',
      'Ships on Pro — stacks with every Lite ESP module',
    ],
  },
  {
    id: 'marathon-wallhack',
    title: 'Marathon Lite — player wallhack ESP',
    image: '/images/blog/marathon-gallery-2.webp',
    imageAlt: 'Marathon wallhack ESP with player boxes and distance through cover',
    tag: 'Wallhack',
    points: [
      'Runner boxes, names, and distance through doors and vertical play',
      'Health and shield readouts before you swing a corner',
      'Team filters so you do not paint friendlies in a squad extract',
      'Lite tier — ESP and map overlay without aim automation',
    ],
  },
  {
    id: 'marathon-ads-aim',
    title: 'Marathon Pro — down-sight aim assist',
    image: '/images/blog/marathon-gallery-3.webp',
    imageAlt: 'Marathon down-sight aimbot with overlay HUD while aiming in',
    tag: 'Soft aim ADS',
    points: [
      'Assist tightens when you ADS — tuned for rifle and DMR fights',
      'Separate strength for hip-fire vs sighted fire in the portal',
      'FOV cone limits how far off-center the pull can start',
      'Pair with wallhack ESP on Pro for entry and exit duels',
    ],
  },
];
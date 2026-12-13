export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
}

export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'stronghold-wallhack',
    title: 'Concrete stronghold wallhack',
    image: '/images/blog/bf6-gallery-1.webp',
    imageAlt: 'Battlefield 6 wallhack ESP boxes on soldiers inside a concrete stronghold',
    tag: 'Wallhack',
    points: [
      'Soldier boxes through walls and barricades in multi-floor strongholds',
      'Team and distance tags so you know who holds each stairwell',
      'Health and kit readouts before you breach a defended room',
      'Lite tier—ESP and map overlay without aim modules',
    ],
  },
  {
    id: 'urban-aimbot-hud',
    title: 'Urban battlefront aimbot HUD',
    image: '/images/blog/bf6-gallery-2.webp',
    imageAlt: 'Battlefield 6 urban firefight with aimbot HUD, soft aim FOV and overlay menu',
    tag: 'Aimbot',
    points: [
      'Soft aim and FOV circle tuned for street-level rifle fights',
      'Bone select and smoothing presets visible in the live HUD',
      'Visibility checks so locks drop behind rubble and cover',
      'Pro tier—full aim stack on top of Lite ESP',
    ],
  },
  {
    id: 'alley-sniper-sightline',
    title: 'Alley sniper sightline ESP',
    image: '/images/blog/bf6-gallery-3.webp',
    imageAlt: 'Battlefield 6 dusty alley sniper lane with long-range ESP sightline and distance markers',
    tag: 'Sniper ESP',
    points: [
      'Long sightlines down alleyways with distance and name tags',
      'Spot scope glints and lane campers before you cross open ground',
      'Snapline and skeleton options for DMR and sniper loadouts',
      'Stack with soft aim on Pro for hold-angle duels',
    ],
  },
];
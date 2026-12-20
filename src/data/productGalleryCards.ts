import { BODYCAM_RAID_IMAGE_URLS } from './bodycamImageUrls';

export interface ProductGalleryCard {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  tag: string;
  points: string[];
}

/** In-raid gallery cards on the Bodycam products hub. */
export const productGalleryCards: ProductGalleryCard[] = [
  {
    id: 'bodycam-combat-assist',
    title: 'Combat & Aim',
    image: BODYCAM_RAID_IMAGE_URLS[0],
    imageAlt: 'Bodycam in-raid gameplay screenshot',
    tag: 'Combat',
    points: [
      'Tune aim assistance and recoil control for your preferred feel.',
      'Review weapon handling and target tracking options.',
      'Adjust movement and timing for close-range encounters.',
    ],
  },
  {
    id: 'bodycam-esp',
    title: 'Vision & ESP',
    image: BODYCAM_RAID_IMAGE_URLS[1],
    imageAlt: 'Bodycam tactical gameplay screenshot',
    tag: 'Vision',
    points: [
      'Use player and distance indicators to read nearby activity.',
      'Identify teammates and opponents more clearly.',
      'Keep visual information legible across dark and outdoor scenes.',
    ],
  },
  {
    id: 'bodycam-world-esp',
    title: 'Tactical & Map Intel',
    image: BODYCAM_RAID_IMAGE_URLS[2],
    imageAlt: 'Bodycam in-raid tactical view',
    tag: 'Tactics',
    points: [
      'Review map routes, cover, and useful sightlines.',
      'Track nearby combat activity and changing threats.',
      'Use positioning information to plan safer rotations.',
    ],
  },
];

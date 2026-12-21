import { blogMediaById, blogMediaLibrary, type MediaAsset } from './mediaLibrary';

export interface GameplayImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

/** Product galleries — on-domain bodycam shots (homepage carousel uses heroMediaLibrary). */
export const gameplayImages = {
  espMapOverlay: fromMedia(blogMediaById('bodycam-shot-5')),
  vehicleEsp: fromMedia(blogMediaById('bodycam-shot-4')),
  combatOverlay: fromMedia(blogMediaById('bodycam-shot-2')),
  aimbotFov: fromMedia(blogMediaById('bodycam-shot-6')),
  airEsp: fromMedia(blogMediaById('bodycam-shot-1')),
  groundEsp: fromMedia(blogMediaById('bodycam-shot-3')),
  mapOverlayIcon: fromMedia(blogMediaById('bodycam-shot-7')),
  hackResults: fromMedia(blogMediaById('bodycam-shot-2')),
  menuVisuals: fromMedia(blogMediaById('bodycam-shot-3')),
  menuWorld: fromMedia(blogMediaById('bodycam-shot-5')),
  menuAimbot: fromMedia(blogMediaById('bodycam-shot-6')),
  menuMisc: fromMedia(blogMediaById('bodycam-shot-1')),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export const NEW_BLOG_COVERS = blogMediaLibrary.map((m) => m.src);

export const NEW_BLOG_ALTS: Record<string, string> = Object.fromEntries(
  blogMediaLibrary.map((m) => [m.src, m.alt]),
);
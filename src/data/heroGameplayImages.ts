import { heroMediaLibrary } from './mediaLibrary';

/** Homepage dino — Supabase The Isle gameplay + skin changer captures. */
export const heroGameplayImages = heroMediaLibrary.map((img) => ({
  src: img.src,
  alt: img.alt,
  caption: img.caption,
  captionDesc: img.captionDesc,
}));
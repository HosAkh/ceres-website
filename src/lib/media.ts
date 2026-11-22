import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** The still picture a clip shows until it plays. A page can also preload it, by the same address. */
export const clipPoster = (src: ImageMetadata) =>
  getImage({ src, width: Math.min(1200, src.width), format: 'webp', quality: 72 });

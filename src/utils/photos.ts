import type { ImageMetadata } from 'astro';

/** Optional home page photograph: the first image file in src/assets/images/hero/. */
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/hero/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});
const first = Object.keys(files).sort()[0];

export const heroPhoto: ImageMetadata | null = first ? (files[first]?.default ?? null) : null;

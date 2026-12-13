import type { ImageMetadata } from 'astro';
const pick = (g: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(g).map(([k, v]) => [k.split('/').pop()!.replace(/\.(png|jpe?g|webp)$/, ''), v.default]));
/* Genuine MATW creative, screenshots and field photography (Islamic charity credentials asset register, Dec 2026). */
export const MATW_IMG = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/charity/*.{jpg,png}', { eager: true }));
/* Real Embark+ outputs, charity branding replaced with a placeholder. */
export const EPLUS_IMG = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/charity/eplus/*.{webp,png}', { eager: true }));

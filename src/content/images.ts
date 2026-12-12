import type { ImageMetadata } from 'astro';
const pick = (g: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(g).map(([k, v]) => [k.split('/').pop()!.replace(/\.(png|jpe?g)$/, ''), v.default]));
export const WORK = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.{jpg,png}', { eager: true }));
export const LOGOS = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/logos/*.png', { eager: true }));
export const FLUID = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/fluid/*.jpg', { eager: true }));
export const BRAND = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/brand/*.png', { eager: true }));

// Midnight artwork only on the dark site: purple-ground artwork would sit as a block on the page.
const MID: Record<string, string> = { 'l-fold-purple': 'l-loop-midnight', 'l-fold-purple-right': 'l-arc-midnight-right', 'l-drift-purple': 'l-drift-midnight' };
export const fluidMid = (g: string) => FLUID[`fluid-${MID[g] || g}`];
export const INSIGHT_IMG = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/insights/*.jpg', { eager: true }));
/* Article photo where there is one, otherwise its Fluid Lines artwork. */
export const insightArt = (p: { slug: string; fluid: string }) => INSIGHT_IMG[p.slug] || fluidMid(p.fluid);

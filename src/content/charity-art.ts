import type { ImageMetadata } from 'astro';
import { fluidMid } from './images';
const IMGS = import.meta.glob<{ default: ImageMetadata }>('../assets/charity/insights/*.jpg', { eager: true });
const BY: Record<string, ImageMetadata> = {};
for (const [p, m] of Object.entries(IMGS)) BY[p.split('/').pop()!.replace('.jpg', '')] = m.default;
/** Photo for a charity insight article (MATW field photography), falling back to the fluid artwork. */
export const chArt = (a: { slug: string; fluid: string }) => BY[a.slug] || fluidMid(a.fluid);

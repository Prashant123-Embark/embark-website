import data from '../data/whitepapers.json';
import type { ImageMetadata } from 'astro';
export interface WhitePaper { slug: string; n: string; title: string; sub: string; summary: string; points: [string, string][]; contents: string[]; pages: number; topic: string }
export const WHITE_PAPERS = data as WhitePaper[];
export const WP_TOPICS = Array.from(new Set(WHITE_PAPERS.map(p => p.topic)));
const covers = import.meta.glob<{ default: ImageMetadata }>('../assets/charity/whitepapers/*.jpg', { eager: true });
export const wpCover = (p: WhitePaper) => covers[`../assets/charity/whitepapers/${p.slug}.jpg`].default;
export const wpFile = (p: WhitePaper) => `/downloads/white-papers/${p.slug}.pdf`;

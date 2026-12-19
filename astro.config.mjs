import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output: every page is pre-rendered HTML. The contact form posts to a
// Netlify Function (netlify/functions/contact.mjs). See README for deployment.
export default defineConfig({
  site: 'https://embark-growth.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/privacy-policy/'), lastmod: new Date() })],
  compressHTML: true,
});

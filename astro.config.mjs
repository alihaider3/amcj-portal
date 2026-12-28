// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static output — deploy `dist/` to Cloudflare Pages, Netlify, Vercel, GitHub Pages or any static host.
// Set SITE_URL in your host's build environment (e.g. https://amcj-portal.pages.dev) so canonical,
// Open Graph and sitemap URLs match your live address. Without it, the free Cloudflare Pages URL is used.
const site = process.env.SITE_URL || 'https://amcj-portal.pages.dev';

// Images are pre-optimised WebP assets imported through astro:assets. The passthrough service keeps the
// build portable on environments where native `sharp` binaries are unavailable (e.g. Android/Termux).
export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    service: passthroughImageService(),
  },
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
});

import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://hyperscales.app',
  output: 'server',
  adapter: cloudflare({ platformProxy: { enabled: true } }),
  // A sitemap kézzel: src/pages/sitemap.xml.ts (az @astrojs/sitemap server-módban a /play/*-ot is beletette, és
  // csak sitemap-index.xml-t írt — a /sitemap.xml 404 volt). 2026-12-01.
  integrations: [tailwind()],
  vite: {
    build: {
      // A hangfájlok (src/assets/audio) mindig külön, tartalom-hash-es fájlként menjenek ki (/_astro/, immutable),
      // akkor is, ha 4 KB alattiak — különben a Vite base64-ként a JS-be ágyazná őket, és nem lenne lusta a betöltés.
      // 2026-11-13: a play-shell.js (`?url` import, src/scripts) sem lehet soha data: URL — külön, hash-es fájl kell.
      assetsInlineLimit: (file) => (/\.(ogg|m4a)$/.test(file) || /play-shell\.js(\?|$)/.test(file) ? false : undefined),
    },
  },
});

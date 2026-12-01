// /sitemap.xml — kézzel összeállított, a buildkor statikus fájlként kimenő sitemap (SEO, 2026-12-01).
// Az @astrojs/sitemap server-módban minden oldalt (a /play/*, /login, /signup is) a sitemap-index.xml-be tett,
// /sitemap.xml pedig 404 volt. Itt csak a nyilvános, indexelhető oldalak vannak: főoldal (+ ?lang=hu / ?lang=de),
// a jogi oldalak három nyelven és az angol aloldalak (src/data/guides.ts). A hreflang-párok xhtml:linkként.
import type { APIRoute } from 'astro';
import { GUIDES } from '../data/guides';

export const prerender = true;

const SITE = 'https://hyperscales.app';

type Alt = Record<'en' | 'hu' | 'de', string>;
interface Entry { loc: string; alternates?: Alt; changefreq: string; priority: string }

const HOME: Alt = { en: '/', hu: '/?lang=hu', de: '/?lang=de' };
const LEGAL: Alt[] = [
  { en: '/legal/terms', hu: '/hu/aszf', de: '/de/agb' },
  { en: '/legal/privacy', hu: '/hu/adatkezeles', de: '/de/datenschutz' },
  { en: '/legal/imprint', hu: '/hu/impresszum', de: '/de/impressum' },
  { en: '/legal/cookies', hu: '/hu/sutik', de: '/de/cookies' },
];

const ENTRIES: Entry[] = [
  ...(['en', 'hu', 'de'] as const).map((l) => ({ loc: HOME[l], alternates: HOME, changefreq: 'weekly', priority: l === 'en' ? '1.0' : '0.9' })),
  ...GUIDES.map((g) => ({ loc: g.path, changefreq: 'monthly', priority: '0.8' })),
  ...LEGAL.flatMap((alt) => (['en', 'hu', 'de'] as const).map((l) => ({ loc: alt[l], alternates: alt, changefreq: 'yearly', priority: '0.2' }))),
];

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderSitemap(entries: Entry[] = ENTRIES): string {
  const urls = entries.map((e) => {
    const alts = e.alternates
      ? [
          ...(Object.entries(e.alternates) as [string, string][]).map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(SITE + p)}"/>`),
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(SITE + e.alternates.en)}"/>`,
        ].join('\n') + '\n'
      : '';
    return `  <url>\n    <loc>${esc(SITE + e.loc)}</loc>\n${alts}    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export const GET: APIRoute = () =>
  new Response(renderSitemap(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });

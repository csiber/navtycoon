// Nyilvános, indexelhető angol aloldalak (SEO, 2026-12-01). Egy helyen: a GuideLayout „More about the game”
// listája és a /sitemap.xml is innen olvas. Új aloldal → ide is fel kell venni.
export interface GuideLink {
  path: string;
  /** Rövid linkszöveg (lábléc, kapcsolódó oldalak). */
  label: string;
  /** Egymondatos összefoglaló a kapcsolódó-oldalak dobozba. */
  blurb: string;
}

export const GUIDES: readonly GuideLink[] = [
  {
    path: '/hosting-tycoon-game',
    label: 'Hosting tycoon game',
    blurb: 'What you actually do as the owner of a small web host, from the first server to enterprise contracts.',
  },
  {
    path: '/data-center-tycoon',
    label: 'Data center tycoon',
    blurb: 'Servers, capacity, transit, peering, cloud regions and edge POPs — the infrastructure side of the game.',
  },
  {
    path: '/ai-customers-simulation',
    label: 'AI customers simulation',
    blurb: 'How the language-model customers work: personas, mood, memory, tickets and live support shifts.',
  },
  {
    path: '/idle-tycoon-browser-game',
    label: 'Idle tycoon in the browser',
    blurb: 'Your company keeps running while you are away. What that means, and what it does not.',
  },
];

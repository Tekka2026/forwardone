/**
 * Redirect map: old URL → new URL.
 *
 * Plain JS (not TS) because astro.config.mjs imports it at config time.
 * Also consumed by public/404.html for the dynamic ones GitHub Pages cannot
 * serve as real redirects.
 *
 * NOTE: GitHub Pages cannot send HTTP 301s. Astro emits a meta-refresh page
 * for each static entry; the 404 page handles the dynamic ones client-side.
 * On a host with server redirects (Netlify, Vercel, Cloudflare) this same map
 * can be exported to its redirect format and the status codes below apply.
 *
 * Two kinds of old addresses (2026-12-01, A0048/A0049):
 * - the current site, www.forward.one (Webflow), which this site replaces;
 * - this site's own structure before 2026-12-01 (Strategy, About, …).
 */

/** Static, one-to-one. Key = old path, value = new path. */
export const staticRedirects = {
  // The current site (www.forward.one)
  '/about-us': '/approach',
  '/investor': '/investors',
  '/news': '/insights',
  '/sfdr': '/disclosures',
  '/privacy-policy': '/privacy',
  '/submit-pitch': '/pitch',
  '/view-all/featured': '/insights',
  '/view-all/investment': '/insights',
  '/view-all/portfolio': '/insights',
  '/view-all/team': '/insights',
  '/team-member-beau-anne-chilla-speaker-profile': '/team/beau-anne-chilla',
  '/events/2026/the-pitch-at-slush-2026': '/the-pitch',
  // The founders page was dropped by the owner on 2026-11-25.
  '/founders': '/',

  // This site before 2026-12-01
  '/strategy': '/approach',
  '/strategy/focus': '/approach',
  '/strategy/playbook': '/approach/playbook',
  '/strategy/fund-iii': '/investors',
  '/portfolio/case-studies': '/portfolio',
  '/portfolio/exits': '/portfolio',
  '/investors/funds': '/investors',
  '/investors/sfdr': '/disclosures',
  '/investors/contact': '/investors',
  '/insights/playbook': '/approach/playbook',
  '/insights/news': '/insights',
  '/insights/media-kit': '/media-kit',
  '/about': '/approach',
  '/about/team': '/team',
  '/about/venture-partners': '/team',
  '/about/careers': '/contact',
};

/**
 * Dynamic: a prefix that maps onto a new prefix, keeping the slug.
 * Known slugs get a redirect page each (src/pages/news, portfolio-companies,
 * team-member, venture-partners, about/team, insights/news); unknown ones
 * are sent on by the 404 page.
 */
export const prefixRedirects = {
  '/news/': '/insights/',
  '/insights/news/': '/insights/',
  '/portfolio-companies/': '/portfolio/',
  '/team-member/': '/team/',
  '/venture-partners/': '/team/',
  '/about/team/': '/team/',
};

export const redirectStatus = 301;

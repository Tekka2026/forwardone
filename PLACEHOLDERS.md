# Placeholders

Every value on the site that still has to be supplied. Each renders as a
visible dashed `[PLACEHOLDER …]` marker until replaced. Nothing here was
invented; replace the value in the file named and the marker disappears.

## Homepage (`src/content/home.ts`)

| Where | Key | Needed |
|---|---|---|
| Hero, stats, footnotes | `footnotes[0]` | Benchmark source and date for the top-5% ranking (footnote ¹). |
| Footnotes | `disclaimer` | Past performance disclaimer, to be supplied by compliance. |
| Founders strip | `founders.people[*].name`, `.photo` | Name and photo (portrait, 5:7, at least 800 × 1120) of each of the 20 founders (CEOs). Photos go in `public/founders/`. Done: Optics11 Life (Jacquelien ten Dam, name and photo); ROCSYS (Crijn Bouman, CEO & Co-founder, name and photo); Qualinx (Tom Trill, CEO, name and photo). |
| Founders strip | `founders.people[*].company` | Three of the 20 slots still need a company (17 are filled from forward.one/portfolio). Never a Proof company (`caseStudies`) or an exit (`trackRecord.exits`): the build fails if one is. |
| Founders strip | `founders.people[*].colour` | Brand colour (hex) per company card. Empty falls back to a site tone. |
| Founders strip | `founders.people[*].blurb` | Check the one-liners under the company names (paraphrased from the forward.one portfolio pages). |
| Founders strip | `founders.clips[*].video`, `.poster`, `.caption` | Five short vertical videos of FORWARD.one team members (MP4, about 9:16, cropped to 5:7; muted autoplay), with a poster frame and a one-line caption. Until then all five play `public/founders/clip-placeholder.mp4` (the owner's Slush Finland clip with its caption, 2026-10-19). |
| Proof slider | `caseStudies.groups[*].items[*].date` | Date at the top of each card, written as month and year, like "April 2022" (shown as "EXIT: APRIL 2022"): the exit dates for Axign, Nuventura and Aito (Sensorfact and Mayht supplied). For QuantWare and Edmund (traction, no exit) decide which date to show, e.g. first investment. |
| Proof slider | `caseStudies.groups[*].items[*].visual` or `.video` | Visual per company card (Sensorfact, Mayht and QuantWare supplied as background videos). Either an image in the right half (transparent PNG/WebP works best on the dark card) or a short muted video filling the card (MP4; Claude adds a WebM copy and a poster frame). Drop files in `public/cases/`. |
| Proof slider | `caseStudies.groups[*].items[*].facts` | Optional: two or three short facts per company for the mono row at the card's bottom edge (like "Raw material origin · Carbon footprint"). Hidden while empty. |
| Proof slider | `caseStudies.groups[*].items[*].metric` | Outcome figure per company, e.g. "8× revenue in 3 years". Shown as a large figure in the card's top-right corner once filled; hidden while it is a placeholder. |
| Proof slider | `caseStudies.groups[*].items[*].logo` | Logo file per company (company pages). Drop SVGs in `public/logos/` and set the path. |
| Proof slider | `caseStudies.groups[0].items[4].outcome` | The buyer of Aito ("Acquired by [buyer]."). Also in the brand guidelines' Foundations. |
| The team | `partners.people[2].quote` | Quote from Robin van Boxsel. |
| The team | `partners.people[3].quote` | Quote from Paul Pruijmboom. |
| Insights | `insights.articles[*].slug` | Slugs are derived from titles; match them to the CMS slugs when the news collection is migrated. |

## The ____ Pitch (`src/content/pitch.ts`, page `/the-pitch`)

| Where | Key | Needed |
|---|---|---|
| Facts | `facts[1]`, `facts[2]` | Stage or venue at Slush, application deadline. (Date and time given 2026-10-26: 18 November, 08:00–16:00.) |

## Navigation and footer (`src/content/nav.ts`)

| Where | Key | Needed |
|---|---|---|
| Investors menu and page, footer | `LP_LOGIN_URL` | URL of the LP reporting portal. |
| Nav bar prompt | `navGreeting.ask.handler` | Endpoint for the "How can we help you" text field. Submitting currently shows a not-connected message. |

## Brand

| Where | Needed |
|---|---|
| `css/global.css` colour tokens | Brand colours. Current values are neutral placeholders. |

## Brand guidelines (`src/content/brand/`, pages `/brand/…`)

Welcome, Foundations and Color follow the FORWARD.one Brand Foundation doc (2026-11-05); Typography follows the main site's fonts. Pages marked Draft (Logo rules, Photography, Graphics, Layout, Applications, Marketing Collateral) are still lorem ipsum. How the pages are built: `src/content/brand/README.md`.

| Where | Key | Needed |
|---|---|---|
| Footer, all pages | `site.ts` → `contact.people` | Name and email of the brand contact. |
| Foundations, Who we are | `foundations.ts` | Benchmark source and year for the top-5% ranking; the buyer of Aito (Nuventura: Lucy Group, owner 2026-11-23); the partners, one line each on what they bring. |
| Foundations, What we believe and What we do | `foundations.ts` | One portfolio company for applied AI (belief 2) and for Robotics, Autonomy, Manufacturing and Dual-use. |
| Color, Color story | `color.ts` | Riemer's personal story, which may replace the 1964 opening. CMYK and Pantone values if print is needed (only hex is supplied). |
| Typography | `typography.ts` | Web licence and full files for Aeonik Regular and SemiBold (A0038). |
| Logo | `logo.ts` | Clearspace, minimum size and colour rules; a stacked version and an icon (for avatars and app icons), if wanted. |
| Photography, Graphics, Layout, Applications, Marketing Collateral | their page files | The real rules, images, templates and download files; then remove `draft`. |

## Stub pages (`src/content/pages.ts`)

Every route other than the homepage renders a heading, a one-line intro and
`TODO` blocks listing the content it needs. See that file for the full list.
Since 2026-12-01 they also show what is known (companies, people, articles,
contact details) above the TODOs.

## Imported from the current site (2026-12-01, `src/content/archive/`)

The 32 companies, 19 people and 41 articles of www.forward.one, taken over
with `scripts/import-forward-one.py`. Only text came over.

| Where | Needed |
|---|---|
| Articles (`/insights/:slug`) | Images, and the links inside the text (plain text now). 13 articles had no summary on the old site, so their page has no lede. The type (Perspective, Announcement, Guide) was set by Claude from the titles: check `TYPES` in `articles.ts`. |
| Company pages (`/portfolio/:slug`) | Logo and imagery for all 32; founders, the FORWARD.one partner on the board and the fund for all; the company story (The Challenge, FORWARD.one involvement, Results) for the eleven with no text on the old site: Stealth, Fibersail, Keiron, SenseGlove, Photosynthetic, LioniX International, Collo, Mayht, Sensorfact, Axign, Aito (the last four have no old page). The stealth company's website is left out on purpose. |
| Team pages (`/team/:slug`) | Portraits for 15 of the 19 (only Arjan Göbel, Paul Pruijmboom, Riemer Smink and Robin van Boxsel have one), the city for all, background (roles and years) and the companies each works with. Marc de Jong's page has no intro line and Lars Grønkjær's a one-line bio, as on the old site. |
| Legal (`/privacy`, `/cookies`, `/terms`, `/disclaimer`, `/disclosures`) | The texts: privacy, disclaimer and SFDR can move over from the old site; cookies and terms of use are new. |
| Media kit (`/media-kit`) | The logos, team photo and boilerplate of the old /media-kit. |

## Pitch us (`/pitch`)

| Where | Key | Needed |
|---|---|---|
| Page `/pitch`, reached from the hero, the closing and the footer | `pages.ts` (`/pitch`) | The pitch form URL or address (owner, 2026-11-25: "will provide this later"), what founders should include and when they hear back. Since 2026-12-01 both "Pitch us" buttons link to this page. |

## Hosting

| Item | Needed |
|---|---|
| 301 redirects | GitHub Pages cannot send server redirects. The legacy URLs work via meta-refresh pages and the 404 fallback. For true 301s, deploy the map in `src/content/redirects.mjs` on Netlify, Vercel or Cloudflare Pages. |
| Custom domain | When forward.one is attached, set `BASE_PATH=/` and `SITE_URL=https://forward.one` in `.github/workflows/deploy.yml`. |

## Team profiles (`src/content/team.ts`)

| Where | Key | Needed |
|---|---|---|
| Profile of the clip presenter (`/team/presenter`) | `team[0]` | Name (the URL changes to their name then), role, city, one-line intro, a three-paragraph bio, focus sectors, year joined, LinkedIn URL and email, background (roles and education with years), the portfolio companies they work with, their articles, and a portrait of at least 1200 × 1500 (the current photo is the 536 × 536 avatar). |

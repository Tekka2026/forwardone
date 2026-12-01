/**
 * Insights articles (owner, 2026-12-01, A0049): the 41 articles of the
 * current site (www.forward.one/news/:slug), imported with
 * `scripts/import-forward-one.py` into `archive/articles.json` and published
 * at /insights/:slug. The old addresses (/news/:slug) and the earlier
 * /insights/news/:slug redirect here.
 *
 * Only the text is imported; images and links inside the text are not (see
 * PLACEHOLDERS.md). `type` sorts the articles into the three kinds of
 * Insights; it was set by Claude from the titles on 2026-12-01 and can be
 * changed per article in `TYPES` below. `category` is the article's category
 * on the current site (investment, portfolio, team).
 */
import archive from './archive/articles.json';

export type Block = { t: 'p' | 'h' | 'li' | 'quote'; x: string };

export type ArticleType = 'perspective' | 'announcement' | 'guide';

export type Article = {
  slug: string;
  title: string;
  /** As on the current site, e.g. "December 21, 2023". */
  date: string;
  excerpt: string;
  category: string;
  featured: boolean;
  body: Block[];
  type: ArticleType;
};

export const articleTypes: { key: ArticleType; label: string }[] = [
  { key: 'perspective', label: 'Perspectives' },
  { key: 'announcement', label: 'Announcements' },
  { key: 'guide', label: 'Guides' },
];

/** Every article not listed here is an announcement. */
const TYPES: Record<string, ArticleType> = {
  'fund-iii-doubling-down-on-europes-industrial-technology-winners': 'perspective',
  'what-the-exit-of-sensorfact-taught-us-about-early-stage-investing': 'perspective',
  'why-munich-matters-for-europes-next-generation-of-industrial-tech': 'perspective',
  'from-startup-to-exit-sensorfacts-journey-with-forward-one': 'perspective',
  'from-a-dorm-room-to-the-worlds-largest-private-round-for-a-dedicated-quantum-processor-company': 'perspective',
  'investing-in-driveblocks-making-off-road-autonomy-deployable-certifiable-and-commercial': 'perspective',
  'the-world-according-to-villari-why-scaling-beats-disruption-in-industrial-deep-tech': 'perspective',
  'public-markets-force-grown-up-behaviour-thats-exactly-why-founders-should-embrace-them': 'perspective',
  'quantum-built-to-win-4-things-investors-need-to-know-about-the-netherlands': 'perspective',
  'teaching-the-hard-truth-deeptech-only-wins-when-it-commercializes': 'perspective',
  'the-ai-surge-is-inevitable-the-discipline-to-invest-well-isnt': 'perspective',
  'the-future-of-dutch-tech-a-conversation-with-prime-minister-dick-schoof-at-the-state-of-dutch-tech-2025-with-our-partner-beau-anne-chilla': 'perspective',
  'the-power-law-every-founder-underestimates': 'perspective',
  'the-joy-of-sales-selling-innovative-hardware': 'guide',
  'the-joy-of-sales-the-essentials-for-selling-as-a-startup': 'guide',
};

const time = (d: string) => Date.parse(d) || 0;

export const articles: Article[] = (archive as Omit<Article, 'type'>[])
  .map((a) => ({
    ...a,
    // Some articles open with their own title as a heading: shown once.
    body: a.body[0]?.x.toLowerCase() === a.title.toLowerCase() ? a.body.slice(1) : a.body,
    type: TYPES[a.slug] ?? 'announcement',
  }))
  .sort((a, b) => time(b.date) - time(a.date));

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

/** Articles whose title names `name` (whole word, any case). */
export function articlesAbout(name: string, exclude: string[] = []): Article[] {
  const word = (n: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\p{L}\\p{N}])`, 'iu');
  return articles.filter((a) => word(name).test(a.title) && !exclude.some((x) => word(x).test(a.title)));
}

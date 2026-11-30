/**
 * Homepage content. ALL copy and ALL numbers live here.
 * Components render this file; they contain no copy of their own.
 *
 * Conventions
 * - `footnote: n` renders a superscript linked to footnotes[n-1].
 * - Any value starting with "[PLACEHOLDER" is rendered as a visible marker
 *   in development and hidden where the spec says so (card metrics).
 *   Every placeholder is also listed in PLACEHOLDERS.md.
 */

export type Cta = { label: string; href: string };

export const hero = {
  /**
   * Says what FORWARD.one does; the headline does not. `lead` is visible
   * from the start, `rest` ticks in word by word alongside the H1.
   */
  eyebrow: { lead: 'Early-stage VC', rest: 'for European industrial tech' },
  /** `\n` forces the line break. */
  // Owner, 2026-11-16 (was 'Performance,\nengineered.'); no full stop.
  title: 'Every proven step\nearns the next',
  /**
   * `text`; with `footnote`, a footnote marker after it, then `after`.
   * Owner, 2026-11-20 (was "Our Funds I and II rank in the top 5% of
   * European VC.¹ Fund III invests early and puts most of its capital
   * behind the companies that prove it."; the top 5% stays in the figures
   * under it, with footnote ¹).
   */
  sub: {
    text: 'We back Europe’s industrial tech founders early, help them win paying customers, and invest more as they prove themselves.',
  } as { text: string; footnote?: number; after?: string },
  // Owner, 2026-11-20 (was 'See the track record' → /investors/funds). No
  // link yet (owner, 2026-11-25, the founders page it went to was dropped):
  // an empty href renders a plain button; set the pitch link here (A0047).
  primary: { label: 'Pitch us', href: '' } as Cta,
  secondary: { label: 'Invest with us', href: '/investors/contact' } as Cta,
  /**
   * Background film of the black intro (owner, 2026-11-18): muted, looping,
   * autoplaying. For now ASML's brand film (by Wolfstreet), for the
   * password-protected preview ONLY: replace it with FORWARD.one's own
   * footage before the site opens to the public (A0044). The owner's
   * 34-second 1080p cut (2026-11-18); `video` (1080p) for screens wider
   * than 900px, `videoSmall` (720p) for phones. Encoding in
   * visuals/README.md.
   */
  film: {
    video: '/visuals/intro-film.mp4',
    videoSmall: '/visuals/intro-film-720.mp4',
    poster: '/visuals/intro-film.jpg',
  },
};

/** `value` renders first in the DOM and on top visually; it never wraps. */
export type Stat = { value: string; label: string; footnote?: number };

// Owner, 2026-11-20: new order, and "2,500 companies screened a year" in
// place of "~8 of 2,500 companies backed per year".
export const stats: Stat[] = [
  { value: '5', label: 'exits to strategic buyers' },
  { value: '2,500', label: 'companies screened a year' },
  { value: '75–80%', label: 'of each fund reserved for follow-on' },
  { value: 'Top 5%', label: 'European VC (Funds I & II)', footnote: 1 },
];

export const whatWeDo = {
  /** Visual filling the section's left half, the copy in the right half
   *  (owner, 2026-11-16): the ONE brush artwork on light blue (2000 × 2000),
   *  with the FWD letters (src/assets/brand/fwd-letters.svg) animating in
   *  over it (WhatWeDo.astro). Path under public/. */
  visual: '/visuals/what-we-do-one-2.webp', // second version with a soft gradient (owner, 2026-11-16), 1800 × 1800
  visualAlt: '',
  eyebrow: 'What we do',
  title: 'Early is our edge.', // owner, 2026-11-23 (was 'One strategy. Executed without exception.')
  blocks: [
    {
      title: 'Invest early.',
      body: 'Pre-seed to Series A, ideally as the first institutional investor. Initial tickets up to €4M.',
    },
    {
      title: 'Follow on deliberately.',
      body: 'Most of each fund is reserved for companies that prove commercial traction, up to €30M each.', // owner, 2026-11-23
    },
    {
      title: 'Industrial tech only.',
      body: 'Future of compute, robotics, autonomy, manufacturing, dual-use and energy. Benelux, DACH and the Nordics.',
    },
  ],
  link: { label: 'Our strategy', href: '/strategy' } as Cta,
};

export type CaseStudy = {
  name: string;
  slug: string;
  /**
   * Month and year at the top of the card, e.g. "April 2022"; shown after
   * the group label ("Exit: April 2022").
   */
  date: string;
  outcome: string;
  /**
   * Headline outcome, e.g. "8× revenue in 3 years". Shown as a large figure
   * on the card when filled; hidden while empty or a placeholder.
   */
  metric: string;
  /** Logo path under public/. Placeholder until supplied. */
  logo: string;
  /** Card visual (image path under public/). Placeholder until supplied. */
  visual: string;
  /**
   * Optional background video for the whole card (paths under public/):
   * WebM (VP9) first, MP4 (H.264) as the fallback Safari uses, and a still
   * `poster` shown before it plays and under reduced motion. Replaces the
   * visual.
   */
  video?: { webm?: string; mp4: string; poster: string };
  /** Short mono facts along the card's bottom edge. Optional; hidden when empty. */
  facts: string[];
};

/** `label` is the stage shown on each card ("01 Exit", "04 Traction"). */
export type CaseGroup = { label: string; items: CaseStudy[] };

export const caseStudies = {
  eyebrow: 'Proof',
  title: 'From lab to exit.',
  /** Line to the right of the heading. */
  // Owner, 2026-11-23 (was '… Five engineering companies that global industry leaders chose to buy.').
  intro: 'Five exits so far. Five engineering companies, bought by the industries they set out to change.',
  groups: [
    {
      label: 'Exit',
      items: [
        {
          name: 'Mayht',
          slug: 'mayht',
          date: 'April 2022',
          outcome: 'Big sound from small speakers. Acquired by Sonos.', // owner, 2026-11-23
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/mayht.svg]',
          visual: '',
          video: { webm: '/cases/mayht.webm', mp4: '/cases/mayht.mp4', poster: '/cases/mayht.jpg' },
          facts: [],
        },
        {
          name: 'Sensorfact',
          slug: 'sensorfact',
          date: 'January 2025',
          outcome: 'Helps factories cut energy waste. Acquired by ABB.', // owner, 2026-11-23
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/sensorfact.svg]',
          visual: '',
          video: { webm: '/cases/sensorfact.webm', mp4: '/cases/sensorfact.mp4', poster: '/cases/sensorfact.jpg' },
          facts: [],
        },
        {
          name: 'Axign',
          slug: 'axign',
          date: '[PLACEHOLDER: exit date]',
          outcome: 'Chips for more efficient audio amplifiers. Acquired by MPS.', // owner, 2026-11-23
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/axign.svg]',
          visual: '[PLACEHOLDER: image]',
          facts: [],
        },
        // Nuventura and Aito added by the owner on 2026-11-23.
        {
          name: 'Nuventura',
          slug: 'nuventura',
          date: '[PLACEHOLDER: exit date]',
          outcome: 'Greener switchgear for power grids, without SF₆ gas. Acquired by Lucy Group.',
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/nuventura.svg]',
          visual: '[PLACEHOLDER: image]',
          facts: [],
        },
        {
          name: 'Aito',
          slug: 'aito',
          date: '[PLACEHOLDER: exit date]',
          outcome: 'Touch and haptic feedback for any surface. Acquired by [PLACEHOLDER: buyer].',
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/aito.svg]',
          visual: '[PLACEHOLDER: image]',
          facts: [],
        },
      ],
    },
    {
      label: 'Traction',
      items: [
        {
          name: 'QuantWare',
          slug: 'quantware',
          date: '[PLACEHOLDER: date]',
          outcome: 'Largest private round for a dedicated quantum processor company.',
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/quantware.svg]',
          visual: '',
          video: { webm: '/cases/quantware.webm', mp4: '/cases/quantware.mp4', poster: '/cases/quantware.jpg' },
          facts: [],
        },
        {
          name: 'Edmund',
          slug: 'edmund',
          date: '[PLACEHOLDER: date]',
          outcome: 'Selling to top-tier industrial customers within 12 months.',
          metric: '[PLACEHOLDER: outcome figure]',
          logo: '[PLACEHOLDER: /logos/edmund.svg]',
          visual: '[PLACEHOLDER: image]',
          facts: [],
        },
      ],
    },
  ] as CaseGroup[],
  cta: { label: 'See all case studies', href: '/portfolio/case-studies' } as Cta,
};

/** Every case study across the Proof rows, for the company pages. */
export const allCaseStudies: CaseStudy[] = caseStudies.groups.flatMap((g) => g.items);

export type FundRow = {
  fund: string;
  /** A small badge after the fund's name (Fund I: Top 5%). */
  badge?: string;
  vintage: string;
  size: string;
  companies: string;
  /** Key results, in a line under the fund's row. */
  results?: { label: string; value: string }[];
};

/**
 * Founders strip (owner, 2026-10-19): between the intro and the track record,
 * a big horizontal scroll of 5:7 cards, three grid columns wide, with the 20
 * founders, in three card types:
 * - 'founder': the CEO's photo, name, and "CEO, company";
 * - 'company': the company's brand colour, its name and a line of body copy;
 * - clips (every fifth card): a TikTok-style video of a FORWARD.one team
 *   member, with Like and Share.
 * RULE (owner, 2026-10-19): no company here may be a Proof company
 * (`caseStudies`) or an exit (`trackRecord.exits`). Founders.astro fails the
 * build if one is.
 * Companies (owner, 2026-10-19: "all the companies FORWARD.one backs"): the
 * 17 current portfolio companies with a page on forward.one/portfolio, read
 * via web search on 2026-10-19 (the site itself is not reachable from the
 * build environment); the one-liners are short paraphrases of those pages,
 * without figures. Three slots stay open. Founder names, photos, brand
 * colours (empty = a site tone is used), the videos and their captions are
 * placeholders (see PLACEHOLDERS.md and A0012).
 */
export type FounderEntry = {
  card: 'founder' | 'company';
  name: string;
  company: string;
  /** Founder card: path under public/, or a placeholder. */
  photo: string;
  /** Founder card: title, when not the default `founders.role` ("CEO"). */
  role?: string;
  /** Company card: brand colour as hex; empty = a site tone. */
  colour: string;
  /** Company card: one line under the name. Founder card: one line about
   *  the company under the role (empty = none). */
  blurb: string;
  /** Company card: "Discover more about <company>" link. Empty = the portfolio overview. */
  href?: string;
};
export type FounderClip = { video: string; webm?: string; poster: string; avatar?: string; /** slug of the presenter's team profile (/about/team/<slug>) */ profile?: string; caption: string };

const PH = {
  name: '[PLACEHOLDER: founder name]',
  company: '[PLACEHOLDER: company]',
  photo: '[PLACEHOLDER: CEO photo]',
  blurb: '[PLACEHOLDER: one line about the company]',
};
const founder = (company = PH.company): FounderEntry => ({ card: 'founder', name: PH.name, company, photo: PH.photo, colour: '', blurb: '' });
const company = (name = PH.company, blurb = PH.blurb, href = ''): FounderEntry => ({ card: 'company', name: PH.name, company: name, photo: '', colour: '', blurb, href });

export const founders = {
  eyebrow: 'On the road',
  /** Active, from FORWARD.one's side (owner, 2026-10-19): the people and
   * companies we meet, the places we go: all of Europe, not one region. The
   * 2,500 a year is the site's own figure (stats). */
  title: 'We go where\nEurope’s builders are.',
  intro: 'We back the few who will lead their markets.', // owner, 2026-11-23 (was 'Across Europe, we screen 2,500 companies a year and back the few who will lead.')
  role: 'CEO',
  /** 20 founders; the card type alternates. */
  people: [
    { ...founder('Rocsys'), name: 'Crijn Bouman', role: 'CEO & Co-founder', photo: '/founders/rocsys.jpg', blurb: 'Automating the last step in electric mobility.' }, // owner, 2026-10-19; Rocsys spelling and the line: 2026-11-23
    company('Voltfang', 'Grid-scale storage from used EV batteries.', 'https://www.forward.one/portfolio-companies/voltfang'),
    { ...founder('Qualinx'), name: 'Tom Trill', photo: '/founders/qualinx.jpg', blurb: 'Redefining radio with software-defined silicon.' }, // owner, 2026-10-19; the line: 2026-11-23
    company('ORE Energy', 'Iron-air batteries for long-duration grid storage.', 'https://www.forward.one/portfolio/ore-energy'),
    founder('driveblocks'),
    company('QuiX Quantum', 'Photonic quantum computers.', 'https://www.forward.one/portfolio-companies/quix-quantum'),
    founder('Helin'),
    company('Optics11', 'Fibre-optic sensing for grids and seabed security.', 'https://www.forward.one/portfolio-companies/optics11'),
    founder('AddOptics'),
    company('ExRobotics', 'Autonomous inspection robots for hazardous industrial sites.', 'https://www.forward.one/portfolio-companies/exr-obotics'),
    { ...founder('Optics11 Life'), name: 'Jacquelien ten Dam', photo: '/founders/optics11-life.jpg' }, // name and photo: owner, 2026-10-19
    company('Fizyr', 'Vision AI that helps robots pick objects they have never seen.', 'https://www.forward.one/portfolio-companies/fizyr'),
    founder('Photosynthetic'),
    company('Sapient Perception', 'Sensing and edge AI for drones.', 'https://www.forward.one/portfolio-companies/sapient-perception'),
    founder(),
    company('Fibersail', 'Fibre-optic shape sensing for wind turbine blades.'),
    founder(),
    company('SenseGlove', 'Haptic gloves that let you feel virtual objects.'),
    founder(),
    company('Collo', 'Sensors that read the digital fingerprint of liquids.'),
  ] as FounderEntry[],
  /** A clip after every `clipEvery` founder cards. */
  clipEvery: 4,
  // Until the team videos are supplied every clip plays the same video,
  // supplied by the owner on 2026-10-19: Slush, Finland (14s, 720 × 1280,
  // sound removed), each from a different moment, with the owner's caption.
  clips: [1, 2, 3, 4, 5].map(() => ({
    video: '/founders/clip-placeholder.mp4',
    webm: '/founders/clip-placeholder.webm',
    poster: '/founders/clip-placeholder.jpg',
    /** Profile circle: the presenter's photo (owner, 2026-10-19, for the placeholder clip). */
    avatar: '/founders/clip-avatar.jpg',
    profile: 'presenter',
    caption: 'Shaping the future at Slush Finland! Innovation, connections, and endless possibilities. ❄️✨',
  })) as FounderClip[],
  clip: {
    sound: 'original sound · FORWARD.one',
    profile: 'View profile',
    like: 'Like',
    liked: 'Liked',
    share: 'Share',
    shareLabel: 'Share on LinkedIn',
  },
  /** Company cards: the link that animates in on hover, followed by the company
   * name. Three phrasings, used in turn so neighbouring cards differ. */
  discover: ['Discover more about', 'Get to know', 'Learn more about'],
  /** Where a company card links without its own page (the current site's portfolio overview). */
  portfolioHref: 'https://www.forward.one/portfolio',
  /** Fallback colours for company cards without a brand colour: the site's own tones. */
  // The dark tone is the site's black (owner, 2026-11-05; was '#111111'):
  // a hex here, because the card's text colour is worked out from it.
  tones: ['#FFEA6D', '#0F121A', '#26175A', '#E9E4D6', '#DB8E00', '#820400', '#C3D3DE'],
};

export const trackRecord = {
  eyebrow: 'Track record',
  /**
   * Headline figure, centred above the title: the number at twice the H1
   * size, prefix and suffix at H1 size. The sum of the three fund sizes
   * below (owner, 2026-11-19, from the "Serious about performance" slide):
   * €38M + €145M + €200M = €383M (was €388M from the fund overview of
   * 2026-10-15). Excludes the co-investment funds.
   */
  figure: { prefix: '€', value: '383', suffix: 'M' },
  title: 'Three funds. One discipline.',
  /** Body copy, centred under the title. */
  // Owner, 2026-11-23 (was 'Every fund has been more ambitious than the last. …').
  body: 'Each fund has been bigger than the last. The strategy hasn’t changed: invest early in European industrial tech, then put most of the capital behind the companies that deliver.',
  /** Column headings, in table order. Also the labels on mobile cards. */
  columns: { fund: 'Fund', vintage: 'Vintage', size: 'Fund size', companies: 'Companies' },
  caption: 'FORWARD.one funds by vintage, fund size and number of companies',
  /**
   * From the owner's slide "About us: Serious about performance"
   * (2026-11-19), cut back to the essentials the same day (owner: "way too
   * extensive"). Left out: paid-in, total value, Fund II's DPI (0.01x),
   * Fund I's gross portfolio multiple (2.6x) and gross IRR (45%), and the
   * per-CIF table. Fund I's size includes the RVO seed facility (note).
   * Companies: remaining in the portfolio; for Fund III the target.
   */
  funds: [
    { fund: 'Fund III', vintage: '2025', size: '€200M', companies: '30 (target)' },
    { fund: 'Fund II', vintage: '2021', size: '€145M', companies: '18 remaining' },
    {
      fund: 'Fund I',
      badge: 'Top 5%',
      vintage: '2018',
      size: '€38M*',
      companies: '5 remaining',
      results: [
        { label: 'DPI', value: '1.9x' },
        { label: 'Net IRR to LPs', value: '39%' },
        { label: 'Net TVPI', value: '2.3x' },
      ],
    },
  ] as FundRow[],
  /** The co-investment funds in one line, next to the exits (slide totals). */
  coInvest: {
    label: 'Co-investment funds:',
    text: '€28M with Fund I, €68M with Fund II (in progress).',
  },
  /** The slide's note for Fund I's size. */
  notes: ['* Includes the RVO seed facility.'],
  exits: {
    label: 'Exits:',
    items: ['Mayht (Sonos)', 'Sensorfact (ABB)', 'Axign (MPS)', 'Aito', 'Nuventura (Lucy Group)'],
  },
  link: { label: 'Funds & track record', href: '/investors/funds' } as Cta,
};

export type PlaybookStep = { title: string; line: string };

export const playbook = {
  eyebrow: 'The Playbook',
  title: 'We help them win. Then we double down.',
  // Body, list items 3 and 4 and the proof line: owner, 2026-11-23 (body was
  // 'We work hands-on with every company on the commercial side that
  // deep-tech founders tend to skip. …'; item 4 was 'Follow-on / 75–80% of
  // each fund goes to the companies that prove it.').
  body: 'A technology isn’t a business until someone pays for it. So we work hands-on with every company on customers, pricing and sales. The ones that prove traction get most of our follow-on capital.',
  /** A real example under the body, before the button. */
  proof: 'At Sensorfact, that meant helping to rebuild the back end, ways of working and sales strategy, all the way to an exit to ABB.',
  /** Numbered list, right column: a title and one line each. */
  list: [
    { title: 'First customers', line: 'Paying customers early, not after the product is perfect.' },
    { title: 'Pricing', line: 'Priced on value from day one.' },
    { title: 'Repeatable sales', line: 'From founder-led deals to a sales process that scales.' },
    { title: 'Right help, right time', line: 'A young company doesn’t need a CFO yet. We bring in the help each stage needs.' },
  ] as PlaybookStep[],
  cta: { label: 'How we commercialize', href: '/strategy/playbook' } as Cta,
};

export type Partner = {
  name: string;
  role: string;
  /** Path under public/. Placeholder until supplied. */
  photo: string;
  quote: string;
};

export const partners = {
  eyebrow: 'The team',
  title: 'We push hard. We stay close.', // owner, 2026-11-23 (was 'The team behind the performance.', before that 'The partners …')
  people: [
    {
      name: 'Arjan Göbel',
      role: 'General Partner',
      photo: '/team/arjan-gobel.jpg', // owner, 2026-11-20; 800 × 1000 (4:5), 49 KB
      quote: 'Set near-impossible deadlines, make them holy, and reach them.',
    },
    {
      name: 'Riemer Smink',
      role: 'Managing Partner',
      photo: '/team/riemer-smink.jpg', // owner, 2026-11-20; 800 × 1000 (4:5)
      quote: 'Commercial execution always beats technical elegance.',
    },
    {
      name: 'Robin van Boxsel',
      role: 'General Partner',
      photo: '/team/robin-van-boxsel.jpg', // owner, 2026-11-20; 800 × 1000 (4:5)
      quote: '[PLACEHOLDER: quote]',
    },
    {
      name: 'Paul Pruijmboom',
      role: 'Managing Partner',
      photo: '/team/paul-pruijmboom.jpg', // owner, 2026-11-20; 800 × 1000 (4:5)
      quote: '[PLACEHOLDER: quote]',
    },
  ] as Partner[],
  link: { label: 'Meet the team', href: '/about/team' } as Cta,
};

export const fundIII = {
  eyebrow: 'Fund III',
  title: 'Bigger fund. Same high bar.', // owner, 2026-11-23 (was 'More capital. Same discipline.')
  /**
   * If the €217M may not go public (owner, 2026-11-23), use instead:
   * 'Fund III is raising towards a €250M hard cap, backed by investors
   * including ABN AMRO Corporate Investments and the European Investment Fund.'
   */
  body: 'Fund III has reached €217M of a €250M hard cap, backed by investors including ABN AMRO Corporate Investments and the European Investment Fund.',
  cta: { label: 'Contact investor relations', href: '/investors/contact' } as Cta, // owner, 2026-11-23 (was 'Talk to …')
};

/**
 * Investor portal preview under Fund III: a desktop dashboard illustration.
 * The top bar (logo, tabs, icons) and the greeting row follow the earlier
 * EFG-style reference; the body is the LP's investor-report overview, laid
 * out after the owner's portal screenshot (2026-10-19): per fund the LP's
 * commitment, paid-in capital, distributions, unfunded commitment, capital
 * account at fair value, TVPI and net IRR, plus a link to the latest report.
 *
 * ILLUSTRATIVE DATA (owner, 2026-10-19): the investor entity and the
 * portfolio companies are invented names, and every amount is invented, of
 * the same size as the real screenshot's. No email address is shown. The
 * figures are internally consistent: unfunded = commitment − paid-in;
 * TVPI = (distributed + capital account) ÷ paid-in; the total row adds up
 * the fund rows (the look-through row under Fund III is not counted twice).
 */
export type PortalFigures = {
  commitment: string;
  paidIn: string;
  distributed: string;
  unfunded: string;
  capitalAccount: string;
  tvpi: string;
  irr: string;
};
export type PortalHolding = {
  name: string;
  /** Look-through row: the LP's share held via another vehicle (shown indented and muted). */
  via?: string;
  figures: PortalFigures;
};
export type PortalFund = {
  name: string;
  currency: string;
  /** Latest report, e.g. "Q3 2026"; none yet when omitted. */
  report?: string;
  holdings: PortalHolding[];
};

const LP = 'Corvane Investment Holding B.V.';

export const portal = {
  label: 'Illustration of the FORWARD.one investor portal: an overview of investor reports per fund',
  nav: [
    { label: 'Home', active: true },
    { label: 'Wealth', menu: true },
    { label: 'Transactions', menu: true },
    { label: 'Documents' },
  ],
  /** Unread messages: shown as `from`, then counts up to `to` once the dashboard is in view (a new message arrives). */
  unread: { from: '3', to: '4' },
  /** Picked from the viewer's local time: morning 05–12, afternoon 12–18, evening otherwise. */
  greeting: { morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening' },
  /** Followed by the viewer's current date and time, e.g. "Monday, 05.02.2030 13:52". */
  valueDate: { label: 'Value date', fallback: 'Monday, 05.02.2030 13:52' },
  filter: 'Filter',
  /** Column heads. The first four are cash flows; the last three (tinted) are valuation. */
  columns: {
    commitment: 'Commitment',
    paidIn: 'Paid-in capital',
    distributed: 'Distributed',
    unfunded: 'Unfunded commitment',
    capitalAccount: 'Capital account at fair value',
    tvpi: 'Fund multiple TVPI',
    irr: 'Fund net IRR',
  } as Record<keyof PortalFigures, string>,
  /** "View {report} report". */
  reportLink: { before: 'View', after: 'report' },
  funds: [
    {
      name: 'FORWARD.one Fund I',
      currency: 'EUR',
      report: 'Q3 2026',
      holdings: [{ name: LP, figures: { commitment: '450,000', paidIn: '449,610', distributed: '(871,240)', unfunded: '390', capitalAccount: '152,310', tvpi: '2.28x', irr: '33.84%' } }],
    },
    {
      name: 'FORWARD.one Fund II',
      currency: 'EUR',
      report: 'Q3 2026',
      holdings: [{ name: LP, figures: { commitment: '800,000', paidIn: '663,420', distributed: '(27,350)', unfunded: '136,580', capitalAccount: '901,770', tvpi: '1.40x', irr: '15.92%' } }],
    },
    {
      name: 'FORWARD.one Co-Investment II Ferrolis',
      currency: 'EUR',
      report: 'H1 2026',
      holdings: [{ name: LP, figures: { commitment: '100,000', paidIn: '100,000', distributed: '–', unfunded: '–', capitalAccount: '92,415', tvpi: '0.92x', irr: '–' } }],
    },
    {
      name: 'FORWARD.one Fund III',
      currency: 'EUR',
      report: 'Q3 2026',
      holdings: [
        { name: 'FORWARD.one GP Investments B.V.', figures: { commitment: '6,250,000', paidIn: '1,003,750', distributed: '–', unfunded: '5,246,250', capitalAccount: '893,340', tvpi: '0.89x', irr: '(28.45%)' } },
        { name: LP, via: 'FORWARD.one GP Investments B.V.', figures: { commitment: '1,250,000', paidIn: '200,750', distributed: '–', unfunded: '1,049,250', capitalAccount: '178,670', tvpi: '0.89x', irr: '(28.45%)' } },
      ],
    },
    {
      name: 'FORWARD.one Co-Investment V Qubitra',
      currency: 'EUR',
      report: 'H1 2026',
      holdings: [{ name: LP, figures: { commitment: '100,000', paidIn: '48,920', distributed: '–', unfunded: '51,080', capitalAccount: '49,310', tvpi: '1.01x', irr: '0.38%' } }],
    },
    {
      name: 'FORWARD.one Co-Investment VI Lumenade',
      currency: 'EUR',
      holdings: [{ name: LP, figures: { commitment: '100,250', paidIn: '52,180', distributed: '–', unfunded: '48,070', capitalAccount: '–', tvpi: '–', irr: '–' } }],
    },
  ] as PortalFund[],
  total: {
    label: 'Total',
    figures: { commitment: '7,800,250', paidIn: '2,317,880', distributed: '(898,590)', unfunded: '5,482,370', capitalAccount: '2,089,145', tvpi: '', irr: '' } as PortalFigures,
  },
};

export type Article = {
  title: string;
  slug: string;
  /** Two lines of body copy under the title, introducing the article. */
  intro: string;
  /** Visual above the article (5:7, portrait). Path under public/, or a placeholder. */
  image: string;
  /** Instead of an image: a coded visual from src/components/visuals/. */
  visual?: 'robot-arm';
  /** Instead of an image: a video that plays with the scroll (paths under
   *  public/; ScrollVideo.astro). */
  /** `maxRate`: at most this many seconds of video per second of scrolling.
   *  `end`: where on the card's way through the screen (0–1) the film ends
   *  and holds its last frame. */
  video?: { src: string; poster: string; maxRate?: number; end?: number };
  /** Instead of an image: a photo that drifts with the scroll, with an
   * optional photo credit in its top-left corner. */
  scrollPhoto?: { src: string; credit?: { label: string; href: string } };
};

export const insights = {
  eyebrow: 'Insights',
  title: 'Insights from the front line.', // owner, 2026-11-23 (was 'Intelligence from the front line of European industrial tech.')
  /**
   * Default featured articles from the existing news collection. Slugs are
   * derived from the titles and must be matched to the CMS slugs when the
   * collection is migrated. Titles in sentence case. No category or date on
   * the cards (owner, 2026-10-19); instead a two-line intro, drafted by
   * Claude from the titles and the site's own copy (no new facts or
   * figures): replace it with each article's own standfirst when migrated.
   */
  articles: [
    {
      title: 'What the exit of Sensorfact taught us about early-stage investing',
      slug: 'what-the-exit-of-sensorfact-taught-us-about-early-stage-investing',
      intro: 'Building, backing and selling an industrial company: the lessons we take into every early-stage investment.',
      image: '',
      visual: 'robot-arm',
    },
    {
      title: 'Why Munich matters for Europe’s next generation of industrial tech',
      slug: 'why-munich-matters-for-europes-next-generation-of-industrial-tech',
      intro: 'Universities, industrial leaders and a growing founder scene: why we look closely at Munich.',
      image: '',
      // Munich skyline with the Alps (owner, 2026-11-19; photo by Julian
      // Ostarek on Unsplash), replacing the dithered flyover video tried on
      // 2026-11-18. It drifts with the scroll like the video, half as much.
      // The plain flyover of 2026-11-16 ('/visuals/munich-flyover-2.mp4' /
      // '.jpg', as `video`) is kept for switching back.
      scrollPhoto: {
        src: '/visuals/munich-skyline.jpg',
        credit: { label: 'Photo: Julian Ostarek', href: 'https://unsplash.com/@jlnstrk' },
      },
    },
    {
      // "Fund 3" in the title (owner, 2026-11-30; was "Fund III"). The slug
      // stays, so links and the CMS address keep working.
      title: 'Fund 3: doubling down on Europe’s industrial technology winners',
      slug: 'fund-iii-doubling-down-on-europes-industrial-technology-winners',
      intro: 'Why our third fund keeps the same discipline: invest early, then back the companies that deliver.',
      image: '',
      // The FUND / 3 pack turning once (owner, 2026-11-30; it replaced the
      // still of the pack the same day), played with the scroll as the
      // Munich flyover was (owner, 2026-11-30): the film's second half, back
      // turning to the front, then the front held, so the front shows from
      // the moment the card is in the middle of the screen (the full film
      // showed the back there, and cannot loop: the pack ends bigger than it
      // starts). Every frame a keyframe so it never jumps; no speed cap.
      video: { src: '/visuals/fund-3-pack.mp4', poster: '/visuals/fund-3-pack-poster.jpg', end: 0.5 },
    },
  ] as Article[],
  allLink: { label: 'All insights', href: '/insights' } as Cta,
};

export const closing = {
  title: 'Serious about performance? So are we.',
  // Owner, 2026-11-23 (was 'Contact investor relations' and 'Founders: pitch
  // us'): the same two buttons as the hero.
  // No link yet, as the hero's (A0047).
  primary: { label: 'Pitch us', href: '' } as Cta,
  secondary: { label: 'Invest with us', href: '/investors/contact' } as Cta,
};

/** footnotes[0] is ¹, footnotes[1] is ², ... */
export const footnotes = [
  '[PLACEHOLDER: benchmark source and date for top-5% ranking]',
];

export const disclaimer =
  '[PLACEHOLDER: past performance disclaimer, to be supplied by compliance]';

export const meta = {
  title: 'FORWARD.one | Serious about performance.',
  description:
    'Early-stage venture capital for Europe’s industrial technology. Funds I and II rank in the top 5% of European VC.',
};

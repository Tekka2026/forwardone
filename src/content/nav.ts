/**
 * Site structure, navigation, utility links and footer.
 * Everything the header and footer render comes from here.
 */

export type NavChild = {
  label: string;
  href: string;
  /** External links open in a new tab and get the ↗ marker. */
  external?: boolean;
};

export type NavSection = {
  label: string;
  href: string;
  children: NavChild[];
};

/**
 * Placeholder for the LP portal URL. Replace with the real login URL.
 * Listed in PLACEHOLDERS.md.
 */
export const LP_LOGIN_URL = 'https://example.com/LP_LOGIN_URL';

/** Jobs at FORWARD.one and in the portfolio (the current site's careers
 *  board, linked from its About page). */
export const CAREERS_URL = 'https://careers.forward.one/companies';

/** Primary menu, left → right. Children render as dropdown / accordion.
 *  Since 2026-12-01 (owner, A0049, after comparing forward.one, Index
 *  Ventures, Lux Capital, Highland Europe and Kleiner Perkins): five flat
 *  sections; children point to the groups on each section page (anchors),
 *  never to the section page itself. Was Strategy, Portfolio, Investors,
 *  Insights, About with sub-pages. */
export const primaryNav: NavSection[] = [
  {
    label: 'Portfolio',
    href: '/portfolio',
    children: [
      { label: 'Current companies', href: '/portfolio#current' },
      { label: 'Exits', href: '/portfolio#exits' },
    ],
  },
  {
    label: 'Team',
    href: '/team',
    children: [
      { label: 'Investment team', href: '/team#investment-team' },
      { label: 'Operations', href: '/team#operations' },
      { label: 'Venture partners', href: '/team#venture-partners' },
      { label: 'Careers', href: CAREERS_URL, external: true },
    ],
  },
  {
    label: 'Approach',
    href: '/approach',
    children: [{ label: 'The Playbook', href: '/approach/playbook' }],
  },
  {
    label: 'Insights',
    href: '/insights',
    children: [
      { label: 'Perspectives', href: '/insights#perspectives' },
      { label: 'Announcements', href: '/insights#announcements' },
      { label: 'Guides', href: '/insights#guides' },
      { label: 'Events', href: '/events' },
      { label: 'Media kit', href: '/media-kit' },
    ],
  },
  {
    label: 'Investors',
    href: '/investors',
    children: [
      { label: 'LP login', href: LP_LOGIN_URL, external: true },
      { label: 'Disclosures (SFDR)', href: '/disclosures' },
    ],
  },
];

/**
 * Greeting typed into the navigation bar (typewriter effect).
 * `first` shows while the menu is closed. Pressing the bar opens the menu:
 * the AI mark appears and `second` is typed, then the grey placeholder.
 */
export const navGreeting = {
  first: 'Welcome to FORWARD.one',
  second: 'How can we help you?',
  /**
   * Owner, 2026-11-25: when a visitor stays on the first section without
   * scrolling for `afterMs`, the bar comes in anyway with `line`; on their
   * first scroll "scroll to explore" is erased and the rest typed, so it
   * reads `explored` (which then stays the closed line, as `first` would).
   */
  hint: {
    afterMs: 6000,
    line: 'Welcome to FORWARD.one, scroll to explore',
    explored: 'Welcome to FORWARD.one, how can we help you?',
    /** Phones (≤560px): the long lines do not fit the bar. */
    lineShort: 'Welcome, scroll to explore',
    exploredShort: 'Welcome, how can we help you?',
  },
  /** Click-to-type prompt in the bar. No backend yet (see PLACEHOLDERS.md). */
  ask: {
    label: 'Ask FORWARD.one a question',
    /** Grey "Type your question" step after the question. Off for now. */
    placeholderEnabled: false,
    placeholder: 'Type your question',
    /** How long `second` stays before it erases into the placeholder. */
    placeholderAfterMs: 2000,
    /** Shown after submit until an assistant endpoint exists. */
    notConnected: 'Thanks. The assistant is not connected yet.',
    handler: '[PLACEHOLDER: assistant handler]',
  },
  /** Compact bar on the homepage once the founders strip has passed (owner,
   *  2026-11-04): the line asks "Are you a founder or investor?" with the
   *  two words underlined and clickable (owner, 2026-11-06; was "I am a"
   *  with a two-way switch). Choosing does not leave the page; it is
   *  remembered for the visit. A founder's bar turns light blue. */
  audience: {
    label: 'Are you a founder or investor?',
    /** The copy around the two clickable words. */
    question: { before: 'Are you a ', between: ' or ', after: '?' },
    founder: { label: 'founder', word: 'founder' },
    investor: { label: 'investor', word: 'investor' },
    /** After a choice the audience word in the greeting stays underlined;
     *  pressing it opens the nav panel with only these (owner, 2026-11-06):
     *  a label with the current choice, switch to the other, and reset. */
    choice: {
      title: 'Your choice: {audience}',
      switchTo: 'Switch to {other}',
      reset: 'Reset my choice',
    },
    /** After a choice the bar greets by time of day (the visitor's clock):
     *  "Good afternoon, founder!" (owner, 2026-11-04; was "…, how are
     *  you?"), then goes back to full width. Morning 05–12, afternoon
     *  12–18, evening after. */
    greeting: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      template: '{daytime}, {audience}!',
    },
  },
};

/** Utility links. LP login sits under Investors in the menu and the footer
 *  (2026-12-01; it was a button in the top strip, A0049). */
export const utilityNav = {
  lpLogin: { label: 'LP login', href: LP_LOGIN_URL, external: true },
};

export const footer = {
  /** Same sections and children as the primary menu. */
  columns: primaryNav,
  contact: {
    heading: 'Contact',
    /** The heading links to the contact page (2026-12-01). */
    href: '/contact',
    lines: [
      { label: 'Founders', value: 'Pitch us', href: '/pitch' },
      { label: 'General', value: 'info@forward.one', href: 'mailto:info@forward.one' },
      { label: 'Investor relations', value: 'ir@forward.one', href: 'mailto:ir@forward.one' },
      { label: 'Media', value: 'media@forward.one', href: 'mailto:media@forward.one' },
    ],
    address: ['Dorpsstraat 28', '1182 JD Amstelveen', 'the Netherlands'],
  },
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Cookies', href: '/cookies' },
    { label: 'Terms of use', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Disclosures', href: '/disclosures' },
  ],
  /** Centred above the partner logos. */
  partnersLabel: 'Member of:',
  /**
   * Partner logos, supplied as single-colour SVGs. `logo` names a file in
   * src/assets/partners/ (inlined, drawn in currentColor); `name` is the
   * accessible label.
   */
  partners: [
    { name: 'Invest Europe', logo: 'invest-europe' },
    { name: 'European Investment Fund', logo: 'eif' },
    { name: 'Funded by the European Union', logo: 'eu' },
  ],
  tagline: 'Performance-engineered venture capital.',
  company: 'FORWARD.one',
};

export const site = {
  name: 'FORWARD.one',
  description:
    'Early-stage venture capital for Europe’s industrial technology. Amsterdam.',
  skipLinkLabel: 'Skip to content',
};

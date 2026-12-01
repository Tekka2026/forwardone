/**
 * Stub pages: every route from the site structure other than the homepage
 * and the collection pages (companies, people, articles).
 * Each has a heading, a one-line intro and TODO content blocks; since
 * 2026-12-01 also what is already known (links to companies, people,
 * articles; contact details). No copy is invented here; the TODOs say what
 * the page needs.
 *
 * Structure since 2026-12-01 (owner, A0049): Portfolio, Team, Approach,
 * Insights, Investors in the menu; Pitch us, Contact, Events, Media kit and
 * the legal pages beside it. The earlier addresses redirect (redirects.mjs).
 */
import { companies } from './companies';
import { articles, articleTypes } from './articles';
import { team, teamGroups } from './team';
import { CAREERS_URL, LP_LOGIN_URL } from './nav';
import { isPlaceholder } from '../lib/href';

export type StubLink = { label: string; href: string; meta?: string; external?: boolean };
/** A list of links on a stub page; `id` becomes its anchor. */
export type StubGroup = { id?: string; heading: string; items: StubLink[] };

export type StubPage = {
  /** Route without base path, no trailing slash. */
  path: string;
  /** Section name shown as the eyebrow. */
  section: string;
  title: string;
  intro: string;
  todos: string[];
  groups?: StubGroup[];
};

const slugId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const companyGroup = (id: string, heading: string, status: 'current' | 'exit'): StubGroup => ({
  id,
  heading,
  items: companies
    .filter((c) => c.status === status)
    .map((c) => ({ label: c.name, href: `/portfolio/${c.slug}`, meta: [...c.sectors, c.country].join(' · ') })),
});

const people = team.filter((m) => m.group && !isPlaceholder(m.name));

export const stubPages: StubPage[] = [
  // Portfolio
  {
    path: '/portfolio',
    section: 'Portfolio',
    title: 'Portfolio',
    intro: 'Every company FORWARD.one has backed, current and exited.',
    todos: ['Filters: status, sector, country and fund', 'Logos and imagery per company'],
    groups: [companyGroup('current', 'Current companies', 'current'), companyGroup('exits', 'Exits', 'exit')],
  },

  // Team
  {
    path: '/team',
    section: 'Team',
    title: 'Team',
    intro: 'The investment team, operations and venture partners of FORWARD.one.',
    todos: ['Portrait grid (portraits supplied for four partners so far)', 'Filter by team'],
    groups: [
      ...teamGroups.map((g) => ({
        id: slugId(g),
        heading: g,
        items: people.filter((m) => m.group === g).map((m) => ({ label: m.name, href: `/team/${m.slug}`, meta: m.role })),
      })),
      { id: 'careers', heading: 'Careers', items: [{ label: 'Jobs at FORWARD.one and in the portfolio', href: CAREERS_URL, external: true }] },
    ],
  },

  // Approach (was Strategy and About)
  {
    path: '/approach',
    section: 'Approach',
    title: 'Approach',
    intro: 'What FORWARD.one stands for and how it invests.',
    todos: [
      'Manifesto (current site, About: “The performance-engineered VC”)',
      'Invest early',
      'Follow on deliberately',
      'Industrial tech only',
      'How we help: link to The Playbook',
    ],
    groups: [{ heading: 'Read on', items: [{ label: 'The Playbook', href: '/approach/playbook' }, { label: 'Team', href: '/team' }, { label: 'Portfolio', href: '/portfolio' }] }],
  },
  {
    path: '/approach/playbook',
    section: 'Approach',
    title: 'The Playbook',
    intro: 'How we help portfolio companies win paying customers.',
    todos: ['Playbook method: first customers, pricing, repeatable sales, the right help at the right time', 'Follow-on decision criteria', 'Examples from the portfolio'],
    groups: [
      {
        id: 'guides',
        heading: 'Guides',
        items: articles.filter((a) => a.type === 'guide').map((a) => ({ label: a.title, href: `/insights/${a.slug}`, meta: a.date })),
      },
    ],
  },

  // Insights
  {
    path: '/insights',
    section: 'Insights',
    title: 'Insights',
    intro: 'Perspectives, announcements and guides from FORWARD.one and the portfolio.',
    todos: ['Filter by type and company', 'Images for the imported articles'],
    groups: articleTypes.map((t) => ({
      id: slugId(t.label),
      heading: t.label,
      items: articles.filter((a) => a.type === t.key).map((a) => ({ label: a.title, href: `/insights/${a.slug}`, meta: a.date })),
    })),
  },
  {
    path: '/events',
    section: 'Insights',
    title: 'Events',
    intro: 'Where to meet FORWARD.one.',
    todos: ['Upcoming events'],
    groups: [{ heading: '2026', items: [{ label: 'The Pitch at Slush 2026', href: '/the-pitch', meta: 'Helsinki, 18 November 2026' }] }],
  },
  {
    path: '/media-kit',
    section: 'Insights',
    title: 'Media kit',
    intro: 'Logos, boilerplate and press contact.',
    todos: ['Migrate content from the current /media-kit', 'Downloadable assets'],
    groups: [{ heading: 'Press', items: [{ label: 'media@forward.one', href: 'mailto:media@forward.one' }] }],
  },

  // Investors
  {
    path: '/investors',
    section: 'Investors',
    title: 'Investors',
    intro: 'Funds and track record, Fund III and investor relations.',
    todos: [
      'Fund table: vintage, size, status',
      'Performance figures with benchmark source',
      'Fund III terms, status and anchor investors',
      'Past performance disclaimer',
    ],
    groups: [
      {
        id: 'contact',
        heading: 'For investors',
        items: [
          { label: 'LP login', href: LP_LOGIN_URL, external: true },
          { label: 'Disclosures (SFDR)', href: '/disclosures' },
          { label: 'Investor relations: ir@forward.one', href: 'mailto:ir@forward.one' },
        ],
      },
    ],
  },

  // Beside the menu (footer)
  {
    path: '/pitch',
    section: 'Founders',
    title: 'Pitch us',
    intro: 'Where founders send their pitch to FORWARD.one.',
    todos: ['Pitch form or address (A0047)', 'What to include', 'When founders hear back'],
  },
  {
    path: '/contact',
    section: 'Contact',
    title: 'Contact',
    intro: 'How to reach FORWARD.one.',
    todos: ['Map'],
    groups: [
      {
        heading: 'Email',
        items: [
          { label: 'info@forward.one', href: 'mailto:info@forward.one', meta: 'General' },
          { label: 'ir@forward.one', href: 'mailto:ir@forward.one', meta: 'Investor relations' },
          { label: 'media@forward.one', href: 'mailto:media@forward.one', meta: 'Media' },
        ],
      },
      { heading: 'Founders', items: [{ label: 'Pitch us', href: '/pitch' }] },
      { heading: 'Careers', items: [{ label: 'Jobs at FORWARD.one and in the portfolio', href: CAREERS_URL, external: true }] },
      {
        heading: 'Office',
        items: [{ label: 'Dorpsstraat 28, 1182 JD Amstelveen, the Netherlands', href: 'https://maps.app.goo.gl/rPAc1MB6aWMW3m9A9', external: true }],
      },
    ],
  },

  // Return page after signing with DocuSign (the current site's
  // /docusign-completed, its text as there); not linked.
  {
    path: '/docusign-completed',
    section: 'Utility',
    title: 'You have finished signing!',
    intro: 'Once everyone has signed, you will receive a copy by email.',
    todos: [],
  },

  // Legal (footer)
  {
    path: '/privacy',
    section: 'Legal',
    title: 'Privacy',
    intro: 'How FORWARD.one handles personal data.',
    todos: ['Privacy policy (migrate from the current /privacy-policy)'],
  },
  {
    path: '/cookies',
    section: 'Legal',
    title: 'Cookies',
    intro: 'Which cookies this website uses and why.',
    todos: ['Cookie policy (the current site covers cookies inside its privacy statement)'],
  },
  {
    path: '/terms',
    section: 'Legal',
    title: 'Terms of use',
    intro: 'The terms for using this website.',
    todos: ['Terms of use (to be supplied by compliance)'],
  },
  {
    path: '/disclaimer',
    section: 'Legal',
    title: 'Disclaimer',
    intro: 'Definitions and the disclaimer that apply to this website.',
    todos: ['Definitions & disclaimer (migrate from the current /disclaimer)'],
  },
  {
    path: '/disclosures',
    section: 'Legal',
    title: 'Disclosures',
    intro: 'Sustainability-related disclosures under the EU Sustainable Finance Disclosure Regulation (SFDR).',
    todos: ['SFDR disclosures for the fund manager and Funds I, II and III (migrate from the current /sfdr)', 'Policy documents'],
  },
];

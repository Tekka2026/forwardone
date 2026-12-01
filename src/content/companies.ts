/**
 * Portfolio companies (owner, 2026-12-01, A0049): every company on the
 * current site's /portfolio (32), one page each at /portfolio/:slug.
 *
 * Name, one-liner, country, tech tags and exits come from the current
 * site's /portfolio list; founding year, tech, entry point, headquarters,
 * website and the three texts (The Challenge, FORWARD.one involvement,
 * Results) from its company pages, imported into `archive/companies.json`
 * with `scripts/import-forward-one.py`. The homepage case studies
 * (`caseStudies` in home.ts) add their outcome line.
 *
 * `oldSlug` is the address on the current site (/portfolio-companies/:slug)
 * where it differs from `slug`; those redirect here. Companies without an
 * old page have none.
 */
import archive from './archive/companies.json';
import { allCaseStudies } from './home';
import type { Block } from './articles';

export type CompanyStatus = 'current' | 'exit';

export type Company = {
  slug: string;
  name: string;
  /** One line under the name. */
  line: string;
  status: CompanyStatus;
  /** Tech tags as on the current site's portfolio filter. */
  sectors: string[];
  country: string;
  /** Founded, Tech, Forward.one entry point, Headquarters (current site). */
  facts: { label: string; value: string }[];
  website: string;
  sections: { heading: string; body: Block[] }[];
  /** Homepage case study outcome, where there is one. */
  outcome: string;
  /** Address on the current site, when it differs or exists. */
  oldSlug?: string;
};

type Archived = { slug: string; facts: { label: string; value: string }[]; website: string; sections: { heading: string; body: Block[] }[] };
const archived = archive as Archived[];

/** name, slug, line, status, sectors, country, old slug ('' = no old page). */
const LIST: [string, string, string, CompanyStatus, string[], string, string][] = [
  ['Optics11', 'optics11', 'From lab optics to Europe’s unseen early-warning system.', 'current', ['Energy Tech', 'Dual-use'], 'The Netherlands', 'optics11'],
  ['Qualinx', 'qualinx', 'Redefining radio with software-defined silicon.', 'current', ['Future of Compute', 'Dual-use'], 'The Netherlands', 'qualinx'],
  ['QuantWare', 'quantware', 'From prototype to quantum processor powerhouse.', 'current', ['Future of Compute'], 'The Netherlands', 'quantware'],
  ['ROCSYS', 'rocsys', 'Automating the last step in electric mobility.', 'current', ['Robotics', 'Dual-use'], 'The Netherlands', 'rocsys'],
  ['AlixLabs', 'alixlabs', 'From lab breakthrough to next-gen fab process.', 'current', ['Future of Compute'], 'Sweden', 'alixlabs'],
  ['driveblocks', 'driveblocks', 'Making off-road autonomy reliable.', 'current', ['Dual-use'], 'Germany', 'driveblocks'],
  ['Edmund', 'edmund', 'From machine data to real-time decisions on the shop floor.', 'current', ['Industrial Tech'], 'Czech Republic', 'edmund'],
  ['Sapient Perception', 'sapient-perception', 'From compressed vision to real-time intelligence.', 'current', ['Dual-use'], 'Denmark', 'sapient-perception'],
  ['Stealth', 'stealth', 'Working on defining the next era of fusion energy.', 'current', ['Energy Tech'], 'Germany', 'https-www-forward-one-portfolio'],
  ['Lute', 'lute', 'Building touch-powered physical intelligence for the real world.', 'current', ['Robotics'], 'Poland', 'lute'],
  ['TUSK IC', 'tusk-ic', 'Making satellite broadband affordable, one chip at a time.', 'current', ['Future of Compute'], 'Belgium', 'tusk-ic'],
  ['QuiX Quantum', 'quix-quantum', 'From prototype to photonic quantum leader.', 'current', ['Future of Compute'], 'The Netherlands', 'quix-quantum'],
  ['Optics11 Life', 'optics11-life', 'From fiber optics to forces that shape biology.', 'current', ['Industrial Tech'], 'The Netherlands', 'optics11-life'],
  ['Helin', 'helin', 'Turning industrial assets into real-time intelligence.', 'current', ['Industrial Tech'], 'The Netherlands', 'helin'],
  ['Voltfang', 'voltfang', 'From used EV batteries to grid-scale infrastructure.', 'current', ['Energy Tech'], 'Germany', 'voltfang'],
  ['Villari', 'villari', 'Making structural failure predictable, and preventable.', 'current', ['Industrial Tech'], 'The Netherlands', 'villari'],
  ['ExRobotics', 'exrobotics', 'From hazardous inspections to autonomous industrial standard.', 'current', ['Robotics', 'Dual-use'], 'The Netherlands', 'exr-obotics'],
  ['Addoptics', 'addoptics', 'Industrializing prescription optics for smart eyewear.', 'current', ['Industrial Tech'], 'The Netherlands', 'addoptics'],
  ['DAB.bio', 'dab', 'Making fermentation industrially competitive.', 'current', ['Industrial Tech'], 'The Netherlands', 'dab'],
  ['Fibersail', 'fibersail', 'Monitoring and control of wind turbine blades.', 'current', ['Energy Tech'], 'The Netherlands', 'fibersail'],
  ['Fizyr', 'fizyr', 'Teaching robots to see, understand, and perform.', 'current', ['Robotics'], 'The Netherlands', 'fizyr'],
  ['Keiron', 'keiron', 'Print electronics on a wide variety of surfaces.', 'current', ['Future of Compute', 'Dual-use'], 'The Netherlands', 'keiron'],
  ['Photosynthetic', 'photosynthetic', 'Nano 3D printing lithography with print speeds up to 6 mm³ per minute.', 'current', ['Future of Compute'], 'The Netherlands', ''],
  ['SenseGlove', 'senseglove', 'Feel the shape and density of virtual objects.', 'current', ['Robotics'], 'The Netherlands', 'senseglove'],
  ['Ore Energy', 'ore-energy', 'Powering the grid when the wind doesn’t blow.', 'current', ['Energy Tech'], 'The Netherlands', 'ore-energy'],
  ['LioniX International', 'lionix-international', 'Photonic integrated circuits and custom micro electromechanical systems (MEMS).', 'current', ['Future of Compute'], 'The Netherlands', ''],
  ['Collo', 'collo', 'Continuous, real-time measurement through liquid analyzer sensors.', 'current', ['Industrial Tech'], 'Finland', ''],
  ['Mayht', 'mayht', 'Revolutionary loudspeaker technology. Sold to Sonos (NASDAQ: SONO).', 'exit', ['Industrial Tech'], 'The Netherlands', ''],
  ['Sensorfact', 'sensorfact', 'Energy monitoring that helps small and medium-sized enterprises cut their energy use. Sold to ABB.', 'exit', ['Industrial Tech'], 'The Netherlands', ''],
  ['Axign', 'axign', 'A fabless semiconductor company delivering analogue/mixed-signal technology and ICs for audio amplifier systems. Sold to Monolithic Power Systems (MPS).', 'exit', ['Future of Compute', 'Dual-use'], 'The Netherlands', ''],
  ['Nuventura', 'nuventura', 'Eliminating SF₆ from the electricity grid.', 'exit', ['Energy Tech'], 'Germany', 'nuventura'],
  ['Aito', 'aito', 'Leading technology in haptic interfaces (mouse, trackpad, keyboard).', 'exit', ['Future of Compute'], 'The Netherlands', ''],
];

export const companies: Company[] = LIST.map(([name, slug, line, status, sectors, country, oldSlug]) => {
  const a = oldSlug ? archived.find((x) => x.slug === oldSlug) : undefined;
  const cs = allCaseStudies.find((c) => c.slug === slug);
  return {
    slug,
    name,
    line,
    status,
    sectors,
    country,
    facts: a?.facts ?? [],
    website: a?.website ?? '',
    sections: a?.sections ?? [],
    outcome: cs?.outcome ?? '',
    oldSlug: oldSlug || undefined,
  };
});

export const companyBySlug = (slug: string) => companies.find((c) => c.slug === slug);

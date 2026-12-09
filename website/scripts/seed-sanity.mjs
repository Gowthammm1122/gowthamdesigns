import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@sanity/client';

function loadEnvFiles() {
  const cwd = process.cwd();
  // Load .env first, then let .env.local override if present
  for (const fileName of ['.env', '.env.local']) {
    const envPath = path.resolve(cwd, fileName);
    if (!fs.existsSync(envPath)) continue;

    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIndex = trimmed.indexOf('=');
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      let val = trimmed.slice(eqIndex + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!process.env[key] || fileName === '.env.local') {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFiles();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in .env or .env.local',
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-12-01',
  token,
  useCdn: false,
});

const SEED_WORKS = [
  {
    _id: 'work-annamalai-ias-academy',
    _type: 'work',
    index: '01',
    order: 1,
    featuredOnHome: true,
    homeOrder: 1,
    title: 'Dr. P. Annamalai IAS Academy',
    slug: { _type: 'slug', current: 'annamalai-ias-academy' },
    client: 'Dr. P. Annamalai IAS Academy',
    year: '2025',
    category: 'Education',
    role: 'Lead Design & Full-Stack Development',
    timeline: '6 weeks',
    summary:
      'A high-trust admissions platform, structured curriculum hub, and mobile app launch experience built for civil service aspirants.',
    galleryText:
      'Admissions portal, course architecture, and <b>app launch experience</b>.',
    coverImageUrl:
      'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
    alt: 'Dr. P. Annamalai IAS Academy web platform preview',
    linkLabel: 'View case study',
    liveUrl: 'https://www.drpannamalaiiasacademy.com/',
    videoUrl: '',
    gallery: [
      {
        _key: 'shot-1',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
        alt: 'Dr. P. Annamalai IAS Academy desktop view',
        layout: 'full',
      },
      {
        _key: 'shot-2',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
        alt: 'Dr. P. Annamalai IAS Academy course overview',
        layout: 'half',
      },
      {
        _key: 'shot-3',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
        alt: 'Dr. P. Annamalai IAS Academy app showcase',
        layout: 'half',
      },
    ],
    deliverables: [
      'Brand Direction & UI System',
      'Course & Batch Architecture',
      'Next.js App Router Build',
      'Mobile App Launch Landing',
    ],
    metrics: [
      { _key: 'm1', value: '2.4x', label: 'Inquiry conversion lift' },
      { _key: 'm2', value: '98', label: 'Lighthouse performance' },
      { _key: 'm3', value: '< 1.1s', label: 'Mobile first contentful paint' },
    ],
    challenge:
      'Prospective students and parents struggled to compare batches, fee schedules, and syllabus milestones across scattered PDFs and social posts.',
    approach:
      'Designed an editorial course architecture with scannable batch timelines, transparent scholarship pathways, and a dedicated app launch flow tuned for mobile bandwidth.',
    highlights: [
      {
        _key: 'h1',
        heading: 'Structured Course Discovery',
        detail:
          'Replaced dense multi-page PDFs with interactive batch comparisons, faculty credentials, and instant callback routing.',
      },
      {
        _key: 'h2',
        heading: 'Mobile-First Speed',
        detail:
          'Optimized typography, asset loading, and form ergonomics for students browsing primarily on mid-range Android devices.',
      },
    ],
  },
  {
    _id: 'work-multivista-global',
    _type: 'work',
    index: '02',
    order: 2,
    featuredOnHome: true,
    homeOrder: 2,
    title: 'Multivista Global',
    slug: { _type: 'slug', current: 'multivista-global' },
    client: 'Multivista Global Limited',
    year: '2025',
    category: 'Enterprise',
    role: 'Design Direction & Front-End Architecture',
    timeline: '8 weeks',
    summary:
      'Unified digital presence connecting industrial distribution, smart manufacturing, and print divisions under one coherent system.',
    galleryText:
      'Unified digital architecture across distribution, <b>smart and print manufacturing</b>.',
    coverImageUrl:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
    alt: 'Multivista Global corporate web platform preview',
    linkLabel: 'View case study',
    liveUrl: '',
    videoUrl: '',
    gallery: [
      {
        _key: 'shot-1',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
        alt: 'Multivista Global overview screen',
        layout: 'full',
      },
      {
        _key: 'shot-2',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
        alt: 'Multivista Global manufacturing division',
        layout: 'half',
      },
      {
        _key: 'shot-3',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
        alt: 'Multivista Global distribution network',
        layout: 'half',
      },
    ],
    deliverables: [
      'Multi-Division Information Architecture',
      'Editorial Design System',
      'Interactive Capability Explorer',
      'Performance & SEO Overhaul',
    ],
    metrics: [
      { _key: 'm1', value: '4', label: 'Business divisions unified' },
      { _key: 'm2', value: '+64%', label: 'Organic RFP submissions' },
      { _key: 'm3', value: '100', label: 'Accessibility audit score' },
    ],
    challenge:
      'Multiple business verticals operated with disconnected messaging and dated templates that obscured the scale of the group.',
    approach:
      'Created a modular typographic grid and unified division switcher allowing enterprise buyers to explore capabilities, certifications, and regional reach seamlessly.',
    highlights: [
      {
        _key: 'h1',
        heading: 'One Cohesive System',
        detail:
          'Shared layout rules, typography tokens, and section patterns allow every division to feel distinct yet unmistakably connected.',
      },
      {
        _key: 'h2',
        heading: 'Buyer-Focused Navigation',
        detail:
          'Procurement teams can move from high-level group overview to technical specs in two clicks.',
      },
    ],
  },
  {
    _id: 'work-carbonmax',
    _type: 'work',
    index: '03',
    order: 3,
    featuredOnHome: true,
    homeOrder: 3,
    title: 'CarbonMax',
    slug: { _type: 'slug', current: 'carbonmax' },
    client: 'CarbonMax Engineering',
    year: '2024',
    category: 'Industrial',
    role: 'UI Design & Interactive Front-End',
    timeline: '5 weeks',
    summary:
      'Responsive product showcase paired with an interactive specification and configurator flow for high-performance components.',
    galleryText:
      'Responsive product showcase with an <b>interactive configurator flow</b>.',
    coverImageUrl:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
    alt: 'CarbonMax industrial web design preview',
    linkLabel: 'View project',
    liveUrl: '',
    videoUrl: '',
    gallery: [
      {
        _key: 'shot-1',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
        alt: 'CarbonMax hero and configurator view',
        layout: 'full',
      },
      {
        _key: 'shot-2',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
        alt: 'CarbonMax product specification grid',
        layout: 'half',
      },
      {
        _key: 'shot-3',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
        alt: 'CarbonMax technical inquiry screen',
        layout: 'half',
      },
    ],
    deliverables: [
      'Interactive Configurator UI',
      'Product Spec Templates',
      'GSAP Scroll Choreography',
      'Responsive Component Library',
    ],
    metrics: [
      { _key: 'm1', value: '3.1x', label: 'Faster quote requests' },
      { _key: 'm2', value: '12+', label: 'Configurable product lines' },
      { _key: 'm3', value: '0', label: 'Layout shift (CLS)' },
    ],
    challenge:
      'Engineers needed a fast way to inspect tolerances, compare variants, and request custom specs without waiting on manual spec-sheet emails.',
    approach:
      'Built an interactive configuration flow and crisp visual hierarchy that pairs technical precision with smooth, hardware-accelerated motion.',
    highlights: [
      {
        _key: 'h1',
        heading: 'Zero-Friction Spec Selection',
        detail:
          'Live state updates translate technical parameters directly into an actionable quote summary.',
      },
      {
        _key: 'h2',
        heading: 'Tactile Motion Language',
        detail:
          'Subtle scroll reveals and state transitions reinforce precision engineering without slowing down inspection.',
      },
    ],
  },
  {
    _id: 'work-nowpurchase',
    _type: 'work',
    index: '04',
    order: 4,
    featuredOnHome: true,
    homeOrder: 4,
    title: 'NowPurchase',
    slug: { _type: 'slug', current: 'nowpurchase' },
    client: 'NowPurchase',
    year: '2024',
    category: 'Industrial',
    role: 'Landing Experience & Conversion Design',
    timeline: '4 weeks',
    summary:
      'High-conversion B2B procurement landing experience built to explain complex foundry workflows with immediate visual clarity.',
    galleryText:
      'High-conversion industrial landing experience built for <b>clarity and speed</b>.',
    coverImageUrl:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
    alt: 'NowPurchase web architecture preview',
    linkLabel: 'View project',
    liveUrl: '',
    videoUrl: '',
    gallery: [
      {
        _key: 'shot-1',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
        alt: 'NowPurchase landing page showcase',
        layout: 'full',
      },
      {
        _key: 'shot-2',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
        alt: 'NowPurchase workflow breakdown',
        layout: 'half',
      },
      {
        _key: 'shot-3',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
        alt: 'NowPurchase conversion section',
        layout: 'half',
      },
    ],
    deliverables: [
      'Conversion Copy & Wireframes',
      'Custom Visual System',
      'Interactive Workflow Sections',
      'Fast Static Deployment',
    ],
    metrics: [
      { _key: 'm1', value: '+48%', label: 'Demo booking rate' },
      { _key: 'm2', value: '0.8s', label: 'Time to interactive' },
      { _key: 'm3', value: '4 wks', label: 'Concept to production' },
    ],
    challenge:
      'Metal manufacturing decision-makers had little patience for vague SaaS buzzwords and needed immediate proof of operational ROI.',
    approach:
      'Paired plain-spoken value propositions with step-by-step workflow storytelling and streamlined demo booking paths.',
    highlights: [
      {
        _key: 'h1',
        heading: 'Clarity Over Clutter',
        detail:
          'Focused typography and structured data blocks turn complex supply-chain tooling into an intuitive story.',
      },
      {
        _key: 'h2',
        heading: 'Conversion-Ready Flow',
        detail:
          'Every section guides visitors naturally toward a single low-friction demo request.',
      },
    ],
  },
  {
    _id: 'work-yaazh-homes',
    _type: 'work',
    index: '05',
    order: 5,
    featuredOnHome: true,
    homeOrder: 5,
    title: 'Yaazh Homes',
    slug: { _type: 'slug', current: 'yaazh-homes' },
    client: 'Yaazh Homes',
    year: '2024',
    category: 'Real Estate',
    role: 'Visual Direction & Web Development',
    timeline: '5 weeks',
    summary:
      'Editorial property showcase crafted around spatial storytelling, natural light, and serene neighborhood exploration.',
    galleryText:
      'Editorial property showcase crafted around <b>spatial storytelling</b>.',
    coverImageUrl:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
    alt: 'Yaazh Homes real estate website preview',
    linkLabel: 'View project',
    liveUrl: '',
    videoUrl: '',
    gallery: [
      {
        _key: 'shot-1',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
        alt: 'Yaazh Homes flagship showcase',
        layout: 'full',
      },
      {
        _key: 'shot-2',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
        alt: 'Yaazh Homes spatial layout view',
        layout: 'half',
      },
      {
        _key: 'shot-3',
        _type: 'galleryShot',
        imageUrl:
          'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
        alt: 'Yaazh Homes floorplan and inquiry flow',
        layout: 'half',
      },
    ],
    deliverables: [
      'Brand & Editorial Art Direction',
      'Property Storytelling Pages',
      'Site-Visit Scheduling Flow',
      'Responsive Image Pipeline',
    ],
    metrics: [
      { _key: 'm1', value: '4m 10s', label: 'Avg. session duration' },
      { _key: 'm2', value: '+72%', label: 'Private tour bookings' },
      { _key: 'm3', value: '99', label: 'Core Web Vitals score' },
    ],
    challenge:
      'Generic real estate portals flatten architectural character into cluttered thumbnail grids and aggressive popups.',
    approach:
      'Crafted an unhurried editorial rhythm using generous whitespace, Geist Serif headings, and curated floor-plan & site-visit flows.',
    highlights: [
      {
        _key: 'h1',
        heading: 'Architectural Pacing',
        detail:
          'Asymmetric image framing and deliberate reveal timing evoke the calm of walking through a finished residence.',
      },
      {
        _key: 'h2',
        heading: 'Effortless Site Visits',
        detail:
          'Prospective buyers can inspect specifications and schedule private walkthroughs directly from any listing.',
      },
    ],
  },
];

async function run() {
  const tx = client.transaction();
  for (const doc of SEED_WORKS) {
    tx.createIfNotExists(doc);
  }
  await tx.commit();
  console.log(
    `Seeded ${SEED_WORKS.length} works into Sanity (${projectId}/${dataset}).`,
  );
}

run().catch((err) => {
  console.error('Sanity seed failed:', err);
  process.exit(1);
});

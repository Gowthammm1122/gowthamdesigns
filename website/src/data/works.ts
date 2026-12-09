export interface WorkMetric {
  value: string;
  label: string;
}

export interface WorkGalleryShot {
  src: string;
  alt?: string;
  layout?: 'full' | 'half';
}

export interface WorkItem {
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category:
    | 'Education'
    | 'Enterprise'
    | 'Industrial'
    | 'Real Estate'
    | (string & {});
  role: string;
  timeline: string;
  summary: string;
  galleryText: string;
  featuredOnHome?: boolean;
  homeImage?: string;
  homeAlt?: string;
  image: string;
  alt: string;
  linkLabel: string;
  videoUrl?: string;
  liveUrl?: string;
  gallery?: WorkGalleryShot[];
  challenge: string;
  approach: string;
  deliverables: string[];
  metrics: WorkMetric[];
  highlights: {
    heading: string;
    detail: string;
  }[];
}

export interface GalleryPhoto {
  title: string;
  text: string;
  image: string;
  alt: string;
  href: string;
  linkLabel: string;
}

export const SITE_NAV_LINKS = [
  { label: 'Works', href: '/works' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/#process' },
  { label: 'Approach', href: '/#manifesto' },
];

export const WORKS: WorkItem[] = [
  {
    slug: 'annamalai-ias-academy',
    index: '01',
    title: 'Dr. P. Annamalai IAS Academy',
    client: 'Dr. P. Annamalai IAS Academy',
    year: '2025',
    category: 'Education',
    role: 'Lead Design & Full-Stack Development',
    timeline: '6 weeks',
    summary:
      'A high-trust admissions platform, structured curriculum hub, and mobile app launch experience built for civil service aspirants.',
    galleryText:
      'Admissions portal, course architecture, and <b>app launch experience</b>.',
    image:
      'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
    alt: 'Dr. P. Annamalai IAS Academy web platform preview',
    linkLabel: 'View case study',
    videoUrl: '',
    liveUrl: 'https://www.drpannamalaiiasacademy.com/',
    gallery: [
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
        alt: 'Dr. P. Annamalai IAS Academy desktop view',
        layout: 'full',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
        alt: 'Dr. P. Annamalai IAS Academy course overview',
        layout: 'half',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
        alt: 'Dr. P. Annamalai IAS Academy app showcase',
        layout: 'half',
      },
    ],
    challenge:
      'Prospective students and parents struggled to compare batches, fee schedules, and syllabus milestones across scattered PDFs and social posts.',
    approach:
      'Designed an editorial course architecture with scannable batch timelines, transparent scholarship pathways, and a dedicated app launch flow tuned for mobile bandwidth.',
    deliverables: [
      'Brand Direction & UI System',
      'Course & Batch Architecture',
      'Next.js App Router Build',
      'Mobile App Launch Landing',
    ],
    metrics: [
      { value: '2.4x', label: 'Inquiry conversion lift' },
      { value: '98', label: 'Lighthouse performance' },
      { value: '< 1.1s', label: 'Mobile first contentful paint' },
    ],
    highlights: [
      {
        heading: 'Structured Course Discovery',
        detail:
          'Replaced dense multi-page PDFs with interactive batch comparisons, faculty credentials, and instant callback routing.',
      },
      {
        heading: 'Mobile-First Speed',
        detail:
          'Optimized typography, asset loading, and form ergonomics for students browsing primarily on mid-range Android devices.',
      },
    ],
  },
  {
    slug: 'multivista-global',
    index: '02',
    title: 'Multivista Global',
    client: 'Multivista Global Limited',
    year: '2025',
    category: 'Enterprise',
    role: 'Design Direction & Front-End Architecture',
    timeline: '8 weeks',
    summary:
      'Unified digital presence connecting industrial distribution, smart manufacturing, and print divisions under one coherent system.',
    galleryText:
      'Unified digital architecture across distribution, <b>smart and print manufacturing</b>.',
    image:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
    alt: 'Multivista Global corporate web platform preview',
    linkLabel: 'View case study',
    videoUrl: '',
    liveUrl: '',
    gallery: [
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
        alt: 'Multivista Global overview screen',
        layout: 'full',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
        alt: 'Multivista Global manufacturing division',
        layout: 'half',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
        alt: 'Multivista Global distribution network',
        layout: 'half',
      },
    ],
    challenge:
      'Multiple business verticals operated with disconnected messaging and dated templates that obscured the scale of the group.',
    approach:
      'Created a modular typographic grid and unified division switcher allowing enterprise buyers to explore capabilities, certifications, and regional reach seamlessly.',
    deliverables: [
      'Multi-Division Information Architecture',
      'Editorial Design System',
      'Interactive Capability Explorer',
      'Performance & SEO Overhaul',
    ],
    metrics: [
      { value: '4', label: 'Business divisions unified' },
      { value: '+64%', label: 'Organic RFP submissions' },
      { value: '100', label: 'Accessibility audit score' },
    ],
    highlights: [
      {
        heading: 'One Cohesive System',
        detail:
          'Shared layout rules, typography tokens, and section patterns allow every division to feel distinct yet unmistakably connected.',
      },
      {
        heading: 'Buyer-Focused Navigation',
        detail:
          'Procurement teams can move from high-level group overview to technical specs in two clicks.',
      },
    ],
  },
  {
    slug: 'carbonmax',
    index: '03',
    title: 'CarbonMax',
    client: 'CarbonMax Engineering',
    year: '2024',
    category: 'Industrial',
    role: 'UI Design & Interactive Front-End',
    timeline: '5 weeks',
    summary:
      'Responsive product showcase paired with an interactive specification and configurator flow for high-performance components.',
    galleryText:
      'Responsive product showcase with an <b>interactive configurator flow</b>.',
    image:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
    alt: 'CarbonMax industrial web design preview',
    linkLabel: 'View project',
    videoUrl: '',
    liveUrl: '',
    gallery: [
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
        alt: 'CarbonMax hero and configurator view',
        layout: 'full',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
        alt: 'CarbonMax product specification grid',
        layout: 'half',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
        alt: 'CarbonMax technical inquiry screen',
        layout: 'half',
      },
    ],
    challenge:
      'Engineers needed a fast way to inspect tolerances, compare variants, and request custom specs without waiting on manual spec-sheet emails.',
    approach:
      'Built an interactive configuration flow and crisp visual hierarchy that pairs technical precision with smooth, hardware-accelerated motion.',
    deliverables: [
      'Interactive Configurator UI',
      'Product Spec Templates',
      'GSAP Scroll Choreography',
      'Responsive Component Library',
    ],
    metrics: [
      { value: '3.1x', label: 'Faster quote requests' },
      { value: '12+', label: 'Configurable product lines' },
      { value: '0', label: 'Layout shift (CLS)' },
    ],
    highlights: [
      {
        heading: 'Zero-Friction Spec Selection',
        detail:
          'Live state updates translate technical parameters directly into an actionable quote summary.',
      },
      {
        heading: 'Tactile Motion Language',
        detail:
          'Subtle scroll reveals and state transitions reinforce precision engineering without slowing down inspection.',
      },
    ],
  },
  {
    slug: 'nowpurchase',
    index: '04',
    title: 'NowPurchase',
    client: 'NowPurchase',
    year: '2024',
    category: 'Industrial',
    role: 'Landing Experience & Conversion Design',
    timeline: '4 weeks',
    summary:
      'High-conversion B2B procurement landing experience built to explain complex foundry workflows with immediate visual clarity.',
    galleryText:
      'High-conversion industrial landing experience built for <b>clarity and speed</b>.',
    image:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
    alt: 'NowPurchase web architecture preview',
    linkLabel: 'View project',
    videoUrl: '',
    liveUrl: '',
    gallery: [
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=1400&format=auto',
        alt: 'NowPurchase landing page showcase',
        layout: 'full',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
        alt: 'NowPurchase workflow breakdown',
        layout: 'half',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=1400&format=auto',
        alt: 'NowPurchase conversion section',
        layout: 'half',
      },
    ],
    challenge:
      'Metal manufacturing decision-makers had little patience for vague SaaS buzzwords and needed immediate proof of operational ROI.',
    approach:
      'Paired plain-spoken value propositions with step-by-step workflow storytelling and streamlined demo booking paths.',
    deliverables: [
      'Conversion Copy & Wireframes',
      'Custom Visual System',
      'Interactive Workflow Sections',
      'Fast Static Deployment',
    ],
    metrics: [
      { value: '+48%', label: 'Demo booking rate' },
      { value: '0.8s', label: 'Time to interactive' },
      { value: '4 wks', label: 'Concept to production' },
    ],
    highlights: [
      {
        heading: 'Clarity Over Clutter',
        detail:
          'Focused typography and structured data blocks turn complex supply-chain tooling into an intuitive story.',
      },
      {
        heading: 'Conversion-Ready Flow',
        detail:
          'Every section guides visitors naturally toward a single low-friction demo request.',
      },
    ],
  },
  {
    slug: 'yaazh-homes',
    index: '05',
    title: 'Yaazh Homes',
    client: 'Yaazh Homes',
    year: '2024',
    category: 'Real Estate',
    role: 'Visual Direction & Web Development',
    timeline: '5 weeks',
    summary:
      'Editorial property showcase crafted around spatial storytelling, natural light, and serene neighborhood exploration.',
    galleryText:
      'Editorial property showcase crafted around <b>spatial storytelling</b>.',
    image:
      'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
    alt: 'Yaazh Homes real estate website preview',
    linkLabel: 'View project',
    videoUrl: '',
    liveUrl: '',
    gallery: [
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1400&format=auto',
        alt: 'Yaazh Homes flagship showcase',
        layout: 'full',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1400&format=auto',
        alt: 'Yaazh Homes spatial layout view',
        layout: 'half',
      },
      {
        src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=1400&format=auto',
        alt: 'Yaazh Homes floorplan and inquiry flow',
        layout: 'half',
      },
    ],
    challenge:
      'Generic real estate portals flatten architectural character into cluttered thumbnail grids and aggressive popups.',
    approach:
      'Crafted an unhurried editorial rhythm using generous whitespace, Geist Serif headings, and curated floor-plan & site-visit flows.',
    deliverables: [
      'Brand & Editorial Art Direction',
      'Property Storytelling Pages',
      'Site-Visit Scheduling Flow',
      'Responsive Image Pipeline',
    ],
    metrics: [
      { value: '4m 10s', label: 'Avg. session duration' },
      { value: '+72%', label: 'Private tour bookings' },
      { value: '99', label: 'Core Web Vitals score' },
    ],
    highlights: [
      {
        heading: 'Architectural Pacing',
        detail:
          'Asymmetric image framing and deliberate reveal timing evoke the calm of walking through a finished residence.',
      },
      {
        heading: 'Effortless Site Visits',
        detail:
          'Prospective buyers can inspect specifications and schedule private walkthroughs directly from any listing.',
      },
    ],
  },
];

export const GALLERY_PHOTOS = WORKS.map((work) => ({
  title: work.title,
  text: work.galleryText,
  image: work.homeImage || work.image,
  alt: work.homeAlt || work.alt,
  href: `/works/${work.slug}`,
  linkLabel: work.linkLabel,
}));

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return WORKS.find((w) => w.slug === slug);
}

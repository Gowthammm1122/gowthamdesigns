export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Agency' | 'Freelance' | 'Internship';
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  meta: string;
}

export const ABOUT_PROFILE = {
  name: 'Gowtham A',
  title: 'UI/UX Designer & Frontend Developer',
  location: 'Coimbatore, India',
  email: 'siddarthgowtham7@gmail.com',
  phone: '+91 9080638903',
  experienceYears: '2+ Years',
  launchesCount: '6+ Websites',
  recentMilestone: '6 websites delivered since January 2026',
  summary:
    'UI/UX Designer and Front-End Developer with 2+ years of experience across agency, freelance, and internship roles. I handle websites end to end—from user flows and visual design to interactive GSAP animations, custom integrations, and production deployment.',
  seekingNote:
    'Currently open to full-time UI/UX & front-end roles as well as select freelance collaborations.',
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'behind-brief',
    index: '01',
    role: 'UI/UX Designer & Frontend-Developer',
    company: 'Behind Brief – Digital Marketing Agency',
    location: 'Chennai',
    period: 'Jan 2026 – Present',
    type: 'Agency',
    highlights: [
      'Independently designed and developed responsive, production-ready websites with premium visuals and interactive animations.',
      'Implemented third-party integrations, including WhatsApp, and built custom management backends for client websites.',
      'Managed end-to-end delivery, spanning UI/UX design, front-end engineering, deployment, and ongoing maintenance.',
    ],
  },
  {
    id: 'via-media',
    index: '02',
    role: 'UI/UX Designer & Front-End Developer',
    company: 'Via Media',
    location: 'Coimbatore',
    period: 'Sep 2025 – Present',
    type: 'Agency',
    highlights: [
      'Design and develop responsive websites for real-world clients, taking work from interface design through front-end implementation.',
      'Build reusable, responsive layouts and interactive web experiences using modern front-end technologies.',
      'Iterate closely with client feedback and revisions to deliver polished, production-ready launches.',
    ],
  },
  {
    id: 'evolve-media',
    index: '03',
    role: 'Freelance UI Developer',
    company: 'Evolve Media Solutions',
    location: 'Chennai',
    period: 'Mar 2026 – Apr 2026',
    type: 'Freelance',
    highlights: [
      'Contributed UI/UX design and front-end development support during a focused freelance engagement.',
      'Collaborated with the team to translate project requirements into clear, responsive digital interfaces.',
    ],
  },
  {
    id: 'sns-innovation-hub',
    index: '04',
    role: 'UI/UX & Front-End Developer Intern',
    company: 'SNS Innovation Hub',
    location: 'Coimbatore',
    period: 'Mar 2025 – Dec 2025',
    type: 'Internship',
    highlights: [
      'Designed responsive interfaces for AI-focused products and web experiences.',
      'Created user flows, wireframes, high-fidelity screens, and interactive prototypes in Figma.',
      'Implemented front-end components and responsive layouts using React and Tailwind CSS.',
      'Partnered with product and engineering stakeholders to refine usability and keep design consistency.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'design',
    index: '01',
    category: 'UI/UX & Design',
    summary: 'Structured information architecture, visual taste, and interactive prototypes.',
    items: [
      'Figma',
      'Wireframing',
      'User Flows',
      'Prototyping',
      'Design Systems',
      'Responsive Design',
      'Interaction Design',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    category: 'Front-End',
    summary: 'Semantic markup, fluid responsive systems, and type-safe production React & Next.js apps.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Next.js',
      'Tailwind CSS',
    ],
  },
  {
    id: 'motion',
    index: '03',
    category: 'Animation & 3D',
    summary: 'Purposeful scroll storytelling, micro-interactions, and expressive spatial motion.',
    items: ['GSAP', 'Three.js', 'Micro-interactions'],
  },
  {
    id: 'cms-backend',
    index: '04',
    category: 'CMS & Backend',
    summary: 'Structured content editing, custom dashboards, and practical client integrations.',
    items: ['Sanity', 'Framer CMS', 'Supabase'],
  },
  {
    id: 'tooling',
    index: '05',
    category: 'Tools & Deployment',
    summary: 'Versioned workflows, rapid web publishing, and edge-ready production hosting.',
    items: ['Git', 'Vercel', 'Framer'],
  },
];

export const CORE_CAPABILITIES = [
  {
    index: '01',
    title: '6+ Client-Facing Websites',
    detail:
      'Independently designed and developed 6+ websites with refined visuals, responsive layouts, and engaging interactions.',
  },
  {
    index: '02',
    title: 'End-to-End Ownership',
    detail:
      'Single point of craft across UI/UX design, front-end architecture, animations, integrations, deployment, and maintenance.',
  },
  {
    index: '03',
    title: 'Performance & Polish',
    detail:
      'Focused on visually compelling, fast-loading, and user-friendly digital experiences built for real audiences.',
  },
] as const;

export const CREDENTIALS: CredentialItem[] = [
  {
    title: 'B.E. Computer Science and Design',
    issuer: 'SNS College of Engineering, Coimbatore',
    meta: '2022–2026 · CGPA: 8.09',
  },
  {
    title: 'Salesforce Agentic AI Agent Specialist',
    issuer: 'Salesforce',
    meta: '2025',
  },
  {
    title: 'Design Thinking Process',
    issuer: 'SNS Innovation Hub',
    meta: 'Certification',
  },
];

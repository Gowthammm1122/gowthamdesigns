export interface WorkMetric {
  value: string;
  label: string;
}

export interface WorkGalleryShot {
  src: string;
  alt?: string;
}

export interface WorkItem {
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: string;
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
  deliverables: string[];
  metrics: WorkMetric[];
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

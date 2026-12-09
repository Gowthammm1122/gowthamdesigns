import type { Metadata } from 'next';
import AboutPage from '@/components/about-page';

export const metadata: Metadata = {
  title: 'About — Gowtham A',
  description:
    'UI/UX Designer and Front-End Developer with 2+ years of experience crafting responsive, animation-rich websites with Figma, Next.js, React, GSAP, and Tailwind CSS.',
};

export default function AboutRoute() {
  return <AboutPage />;
}

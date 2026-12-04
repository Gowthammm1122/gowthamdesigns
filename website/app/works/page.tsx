import type { Metadata } from 'next';
import WorksPage from '@/components/works-page';

export const metadata: Metadata = {
  title: 'Works — Gowtham',
  description:
    'Selected web design, motion systems, and front-end engineering case studies across education, enterprise, clean-tech, and architecture.',
};

export default function WorksRoute() {
  return <WorksPage />;
}

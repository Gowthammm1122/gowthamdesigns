import type { Metadata } from 'next';
import WorksPage from '@/components/works-page';
import { getAllWorks } from '@/sanity/lib/fetchWorks';

export const metadata: Metadata = {
  title: 'Works — Gowtham',
  description:
    'Selected web design, motion systems, and front-end engineering case studies across education, enterprise, clean-tech, and architecture.',
};

export default async function WorksRoute() {
  const works = await getAllWorks();
  return <WorksPage works={works} />;
}

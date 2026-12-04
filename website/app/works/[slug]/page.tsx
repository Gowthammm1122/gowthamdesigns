import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import WorkDetailPage from '@/components/work-detail-page';
import { WORKS, getWorkBySlug } from '@/data/works';

interface WorkRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return WORKS.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: WorkRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    return { title: 'Work Not Found — Gowtham' };
  }

  return {
    title: `${work.title} — Gowtham`,
    description: work.summary,
  };
}

export default async function WorkDetailRoute({ params }: WorkRouteProps) {
  const { slug } = await params;
  const currentIndex = WORKS.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const work = WORKS[currentIndex];
  const nextWork = WORKS[(currentIndex + 1) % WORKS.length];

  return <WorkDetailPage work={work} nextWork={nextWork} />;
}

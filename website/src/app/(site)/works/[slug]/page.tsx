import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import WorkDetailPage from '@/components/work-detail-page';
import {
  getAllWorkSlugs,
  getWorkWithNextBySlug,
} from '@/sanity/lib/fetchWorks';

interface WorkRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllWorkSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getWorkWithNextBySlug(slug);

  if (!result) {
    return { title: 'Work Not Found — Gowtham' };
  }

  return {
    title: `${result.work.title} — Gowtham`,
    description: result.work.summary,
  };
}

async function WorkDetailContent({ params }: WorkRouteProps) {
  const { slug } = await params;
  const result = await getWorkWithNextBySlug(slug);

  if (!result) {
    notFound();
  }

  return <WorkDetailPage work={result.work} nextWork={result.nextWork} />;
}

export default function WorkDetailRoute({ params }: WorkRouteProps) {
  return (
    <Suspense fallback={null}>
      <WorkDetailContent params={params} />
    </Suspense>
  );
}

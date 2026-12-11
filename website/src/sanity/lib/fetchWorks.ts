import { cacheLife, cacheTag } from 'next/cache';
import type { SanityImageSource } from '@sanity/image-url';
import type {
  GalleryPhoto,
  WorkGalleryShot,
  WorkItem,
} from '@/data/works';
import { isSanityConfigured } from '../env';
import { client } from './client';
import { buildSanityImageUrl } from './image';
import {
  FEATURED_WORKS_QUERY,
  WORKS_QUERY,
  WORK_BY_SLUG_QUERY,
  WORK_SLUGS_QUERY,
} from './queries';

interface SanityImageWithAsset {
  asset?: {
    _id?: string;
    url?: string;
  } | null;
  alt?: string;
  hotspot?: unknown;
  crop?: unknown;
}

interface RawSanityGalleryItem extends SanityImageWithAsset {
  _type?: string;
  image?: SanityImageWithAsset | null;
}

interface RawSanityWork {
  _id: string;
  slug?: string | null;
  order?: number | null;
  featuredOnHome?: boolean | null;
  title?: string | null;
  client?: string | null;
  year?: string | null;
  category?: string | null;
  role?: string | null;
  timeline?: string | null;
  summary?: string | null;
  galleryText?: string | null;
  liveUrl?: string | null;
  homeImage?: SanityImageWithAsset | null;
  coverImage?: SanityImageWithAsset | null;
  videoUrl?: string | null;
  gallery?: RawSanityGalleryItem[] | null;
  deliverables?: string[] | null;
  metrics?: { value?: string | null; label?: string | null }[] | null;
}

function resolveSanityImage(
  imageObj: SanityImageWithAsset | null | undefined,
  width = 1400,
): string {
  if (!imageObj?.asset) return '';
  const built = buildSanityImageUrl(imageObj as SanityImageSource, {
    width,
    quality: 85,
  });
  return built || imageObj.asset.url || '';
}

function normalizeWork(raw: RawSanityWork, idx: number): WorkItem {
  const title = raw.title?.trim() || '';
  const coverSrc = resolveSanityImage(raw.coverImage, 1400);
  const coverAlt = raw.coverImage?.alt?.trim() || title;
  const homeSrc = resolveSanityImage(raw.homeImage, 1000);
  const homeAlt = raw.homeImage?.alt?.trim() || coverAlt;

  const galleryShots: WorkGalleryShot[] = (raw.gallery || [])
    .map((shot): WorkGalleryShot | null => {
      const targetImage = shot.image?.asset ? shot.image : shot;
      const src = resolveSanityImage(targetImage, 1400);
      if (!src) return null;
      return {
        src,
        alt: shot.alt?.trim() || shot.image?.alt?.trim() || title,
      };
    })
    .filter((shot): shot is WorkGalleryShot => shot !== null);

  return {
    slug: raw.slug?.trim() || raw._id,
    index: String(idx + 1).padStart(2, '0'),
    title,
    client: raw.client?.trim() || '',
    year: raw.year?.trim() || '',
    category: raw.category?.trim() || '',
    role: raw.role?.trim() || '',
    timeline: raw.timeline?.trim() || '',
    summary: raw.summary?.trim() || '',
    galleryText: raw.galleryText?.trim() || raw.summary?.trim() || '',
    featuredOnHome: Boolean(raw.featuredOnHome),
    homeImage: homeSrc || undefined,
    homeAlt,
    image: coverSrc,
    alt: coverAlt,
    linkLabel: 'View case study',
    videoUrl: raw.videoUrl?.trim() || '',
    liveUrl: raw.liveUrl?.trim() || '',
    gallery: galleryShots,
    deliverables: (raw.deliverables || []).filter(Boolean),
    metrics: (raw.metrics || [])
      .filter((m) => m?.value && m?.label)
      .map((m) => ({ value: m.value as string, label: m.label as string })),
  };
}

function toGalleryPhoto(work: WorkItem): GalleryPhoto {
  return {
    title: work.title,
    text: work.galleryText || work.summary,
    image: work.homeImage || work.image,
    alt: work.homeAlt || work.alt,
    href: `/works/${work.slug}`,
    linkLabel: work.linkLabel,
  };
}

export async function getAllWorks(): Promise<WorkItem[]> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag('works');

  if (!isSanityConfigured || !client) {
    return [];
  }

  try {
    const docs = await client.fetch<RawSanityWork[]>(WORKS_QUERY);
    return (docs || []).map((doc, idx) => normalizeWork(doc, idx));
  } catch (err) {
    console.error('[Sanity] Failed to fetch works:', err);
    return [];
  }
}

export async function getFeaturedGalleryPhotos(): Promise<GalleryPhoto[]> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag('works');

  if (!isSanityConfigured || !client) {
    return [];
  }

  try {
    const docs = await client.fetch<RawSanityWork[]>(FEATURED_WORKS_QUERY);
    return (docs || [])
      .map((doc, idx) => normalizeWork(doc, idx))
      .filter((work) => Boolean(work.homeImage || work.image))
      .map(toGalleryPhoto);
  } catch (err) {
    console.error('[Sanity] Failed to fetch featured home works:', err);
    return [];
  }
}

export async function getAllWorkSlugs(): Promise<string[]> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag('works');

  if (!isSanityConfigured || !client) {
    return ['no-works'];
  }

  try {
    const rows = await client.fetch<{ slug: string }[]>(WORK_SLUGS_QUERY);
    const slugs = (rows || []).map((row) => row.slug).filter(Boolean);
    return slugs.length > 0 ? slugs : ['no-works'];
  } catch (err) {
    console.error('[Sanity] Failed to fetch work slugs:', err);
    return ['no-works'];
  }
}

export async function getWorkWithNextBySlug(
  slug: string,
): Promise<{ work: WorkItem; nextWork: WorkItem | null } | null> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag('works');

  if (!isSanityConfigured || !client) {
    return null;
  }

  const allWorks = await getAllWorks();
  const idx = allWorks.findIndex((item) => item.slug === slug);

  if (idx !== -1) {
    const nextWork =
      allWorks.length > 1 ? allWorks[(idx + 1) % allWorks.length] : null;
    return {
      work: allWorks[idx],
      nextWork,
    };
  }

  try {
    const single = await client.fetch<RawSanityWork | null>(WORK_BY_SLUG_QUERY, {
      slug,
    });
    if (!single) return null;
    const normalized = normalizeWork(single, 0);
    return {
      work: normalized,
      nextWork: allWorks[0] && allWorks[0].slug !== normalized.slug ? allWorks[0] : null,
    };
  } catch {
    return null;
  }
}

import { cacheLife, cacheTag } from 'next/cache';
import type { SanityImageSource } from '@sanity/image-url';
import {
  WORKS,
  type GalleryPhoto,
  type WorkGalleryShot,
  type WorkItem,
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

interface RawSanityGalleryItem {
  image?: SanityImageWithAsset | null;
  imageUrl?: string | null;
  alt?: string | null;
  layout?: 'full' | 'half' | null;
}

interface RawSanityWork {
  _id: string;
  slug?: string | null;
  index?: string | null;
  order?: number | null;
  featuredOnHome?: boolean | null;
  homeOrder?: number | null;
  title?: string | null;
  client?: string | null;
  year?: string | null;
  category?: string | null;
  role?: string | null;
  timeline?: string | null;
  summary?: string | null;
  galleryText?: string | null;
  linkLabel?: string | null;
  liveUrl?: string | null;
  homeImage?: SanityImageWithAsset | null;
  homeImageUrl?: string | null;
  coverImage?: SanityImageWithAsset | null;
  coverImageUrl?: string | null;
  alt?: string | null;
  videoUrl?: string | null;
  gallery?: RawSanityGalleryItem[] | null;
  deliverables?: string[] | null;
  metrics?: { value?: string | null; label?: string | null }[] | null;
  challenge?: string | null;
  approach?: string | null;
  highlights?: { heading?: string | null; detail?: string | null }[] | null;
}

function resolveImage(
  imageObj: SanityImageWithAsset | null | undefined,
  externalUrl: string | null | undefined,
  width = 1400,
): string {
  if (imageObj?.asset) {
    const built = buildSanityImageUrl(imageObj as SanityImageSource, {
      width,
      quality: 85,
    });
    if (built) return built;
    if (imageObj.asset.url) return imageObj.asset.url;
  }
  return externalUrl || '';
}

function normalizeWork(raw: RawSanityWork, idx: number): WorkItem {
  const title = raw.title?.trim() || 'Untitled Work';
  const coverSrc = resolveImage(raw.coverImage, raw.coverImageUrl, 1400);
  const coverAlt =
    raw.coverImage?.alt?.trim() ||
    raw.alt?.trim() ||
    `${title} project showcase`;
  const homeSrc = resolveImage(raw.homeImage, raw.homeImageUrl, 1000);
  const homeAlt = raw.homeImage?.alt?.trim() || coverAlt;

  const galleryShots: WorkGalleryShot[] = (raw.gallery || [])
    .map((shot): WorkGalleryShot | null => {
      const src = resolveImage(shot.image, shot.imageUrl, 1400);
      if (!src) return null;
      return {
        src,
        alt:
          shot.alt?.trim() ||
          shot.image?.alt?.trim() ||
          `${title} showcase screen`,
        layout: shot.layout === 'half' ? 'half' : 'full',
      };
    })
    .filter((shot): shot is WorkGalleryShot => shot !== null);

  return {
    slug: raw.slug?.trim() || raw._id,
    index: raw.index?.trim() || String(idx + 1).padStart(2, '0'),
    title,
    client: raw.client?.trim() || title,
    year: raw.year?.trim() || '2025',
    category: raw.category?.trim() || 'Enterprise',
    role: raw.role?.trim() || 'UI/UX Design & Development',
    timeline: raw.timeline?.trim() || '4 weeks',
    summary: raw.summary?.trim() || '',
    galleryText: raw.galleryText?.trim() || raw.summary?.trim() || title,
    featuredOnHome: Boolean(raw.featuredOnHome),
    homeImage: homeSrc || undefined,
    homeAlt,
    image: coverSrc,
    alt: coverAlt,
    linkLabel: raw.linkLabel?.trim() || 'View case study',
    videoUrl: raw.videoUrl?.trim() || '',
    liveUrl: raw.liveUrl?.trim() || '',
    gallery: galleryShots,
    deliverables: (raw.deliverables || []).filter(Boolean),
    metrics: (raw.metrics || [])
      .filter((m) => m?.value && m?.label)
      .map((m) => ({ value: m.value as string, label: m.label as string })),
    challenge: raw.challenge?.trim() || '',
    approach: raw.approach?.trim() || '',
    highlights: (raw.highlights || [])
      .filter((h) => h?.heading && h?.detail)
      .map((h) => ({
        heading: h.heading as string,
        detail: h.detail as string,
      })),
  };
}

function toGalleryPhoto(work: WorkItem): GalleryPhoto {
  return {
    title: work.title,
    text: work.galleryText || work.summary,
    image: work.homeImage || work.image,
    alt: work.homeAlt || work.alt,
    href: `/works/${work.slug}`,
    linkLabel: work.linkLabel || 'View case study',
  };
}

export async function getAllWorks(): Promise<WorkItem[]> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag('works');

  if (!isSanityConfigured || !client) {
    return WORKS;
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
    return WORKS.map(toGalleryPhoto);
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
    return WORKS.map((work) => work.slug);
  }

  try {
    const rows = await client.fetch<{ slug: string }[]>(WORK_SLUGS_QUERY);
    const slugs = (rows || []).map((row) => row.slug).filter(Boolean);
    return slugs.length > 0 ? slugs : [WORKS[0].slug];
  } catch (err) {
    console.error('[Sanity] Failed to fetch work slugs:', err);
    return WORKS.map((work) => work.slug);
  }
}

export async function getWorkWithNextBySlug(
  slug: string,
): Promise<{ work: WorkItem; nextWork: WorkItem } | null> {
  'use cache';
  cacheLife({ stale: 30, revalidate: 60, expire: 3600 });
  cacheTag('works');

  if (!isSanityConfigured || !client) {
    const idx = WORKS.findIndex((item) => item.slug === slug);
    if (idx === -1) return null;
    return {
      work: WORKS[idx],
      nextWork: WORKS[(idx + 1) % WORKS.length],
    };
  }

  const allWorks = await getAllWorks();
  const idx = allWorks.findIndex((item) => item.slug === slug);

  if (idx !== -1) {
    return {
      work: allWorks[idx],
      nextWork: allWorks[(idx + 1) % allWorks.length],
    };
  }

  // Fallback single lookup in case slug was just published before list settled
  try {
    const single = await client.fetch<RawSanityWork | null>(WORK_BY_SLUG_QUERY, {
      slug,
    });
    if (!single) return null;
    const normalized = normalizeWork(single, 0);
    return {
      work: normalized,
      nextWork: allWorks[0] || normalized,
    };
  } catch {
    return null;
  }
}

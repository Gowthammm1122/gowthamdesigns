'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import TextReveal from './annnimate/text-reveal/text-reveal';
import type { WorkGalleryShot, WorkItem } from '@/data/works';

interface WorkDetailPageProps {
  work: WorkItem;
  nextWork: WorkItem | null;
}

export default function WorkDetailPage({ work, nextWork }: WorkDetailPageProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const shots: WorkGalleryShot[] = work.gallery ?? [];

  const hasLiveSite = Boolean(work.liveUrl);

  useEffect(() => {
    if (lightboxIdx === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % shots.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + shots.length) % shots.length,
        );
      }
    }

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIdx, shots.length]);

  const cleanDomain = work.liveUrl
    ? work.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : '';

  return (
    <div className="bg-[var(--site-bg)] text-[var(--site-ink)]">
      {/* 1. Editorial Header */}
      <header className="w-full px-[var(--site-margin)] pt-[clamp(8rem,13vw,10.5rem)] pb-[clamp(2rem,3.5vw,3rem)]">
        <div className="mx-auto w-full max-w-[1260px]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/works"
              className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[var(--site-line)] bg-[var(--site-tile)] px-4 py-1.5 text-[13px] font-medium text-[var(--site-ink)] transition-colors duration-200 hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]"
            >
              <span aria-hidden="true">&larr;</span>
              <span>All works</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="type-eyebrow text-[var(--site-accent)] tabular-nums">
                {work.index} &middot; {work.category} &middot; {work.year}
              </span>

              {hasLiveSite ? (
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--site-accent)] px-4 py-1.5 text-[13px] font-medium text-[var(--site-on-accent)] transition-opacity hover:opacity-90"
                >
                  <span>Visit live site</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <h1 className="font-serif text-[clamp(34px,4.2vw,64px)] leading-[0.98] font-normal tracking-[-0.03em] text-[var(--site-ink)] lg:col-span-8">
              <TextReveal
                variant="inline"
                as="span"
                trigger="mount"
                type="words"
                stagger={0.05}
                duration={0.78}
              >
                {work.title}
              </TextReveal>
            </h1>

            <p className="type-body text-[var(--site-grey)] lg:col-span-4 lg:pb-1">
              {work.summary}
            </p>
          </div>

          {/* Hairline Metadata Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[var(--site-line)] py-3.5 md:grid-cols-4">
            <div>
              <dt className="type-eyebrow text-[var(--site-accent)]">Client</dt>
              <dd className="mt-0.5 text-[14px] font-medium text-[var(--site-ink)]">
                {work.client}
              </dd>
            </div>
            <div>
              <dt className="type-eyebrow text-[var(--site-accent)]">Role</dt>
              <dd className="mt-0.5 text-[14px] font-medium text-[var(--site-ink)]">
                {work.role}
              </dd>
            </div>
            <div>
              <dt className="type-eyebrow text-[var(--site-accent)]">Timeline</dt>
              <dd className="mt-0.5 text-[14px] font-medium text-[var(--site-ink)] tabular-nums">
                {work.timeline}
              </dd>
            </div>
            <div>
              <dt className="type-eyebrow text-[var(--site-accent)]">Live URL</dt>
              <dd className="mt-0.5 text-[14px] font-medium text-[var(--site-ink)]">
                {hasLiveSite ? (
                  <a
                    href={work.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-[var(--site-accent)]/40 underline-offset-4 transition-colors hover:text-[var(--site-accent)] hover:decoration-[var(--site-accent)]"
                  >
                    <span className="truncate">{cleanDomain}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                ) : (
                  <span className="text-[var(--site-grey)]">In deployment</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* 2. Walkthrough Video */}
      {work.videoUrl || work.image ? (
        <section
          aria-label={`${work.title} walkthrough video`}
          className="w-full px-[var(--site-margin)] pb-[clamp(2rem,3.5vw,3rem)]"
        >
          <div className="mx-auto w-full max-w-[1260px] overflow-hidden rounded-[22px] border border-[var(--site-line)] bg-[var(--site-tile)] p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between px-1.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-ink)]/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-ink)]/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-accent)]" />
              </div>
              <span className="text-[11px] font-medium tracking-[0.06em] text-[var(--site-grey)] uppercase">
                Walkthrough
              </span>
            </div>

            <div className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden rounded-[14px] border border-[var(--site-line)] bg-[var(--site-tile-2)]">
              {work.videoUrl ? (
                <video
                  src={work.videoUrl}
                  poster={work.image || undefined}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={work.image}
                  alt={work.alt}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. Single-Column Stacked Landscape Screenshots */}
      {shots.length > 0 ? (
        <section
          aria-label={`${work.title} landscape screens`}
          className="w-full px-[var(--site-margin)] pb-[clamp(4.5rem,8vw,7rem)]"
        >
          <div className="mx-auto w-full max-w-[1260px]">
            <div className="mb-4 flex items-center justify-between">
              <span className="type-eyebrow text-[var(--site-accent)]">
                Screens
              </span>
              <span className="text-[12px] text-[var(--site-grey)]">
                Click any screen to expand
              </span>
            </div>

            <div className="flex w-full flex-col gap-6">
              {shots.map((shot, idx) => (
                <figure
                  key={`${shot.src}-${idx}`}
                  className="group relative w-full overflow-hidden rounded-[22px] border border-[var(--site-line)] bg-[var(--site-tile)] p-3 sm:p-4"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Inspect ${shot.alt || `${work.title} screen ${idx + 1}`}`}
                    className="block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
                  >
                    <div className="aspect-[16/9] max-h-[72vh] w-full overflow-hidden rounded-[14px] border border-[var(--site-line)] bg-[var(--site-tile-2)]">
                      <img
                        src={shot.src}
                        alt={shot.alt || `${work.title} screen ${idx + 1}`}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </div>

                    <div className="pointer-events-none absolute right-6 bottom-6 flex items-center gap-1.5 rounded-full bg-[var(--site-ink)]/85 px-3 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <span className="tabular-nums">
                        {String(idx + 1).padStart(2, '0')} /{' '}
                        {String(shots.length).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">&#8599;</span>
                    </div>
                  </button>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 4. Next Project Switcher */}
      {nextWork ? (
        <section
          aria-labelledby="next-project-label"
          className="w-full border-t border-[var(--site-line)] px-[var(--site-margin)] py-[clamp(3.5rem,6vw,5rem)]"
        >
          <div className="mx-auto w-full max-w-[1260px]">
            <p
              id="next-project-label"
              className="type-eyebrow mb-4 text-[var(--site-accent)]"
            >
              Next Project
            </p>

            <Link
              href={`/works/${nextWork.slug}`}
              className="group grid w-full grid-cols-1 items-center gap-6 rounded-[22px] border border-[var(--site-line)] bg-[var(--site-tile)] p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--site-accent)]/45 sm:p-6 md:grid-cols-12"
            >
              <div className="md:col-span-7">
                <p className="type-eyebrow text-[var(--site-accent)] tabular-nums">
                  {nextWork.index} &middot; {nextWork.category}
                </p>
                <h2 className="type-h2 mt-1.5 text-[var(--site-ink)] transition-colors duration-200 group-hover:text-[var(--site-accent)]">
                  {nextWork.title}
                </h2>
                <p className="type-body mt-2.5 max-w-[48ch] text-[var(--site-grey)]">
                  {nextWork.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                  <span>View project</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>

              <div className="aspect-[16/10] max-h-[230px] overflow-hidden rounded-[14px] border border-[var(--site-line)] bg-[var(--site-tile-2)] md:col-span-5">
                {nextWork.image ? (
                  <img
                    src={nextWork.image}
                    alt={nextWork.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : null}
              </div>
            </Link>
          </div>
        </section>
      ) : null}

      {/* 5. Two-Color Closing CTA */}
      <section
        id="work-detail-cta"
        aria-labelledby="work-detail-cta-heading"
        className="w-full px-[var(--site-margin)] pb-[clamp(4rem,7vw,6rem)]"
      >
        <div className="mx-auto w-full max-w-[1260px] overflow-hidden rounded-[28px] bg-[var(--site-accent)] p-8 text-[var(--site-on-accent)] sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="type-eyebrow text-[var(--site-on-accent)]/75">
                Work Together
              </p>

              <h2
                id="work-detail-cta-heading"
                className="mt-4 font-serif text-[clamp(30px,3.8vw,56px)] leading-[1.02] font-normal tracking-[-0.03em] text-white"
              >
                Want something like{' '}
                <span className="text-[var(--site-on-accent)]/70">
                  this for your brand?
                </span>
              </h2>

              <p className="type-body mt-5 max-w-[46ch] text-[var(--site-on-accent)]/85">
                Share what you&rsquo;re building and I&rsquo;ll put together a
                clear design and engineering plan.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?project=${encodeURIComponent(work.title)}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--site-bg)] px-6 text-[14px] font-medium text-[var(--site-ink)] transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>Start a project</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>

                <Link
                  href="/works"
                  className="inline-flex h-11 items-center rounded-full border border-[var(--site-on-accent)]/25 px-5 text-[14px] font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  All works
                </Link>
              </div>

              <span className="text-[12px] text-[var(--site-on-accent)]/70">
                Direct collaboration &middot; Replies within 24h
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Image Lightbox */}
      {lightboxIdx !== null && shots[lightboxIdx] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen preview"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--site-ink)]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[1440px]"
          >
            <img
              src={shots[lightboxIdx].src}
              alt={
                shots[lightboxIdx].alt ||
                `${work.title} screen ${lightboxIdx + 1}`
              }
              className="mx-auto max-h-[84vh] w-auto rounded-[14px] object-contain shadow-2xl"
            />

            <div className="mt-3 flex items-center justify-between text-[13px] text-white/75">
              <span className="tabular-nums">
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(shots.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + shots.length) % shots.length,
                    )
                  }
                  className="cursor-pointer rounded-full border border-white/20 px-3.5 py-1 text-[12px] text-white hover:bg-white/10"
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % shots.length)
                  }
                  className="cursor-pointer rounded-full border border-white/20 px-3.5 py-1 text-[12px] text-white hover:bg-white/10"
                >
                  Next &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="cursor-pointer rounded-full bg-white px-4 py-1 text-[12px] font-medium text-[var(--site-ink)] hover:opacity-90"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

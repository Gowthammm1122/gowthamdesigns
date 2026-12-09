'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import TextReveal from './annnimate/text-reveal/text-reveal';
import { WORKS, type WorkItem } from '@/data/works';

type CategoryFilter = string;

const DELIVERY_PILLARS = [
  {
    index: '01',
    title: 'Strategy & Architecture',
    detail:
      'Information hierarchy, messaging clarity, and multi-audience user journeys mapped before visual exploration starts.',
  },
  {
    index: '02',
    title: 'Interface & Motion',
    detail:
      'Editorial typography, custom component systems, and purposeful GSAP scroll choreography built around real content.',
  },
  {
    index: '03',
    title: 'Production Engineering',
    detail:
      'Accessible semantic HTML, Next.js App Router performance, responsive fluid layouts, and clean TypeScript.',
  },
  {
    index: '04',
    title: 'Launch & Handover',
    detail:
      'Core Web Vitals audits, structured metadata, CMS or code documentation, and post-launch refinement support.',
  },
] as const;

export default function WorksPage({ works = WORKS }: { works?: WorkItem[] }) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const categoryOptions = useMemo<CategoryFilter[]>(() => {
    const unique = Array.from(
      new Set(works.map((item) => item.category).filter(Boolean)),
    );
    return ['All', ...unique];
  }, [works]);

  const effectiveCategory = categoryOptions.includes(activeCategory)
    ? activeCategory
    : 'All';

  const filteredWorks = useMemo(() => {
    if (effectiveCategory === 'All') return works;
    return works.filter((item) => item.category === effectiveCategory);
  }, [effectiveCategory, works]);

  return (
    <div className="bg-[var(--site-bg)] text-[var(--site-ink)]">
      {/* 1. Editorial Hero Header */}
      <section
        aria-labelledby="works-hero-heading"
        className="w-full px-[var(--site-margin)] pt-[clamp(8.5rem,14vw,11.5rem)] pb-[clamp(2.5rem,5vw,4rem)]"
      >
        <div className="w-full">
          <TextReveal
            variant="inline"
            as="p"
            trigger="mount"
            type="words"
            stagger={0.04}
            duration={0.65}
            className="type-eyebrow mb-4 text-[var(--site-accent)]"
          >
            Selected Works &mdash; 2024&ndash;2026
          </TextReveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1
              id="works-hero-heading"
              className="font-serif text-[clamp(40px,5vw,82px)] leading-[0.96] font-normal tracking-[-0.03em] text-[var(--site-ink)] lg:col-span-8"
            >
              <TextReveal
                variant="inline"
                as="span"
                trigger="mount"
                type="words"
                stagger={0.06}
                delay={0.06}
                duration={0.8}
                className="block"
              >
                Crafted for clarity,
              </TextReveal>
              <TextReveal
                variant="inline"
                as="span"
                trigger="mount"
                type="words"
                stagger={0.06}
                delay={0.18}
                duration={0.8}
                className="block text-[var(--site-accent)]/75"
              >
                engineered to convert.
              </TextReveal>
            </h1>

            <div className="lg:col-span-4 lg:pb-2">
              <TextReveal
                variant="inline"
                as="p"
                trigger="mount"
                type="lines"
                stagger={0.08}
                delay={0.22}
                duration={0.75}
                className="type-body text-[var(--site-grey)]"
              >
                Client engagements across education, enterprise B2B,
                clean-tech hardware, SaaS, and architecture&mdash;each designed
                and built from concept to production.
              </TextReveal>
            </div>
          </div>

          {/* Filter Bar + Live Result Status */}
          <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-wrap items-center justify-between gap-4 border-y border-[var(--site-line)] py-4">
            <div
              role="group"
              aria-label="Filter projects by sector"
              className="flex flex-wrap items-center gap-2"
            >
              {categoryOptions.map((category) => {
                const isActive = effectiveCategory === category;
                const count =
                  category === 'All'
                    ? works.length
                    : works.filter((item) => item.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-ink)] ${
                      isActive
                        ? 'bg-[var(--site-accent)] text-[var(--site-on-accent)]'
                        : 'border border-[var(--site-line)] bg-[var(--site-tile)] text-[var(--site-ink)] hover:border-[var(--site-accent)]/50'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive
                          ? 'text-[var(--site-on-accent)]/75'
                          : 'text-[var(--site-grey)]'
                      }`}
                    >
                      {String(count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              role="status"
              aria-live="polite"
              className="type-caption text-[var(--site-grey)] tabular-nums"
            >
              Showing {filteredWorks.length} of {works.length} case studies
              {effectiveCategory !== 'All' ? ` in ${effectiveCategory}` : ''}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Compact 3-Column Works Grid */}
      <section
        aria-label="Project case studies"
        className="w-full px-[var(--site-margin)] pb-[clamp(5rem,9vw,8rem)]"
      >
        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work, index) => {
            const primaryMetric = work.metrics[0];

            return (
              <article
                key={work.slug}
                className="group rounded-[20px] border border-[var(--site-line)] bg-[var(--site-tile)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--site-accent)]/40"
              >
                <Link
                  href={`/works/${work.slug}`}
                  className="flex h-full flex-col rounded-[20px] p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-ink)]"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[var(--site-line)] bg-[var(--site-tile-2)]">
                    {work.image ? (
                      <img
                        src={work.image}
                        alt={work.alt}
                        fetchPriority={index < 3 ? 'high' : undefined}
                        loading={index < 3 ? undefined : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : null}
                    <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--site-accent)]/90 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.05em] text-[var(--site-on-accent)] backdrop-blur-sm">
                      <span className="tabular-nums">{work.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{work.category}</span>
                    </div>
                  </div>

                  {/* Compact Content */}
                  <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium tracking-[0.05em] text-[var(--site-accent)] uppercase">
                          {work.role}
                        </span>
                        <span className="text-[12px] text-[var(--site-grey)] tabular-nums">
                          {work.year}
                        </span>
                      </div>

                      <h2 className="font-serif text-[clamp(1.25rem,1.5vw,1.5rem)] leading-[1.18] font-normal text-[var(--site-ink)] transition-colors duration-200 group-hover:text-[var(--site-accent)]">
                        {work.title}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-[14px] leading-[1.45] text-[var(--site-grey)]">
                        {work.summary}
                      </p>

                      {/* Deliverables tags (max 2 for clean fit) */}
                      <ul className="mt-3.5 flex flex-wrap gap-1.5">
                        {work.deliverables.slice(0, 2).map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-[var(--site-accent)]/15 bg-[#e7eae3] px-2.5 py-0.5 text-[11px] font-medium text-[var(--site-accent)]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Metric + Link */}
                    <div className="flex items-end justify-between gap-3 border-t border-[var(--site-line)] pt-3.5">
                      {primaryMetric ? (
                        <div>
                          <p className="font-serif text-[1.35rem] leading-none text-[var(--site-accent)] tabular-nums">
                            {primaryMetric.value}
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--site-grey)]">
                            {primaryMetric.label}
                          </p>
                        </div>
                      ) : (
                        <span />
                      )}

                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--site-ink)] group-hover:text-[var(--site-accent)]">
                        <span>Case study</span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                        >
                          &rarr;
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}

          {filteredWorks.length === 0 ? (
            <p className="type-body col-span-full rounded-[18px] border border-[var(--site-line)] bg-[var(--site-tile)] p-8 text-[var(--site-grey)]">
              No published works found yet. Add and publish a project inside{' '}
              <Link
                href="/studio"
                className="font-medium text-[var(--site-ink)] underline underline-offset-4 hover:text-[var(--site-accent)]"
              >
                /studio
              </Link>
              .
            </p>
          ) : null}
        </div>
      </section>

      {/* 3. Hairline Delivery Scope Band */}
      <section
        aria-labelledby="works-capabilities-heading"
        className="w-full border-t border-[var(--site-line)] px-[var(--site-margin)] py-[clamp(4.5rem,8vw,7rem)]"
      >
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="type-eyebrow mb-3 text-[var(--site-accent)]">
              Delivery Scope
            </p>
            <h2
              id="works-capabilities-heading"
              className="type-h2 text-[var(--site-ink)]"
            >
              Every engagement balances brand story{' '}
              <span className="text-[var(--site-accent)]/75">
                with front-end precision.
              </span>
            </h2>
          </div>

          <div className="divide-y divide-[var(--site-line)] border-y border-[var(--site-line)] lg:col-span-7">
            {DELIVERY_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3.5 sm:col-span-5">
                  <span className="font-serif text-[14px] text-[var(--site-accent)] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="text-[16px] font-medium text-[var(--site-ink)]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="type-body text-[var(--site-grey)] sm:col-span-7">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bespoke Two-Color Closing CTA */}
      <section
        id="works-cta"
        aria-labelledby="works-cta-heading"
        className="w-full px-[var(--site-margin)] pb-[clamp(4rem,7vw,6rem)]"
      >
        <div className="w-full overflow-hidden rounded-[28px] bg-[var(--site-accent)] p-8 text-[var(--site-on-accent)] sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="type-eyebrow text-[var(--site-on-accent)]/75">
                Next Step
              </p>

              <h2
                id="works-cta-heading"
                className="mt-4 font-serif text-[clamp(32px,4vw,62px)] leading-[1.02] font-normal tracking-[-0.03em] text-white"
              >
                Have a site that needs{' '}
                <span className="text-[var(--site-on-accent)]/70">
                  a sharper edge?
                </span>
              </h2>

              <p className="type-body mt-5 max-w-[46ch] text-[var(--site-on-accent)]/85">
                Whether you are launching a new product or re-architecting an
                established web presence, let&rsquo;s map the right scope
                together.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--site-bg)] px-6 text-[14px] font-medium text-[var(--site-ink)] transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>Start a project</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>

                <Link
                  href="/#process"
                  className="inline-flex h-11 items-center rounded-full border border-[var(--site-on-accent)]/25 px-5 text-[14px] font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  See the process
                </Link>
              </div>

              <span className="text-[12px] text-[var(--site-on-accent)]/70">
                Typically replying within one business day
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

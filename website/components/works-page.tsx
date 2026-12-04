'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import FloatingNavbar from './annnimate/floating-navbar/floating-navbar';
import TextReveal from './annnimate/text-reveal/text-reveal';
import CtaSection from './CtaSection';
import Footer from './Footer';
import { SITE_NAV_LINKS, WORKS, type WorkItem } from '@/data/works';

type CategoryFilter = 'All' | WorkItem['category'];

const CATEGORY_OPTIONS: CategoryFilter[] = [
  'All',
  'Education',
  'Enterprise',
  'Industrial',
  'Real Estate',
];

export default function WorksPage() {
  const footerRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'All') return WORKS;
    return WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <a className="skip_link" href="#main-content">
        Skip to main content
      </a>

      <FloatingNavbar
        threshold={80}
        duration={0.42}
        ease="annnimate"
        mode="toggle"
        offset={12}
        mark="G"
        wordmark="Gowtham"
        logoHref="/"
        links={SITE_NAV_LINKS}
        ctaLabel="Contact"
        ctaHref="/contact"
        heroTheme="light"
        hideStartRef={footerRef}
      />

      <main id="main-content" className="site_main">
        {/* Editorial Hero Header */}
        <section
          aria-labelledby="works-hero-heading"
          className="px-[var(--site-margin)] pt-[clamp(8.25rem,14vw,11.5rem)] pb-[clamp(2.5rem,5vw,4rem)]"
        >
          <div className="mx-auto max-w-[1320px]">
            <TextReveal
              variant="inline"
              as="p"
              trigger="mount"
              type="words"
              stagger={0.04}
              duration={0.65}
              className="type-eyebrow mb-4 text-[var(--site-grey)]"
            >
              Selected Works &mdash; 2024&ndash;2025
            </TextReveal>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <h1
                id="works-hero-heading"
                className="type-h1 text-[var(--site-ink)] lg:col-span-8"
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
                  className="block text-[var(--site-muted)]"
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
                  Five client engagements across education, enterprise B2B,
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
                {CATEGORY_OPTIONS.map((category) => {
                  const isActive = activeCategory === category;
                  const count =
                    category === 'All'
                      ? WORKS.length
                      : WORKS.filter((item) => item.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-ink)] ${
                        isActive
                          ? 'bg-[var(--site-accent)] text-[var(--site-on-accent)]'
                          : 'border border-[var(--site-line)] bg-[var(--site-tile)] text-[var(--site-ink)] hover:bg-[var(--site-tile-2)]'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`text-[0.75rem] tabular-nums ${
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
                Showing {filteredWorks.length} of {WORKS.length} case studies
                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
              </p>
            </div>
          </div>
        </section>

        {/* Works Grid */}
        <section
          aria-label="Project case studies"
          className="px-[var(--site-margin)] pb-[clamp(4.5rem,9vw,7.5rem)]"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="grid grid-cols-1 gap-[clamp(1.5rem,3vw,2.5rem)] md:grid-cols-2">
              {filteredWorks.map((work, index) => {
                const isLeadCard = activeCategory === 'All' && index === 0;
                const primaryMetric = work.metrics[0];

                return (
                  <article
                    key={work.slug}
                    className={`group rounded-[20px] border border-[var(--site-line)] bg-[var(--site-tile)] transition-transform duration-300 ease-out hover:-translate-y-1 ${
                      isLeadCard ? 'md:col-span-2' : ''
                    }`}
                  >
                    <Link
                      href={`/works/${work.slug}`}
                      className="flex h-full flex-col rounded-[20px] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-ink)] sm:p-6"
                    >
                      <div
                        className={`grid h-full grid-cols-1 gap-6 ${
                          isLeadCard ? 'lg:grid-cols-12 lg:items-center lg:gap-10' : ''
                        }`}
                      >
                        {/* Thumbnail */}
                        <div
                          className={`relative overflow-hidden rounded-[14px] border border-[var(--site-line)] bg-[var(--site-tile-2)] ${
                            isLeadCard
                              ? 'aspect-[16/10] lg:col-span-7'
                              : 'aspect-[16/10]'
                          }`}
                        >
                          <img
                            src={work.image}
                            alt={work.alt}
                            fetchPriority={index === 0 ? 'high' : undefined}
                            loading={index === 0 ? undefined : 'lazy'}
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-[var(--site-ink)]/82 px-3 py-1 text-[0.72rem] font-medium tracking-[0.06em] text-[var(--site-fg)] backdrop-blur-sm">
                            <span className="tabular-nums">{work.index}</span>
                            <span aria-hidden="true">/</span>
                            <span>{work.category}</span>
                          </div>
                        </div>

                        {/* Content */}
                        <div
                          className={`flex flex-1 flex-col justify-between gap-6 ${
                            isLeadCard ? 'lg:col-span-5 lg:py-2' : 'pt-1'
                          }`}
                        >
                          <div>
                            <div className="mb-3 flex items-center justify-between gap-3">
                              <span className="type-eyebrow text-[var(--site-grey)]">
                                {work.role}
                              </span>
                              <span className="type-caption text-[var(--site-grey)] tabular-nums">
                                {work.year}
                              </span>
                            </div>

                            <h2 className="type-h3 text-[var(--site-ink)] transition-colors duration-200 group-hover:text-[var(--site-accent)]">
                              {work.title}
                            </h2>

                            <p className="type-body mt-3 text-[var(--site-grey)]">
                              {work.summary}
                            </p>

                            {/* Deliverables tags */}
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {work.deliverables.slice(0, 3).map((item) => (
                                <li
                                  key={item}
                                  className="rounded-full border border-[var(--site-line)] bg-[var(--site-bg)] px-3 py-1 text-[0.75rem] text-[var(--site-grey)]"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex items-end justify-between gap-4 border-t border-[var(--site-line)] pt-4">
                            {primaryMetric ? (
                              <div>
                                <p className="font-serif text-[1.65rem] leading-none text-[var(--site-ink)] tabular-nums">
                                  {primaryMetric.value}
                                </p>
                                <p className="type-caption mt-1 text-[var(--site-grey)]">
                                  {primaryMetric.label}
                                </p>
                              </div>
                            ) : null}

                            <span className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-[var(--site-ink)]">
                              <span>View case study</span>
                              <span
                                aria-hidden="true"
                                className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                              >
                                &rarr;
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Capabilities Index Band */}
        <section
          aria-labelledby="works-capabilities-heading"
          className="border-t border-[var(--site-line)] px-[var(--site-margin)] py-[clamp(4rem,7vw,6.5rem)]"
        >
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="type-eyebrow mb-3 text-[var(--site-grey)]">
                Delivery Scope
              </p>
              <h2
                id="works-capabilities-heading"
                className="type-h2 text-[var(--site-ink)]"
              >
                Every engagement balances brand story with front-end precision.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-[16px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6">
                <p className="type-eyebrow text-[var(--site-accent)]">
                  01 &middot; Strategy &amp; Architecture
                </p>
                <p className="type-body mt-3 text-[var(--site-grey)]">
                  Information hierarchy, messaging clarity, and multi-audience
                  user journeys mapped before visual exploration starts.
                </p>
              </div>

              <div className="rounded-[16px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6">
                <p className="type-eyebrow text-[var(--site-accent)]">
                  02 &middot; Interface &amp; Motion
                </p>
                <p className="type-body mt-3 text-[var(--site-grey)]">
                  Editorial typography, custom component systems, and purposeful
                  GSAP scroll choreography built around real content.
                </p>
              </div>

              <div className="rounded-[16px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6">
                <p className="type-eyebrow text-[var(--site-accent)]">
                  03 &middot; Production Engineering
                </p>
                <p className="type-body mt-3 text-[var(--site-grey)]">
                  Accessible semantic HTML, Next.js App Router performance,
                  responsive fluid layouts, and clean maintainable TypeScript.
                </p>
              </div>

              <div className="rounded-[16px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6">
                <p className="type-eyebrow text-[var(--site-accent)]">
                  04 &middot; Launch &amp; Handover
                </p>
                <p className="type-body mt-3 text-[var(--site-grey)]">
                  Core Web Vitals audits, structured metadata, CMS or code
                  documentation, and post-launch refinement support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reusable Call to Action */}
        <CtaSection
          id="works-cta"
          eyebrow="Next Step"
          heading="Have a site that needs"
          headingMuted="a sharper edge?"
          description="Whether you are launching a new product or re-architecting an established web presence, let us map the right scope together."
          primaryLabel="Start a project"
          primaryHref="/contact"
          secondaryLabel="See the process"
          secondaryHref="/#process"
          metaNote="Typically replying within one business day"
        />
      </main>

      <Footer ref={footerRef} />
    </>
  );
}

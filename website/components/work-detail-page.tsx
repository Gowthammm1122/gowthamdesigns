'use client';

import { useRef } from 'react';
import Link from 'next/link';
import FloatingNavbar from './annnimate/floating-navbar/floating-navbar';
import TextReveal from './annnimate/text-reveal/text-reveal';
import CtaSection from './CtaSection';
import Footer from './Footer';
import { SITE_NAV_LINKS, type WorkItem } from '@/data/works';

interface WorkDetailPageProps {
  work: WorkItem;
  nextWork: WorkItem;
}

export default function WorkDetailPage({ work, nextWork }: WorkDetailPageProps) {
  const footerRef = useRef<HTMLElement>(null);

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
        {/* Case Study Hero */}
        <header className="px-[var(--site-margin)] pt-[clamp(8.25rem,14vw,11.5rem)] pb-[clamp(2.5rem,4vw,3.5rem)]">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/works"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--site-line)] bg-[var(--site-tile)] px-4 py-2 text-[0.875rem] font-medium text-[var(--site-ink)] transition-colors duration-200 hover:bg-[var(--site-tile-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-ink)]"
              >
                <span aria-hidden="true">&larr;</span>
                <span>All works</span>
              </Link>

              <p className="type-eyebrow text-[var(--site-grey)] tabular-nums">
                {work.index} / {work.category} / {work.year}
              </p>
            </div>

            <h1 className="type-h1 max-w-[18ch] text-[var(--site-ink)]">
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

            <TextReveal
              variant="inline"
              as="p"
              trigger="mount"
              type="lines"
              stagger={0.08}
              delay={0.16}
              duration={0.75}
              className="type-lead mt-6 max-w-[58ch] text-[var(--site-grey)]"
            >
              {work.summary}
            </TextReveal>
          </div>
        </header>

        {/* Primary Showcase Visual */}
        <section
          aria-label={`${work.title} visual showcase`}
          className="px-[var(--site-margin)] pb-[clamp(3rem,5vw,4.5rem)]"
        >
          <div className="mx-auto max-w-[1280px]">
            <div className="aspect-[16/9] overflow-hidden rounded-[22px] border border-[var(--site-line)] bg-[var(--site-tile-2)]">
              <img
                src={work.image}
                alt={work.alt}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Metadata Strip */}
            <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[var(--site-line)] py-6 md:grid-cols-4">
              <div>
                <dt className="type-eyebrow text-[var(--site-grey)]">Client</dt>
                <dd className="type-body mt-2 font-medium text-[var(--site-ink)]">
                  {work.client}
                </dd>
              </div>
              <div>
                <dt className="type-eyebrow text-[var(--site-grey)]">Role</dt>
                <dd className="type-body mt-2 font-medium text-[var(--site-ink)]">
                  {work.role}
                </dd>
              </div>
              <div>
                <dt className="type-eyebrow text-[var(--site-grey)]">
                  Timeline
                </dt>
                <dd className="type-body mt-2 font-medium text-[var(--site-ink)] tabular-nums">
                  {work.timeline}
                </dd>
              </div>
              <div>
                <dt className="type-eyebrow text-[var(--site-grey)]">
                  Industry
                </dt>
                <dd className="type-body mt-2 font-medium text-[var(--site-ink)]">
                  {work.category} &middot; {work.year}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Measured Impact Metrics */}
        <section
          aria-labelledby="project-outcomes-heading"
          className="px-[var(--site-margin)] pb-[clamp(3.5rem,6vw,5.5rem)]"
        >
          <div className="mx-auto max-w-[1280px]">
            <h2 id="project-outcomes-heading" className="visually-hidden">
              Project outcomes
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {work.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[18px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6 sm:p-8"
                >
                  <p className="font-serif text-[clamp(2.1rem,4vw,3.15rem)] leading-none text-[var(--site-ink)] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="type-body mt-3 text-[var(--site-grey)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study Narrative */}
        <section
          aria-label="Case study details"
          className="px-[var(--site-margin)] pb-[clamp(4.5rem,8vw,7rem)]"
        >
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sticky Left Rail */}
            <aside className="lg:col-span-4">
              <div className="rounded-[20px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6 sm:p-8 lg:sticky lg:top-28">
                <p className="type-eyebrow text-[var(--site-grey)]">
                  Deliverables
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {work.deliverables.map((item) => (
                    <li
                      key={item}
                      className="type-body flex items-center gap-3 border-b border-[var(--site-line)] pb-3 text-[var(--site-ink)] last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--site-accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[var(--site-line)] pt-6">
                  <p className="type-caption text-[var(--site-grey)]">
                    Planning a similar build or redesign?
                  </p>
                  <Link
                    href={`/contact?project=${encodeURIComponent(work.title)}`}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--site-accent)] px-5 py-2.5 text-[0.9rem] font-medium text-[var(--site-on-accent)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-ink)]"
                  >
                    <span>Discuss a similar project</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Story Column */}
            <div className="flex flex-col gap-12 lg:col-span-8">
              <div>
                <p className="type-eyebrow mb-3 text-[var(--site-accent)]">
                  01 &middot; Context
                </p>
                <h2 className="type-h2 text-[var(--site-ink)]">The challenge</h2>
                <p className="type-lead mt-4 text-[var(--site-grey)]">
                  {work.challenge}
                </p>
              </div>

              <div className="border-t border-[var(--site-line)] pt-10">
                <p className="type-eyebrow mb-3 text-[var(--site-accent)]">
                  02 &middot; Solution
                </p>
                <h2 className="type-h2 text-[var(--site-ink)]">
                  Design &amp; engineering approach
                </h2>
                <p className="type-lead mt-4 text-[var(--site-grey)]">
                  {work.approach}
                </p>
              </div>

              <div className="border-t border-[var(--site-line)] pt-10">
                <p className="type-eyebrow mb-3 text-[var(--site-accent)]">
                  03 &middot; Craft Decisions
                </p>
                <h2 className="type-h2 mb-6 text-[var(--site-ink)]">
                  Key execution highlights
                </h2>

                <div className="flex flex-col gap-4">
                  {work.highlights.map((highlight, idx) => (
                    <div
                      key={highlight.heading}
                      className="rounded-[18px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6 sm:p-7"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-[1.25rem] text-[var(--site-accent)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h3 className="type-h3 text-[var(--site-ink)]">
                            {highlight.heading}
                          </h3>
                          <p className="type-body mt-2 text-[var(--site-grey)]">
                            {highlight.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Next Project Switcher */}
        <section
          aria-labelledby="next-project-label"
          className="border-t border-[var(--site-line)] px-[var(--site-margin)] py-[clamp(3.5rem,7vw,5.5rem)]"
        >
          <div className="mx-auto max-w-[1280px]">
            <p
              id="next-project-label"
              className="type-eyebrow mb-5 text-[var(--site-grey)]"
            >
              Next Case Study
            </p>

            <Link
              href={`/works/${nextWork.slug}`}
              className="group grid grid-cols-1 items-center gap-6 rounded-[22px] border border-[var(--site-line)] bg-[var(--site-tile)] p-5 transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-ink)] sm:p-7 md:grid-cols-12"
            >
              <div className="md:col-span-7">
                <p className="type-eyebrow text-[var(--site-grey)] tabular-nums">
                  {nextWork.index} &middot; {nextWork.category}
                </p>
                <h2 className="type-h2 mt-2 text-[var(--site-ink)] transition-colors duration-200 group-hover:text-[var(--site-accent)]">
                  {nextWork.title}
                </h2>
                <p className="type-body mt-3 max-w-[48ch] text-[var(--site-grey)]">
                  {nextWork.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.95rem] font-medium text-[var(--site-ink)]">
                  <span>Open case study</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>

              <div className="aspect-[16/10] overflow-hidden rounded-[14px] border border-[var(--site-line)] bg-[var(--site-tile-2)] md:col-span-5">
                <img
                  src={nextWork.image}
                  alt={nextWork.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </div>
        </section>

        <CtaSection
          id="work-detail-cta"
          eyebrow="Work Together"
          heading="Want results like"
          headingMuted="this for your brand?"
          description="Share what you are building and I will put together a clear design and engineering plan."
          primaryLabel="Start a project"
          primaryHref="/contact"
          secondaryLabel="Explore all works"
          secondaryHref="/works"
          metaNote="Booking select projects for Q2 & Q3"
        />
      </main>

      <Footer ref={footerRef} />
    </>
  );
}

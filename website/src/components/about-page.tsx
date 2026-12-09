'use client';

import { useState } from 'react';
import Link from 'next/link';
import TextReveal from './annnimate/text-reveal/text-reveal';
import { ABOUT_PROFILE, EXPERIENCES, SKILL_GROUPS } from '@/data/about';

const WORKFLOW_STEPS = [
  {
    step: '01',
    label: 'Structure',
    title: 'Clarity before pixels.',
    detail:
      'Sitemaps, user flows, and content hierarchy mapped first so every page has a clear job.',
  },
  {
    step: '02',
    label: 'Interface',
    title: 'Editorial UI in Figma.',
    detail:
      'Typography, spacing scales, and interactive states crafted with restraint and intent.',
  },
  {
    step: '03',
    label: 'Code',
    title: 'Production Next.js & GSAP.',
    detail:
      'Responsive components, smooth motion, and fast performance shipped straight to live URL.',
  },
] as const;

export default function AboutPage() {
  const [activeExpId, setActiveExpId] = useState<string>(
    EXPERIENCES[0]?.id ?? '',
  );
  const [stepIdx, setStepIdx] = useState(0);

  const currentStep = WORKFLOW_STEPS[stepIdx];

  return (
    <div className="bg-[var(--site-bg)] text-[var(--site-ink)]">
      {/* 1. Editorial Hero */}
      <section
        aria-labelledby="about-hero-heading"
        className="w-full px-[var(--site-margin)] pt-[clamp(8.5rem,14vw,11.5rem)] pb-[clamp(3.5rem,6vw,5rem)]"
      >
        <TextReveal
          variant="inline"
          as="p"
          trigger="mount"
          type="words"
          stagger={0.04}
          duration={0.65}
          className="type-eyebrow text-[var(--site-accent)]"
        >
          About &mdash; {ABOUT_PROFILE.name} &middot; {ABOUT_PROFILE.location}
        </TextReveal>

        <h1
          id="about-hero-heading"
          className="mt-5 font-serif text-[clamp(40px,5vw,82px)] leading-[0.96] font-normal tracking-[-0.03em] text-[var(--site-ink)]"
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
            Designing with taste,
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
            shipping with code.
          </TextReveal>
        </h1>
      </section>

      {/* 2. Two-Color Editorial Bento Grid */}
      <section
        aria-label="Profile and workflow"
        className="w-full px-[var(--site-margin)] pb-[clamp(5rem,9vw,8rem)]"
      >
        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Tile A: Warm Alabaster Narrative (7 cols) */}
          <div className="flex flex-col justify-between gap-8 rounded-[24px] border border-[var(--site-line)] bg-[var(--site-tile)] p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-4">
              <p className="type-eyebrow text-[var(--site-accent)]">
                01 / Hybrid Practice
              </p>
              <p className="font-serif text-[clamp(1.45rem,2.1vw,1.95rem)] leading-[1.25] text-[var(--site-ink)]">
                Most websites lose their edge in the gap between a Figma file
                and production code. I bridge both—owning the layout, motion,
                and frontend build under one roof.
              </p>
              <p className="type-body max-w-[54ch] text-[var(--site-grey)]">
                {ABOUT_PROFILE.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[var(--site-line)] pt-6">
              <div className="flex items-baseline gap-8">
                <div>
                  <span className="font-serif text-[2rem] leading-none text-[var(--site-accent)] tabular-nums">
                    {ABOUT_PROFILE.launchesCount}
                  </span>
                  <p className="type-caption mt-1 text-[var(--site-grey)]">
                    Shipped builds
                  </p>
                </div>
                <div>
                  <span className="font-serif text-[2rem] leading-none text-[var(--site-accent)] tabular-nums">
                    {ABOUT_PROFILE.experienceYears}
                  </span>
                  <p className="type-caption mt-1 text-[var(--site-grey)]">
                    Hands-on craft
                  </p>
                </div>
              </div>

              <Link
                href="/works"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--site-accent)] px-5 text-[13px] font-medium text-[var(--site-on-accent)] transition-opacity hover:opacity-90"
              >
                <span>See shipped work</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Tile B: Deep Forest Olive Contrast Tile (5 cols) */}
          <div className="flex flex-col justify-between gap-8 rounded-[24px] bg-[var(--site-accent)] p-7 text-[var(--site-on-accent)] sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[var(--site-on-accent)]/15 pb-4">
                <span className="type-eyebrow text-[var(--site-on-accent)]/75">
                  02 / Current Status
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--site-on-accent)]/12 px-3 py-1 text-[12px] text-[var(--site-on-accent)]">
                  <span className="h-2 w-2 rounded-full bg-[#9ce28f]" />
                  Available
                </span>
              </div>

              <h2 className="mt-6 font-serif text-[clamp(1.5rem,2vw,1.9rem)] leading-[1.2] font-normal text-white">
                Open to full-time product &amp; frontend roles, plus select
                client launches.
              </h2>

              <p className="mt-3 text-[14px] leading-relaxed text-[var(--site-on-accent)]/85">
                Based in {ABOUT_PROFILE.location}. Experienced across agency
                sprints, B2B industrial platforms, and interactive marketing
                sites.
              </p>
            </div>

            <div className="space-y-4 border-t border-[var(--site-on-accent)]/15 pt-5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--site-on-accent)]/65">Direct</span>
                <a
                  href={`mailto:${ABOUT_PROFILE.email}`}
                  className="text-white underline decoration-[var(--site-on-accent)]/35 underline-offset-4 hover:decoration-white"
                >
                  {ABOUT_PROFILE.email}
                </a>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--site-on-accent)]/65">
                  Core Stack
                </span>
                <span className="text-[var(--site-on-accent)]">
                  Figma · Next.js · GSAP · Tailwind
                </span>
              </div>
            </div>
          </div>

          {/* Tile C: Soft Sage Tinted Workflow Tile (5 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-[var(--site-accent)]/15 bg-[#e7eae3] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="type-eyebrow text-[var(--site-accent)]">
                  03 / How I Work
                </span>
                <span className="font-serif text-[13px] text-[var(--site-accent)] tabular-nums">
                  {currentStep.step} / 03
                </span>
              </div>

              <h3 className="mt-4 font-serif text-[clamp(1.4rem,1.9vw,1.75rem)] leading-tight font-normal text-[var(--site-ink)]">
                {currentStep.title}
              </h3>

              <p className="type-body mt-2.5 text-[var(--site-ink)]/75">
                {currentStep.detail}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--site-accent)]/15 pt-5">
              {WORKFLOW_STEPS.map((item, idx) => {
                const isActive = idx === stepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--site-accent)] text-[var(--site-on-accent)]'
                        : 'border border-[var(--site-accent)]/20 bg-[var(--site-tile)] text-[var(--site-ink)] hover:border-[var(--site-accent)]'
                    }`}
                  >
                    {item.step} · {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tile D: Warm Alabaster Toolkit Matrix (7 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-[var(--site-line)] bg-[var(--site-tile)] p-7 sm:p-9 lg:col-span-7">
            <div>
              <span className="type-eyebrow text-[var(--site-accent)]">
                04 / Design &amp; Engineering Toolkit
              </span>
              <h2 className="mt-2 font-serif text-[clamp(1.4rem,1.9vw,1.75rem)] font-normal text-[var(--site-ink)]">
                Everything needed to take an idea from blank canvas to live URL.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[var(--site-line)] pt-5 sm:grid-cols-3">
              {SKILL_GROUPS.slice(0, 3).map((group) => (
                <div key={group.id}>
                  <p className="text-[13px] font-semibold text-[var(--site-accent)]">
                    {group.category}
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {group.items.map((tool) => (
                      <li
                        key={tool}
                        className="text-[13px] text-[var(--site-grey)]"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Experience Showcase */}
      <section
        id="experience"
        aria-labelledby="about-experience-heading"
        className="w-full border-t border-[var(--site-line)] px-[var(--site-margin)] py-[clamp(5rem,9vw,8rem)]"
      >
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="type-eyebrow mb-3 text-[var(--site-accent)]">
              Experience
            </p>
            <h2
              id="about-experience-heading"
              className="type-h2 text-[var(--site-ink)]"
            >
              Where I&rsquo;ve{' '}
              <span className="text-[var(--site-accent)]/75">
                designed &amp; shipped.
              </span>
            </h2>
            <p className="type-body mt-4 max-w-[34ch] text-[var(--site-grey)]">
              Select a role to view the projects, responsibilities, and
              deliverables behind each chapter.
            </p>

            {/* Role Selector Tabs */}
            <div className="mt-8 flex flex-col gap-2">
              {EXPERIENCES.map((item) => {
                const isSelected = item.id === activeExpId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveExpId(item.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-[16px] border px-5 py-4 text-left transition-all ${
                      isSelected
                        ? 'border-[var(--site-accent)] bg-[var(--site-accent)] text-[var(--site-on-accent)]'
                        : 'border-[var(--site-line)] bg-[var(--site-tile)] text-[var(--site-ink)] hover:border-[var(--site-accent)]/50'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-[15px] font-medium ${
                          isSelected ? 'text-white' : 'text-[var(--site-ink)]'
                        }`}
                      >
                        {item.role}
                      </p>
                      <p
                        className={`text-[13px] ${
                          isSelected
                            ? 'text-[var(--site-on-accent)]/80'
                            : 'text-[var(--site-grey)]'
                        }`}
                      >
                        {item.company}
                      </p>
                    </div>
                    <span
                      className={`font-serif text-[14px] tabular-nums ${
                        isSelected
                          ? 'text-[var(--site-on-accent)]'
                          : 'text-[var(--site-accent)]'
                      }`}
                    >
                      {item.index}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Role Detail Stage */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {EXPERIENCES.filter((item) => item.id === activeExpId).map(
              (active) => (
                <article
                  key={active.id}
                  className="rounded-[24px] border border-[var(--site-line)] bg-[var(--site-tile)] p-7 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--site-line)] pb-6">
                    <div>
                      <span className="rounded-full bg-[var(--site-accent)]/12 px-3 py-1 text-[12px] font-medium text-[var(--site-accent)]">
                        {active.type}
                      </span>
                      <h3 className="mt-3 font-serif text-[clamp(1.6rem,2.3vw,2.1rem)] leading-tight text-[var(--site-ink)]">
                        {active.role}
                      </h3>
                      <p className="type-body mt-1 text-[var(--site-grey)]">
                        {active.company} &middot; {active.location}
                      </p>
                    </div>

                    <span className="rounded-full border border-[var(--site-accent)]/20 bg-[#e7eae3] px-3.5 py-1.5 text-[13px] font-medium text-[var(--site-accent)] tabular-nums">
                      {active.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {active.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="type-body flex items-start gap-3.5 text-[var(--site-ink)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--site-accent)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 4. Bespoke Two-Color Closing CTA */}
      <section
        id="about-cta"
        aria-labelledby="about-cta-heading"
        className="w-full px-[var(--site-margin)] pb-[clamp(4rem,7vw,6rem)]"
      >
        <div className="w-full overflow-hidden rounded-[28px] bg-[var(--site-accent)] p-8 text-[var(--site-on-accent)] sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="type-eyebrow text-[var(--site-on-accent)]/75">
                Let&rsquo;s Work Together
              </p>

              <h2
                id="about-cta-heading"
                className="mt-4 font-serif text-[clamp(32px,4vw,62px)] leading-[1.02] font-normal tracking-[-0.03em] text-white"
              >
                Need someone who can{' '}
                <span className="text-[var(--site-on-accent)]/70">
                  design it and build it?
                </span>
              </h2>

              <p className="type-body mt-5 max-w-[46ch] text-[var(--site-on-accent)]/85">
                Available for full-time UI/UX &amp; frontend engineering roles
                and select freelance websites. Let&rsquo;s talk about what
                you&rsquo;re building next.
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
                  href="/works"
                  className="inline-flex h-11 items-center rounded-full border border-[var(--site-on-accent)]/25 px-5 text-[14px] font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  View work
                </Link>
              </div>

              <span className="text-[12px] text-[var(--site-on-accent)]/70">
                {ABOUT_PROFILE.location} &middot; Replies within 24h
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

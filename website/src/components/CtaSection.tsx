'use client';

import Link from 'next/link';
import TextReveal from './annnimate/text-reveal/text-reveal';

export interface CtaSectionProps {
  id?: string;
  className?: string;
  eyebrow?: string;
  heading?: string;
  headingMuted?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  metaNote?: string;
  variant?: 'dark' | 'light';
}

function ActionLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  const isInternalRoute = href.startsWith('/') && !href.startsWith('//');
  if (isInternalRoute) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const isExternal = href.startsWith('http');
  return (
    <a
      href={href}
      className={className}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  );
}

export default function CtaSection({
  id = 'cta',
  className = '',
  eyebrow = 'Start a project',
  heading = 'Ready to bring your',
  headingMuted = 'next website to life?',
  description = 'Share what you are building, your timeline, and your goals. I take on a small number of projects at a time so every build gets direct attention.',
  primaryLabel = 'Book a discovery call',
  primaryHref = 'mailto:hello@example.com?subject=Project%20Inquiry',
  secondaryLabel = 'See selected work',
  secondaryHref = '#projects',
  metaNote = 'Typically replies within 24 hours',
  variant = 'dark',
}: CtaSectionProps) {
  const isDark = variant === 'dark';

  const cardClasses = isDark
    ? 'bg-[var(--site-ink)] text-[var(--site-fg)] border border-white/10'
    : 'bg-[var(--site-tile)] text-[var(--site-ink)] border border-[var(--site-line)]';

  const mutedHeadingClass = isDark
    ? 'text-white/55'
    : 'text-[var(--site-muted)]';

  const eyebrowClass = isDark
    ? 'type-eyebrow text-white/60'
    : 'type-eyebrow';

  const descClass = isDark
    ? 'type-body text-white/70'
    : 'type-body text-[var(--site-grey)]';

  const primaryBtnClass = isDark
    ? 'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--site-fg)] px-6 text-sm font-medium text-[var(--site-ink)] transition-colors hover:bg-[var(--site-accent)] hover:text-[var(--site-on-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-fg)]'
    : 'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--site-ink)] px-6 text-sm font-medium text-[var(--site-fg)] transition-colors hover:bg-[var(--site-accent)] hover:text-[var(--site-on-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]';

  const secondaryBtnClass = isDark
    ? 'inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium text-[var(--site-fg)] transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-fg)]'
    : 'inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--site-line)] px-6 text-sm font-medium text-[var(--site-ink)] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-focus)]';

  const metaClass = isDark
    ? 'type-caption text-white/55'
    : 'type-caption';

  return (
    <section
      id={id}
      aria-label={heading}
      className={`w-full px-[var(--site-margin)] py-[clamp(48px,8vh,96px)] ${className}`.trim()}
    >
      <div
        className={`rounded-[24px] px-[clamp(24px,4.5vw,64px)] py-[clamp(36px,6.5vh,76px)] ${cardClasses}`}
      >
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-[var(--site-gutter)]">
          <div className="lg:col-span-7">
            {eyebrow ? (
              <TextReveal
                variant="inline"
                as="p"
                type="words"
                start="top 88%"
                stagger={0.04}
                className={`mb-4 ${eyebrowClass}`}
              >
                {eyebrow}
              </TextReveal>
            ) : null}

            <TextReveal
              variant="inline"
              as="h2"
              type="words"
              start="top 86%"
              stagger={0.06}
              className="type-h2"
            >
              {heading}{' '}
              {headingMuted ? (
                <span className={mutedHeadingClass}>{headingMuted}</span>
              ) : null}
            </TextReveal>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:pl-4">
            {description ? (
              <TextReveal
                variant="inline"
                as="p"
                type="lines"
                start="top 88%"
                stagger={0.08}
                className={`max-w-[44ch] ${descClass}`}
              >
                {description}
              </TextReveal>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              {primaryLabel && primaryHref ? (
                <ActionLink href={primaryHref} className={primaryBtnClass}>
                  {primaryLabel}
                </ActionLink>
              ) : null}

              {secondaryLabel && secondaryHref ? (
                <ActionLink href={secondaryHref} className={secondaryBtnClass}>
                  {secondaryLabel}
                </ActionLink>
              ) : null}
            </div>

            {metaNote ? <p className={metaClass}>{metaNote}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

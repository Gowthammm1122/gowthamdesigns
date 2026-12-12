'use client';

import { forwardRef } from 'react';
import Link from 'next/link';
import TextReveal from './annnimate/text-reveal/text-reveal';
import DinoGame from './DinoGame';

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Works', href: '/works' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

const GRASS_IMAGE_SRC = '/frame.webp';

const Footer = forwardRef<HTMLElement>(function Footer(_, ref) {
  return (
    <footer
      ref={ref}
      id="contact"
      className="relative w-full overflow-hidden border-t border-[var(--site-line)] bg-[var(--site-bg)] px-[var(--site-margin)] pt-[clamp(3rem,5vw,4.5rem)] pb-[clamp(5.5rem,9vw,8rem)] text-[var(--site-ink)]"
    >
      {/* 1. Top Row: Heading + Links on Left, CTA Pills on Right */}
      <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="flex flex-col gap-3">
          <TextReveal
            variant="inline"
            as="h2"
            type="words"
            start="top 92%"
            stagger={0.04}
            className="font-serif text-[clamp(28px,3vw,42px)] leading-[1.08] font-normal tracking-[-0.03em]"
          >
            Let&rsquo;s build something worth visiting.
          </TextReveal>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] font-medium text-[var(--site-grey)]"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[var(--site-ink)]"
              >
                {item.label}
              </Link>
            ))}
            <span aria-hidden="true" className="text-[var(--site-line)]">
              &middot;
            </span>
            <a
              href="https://github.com/Gowthammm1122"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--site-ink)]"
            >
              GitHub &#8599;
            </a>
            <a
              href="https://www.linkedin.com/in/uidevgowtham"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--site-ink)]"
            >
              LinkedIn &#8599;
            </a>
          </nav>
        </div>

        {/* Action Pills */}
        <div className="flex flex-wrap items-center gap-2.5 lg:pb-0.5">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--site-accent)] px-5 text-[13px] font-medium text-[var(--site-on-accent)] transition-opacity hover:opacity-90"
          >
            <span>Start a project</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>

          <a
            href="mailto:siddarthgowtham7@gmail.com"
            className="inline-flex h-10 items-center rounded-full border border-[var(--site-line)] bg-[var(--site-tile)] px-4 text-[13px] font-medium text-[var(--site-ink)] transition-colors hover:border-[var(--site-accent)] hover:text-[var(--site-accent)]"
          >
            siddarthgowtham7@gmail.com
          </a>
        </div>
      </div>

      {/* 2. Playable Dino Runner */}
      <div className="relative z-10 mt-7">
        <DinoGame />
      </div>

      {/* 3. Full-Bleed Transparent Grass Foreground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 select-none"
      >
        <img
          src={GRASS_IMAGE_SRC}
          alt=""
          loading="lazy"
          decoding="async"
          className="block h-[clamp(76px,10vw,136px)] w-full object-cover object-bottom"
        />
      </div>
    </footer>
  );
});

export default Footer;

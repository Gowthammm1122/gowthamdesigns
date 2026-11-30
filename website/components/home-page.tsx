'use client';

import { useRef } from 'react';
import FloatingNavbar from './annnimate/floating-navbar/floating-navbar';
import ScaleSlider from './annnimate/scale-slider/scale-slider';
import DiagonalGallery from './annnimate/diagonal-gallery/diagonal-gallery';
import ProcessRail from './annnimate/process-rail/process-rail';
import TextReveal from './annnimate/text-reveal/text-reveal';

const NAV_LINKS = [
  { label: 'Route', href: '#gallery' },
  { label: 'Process', href: '#process' },
  { label: 'Manifesto', href: '#manifesto' },
];

export default function HomePage() {
  const footerRef = useRef(null);

  return (
    <div className="min-h-screen bg-[var(--site-bg)] text-[var(--site-ink)]">
      <a className="skip_link" href="#main-content">
        Skip to content
      </a>

      <FloatingNavbar
        threshold={80}
        duration={0.42}
        ease="annnimate"
        mode="toggle"
        offset={12}
        mark="M"
        wordmark="Merid"
        links={NAV_LINKS}
        ctaLabel="Contact"
        ctaHref="#contact"
        heroTheme="light"
        hideStartRef={footerRef}
      />

      <main id="main-content" className="site_main">
{/* 1. Hero Section: Scale Slider + Mount TextReveal */}
        <ScaleSlider id="top" minScale={0.3} autoplay={0.0016} focusY={0.22}>
          <div className="max-w-[min(640px,92vw)] md:max-w-[min(720px,62vw)]">
            <TextReveal
              variant="inline"
              as="p"
              trigger="mount"
              type="words"
              stagger={0.04}
              duration={0.65}
              className="mb-3 text-[13px] font-medium tracking-[0.06em] text-[var(--site-grey)]"
            >
              Independent web designer &amp; Developer
            </TextReveal>

            <h1 className="font-serif text-[clamp(34px,4.1vw,66px)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--site-ink)]">
              <TextReveal
                variant="inline"
                as="span"
                trigger="mount"
                type="words"
                stagger={0.07}
                delay={0.08}
                duration={0.85}
                className="block whitespace-nowrap"
              >
                Good ideas deserve
              </TextReveal>
              <TextReveal
                variant="inline"
                as="span"
                trigger="mount"
                type="words"
                stagger={0.07}
                delay={0.22}
                duration={0.85}
                className="block text-[var(--site-muted)]"
              >
                great websites.
              </TextReveal>
            </h1>

            <TextReveal
              variant="inline"
              as="p"
              trigger="mount"
              type="lines"
              stagger={0.09}
              delay={0.28}
              duration={0.8}
              className="mt-4 max-w-[38ch] text-[15px] leading-[1.45] text-[var(--site-grey)]"
            >
              I bring design thinking and technical craft together to bring your
              ideas online.
            </TextReveal>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--site-ink)] px-5 text-[14px] font-medium text-[var(--site-fg)] transition-colors hover:bg-[var(--site-accent)] hover:text-[var(--site-on-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
              >
                Start a project
              </a>
              <span className="text-[13px] text-[var(--site-grey)]">
                Direct collaboration, from idea to launch
              </span>
            </div>
          </div>
        </ScaleSlider>

        {/* 2. Diagonal Gallery */}
        <DiagonalGallery
          id="gallery"
          step={110}
          duration={0.9}
          thumb={22}
          headlineTop="Five days"
          headlineBottom="on the high road"
        />

        {/* 3. Process Rail */}
        <ProcessRail
          id="process"
          eyebrow="How every loop begins"
          headingTop="Four stages"
          headingBottom="before the start line."
          headerNote="Select any milestone or keep scrolling to trace the line from recon to roll-out."
          scrub={0.6}
          beadSize={10}
          sticky
          stagger={0.08}
        />

        {/* 4. Full-Bleed Editorial Manifesto: TextReveal */}
        <TextReveal
          id="manifesto"
          eyebrow="The Merid Standard"
          type="words"
          start="top 78%"
          stagger={0.08}
          duration={0.85}
        >
          Every object we make is weighed by hand, ridden for a year and only then
          given a name. We build for people who ride{' '}
          <strong>past the last road</strong> and come back{' '}
          <strong>before the light goes</strong>.
        </TextReveal>
      </main>

      {/* 5. Footer */}
      <footer ref={footerRef} id="contact" className="site_footer">
        <div className="site_footer_grid">
          <div className="site_footer_brand">
            <TextReveal
              variant="inline"
              as="h2"
              type="words"
              start="top 88%"
              stagger={0.06}
              className="site_footer_heading"
            >
              Meet us at the trailhead.
            </TextReveal>

            <TextReveal
              variant="inline"
              as="p"
              type="lines"
              start="top 90%"
              stagger={0.08}
              className="site_footer_sub"
            >
              Seasonal departures from Girona, the Dolomites, and the Pyrenees.
              Six riders per group, luggage ahead, coffee at first light.
            </TextReveal>
          </div>

          <div className="site_footer_cols">
            <div>
              <h3 className="site_footer_col_title">Sections</h3>
              <ul className="site_footer_list">
                <li>
                  <a className="site_footer_link" href="#top">
                    Overview
                  </a>
                </li>
                <li>
                  <a className="site_footer_link" href="#gallery">
                    Five-day route
                  </a>
                </li>
                <li>
                  <a className="site_footer_link" href="#process">
                    Process rail
                  </a>
                </li>
                <li>
                  <a className="site_footer_link" href="#manifesto">
                    Manifesto
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site_footer_col_title">Departures</h3>
              <ul className="site_footer_list">
                <li>
                  <span className="text-[14px] text-[var(--site-grey)]">
                    Girona — May
                  </span>
                </li>
                <li>
                  <span className="text-[14px] text-[var(--site-grey)]">
                    Dolomites — July
                  </span>
                </li>
                <li>
                  <span className="text-[14px] text-[var(--site-grey)]">
                    Pyrenees — Sept
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site_footer_col_title">Studio</h3>
              <ul className="site_footer_list">
                <li>
                  <a
                    className="site_footer_link"
                    href="mailto:hello@merid.example"
                  >
                    hello@merid.example
                  </a>
                </li>
                <li>
                  <span className="text-[14px] text-[var(--site-grey)]">
                    Carrer del Nord, Girona
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site_footer_bottom">
          <span>© 2026 Merid Field Studio</span>
          <span>Switzer &amp; Geist Serif</span>
        </div>
      </footer>
    </div>
  );
}
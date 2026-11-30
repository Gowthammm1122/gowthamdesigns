'use client';

import { useRef } from 'react';
import FloatingNavbar from './annnimate/floating-navbar/floating-navbar';
import ScaleSlider from './annnimate/scale-slider/scale-slider';
import DiagonalGallery from './annnimate/diagonal-gallery/diagonal-gallery';
import ProcessRail from './annnimate/process-rail/process-rail';
import TextReveal from './annnimate/text-reveal/text-reveal';
import StackingCards from './annnimate/stacking-cards/stacking-cards';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Approach', href: '#manifesto' },
];

// Placeholder showcase slides — replace URLs and alt text with your own project screenshots.
const HERO_SLIDES = [
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/portrait_cyclist-profile_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 01',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/portrait_racer_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 02',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/portrait_snowboarder_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 03',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_snow-figure_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 04',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 05',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_runner_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 06',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 07',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 08',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_shoe-blur_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 09',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_color-blur_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 10',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 11',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=960&format=auto',
    alt: 'Web design showcase placeholder 12',
  },
];

const PROJECTS = [
  {
    title: 'Dr. P. Annamalai IAS Academy',
    text: 'Admissions portal, course architecture, and <b>app launch experience</b>.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=900&format=auto',
    alt: 'Dr. P. Annamalai IAS Academy web platform preview',
    href: '/projects/annamalai-ias-academy',
    linkLabel: 'View case study',
  },
  {
    title: 'Multivista Global',
    text: 'Unified digital architecture across distribution, <b>smart and print manufacturing</b>.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=900&format=auto',
    alt: 'Multivista Global corporate web platform preview',
    href: '/projects/multivista-global',
    linkLabel: 'View case study',
  },
  {
    title: 'CarbonMax',
    text: 'Responsive product showcase with an <b>interactive configurator flow</b>.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=900&format=auto',
    alt: 'CarbonMax industrial web design preview',
    href: '/projects/carbonmax',
    linkLabel: 'View project',
  },
  {
    title: 'NowPurchase',
    text: 'High-conversion industrial landing experience built for <b>clarity and speed</b>.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=900&format=auto',
    alt: 'NowPurchase web architecture preview',
    href: '/projects/nowpurchase',
    linkLabel: 'View project',
  },
  {
    title: 'Yaazh Homes',
    text: 'Editorial property showcase crafted around <b>spatial storytelling</b>.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=900&format=auto',
    alt: 'Yaazh Homes real estate website preview',
    href: '/projects/yaazh-homes',
    linkLabel: 'View project',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    text: 'Audit goals, audience, and content structure before sketching a single screen.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=960&format=auto',
    alt: 'Discovery and strategy phase placeholder',
  },
  {
    num: '02',
    title: 'Design',
    text: 'Craft typography, layout rhythm, and interactive prototypes built around your brand.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-river_01.jpg?width=960&format=auto',
    alt: 'UI and visual design phase placeholder',
  },
  {
    num: '03',
    title: 'Develop',
    text: 'Engineer responsive Next.js interfaces with fluid GSAP motion and clean semantics.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=960&format=auto',
    alt: 'Front-end development and motion phase placeholder',
  },
  {
    num: '04',
    title: 'Launch',
    text: 'Optimize performance, accessibility, and SEO so the site ships fast and scales.',
    image: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=960&format=auto',
    alt: 'Launch and optimization phase placeholder',
  },
];

// Placeholder craft highlights — replace labels, images, and alt text with your own visuals.
const CRAFT_CARDS = [
  {
    label: 'Brand Systems',
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_ocean-wave_02.jpg?width=1920&format=auto',
    alt: 'Brand systems showcase placeholder',
  },
  {
    label: 'Interactive Motion',
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=1920&format=auto',
    alt: 'Interactive motion showcase placeholder',
  },
  {
    label: 'Responsive Craft',
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/product_tennis-racket_03.jpg?width=1920&format=auto',
    alt: 'Responsive web craft showcase placeholder',
  },
  {
    label: 'Design Engineering',
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=1920&format=auto',
    alt: 'Design engineering showcase placeholder',
  },
  {
    label: 'Speed & Clarity',
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/texture_grass_01.jpg?width=1920&format=auto',
    alt: 'Web performance showcase placeholder',
  },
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
        mark="G"
        wordmark="Gowtham"
        links={NAV_LINKS}
        ctaLabel="Contact"
        ctaHref="#contact"
        heroTheme="light"
        hideStartRef={footerRef}
      />

      <main id="main-content" className="site_main">
        {/* 1. Hero Section */}
        <ScaleSlider id="top" images={HERO_SLIDES} minScale={0.3} autoplay={0.0016} focusY={0.22}>
          <div className="max-w-[min(640px,92vw)] md:max-w-[min(720px,62vw)]">
            <TextReveal
              variant="inline"
              as="p"
              trigger="mount"
              type="words"
              stagger={0.04}
              duration={0.65}
              className="type-eyebrow mb-3"
            >
              Independent web designer &amp; Developer
            </TextReveal>

            <h1 className="type-h1 text-[var(--site-ink)]">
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
              className="type-body mt-4 max-w-[38ch] text-[var(--site-grey)]"
            >
              I bring design thinking and technical craft together to bring your
              ideas online.
            </TextReveal>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--site-ink)] px-5 text-sm font-medium text-[var(--site-fg)] transition-colors hover:bg-[var(--site-accent)] hover:text-[var(--site-on-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
              >
                Start a project
              </a>
              <span className="type-caption">
                Direct collaboration, from idea to launch
              </span>
            </div>
          </div>
        </ScaleSlider>

        {/* 2. Projects Gallery */}
        <DiagonalGallery
          id="projects"
          step={110}
          duration={0.9}
          thumb={22}
          headlineTop="A collection"
          headlineBottom="of thoughtful work."
          photos={PROJECTS}
        />

        {/* 3. Process Rail */}
        <ProcessRail
          id="process"
          eyebrow="How every build happens"
          headingTop="Four stages"
          headingBottom="from idea to launch."
          headerNote="Select any stage or keep scrolling to see how strategy, design, and engineering connect."
          steps={PROCESS_STEPS}
          scrub={0.6}
          beadSize={10}
          sticky
          stagger={0.08}
        />

        {/* 4. Full-Bleed Editorial Manifesto */}
        <TextReveal
          id="manifesto"
          eyebrow="Design & Engineering"
          type="words"
          start="top 78%"
          stagger={0.08}
          duration={0.85}
        >
          Every website starts with clear structure, intentional motion and
          dependable code. I partner with founders and teams to turn{' '}
          <strong>ambitious ideas</strong> into{' '}
          <strong>fast, memorable digital experiences</strong>.
        </TextReveal>

        {/* 5. Stacking Cards Highlights */}
        <StackingCards
          id="highlights"
          ariaLabel="Craft highlights"
          cards={CRAFT_CARDS}
          stepHeight={50}
          scrub={0.5}
          radius={16}
        />
      </main>

      {/* 6. Footer */}
      <footer ref={footerRef} id="contact" className="site_footer">
        <div className="site_footer_grid">
          <div className="site_footer_brand">
            <TextReveal
              variant="inline"
              as="h2"
              type="words"
              start="top 88%"
              stagger={0.06}
              className="site_footer_heading type-h2"
            >
              Let&rsquo;s build something worth visiting.
            </TextReveal>

            <TextReveal
              variant="inline"
              as="p"
              type="lines"
              start="top 90%"
              stagger={0.08}
              className="site_footer_sub type-body"
            >
              Available for select freelance websites, brand experiences, and
              front-end engineering partnerships. Remote-friendly, worldwide.
            </TextReveal>
          </div>

          <div className="site_footer_cols">
            <div>
              <h3 className="site_footer_col_title type-eyebrow">Sections</h3>
              <ul className="site_footer_list">
                <li>
                  <a className="site_footer_link type-body" href="#top">
                    Overview
                  </a>
                </li>
                <li>
                  <a className="site_footer_link type-body" href="#projects">
                    Selected work
                  </a>
                </li>
                <li>
                  <a className="site_footer_link type-body" href="#process">
                    Process
                  </a>
                </li>
                <li>
                  <a className="site_footer_link type-body" href="#manifesto">
                    Approach
                  </a>
                </li>
                <li>
                  <a className="site_footer_link type-body" href="#highlights">
                    Highlights
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site_footer_col_title type-eyebrow">Capabilities</h3>
              <ul className="site_footer_list">
                <li>
                  <span className="type-body text-[var(--site-grey)]">
                    Web &amp; UI Design
                  </span>
                </li>
                <li>
                  <span className="type-body text-[var(--site-grey)]">
                    Interactive Motion
                  </span>
                </li>
                <li>
                  <span className="type-body text-[var(--site-grey)]">
                    Next.js Development
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="site_footer_col_title type-eyebrow">Contact</h3>
              <ul className="site_footer_list">
                <li>
                  <a
                    className="site_footer_link type-body"
                    href="mailto:hello@example.com"
                  >
                    hello@example.com
                  </a>
                </li>
                <li>
                  <span className="type-body text-[var(--site-grey)]">
                    Booking new projects
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site_footer_bottom type-caption">
          <span>© 2026 Gowtham — Web Design &amp; Development</span>
          <span>Switzer &amp; Geist Serif</span>
        </div>
      </footer>
    </div>
  );
}

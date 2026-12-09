'use client';

import { forwardRef } from 'react';
import Link from 'next/link';
import TextReveal from './annnimate/text-reveal/text-reveal';
import DinoGame from './DinoGame';

const Footer = forwardRef<HTMLElement>(function Footer(_, ref) {
  return (
    <footer ref={ref} id="contact" className="site_footer">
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
                <Link className="site_footer_link type-body" href="/">
                  Overview
                </Link>
              </li>
              <li>
                <Link className="site_footer_link type-body" href="/works">
                  Selected works
                </Link>
              </li>
              <li>
                <Link className="site_footer_link type-body" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="site_footer_link type-body" href="/#process">
                  Process
                </Link>
              </li>
              <li>
                <Link className="site_footer_link type-body" href="/#manifesto">
                  Approach
                </Link>
              </li>
              <li>
                <Link className="site_footer_link type-body" href="/#highlights">
                  Highlights
                </Link>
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
                <Link className="site_footer_link type-body" href="/contact">
                  Start a project
                </Link>
              </li>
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

      {/* Playable Chrome Offline Dino Game */}
      <DinoGame />

      <div className="site_footer_bottom type-caption">
        <span>© 2026 Gowtham — Web Design &amp; Development</span>
      </div>
    </footer>
  );
});

export default Footer;

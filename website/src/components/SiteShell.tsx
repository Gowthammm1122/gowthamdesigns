'use client';

import { Suspense, useRef, type ReactNode } from 'react';
import FloatingNavbar from './annnimate/floating-navbar/floating-navbar';
import Footer from './Footer';
import { SITE_NAV_LINKS } from '@/data/works';

export default function SiteShell({ children }: { children: ReactNode }) {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <>
      <a className="skip_link" href="#main-content">
        Skip to main content
      </a>

      <Suspense fallback={null}>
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
      </Suspense>

      <main id="main-content" className="site_main flex-1">
        {children}
      </main>

      <Footer ref={footerRef} />
    </>
  );
}

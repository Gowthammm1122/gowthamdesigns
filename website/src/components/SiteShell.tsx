'use client';

import { useRef, type ReactNode } from 'react';
import FloatingNavbar from './FloatingNavbar';
import Footer from './Footer';
import { SITE_NAV_LINKS, SITE_SOCIAL_LINKS } from '@/data/works';

export default function SiteShell({ children }: { children: ReactNode }) {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <>
      <a className="skip_link" href="#main-content">
        Skip to main content
      </a>

      <FloatingNavbar
        threshold={80}
        duration={0.55}
        ease="power3.out"
        mark="G"
        wordmark="Gowtham"
        logoHref="/"
        links={SITE_NAV_LINKS}
        socialLinks={SITE_SOCIAL_LINKS}
        ctaLabel="Contact"
        ctaHref="/contact"
        heroTheme="light"
        hideStartRef={footerRef}
      />

      <main id="main-content" className="site_main flex-1">
        {children}
      </main>

      <Footer ref={footerRef} />
    </>
  );
}

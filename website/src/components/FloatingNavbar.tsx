'use client';

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type RefObject,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export interface FloatingNavbarLink {
  label: string;
  href?: string;
}

export interface FloatingNavbarSocialLink {
  type: 'whatsapp' | 'linkedin';
  label: string;
  href: string;
}

export interface FloatingNavbarProps {
  className?: string;
  threshold?: number;
  duration?: number;
  ease?: string;
  mark?: string;
  wordmark?: string;
  logoHref?: string;
  links?: FloatingNavbarLink[];
  socialLinks?: FloatingNavbarSocialLink[];
  ctaLabel?: string;
  ctaHref?: string;
  heroTheme?: 'light' | 'dark';
  hideStartRef?: RefObject<HTMLElement | null> | null;
  hideStart?: HTMLElement | null;
}

export interface FloatingNavbarHandle {
  dock: () => void;
  undock: () => void;
  refresh: () => void;
}

function SocialIcon({ type }: { type: 'whatsapp' | 'linkedin' }) {
  if (type === 'whatsapp') {
    return (
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.82 14.01c-.24.68-1.41 1.3-1.96 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.68-.62-2.95-1.27-4.88-4.24-5.03-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.35.07.12.07.72-.17 1.4Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

const FloatingNavbar = forwardRef<FloatingNavbarHandle, FloatingNavbarProps>(
  function FloatingNavbar(
    {
      className = '',
      threshold = 80,
      duration = 0.52,
      ease = 'power3.out',
      mark = '',
      wordmark = '',
      logoHref = '/',
      links = [],
      socialLinks = [],
      ctaLabel = '',
      ctaHref = '/contact',
      heroTheme = 'light',
      hideStartRef = null,
      hideStart = null,
    },
    ref
  ) {
    const pathname = usePathname();
    const headerRef = useRef<HTMLElement | null>(null);
    const pillBgRef = useRef<HTMLDivElement | null>(null);
    const rowRef = useRef<HTMLDivElement | null>(null);
    const logoRef = useRef<HTMLAnchorElement | null>(null);
    const markRef = useRef<HTMLSpanElement | null>(null);
    const tailRef = useRef<HTMLSpanElement | null>(null);
    const linksRef = useRef<HTMLElement | null>(null);
    const actionsRef = useRef<HTMLDivElement | null>(null);
    const ctaRef = useRef<HTMLAnchorElement | null>(null);
    const mobileMenuRef = useRef<HTMLUListElement | null>(null);
    const controlsRef = useRef<FloatingNavbarHandle | null>(null);

    const keep = mark && wordmark.indexOf(mark) === 0 ? mark : wordmark.charAt(0);
    const rest = wordmark.slice(keep.length);

    useImperativeHandle(ref, () => ({
      dock: () => controlsRef.current?.dock(),
      undock: () => controlsRef.current?.undock(),
      refresh: () => controlsRef.current?.refresh(),
    }));

    useGSAP(
      () => {
        const header = headerRef.current;
        const pillBg = pillBgRef.current;
        const row = rowRef.current;
        const logo = logoRef.current;
        const markEl = markRef.current;
        const tailEl = tailRef.current;
        const linksEl = linksRef.current;
        const actionsEl = actionsRef.current;
        const ctaEl = ctaRef.current;
        if (!header || !pillBg || !row || !logo || !markEl || !actionsEl) return;

        let activeTl: gsap.core.Timeline | null = null;
        let isDocked = false;

        function createTimeline(): gsap.core.Timeline {
          gsap.set([row, logo, linksEl, actionsEl].filter(Boolean), { x: 0, y: 0 });
          if (tailEl) gsap.set(tailEl, { xPercent: 0, opacity: 1 });
          gsap.set(row, { color: heroTheme === 'light' ? '#141314' : '#f2f2ef' });
          if (ctaEl) {
            gsap.set(ctaEl, {
              backgroundColor: 'rgba(20, 19, 20, 0.08)',
              color: 'inherit',
            });
          }

          const vw = header!.offsetWidth;
          const barH = header!.offsetHeight;
          const isMobile = vw < 768;

          const markRect = markEl!.getBoundingClientRect();
          const linksRect =
            !isMobile && linksEl && linksEl.offsetWidth > 0
              ? linksEl.getBoundingClientRect()
              : null;
          const actionsRect = actionsEl!.getBoundingClientRect();

          const gap = isMobile ? 16 : 24;
          const padLeft = 20;
          const padRight = 8;
          const pillH = 50;
          const pillTop = 12;

          const contentW =
            markRect.width +
            (linksRect ? gap + linksRect.width : 0) +
            gap +
            actionsRect.width;
          const pillW = Math.min(vw - 24, contentW + padLeft + padRight);
          const pillLeft = (vw - pillW) / 2;

          const targetLogoX = pillLeft + padLeft - markRect.left;
          const targetLinksX = linksRect
            ? pillLeft + padLeft + markRect.width + gap - linksRect.left
            : 0;
          const targetActionsX =
            pillLeft + pillW - padRight - actionsRect.width - actionsRect.left;
          const targetRowY = pillTop + pillH / 2 - barH / 2;

          gsap.set(pillBg, {
            x: 0,
            y: 0,
            width: vw,
            height: barH,
            borderRadius: 0,
            opacity: 0,
          });

          const nextTl = gsap.timeline({
            paused: true,
            defaults: { duration, ease, force3D: true },
          });

          nextTl
            .to(
              pillBg,
              {
                x: pillLeft,
                y: pillTop,
                width: pillW,
                height: pillH,
                borderRadius: pillH / 2,
                opacity: 1,
              },
              0
            )
            .to(row, { y: targetRowY, color: '#f2f2ef' }, 0)
            .to(logo, { x: targetLogoX }, 0)
            .to(actionsEl, { x: targetActionsX }, 0);

          if (linksEl && linksRect) {
            nextTl.to(linksEl, { x: targetLinksX }, 0);
          }

          if (tailEl) {
            nextTl.to(
              tailEl,
              {
                xPercent: -100,
                opacity: 0,
                duration: duration * 0.65,
              },
              0
            );
          }

          if (ctaEl) {
            nextTl.to(
              ctaEl,
              {
                backgroundColor: '#33452d',
                color: '#dee1da',
              },
              0
            );
          }

          if (isDocked) nextTl.progress(1);
          return nextTl;
        }

        function rebuild() {
          activeTl?.kill();
          activeTl = createTimeline();
        }

        function dock() {
          if (isDocked || !activeTl) return;
          isDocked = true;
          activeTl.play();
        }

        function undock() {
          if (!isDocked || !activeTl) return;
          isDocked = false;
          activeTl.reverse();
        }

        function hideHeader() {
          gsap.to(header, {
            yPercent: -105,
            duration: 0.38,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }

        function showHeader() {
          gsap.to(header, {
            yPercent: 0,
            duration: 0.38,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        }

        // Always start visible on mount / route change
        gsap.killTweensOf(header);
        gsap.set(header, { yPercent: 0 });

        activeTl = createTimeline();

        if (window.scrollY >= threshold) {
          isDocked = true;
          activeTl.progress(1);
        }

        const releaseAt = Math.max(1, threshold - 24);
        const dockTrigger = ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            const y = self.scroll();
            if (!isDocked && y >= threshold) dock();
            else if (isDocked && y < releaseAt) undock();
            if (y < threshold) showHeader();
          },
        });

        const section = hideStart || hideStartRef?.current;
        const hideTrigger = section
          ? ScrollTrigger.create({
              trigger: section,
              start: 'top top',
              end: 'max',
              onUpdate: (self) => {
                // Never hide at top of page or if content has not settled below threshold
                if (self.scroll() <= threshold) {
                  showHeader();
                  return;
                }
                if (self.direction === 1) hideHeader();
                else showHeader();
              },
              onLeaveBack: () => {
                showHeader();
              },
            })
          : null;

        const onRefreshSync = () => {
          if (window.scrollY <= threshold) {
            gsap.killTweensOf(header);
            gsap.set(header, { yPercent: 0 });
          }
        };
        ScrollTrigger.addEventListener('refresh', onRefreshSync);

        let resizeTimer: ReturnType<typeof setTimeout>;
        const onResize = () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(rebuild, 120);
        };
        window.addEventListener('resize', onResize);

        controlsRef.current = { dock, undock, refresh: rebuild };

        return () => {
          clearTimeout(resizeTimer);
          window.removeEventListener('resize', onResize);
          ScrollTrigger.removeEventListener('refresh', onRefreshSync);
          dockTrigger.kill();
          hideTrigger?.kill();
          activeTl?.kill();
          gsap.killTweensOf(header);
          gsap.set(header, { yPercent: 0 });
        };
      },
      {
        scope: headerRef,
        dependencies: [threshold, duration, ease, heroTheme, hideStart, hideStartRef, pathname],
      }
    );

    useEffect(() => {
      if (headerRef.current) gsap.set(headerRef.current, { yPercent: 0 });
      closeMobileMenu();
    }, [pathname]);

    function closeMobileMenu() {
      const menu = mobileMenuRef.current;
      if (menu && typeof menu.hidePopover === 'function') {
        try {
          menu.hidePopover();
        } catch {
          // Already closed
        }
      }
    }

    return (
      <header
        ref={headerRef}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 h-[72px] md:h-[92px] ${className}`}
      >
        {/* GPU-Animated Floating Pill Surface */}
        <div
          ref={pillBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 border border-white/12 bg-[#141314]/82 shadow-[0_12px_32px_rgba(0,0,0,0.18)] backdrop-blur-md will-change-transform"
        />

        {/* Static 3-Column Grid (Never Reflows) */}
        <div
          ref={rowRef}
          className="relative grid h-full w-full grid-cols-[1fr_auto] items-center px-[var(--site-margin,clamp(20px,2.8vw,48px))] md:grid-cols-[1fr_auto_1fr]"
        >
          {/* Logo */}
          <Link
            ref={logoRef}
            href={logoHref}
            aria-label={wordmark}
            className="pointer-events-auto inline-flex items-baseline justify-self-start text-[20px] font-semibold leading-none tracking-[-0.04em] will-change-transform"
          >
            <span ref={markRef} className="inline-block">
              {keep}
            </span>
            {rest ? (
              <span className="inline-block overflow-hidden [clip-path:inset(-0.3em_0_-0.3em_0)]">
                <span ref={tailRef} className="inline-block will-change-transform">
                  {rest}
                </span>
              </span>
            ) : null}
          </Link>

          {/* Center Links */}
          <nav
            ref={linksRef}
            aria-label="Primary"
            className="hidden will-change-transform md:block"
          >
            <ul className="flex items-center gap-7">
              {links.map((link) => {
                const href = link.href || '#';
                const isActive =
                  href === '/works'
                    ? pathname === '/works' || pathname.startsWith('/works/')
                    : href !== '/' &&
                      !href.startsWith('/#') &&
                      !href.startsWith('#') &&
                      pathname === href;
                return (
                  <li key={link.label}>
                    <Link
                      href={href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`pointer-events-auto text-[14px] font-medium tracking-[-0.01em] transition-opacity duration-200 ${
                        isActive
                          ? 'opacity-100 underline decoration-[1.5px] underline-offset-[6px]'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Actions (Socials + Mobile Menu + CTA) */}
          <div
            ref={actionsRef}
            className="pointer-events-auto flex items-center gap-2 justify-self-end will-change-transform"
          >
            {socialLinks.length > 0 ? (
              <div className="hidden items-center gap-1.5 md:flex" aria-label="Social links">
                {socialLinks.map((item) => (
                  <a
                    key={item.type}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-current/10 transition-colors hover:bg-current/20"
                  >
                    <SocialIcon type={item.type} />
                  </a>
                ))}
              </div>
            ) : null}

            <button
              type="button"
              popoverTarget="fnb-mobile-menu"
              popoverTargetAction="toggle"
              aria-controls="fnb-mobile-menu"
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-current/10 px-3.5 text-[13px] font-medium md:hidden"
            >
              Menu
            </button>

            <Link
              ref={ctaRef}
              href={ctaHref}
              aria-current={pathname === ctaHref ? 'page' : undefined}
              className="inline-flex h-9 items-center rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-opacity hover:opacity-90"
            >
              {ctaLabel}
            </Link>
          </div>

          {/* Native Mobile Popover Menu */}
          <ul
            ref={mobileMenuRef}
            id="fnb-mobile-menu"
            popover="auto"
            className="fixed inset-auto top-[4.75rem] right-[var(--site-margin,20px)] m-0 w-[min(76dvw,17rem)] list-none rounded-[18px] border border-white/15 bg-[#141314]/95 p-2.5 text-[#f2f2ef] shadow-2xl backdrop-blur-md"
          >
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href || '#'}
                  onClick={closeMobileMenu}
                  className="block rounded-[12px] px-3.5 py-3 text-[15px] font-medium hover:bg-white/10"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {socialLinks.map((item) => (
              <li key={item.type}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-[15px] font-medium hover:bg-white/10"
                >
                  <span>{item.label}</span>
                  <SocialIcon type={item.type} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    );
  }
);

export default FloatingNavbar;

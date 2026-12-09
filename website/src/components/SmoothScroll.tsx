'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LenisWindowGlobal {
  version?: string;
  horizontal?: boolean;
  snap?: boolean;
  touch?: boolean;
  scrollTo?: Lenis['scrollTo'];
}

export default function SmoothScroll() {
  const pathname = usePathname();
  const isStudio = Boolean(pathname?.startsWith('/studio'));
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (isStudio) return undefined;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;

    // Expose scrollTo on window.lenis for GSAP sections such as StackingCards and ProcessRail
    const win = window as unknown as { lenis?: LenisWindowGlobal };
    const boundScrollTo = lenis.scrollTo.bind(lenis);
    win.lenis = Object.assign(win.lenis ?? {}, { scrollTo: boundScrollTo });

    const unsubscribeScroll = lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      unsubscribeScroll();
      if (win.lenis && win.lenis.scrollTo === boundScrollTo) {
        delete win.lenis.scrollTo;
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isStudio]);

  useEffect(() => {
    if (isStudio) return undefined;
    const frame = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [isStudio, pathname]);

  return null;
}

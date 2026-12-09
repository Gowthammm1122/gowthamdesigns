import type { RefObject } from 'react';

export interface FloatingNavbarLink {
  label: string;
  href?: string;
}

export interface FloatingNavbarProps {
  className?: string;
  threshold?: number;
  duration?: number;
  ease?: string;
  mode?: 'toggle' | 'scrub';
  offset?: number;
  mark?: string;
  wordmark?: string;
  logoHref?: string;
  links?: FloatingNavbarLink[];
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
  demo: () => unknown;
}

declare const FloatingNavbar: import('react').ForwardRefExoticComponent<
  FloatingNavbarProps & import('react').RefAttributes<FloatingNavbarHandle>
>;

export default FloatingNavbar;

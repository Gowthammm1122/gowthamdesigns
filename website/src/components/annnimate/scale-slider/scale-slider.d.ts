import type { ReactNode } from 'react';

export interface ScaleSliderImage {
  src: string;
  alt?: string;
}

export interface ScaleSliderProps {
  id?: string;
  className?: string;
  images?: Array<string | ScaleSliderImage>;
  direction?: 'rtl' | 'ltr';
  count?: 'auto' | number;
  minScale?: number;
  autoplay?: number;
  drag?: number;
  scroll?: number;
  focusY?: number;
  radius?: number;
  parallax?: number;
  children?: ReactNode;
}

export interface ScaleSliderHandle {
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
}

declare const ScaleSlider: import('react').ForwardRefExoticComponent<
  ScaleSliderProps & import('react').RefAttributes<ScaleSliderHandle>
>;

export default ScaleSlider;

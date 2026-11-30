import type { ElementType, ReactNode } from 'react';

export interface TextRevealProps {
  id?: string;
  className?: string;
  children: ReactNode;
  variant?: 'section' | 'inline';
  as?: ElementType;
  eyebrow?: string;
  trigger?: 'scroll' | 'mount';
  type?: 'lines' | 'words' | 'chars';
  start?: string;
  end?: string;
  scrub?: boolean | number;
  duration?: number;
  stagger?: number;
  delay?: number;
  ease?: string;
  yPercent?: number;
  markers?: boolean;
  onComplete?: () => void;
}

export default function TextReveal(props: TextRevealProps): ReactNode;

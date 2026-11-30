import type { ReactNode } from 'react';

export interface ProcessRailStep {
  num?: string;
  title: string;
  text: string;
  image?: string;
  alt?: string;
}

export interface ProcessRailProps {
  id?: string;
  className?: string;
  eyebrow?: string;
  headingTop?: string;
  headingBottom?: string;
  headerNote?: string;
  steps?: ProcessRailStep[];
  scrub?: number;
  beadSize?: number;
  sticky?: boolean;
  stagger?: number;
  disable?: string;
}

export default function ProcessRail(props: ProcessRailProps): ReactNode;

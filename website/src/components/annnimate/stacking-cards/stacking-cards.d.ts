export interface StackingCardItem {
  label: string;
  description?: string;
  src: string;
  alt?: string;
}

export interface StackingCardsProps {
  id?: string;
  className?: string;
  eyebrow?: string;
  headingTop?: string;
  headingBottom?: string;
  intro?: string;
  showCardLabel?: boolean;
  cards?: StackingCardItem[];
  ariaLabel?: string;
  stepHeight?: number;
  scrub?: number;
  tilt?: number;
  zoom?: number;
  drop?: number;
  drift?: number;
  shrink?: number;
  shade?: number;
  radius?: number;
  labelDelay?: number;
  disable?: string;
}

export interface StackingCardsHandle {
  refresh: () => void;
}

declare const StackingCards: import('react').ForwardRefExoticComponent<
  StackingCardsProps & import('react').RefAttributes<StackingCardsHandle>
>;

export default StackingCards;

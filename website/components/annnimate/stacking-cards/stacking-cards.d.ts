export interface StackingCardItem {
  label: string;
  src: string;
  alt?: string;
}

export interface StackingCardsProps {
  id?: string;
  className?: string;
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

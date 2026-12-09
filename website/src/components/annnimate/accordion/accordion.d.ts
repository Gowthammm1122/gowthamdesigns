import type { ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

export interface AccordionItemProps {
  children: ReactNode;
  defaultOpen?: boolean;
  duration?: number;
  ease?: string;
  iconMode?: 'rotate' | 'fade' | 'both' | 'none';
  iconRotation?: number;
  enableStagger?: boolean;
  staggerDuration?: number;
  staggerDelay?: number;
  staggerEase?: string;
  staggerYPercent?: number;
  staggerStartDelay?: number;
  onOpen?: () => void;
  onClose?: () => void;
}

export interface AccordionTriggerProps {
  children: ReactNode;
  className?: string;
}

export interface AccordionContentProps {
  children: ReactNode;
  className?: string;
}

export interface AccordionItemHandle {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: () => boolean;
}

export interface AccordionProps {
  className?: string;
  children: ReactNode;
  allowMultiple?: boolean;
  duration?: number;
  ease?: string;
  iconMode?: 'rotate' | 'fade' | 'both' | 'none';
  iconRotation?: number;
}

declare const Accordion: ((props: AccordionProps) => ReactNode) & {
  Item: ForwardRefExoticComponent<
    AccordionItemProps & RefAttributes<AccordionItemHandle>
  >;
  Trigger: (props: AccordionTriggerProps) => ReactNode;
  Content: (props: AccordionContentProps) => ReactNode;
};

export default Accordion;

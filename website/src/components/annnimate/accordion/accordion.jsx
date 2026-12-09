'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './accordion.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);

function refreshLayout() {
  ScrollTrigger.refresh();
}

function AccordionTrigger({ children, className = '' }) {
  const item = useContext(AccordionItemContext);
  if (!item) return null;

  return (
    <button
      id={item.triggerId}
      type="button"
      onClick={item.toggle}
      aria-expanded={item.isOpen}
      aria-controls={item.panelId}
      className={`accordion_trigger ${className}`.trim()}
    >
      <span className="accordion_title">{children}</span>
      <svg
        aria-hidden="true"
        data-anm-accordion-icon
        className="accordion_icon"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          data-anm-accordion-icon-vertical
          d="M8 1V15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-anm-accordion-icon-horizontal
          d="M1 8H15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

function AccordionContent({ children, className = '' }) {
  const item = useContext(AccordionItemContext);
  if (!item) return null;

  return (
    <div
      id={item.panelId}
      role="region"
      aria-labelledby={item.triggerId}
      data-anm-accordion-content
      className={`accordion_content ${className}`.trim()}
    >
      <p data-anm-accordion-text className="accordion_text">
        {children}
      </p>
    </div>
  );
}

const AccordionItem = forwardRef(function AccordionItem(
  {
    children,
    defaultOpen = false,
    duration,
    ease,
    iconMode,
    iconRotation,
    enableStagger = false,
    staggerDuration = 0.45,
    staggerDelay = 0.08,
    staggerEase = 'expo.out',
    staggerYPercent = 110,
    staggerStartDelay = 160,
    onOpen,
    onClose,
  },
  ref,
) {
  const ctx = useContext(AccordionContext);
  const resolvedDuration = duration ?? ctx?.duration ?? 0.5;
  const resolvedEase = ease ?? ctx?.ease ?? 'expo.inOut';
  const resolvedIconMode = iconMode ?? ctx?.iconMode ?? 'both';
  const resolvedIconRotation = iconRotation ?? ctx?.iconRotation ?? -180;

  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const panelId = `${baseId}-panel`;

  const itemRef = useRef(null);
  const controlsRef = useRef(null);
  const isOpenRef = useRef(defaultOpen);
  const [isOpen, setIsOpen] = useState(defaultOpen);

  useGSAP(
    () => {
      const root = itemRef.current;
      if (!root) return;

      const contentEl = root.querySelector('[data-anm-accordion-content]');
      const iconEl = root.querySelector('[data-anm-accordion-icon]');
      const verticalBarEl = root.querySelector(
        '[data-anm-accordion-icon-vertical]',
      );
      const textEl = root.querySelector('[data-anm-accordion-text]');

      if (!contentEl) return;

      let splitInstance = null;
      let textTl = null;
      let staggerTimer = null;

      const resetTextStagger = () => {
        if (staggerTimer) {
          window.clearTimeout(staggerTimer);
          staggerTimer = null;
        }
        if (textTl) {
          textTl.kill();
          textTl = null;
        }
        if (splitInstance) {
          splitInstance.revert();
          splitInstance = null;
        }
      };

      const animateTextStagger = () => {
        if (!enableStagger || !textEl) return;
        resetTextStagger();

        splitInstance = SplitText.create(textEl, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'accordion_split_line',
        });

        const lines = splitInstance.lines;
        if (!lines.length) return;

        gsap.set(lines, { yPercent: staggerYPercent, force3D: true });
        textTl = gsap.to(lines, {
          yPercent: 0,
          duration: staggerDuration,
          stagger: staggerDelay,
          ease: staggerEase,
          force3D: true,
        });
      };

      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      let tl = null;

      if (reduced) {
        gsap.set(contentEl, {
          height: isOpenRef.current ? 'auto' : 0,
          overflow: 'hidden',
        });
        if (verticalBarEl) {
          gsap.set(verticalBarEl, { opacity: isOpenRef.current ? 0 : 1 });
        }
      } else {
        gsap.set(contentEl, {
          height: 0,
          overflow: 'hidden',
          force3D: true,
          willChange: 'height',
        });

        tl = gsap.timeline({
          paused: true,
          defaults: { duration: resolvedDuration, ease: resolvedEase },
          onComplete: refreshLayout,
          onReverseComplete: refreshLayout,
        });

        tl.to(
          contentEl,
          { height: 'auto', duration: resolvedDuration, ease: resolvedEase },
          0,
        );

        if (iconEl) {
          if (resolvedIconMode === 'rotate' || resolvedIconMode === 'both') {
            tl.to(
              iconEl,
              {
                rotation: resolvedIconRotation,
                duration: resolvedDuration,
                ease: resolvedEase,
              },
              0,
            );
          }
          if (
            (resolvedIconMode === 'fade' || resolvedIconMode === 'both') &&
            verticalBarEl
          ) {
            tl.to(
              verticalBarEl,
              {
                opacity: 0,
                duration: resolvedDuration * 0.5,
                ease: 'power2.inOut',
              },
              resolvedDuration * 0.25,
            );
          }
        }

        if (isOpenRef.current) {
          tl.progress(1);
        }
      }

      controlsRef.current = {
        playOpen: () => {
          if (tl) {
            tl.play();
            if (enableStagger) {
              staggerTimer = window.setTimeout(() => {
                document.fonts?.ready.then(animateTextStagger);
              }, staggerStartDelay);
            }
          } else {
            gsap.set(contentEl, { height: 'auto' });
            if (verticalBarEl) gsap.set(verticalBarEl, { opacity: 0 });
            refreshLayout();
          }
        },
        playClose: () => {
          if (tl) {
            resetTextStagger();
            tl.reverse();
          } else {
            gsap.set(contentEl, { height: 0 });
            if (verticalBarEl) gsap.set(verticalBarEl, { opacity: 1 });
            refreshLayout();
          }
        },
      };

      return () => {
        controlsRef.current = null;
        if (tl) tl.kill();
        resetTextStagger();
      };
    },
    {
      scope: itemRef,
      dependencies: [
        resolvedDuration,
        resolvedEase,
        resolvedIconMode,
        resolvedIconRotation,
        enableStagger,
        staggerDuration,
        staggerDelay,
        staggerEase,
        staggerYPercent,
        staggerStartDelay,
      ],
    },
  );

  const openItem = useCallback(() => {
    if (isOpenRef.current) return;
    isOpenRef.current = true;
    setIsOpen(true);
    ctx?.notifyOpen?.(baseId);
    onOpen?.();
    controlsRef.current?.playOpen();
  }, [baseId, ctx, onOpen]);

  const closeItem = useCallback(() => {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    setIsOpen(false);
    onClose?.();
    controlsRef.current?.playClose();
  }, [onClose]);

  const toggle = useCallback(() => {
    if (isOpenRef.current) {
      closeItem();
    } else {
      openItem();
    }
  }, [closeItem, openItem]);

  useEffect(() => {
    if (!ctx?.registerItem) return undefined;
    return ctx.registerItem(baseId, { close: closeItem });
  }, [baseId, closeItem, ctx]);

  useImperativeHandle(
    ref,
    () => ({
      open: openItem,
      close: closeItem,
      toggle,
      isOpen: () => isOpenRef.current,
    }),
    [closeItem, openItem, toggle],
  );

  const itemContextValue = useMemo(
    () => ({
      isOpen,
      toggle,
      triggerId,
      panelId,
    }),
    [isOpen, panelId, toggle, triggerId],
  );

  return (
    <AccordionItemContext.Provider value={itemContextValue}>
      <div ref={itemRef} className="accordion_item" data-anm-accordion-item>
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
});

export default function Accordion({
  className = '',
  children,
  allowMultiple = false,
  duration = 0.5,
  ease = 'expo.inOut',
  iconMode = 'both',
  iconRotation = -180,
}) {
  const itemsMapRef = useRef(new Map());

  const registerItem = useCallback((id, handle) => {
    itemsMapRef.current.set(id, handle);
    return () => {
      itemsMapRef.current.delete(id);
    };
  }, []);

  const notifyOpen = useCallback(
    (openedId) => {
      if (allowMultiple) return;
      itemsMapRef.current.forEach((handle, id) => {
        if (id !== openedId) {
          handle.close();
        }
      });
    },
    [allowMultiple],
  );

  const contextValue = useMemo(
    () => ({
      allowMultiple,
      duration,
      ease,
      iconMode,
      iconRotation,
      registerItem,
      notifyOpen,
    }),
    [allowMultiple, duration, ease, iconMode, iconRotation, notifyOpen, registerItem],
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        className={`accordion_section ${className}`.trim()}
        data-anm-accordion
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;

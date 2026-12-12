'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import './text-reveal.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

/**
 * TextReveal Component
 * Editorial line-masked SplitText reveal that works both as a full-bleed manifesto
 * section (`variant="section"`) and as an inline primitive (`variant="inline"`)
 * across headings, captions, and copy throughout the website.
 */
export default function TextReveal({
  id = undefined,
  className = '',
  children,
  variant = 'section',
  as: Tag = 'div',
  eyebrow = '',
  trigger = 'scroll',
  type = 'words',
  start = 'top 84%',
  end = '',
  scrub = false,
  duration = 0.8,
  stagger = 0.06,
  delay = 0,
  ease = 'expo.out',
  yPercent = 110,
  markers = false,
  onComplete = undefined,
}) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const splitRef = useRef(null);

  useGSAP(
    () => {
      if (!textRef.current) return undefined;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        gsap.set(textRef.current, { autoAlpha: 1 });
        return undefined;
      }

      let disposed = false;
      let tween = null;
      let targets = null;

      function init() {
        if (disposed || !textRef.current) return;

        const typesToSplit =
          type === 'lines'
            ? 'lines'
            : type === 'words'
              ? 'lines,words'
              : 'lines,words,chars';

        splitRef.current = new SplitText(textRef.current, {
          type: typesToSplit,
          linesClass: 'split-line',
          wordsClass: 'split-word',
          charsClass: 'split-char',
        });

        targets = splitRef.current[type];
        if (!targets || !targets.length) {
          gsap.set(textRef.current, { autoAlpha: 1 });
          return;
        }

        gsap.set(targets, {
          yPercent,
          force3D: true,
          willChange: 'transform',
        });
        gsap.set(textRef.current, { autoAlpha: 1 });

        const scrubValue =
          scrub === 'true' || scrub === true
            ? true
            : typeof scrub === 'number' || !Number.isNaN(parseFloat(scrub))
              ? parseFloat(scrub)
              : false;

        const tweenConfig = {
          yPercent: 0,
          duration,
          stagger,
          delay: trigger === 'mount' ? delay : 0,
          ease,
          force3D: true,
          onComplete: () => {
            if (targets) gsap.set(targets, { willChange: 'auto' });
            onComplete?.();
          },
        };

        if (trigger !== 'mount') {
          tweenConfig.scrollTrigger = {
            trigger: containerRef.current || textRef.current,
            start,
            end: end || undefined,
            scrub: scrubValue,
            once: !scrubValue,
            markers,
          };
        }

        tween = gsap.to(targets, tweenConfig);
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(init);
      } else {
        init();
      }

      return () => {
        disposed = true;
        if (tween) {
          if (tween.scrollTrigger) {
            tween.scrollTrigger.kill();
          }
          tween.kill();
        }
        if (targets) {
          gsap.killTweensOf(targets);
        }
        if (splitRef.current) {
          splitRef.current.revert();
          splitRef.current = null;
        }
      };
    },
    {
      scope: containerRef,
      dependencies: [
        variant,
        trigger,
        type,
        start,
        end,
        scrub,
        duration,
        stagger,
        delay,
        ease,
        yPercent,
        markers,
      ],
    }
  );

  if (variant === 'inline') {
    const InlineWrap = Tag === 'span' ? 'span' : 'div';
    return (
      <InlineWrap ref={containerRef} className={className ? className : undefined}>
        <Tag
          ref={textRef}
          data-anm-scroll-text-reveal
          data-anm-type={type}
          className="text_reveal_inline"
          style={{ visibility: 'hidden' }}
        >
          {children}
        </Tag>
      </InlineWrap>
    );
  }

  return (
    <section
      id={id}
      ref={containerRef}
      className={`text_reveal_wrap ${className}`.trim()}
    >
      {eyebrow ? <p className="text_reveal_eyebrow type-eyebrow">{eyebrow}</p> : null}
      <Tag
        ref={textRef}
        data-anm-scroll-text-reveal
        data-anm-type={type}
        className="text_reveal_text type-h2"
        style={{ visibility: 'hidden' }}
      >
        {children}
      </Tag>
    </section>
  );
}

'use client';

import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import TextReveal from '../text-reveal/text-reveal';
import './stacking-cards.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
  if (!CustomEase.get('annnimate')) {
    CustomEase.create('annnimate', 'M0,0 C0.3,0.9 0.1,1 1,1');
  }
}

const LABEL_OUT = 0.1;
const LABEL_RISE_DUR = 0.8;
const LABEL_DROP_DUR = 0.4;
const LABEL_HIDE = 120;
const COUNT_DUR = 0.6;
const CLICK_LOCK = 1.5;
const JUMP_DUR = 0.6;
const BREAKPOINTS = {
  mobile: '(max-width: 479px)',
  landscape: '(orientation: landscape) and (max-width: 767px)',
  tablet: '(max-width: 991px)',
  desktop: '(min-width: 992px)',
};

function readNum(value, fallback, min, max) {
  const v = parseFloat(value);
  return isNaN(v) ? fallback : Math.min(max, Math.max(min, v));
}

function pad2(i) {
  return (i < 10 ? '0' : '') + i;
}

function nameOf(card) {
  return card && card.label ? String(card.label).trim() : 'Card';
}

const StackingCards = forwardRef(function StackingCards(
  {
    id = undefined,
    className = '',
    eyebrow = '',
    headingTop = '',
    headingBottom = '',
    intro = '',
    showCardLabel = false,
    cards = [],
    ariaLabel = '',
    stepHeight = 50,
    scrub = 0.5,
    tilt = 2,
    zoom = 1.2,
    drop = 20,
    drift = 10,
    shrink = 1,
    shade = 0.5,
    radius = 4,
    labelDelay = 60,
    disable = '',
  },
  ref
) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const clipRefs = useRef([]);
  const figRefs = useRef([]);
  const imgRefs = useRef([]);
  const labelRefs = useRef([]);
  const textRefs = useRef([]);
  const numRefs = useRef([]);
  const tickRefs = useRef([]);
  const listItemRefs = useRef([]);
  const listBtnRefs = useRef([]);
  const apiRef = useRef(null);
  const [buildId, setBuildId] = useState(0);

  useImperativeHandle(
    ref,
    () => ({
      refresh: () => setBuildId((curr) => curr + 1),
    }),
    []
  );

  useGSAP(
    (context, contextSafe) => {
      const root = containerRef.current;
      const items = cards.map((card, i) => ({
        card: cardRefs.current[i],
        clip: clipRefs.current[i],
        fig: figRefs.current[i],
        img: imgRefs.current[i],
        label: labelRefs.current[i],
        text: textRefs.current[i],
        name: nameOf(card),
      }));
      if (!root || items.length < 2 || items.some((c) => !c.clip || !c.fig || !c.card)) return;
      const nums = items.map((_, i) => numRefs.current[i]).filter(Boolean);
      const ticks = items.map((_, i) => tickRefs.current[i]).filter(Boolean);
      const listItems = items.map((_, i) => listItemRefs.current[i]).filter(Boolean);
      const listBtns = items.map((_, i) => listBtnRefs.current[i]).filter(Boolean);

      const cfg = {
        stepHeight: readNum(stepHeight, 50, 20, 150),
        tilt: readNum(tilt, 2, -10, 10),
        zoom: readNum(zoom, 1.2, 1, 2),
        drop: readNum(drop, 20, 0, 60),
        drift: readNum(drift, 10, 0, 30),
        labelDelay: readNum(labelDelay, 60, 0, 95) / 100,
        scrub: readNum(scrub, 0.5, 0, 3),
        disable: disable || '',
      };

      CustomEase.create('annnimate', 'M0,0 C0.3,0.9 0.1,1 1,1');

      const n = items.length;
      const risen = [];
      let tl = null;
      let active = -1;
      let lockTo = -1;
      let lockUntil = 0;
      let lastY = null;

      function isDisabled(conditions) {
        if (!cfg.disable) return false;
        return cfg.disable.split(',').some((v) => conditions[v.trim()]);
      }

      function scrollToY(y) {
        if (typeof window.lenis?.scrollTo === 'function') {
          window.lenis.scrollTo(y, {
            duration: JUMP_DUR,
            easing: (t) => 1 - Math.pow(1 - t, 3),
          });
          return;
        }
        const scroller = document.querySelector('[data-transition-content]');
        if (scroller && scroller.scrollHeight > scroller.clientHeight) {
          scroller.scrollTo({ top: y, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }

      function buildStep(out, inc, i) {
        const step = gsap.timeline({
          data: { label: inc.name + ' slides over ' + out.name },
        });
        step.fromTo(
          inc.card,
          { yPercent: 101, y: 0 },
          { yPercent: 0, y: 0, duration: 1, ease: 'none', force3D: true },
          0
        );
        if (cfg.drift && inc.img) {
          step.fromTo(
            inc.img,
            { yPercent: -cfg.drift, y: 0, scale: 1 + cfg.drift / 50 },
            { yPercent: 0, y: 0, scale: 1, duration: 1, ease: 'none', force3D: true },
            0
          );
        }
        step.fromTo(
          out.clip,
          { rotation: 0, yPercent: 0, y: 0, '--stk-c': 0 },
          {
            rotation: cfg.tilt,
            yPercent: cfg.drop,
            y: 0,
            '--stk-c': 1,
            duration: 1,
            ease: 'none',
            force3D: true,
          },
          0
        );
        step.fromTo(
          out.fig,
          { scale: 1, rotation: 0 },
          { scale: cfg.zoom, rotation: cfg.tilt, duration: 1, ease: 'none', force3D: true },
          0
        );
        if (out.label) {
          step.fromTo(
            out.label,
            { opacity: 1 },
            { opacity: 0, duration: LABEL_OUT, ease: 'none' },
            0
          );
        }
        if (ticks[i]) {
          step.fromTo(ticks[i], { '--stk-f': 0 }, { '--stk-f': 1, duration: 1, ease: 'none' }, 0);
        }
        return step;
      }

      function setLabel(i, up, now) {
        const text = items[i].text;
        if (!text || risen[i] === up) return;
        risen[i] = up;
        const yPercent = up ? 0 : LABEL_HIDE;
        if (now) gsap.set(text, { yPercent, y: 0, overwrite: true });
        else
          gsap.to(text, {
            yPercent,
            y: 0,
            duration: up ? LABEL_RISE_DUR : LABEL_DROP_DUR,
            ease: 'annnimate',
            overwrite: true,
          });
      }

      function setActive(i, now) {
        if (i === active) return;
        const prev = active;
        const dir = i > prev ? 1 : -1;
        active = i;
        ticks.forEach((t, k) => {
          if (k === i) t.setAttribute('aria-current', 'true');
          else t.removeAttribute('aria-current');
        });
        listItems.forEach((li, k) => {
          li.classList.toggle('is-active', k === i);
        });
        listBtns.forEach((btn, k) => {
          if (k === i) btn.setAttribute('aria-current', 'true');
          else btn.removeAttribute('aria-current');
        });
        if (!nums.length) return;
        if (now || prev < 0) {
          nums.forEach((d, k) =>
            gsap.set(d, { yPercent: k === i ? 0 : 100, y: 0, overwrite: true })
          );
          return;
        }
        gsap.to(nums[prev], {
          yPercent: -100 * dir,
          y: 0,
          duration: COUNT_DUR,
          ease: 'annnimate',
          overwrite: true,
        });
        gsap.fromTo(
          nums[i],
          { yPercent: 100 * dir, y: 0 },
          { yPercent: 0, y: 0, duration: COUNT_DUR, ease: 'annnimate', overwrite: true }
        );
      }

      function sync(self) {
        const y = self.scroll();
        const now = lastY === null || y === lastY;
        lastY = y;
        const pos = self.progress * (n - 1);
        for (let i = 1; i < n; i++) setLabel(i, pos >= i - 1 + cfg.labelDelay, now);
        if (lockTo >= 0) {
          if (Math.round(pos) !== lockTo && performance.now() < lockUntil) return;
          lockTo = -1;
        }
        setActive(Math.round(pos), now);
      }

      function scrollToCard(i) {
        const st = tl && tl.scrollTrigger;
        if (!st || i < 0) return;
        lockTo = i;
        lockUntil = performance.now() + CLICK_LOCK * 1000;
        setActive(i, false);
        scrollToY(st.start + (st.end - st.start) * (i / (n - 1)));
      }

      function build() {
        root.classList.remove('stk_is-static');
        root.style.setProperty('--stk-n', n);
        root.style.setProperty('--stk-step', cfg.stepHeight);
        tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: cfg.scrub || true,
            onUpdate: sync,
          },
        });
        for (let i = 1; i < n; i++) tl.add(buildStep(items[i - 1], items[i], i), i - 1);
        risen.length = 0;
        active = -1;
        lastY = null;
        sync(tl.scrollTrigger);
      }

      function teardown() {
        root.style.removeProperty('--stk-n');
        root.style.removeProperty('--stk-step');
        const rolled = nums.concat(items.map((c) => c.text).filter(Boolean));
        gsap.killTweensOf(rolled);
        gsap.set(rolled, { clearProps: 'transform' });
        ticks.forEach((t) => t.removeAttribute('aria-current'));
        listItems.forEach((li, k) => li.classList.toggle('is-active', k === 0));
        listBtns.forEach((btn) => btn.removeAttribute('aria-current'));
        tl = null;
      }

      function onVisibility() {
        if (document.hidden) gsap.globalTimeline.pause();
        else gsap.globalTimeline.resume();
      }

      apiRef.current = { scrollToCard: contextSafe(scrollToCard) };
      document.addEventListener('visibilitychange', onVisibility);

      const mm = gsap.matchMedia();
      mm.add(
        Object.assign(
          {
            motion: '(prefers-reduced-motion: no-preference)',
            reduce: '(prefers-reduced-motion: reduce)',
          },
          BREAKPOINTS
        ),
        (ctx) => {
          if (ctx.conditions.reduce || isDisabled(ctx.conditions)) {
            root.classList.add('stk_is-static');
            return undefined;
          }
          build();
          return teardown;
        }
      );

      return () => {
        apiRef.current = null;
        document.removeEventListener('visibilitychange', onVisibility);
        mm.revert();
        root.classList.remove('stk_is-static');
      };
    },
    {
      scope: containerRef,
      dependencies: [
        cards,
        stepHeight,
        scrub,
        tilt,
        zoom,
        drop,
        drift,
        labelDelay,
        disable,
        className,
        buildId,
      ],
      revertOnUpdate: true,
    }
  );

  const handleTick = useCallback((i) => {
    if (apiRef.current) apiRef.current.scrollToCard(i);
  }, []);

  const style = {
    '--stk-shrink': readNum(shrink, 1, 0, 2),
    '--stk-shade': readNum(shade, 0.5, 0, 1),
    '--stk-radius': readNum(radius, 4, 0, 40) + 'px',
  };

  const hasSide = Boolean(eyebrow || headingTop || intro || cards.some((c) => c.description));

  return (
    <section
      id={id}
      ref={containerRef}
      className={'stk_section' + (className ? ' ' + className : '')}
      data-anm-stacking-cards
      aria-label={ariaLabel || undefined}
      style={style}
    >
      <div className="stk_stage">
        <div className={hasSide ? 'stk_grid' : undefined}>
          {hasSide ? (
            <div className="stk_side">
              {eyebrow ? (
                <TextReveal
                  variant="inline"
                  as="p"
                  className="stk_eyebrow type-eyebrow"
                  type="words"
                  start="top 88%"
                  stagger={0.04}
                >
                  {eyebrow}
                </TextReveal>
              ) : null}

              {headingTop ? (
                <TextReveal
                  variant="inline"
                  as="h2"
                  className="stk_heading type-h2"
                  type="words"
                  start="top 86%"
                  stagger={0.06}
                >
                  {headingTop}{' '}
                  {headingBottom ? (
                    <span className="stk_heading_dim">{headingBottom}</span>
                  ) : null}
                </TextReveal>
              ) : null}

              {intro ? (
                <TextReveal
                  variant="inline"
                  as="p"
                  className="stk_intro type-body"
                  type="lines"
                  start="top 88%"
                  stagger={0.08}
                >
                  {intro}
                </TextReveal>
              ) : null}

              {cards.length ? (
                <ol className="stk_list" aria-label="Advantages list">
                  {cards.map((card, i) => (
                    <li
                      key={i}
                      ref={(el) => {
                        listItemRefs.current[i] = el;
                      }}
                      className={'stk_list_item' + (i === 0 ? ' is-active' : '')}
                    >
                      <button
                        ref={(el) => {
                          listBtnRefs.current[i] = el;
                        }}
                        type="button"
                        className="stk_list_btn"
                        aria-current={i === 0 ? 'true' : undefined}
                        onClick={() => handleTick(i)}
                      >
                        <span className="stk_list_num type-caption">{pad2(i + 1)}</span>
                        <span className="stk_list_title type-body">{card.label}</span>
                        {card.description ? (
                          <span className="stk_list_desc type-caption">
                            {card.description}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
          ) : null}

          <div className="stk_view">
            <ol className="stk_frame">
              {cards.map((card, i) => (
                <li
                  key={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="stk_card"
                  data-anm-stk-card
                >
                  <div
                    ref={(el) => {
                      clipRefs.current[i] = el;
                    }}
                    className="stk_clip"
                    data-anm-stk-clip
                  >
                    <figure
                      ref={(el) => {
                        figRefs.current[i] = el;
                      }}
                      className="stk_fig"
                      data-anm-stk-fig
                    >
                      <img
                        ref={(el) => {
                          imgRefs.current[i] = el;
                        }}
                        className="stk_img"
                        src={card.src}
                        alt={card.alt || ''}
                        loading="lazy"
                        decoding="async"
                      />
                      {showCardLabel && card.label ? (
                        <figcaption
                          ref={(el) => {
                            labelRefs.current[i] = el;
                          }}
                          className="stk_label type-h3"
                          data-anm-stk-label
                        >
                          <span
                            ref={(el) => {
                              textRefs.current[i] = el;
                            }}
                            className="stk_label_text"
                          >
                            {card.label}
                          </span>
                        </figcaption>
                      ) : null}
                      <span className="stk_card_index type-caption" aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                    </figure>
                  </div>
                </li>
              ))}
            </ol>
            <nav className="stk_index" data-anm-stk-index aria-label="Card index">
              {cards.length >= 2 ? (
                <>
                  <span className="stk_count" aria-hidden="true">
                    <span className="stk_num">
                      {cards.map((_, i) => (
                        <span
                          key={i}
                          ref={(el) => {
                            numRefs.current[i] = el;
                          }}
                        >
                          {pad2(i + 1)}
                        </span>
                      ))}
                    </span>
                    <span className="stk_total">{'/ ' + pad2(cards.length)}</span>
                  </span>
                  <span className="stk_ticks">
                    {cards.map((card, i) => (
                      <button
                        key={i}
                        ref={(el) => {
                          tickRefs.current[i] = el;
                        }}
                        type="button"
                        className="stk_tick"
                        aria-label={nameOf(card)}
                        onClick={() => handleTick(i)}
                      />
                    ))}
                  </span>
                </>
              ) : null}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
});

export default StackingCards;

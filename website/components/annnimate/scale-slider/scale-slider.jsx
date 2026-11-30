// Demo images are from Arqe (arqe.ai). Swap them for your own before going live.
'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { CustomEase } from 'gsap/CustomEase';
import './scale-slider.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin, CustomEase);
  if (!CustomEase.get('annnimate')) {
    CustomEase.create('annnimate', 'M0,0 C0.3,0.9 0.1,1 1,1');
  }
  if (!CustomEase.get('annnimateInOut')) {
    CustomEase.create('annnimateInOut', 'M0,0 C0.7,0 0.16,1 1,1');
  }
}

const DEFAULT_IMAGES = [
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/portrait_cyclist-profile_01.jpg?width=960&format=auto',
    alt: 'Profile silhouette of a cyclist against a warm gradient sky',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/portrait_racer_01.jpg?width=960&format=auto',
    alt: 'Portrait of a rider wearing wrap-around cycling eyewear',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/portrait_snowboarder_01.jpg?width=960&format=auto',
    alt: 'Portrait of an alpine rider against an amber horizon',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_snow-figure_01.jpg?width=960&format=auto',
    alt: 'A lone figure crossing an open snowy ridge',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_mountain-figure_01.jpg?width=960&format=auto',
    alt: 'A walker in a blue jacket looking over misty valleys',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_runner_01.jpg?width=960&format=auto',
    alt: 'Trail runner in motion along a high pass',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_alpine-tent_01.jpg?width=960&format=auto',
    alt: 'Open tent frame looking toward alpine peaks',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_gravel-cyclist_01.jpg?width=960&format=auto',
    alt: 'Gravel cyclist descending a limestone track',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_shoe-blur_01.jpg?width=960&format=auto',
    alt: 'Motion-blurred stride along tarmac at dusk',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/action_color-blur_01.jpg?width=960&format=auto',
    alt: 'Warm twilight motion study from the road',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_sailboat_01.jpg?width=960&format=auto',
    alt: 'Sailboat resting on calm coastal water',
  },
  {
    src: 'https://annnimate.b-cdn.net/preview-assets/arqe/landscape_canyon-bird_01.jpg?width=960&format=auto',
    alt: 'Bird gliding above a deep green canyon',
  },
];

const EASE_KEY = 'annnimateInOut';
const OVERLAP = 1.5;
const SCROLL_DAMP = 0.9;

const ScaleSlider = forwardRef(function ScaleSlider(
  {
    id = 'top',
    className = '',
    images = DEFAULT_IMAGES,
    direction = 'rtl',
    count = 'auto',
    minScale = 0.3,
    autoplay = 0.0016,
    drag = 0.0012,
    scroll = 0.0002,
    focusY = 0.22,
    radius = 0,
    parallax = 0,
    children = null,
  },
  ref
) {
  const wrapRef = useRef(null);
  const sceneRef = useRef(null);
  const cardRefs = useRef([]);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const pausedRef = useRef(false);
  const apiRef = useRef({});
  const [isPaused, setIsPaused] = useState(false);
  cardRefs.current = [];

  const normalizedImages = images.map((item) =>
    typeof item === 'string' ? { src: item, alt: '' } : item
  );

  function setCardRef(el) {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
  }

  useImperativeHandle(
    ref,
    () => ({
      next: () => apiRef.current.next?.(),
      prev: () => apiRef.current.prev?.(),
      goTo: (j) => apiRef.current.goTo?.(j),
    }),
    []
  );

  function togglePause() {
    setIsPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      return next;
    });
  }

  useGSAP(
    () => {
      const scene = sceneRef.current;
      const wrap = wrapRef.current;
      if (!scene || !wrap) return undefined;

      const cards = cardRefs.current
        .map((el) => ({ el, img: el.querySelector('img') }))
        .filter((c) => c.img);
      const M = cards.length;
      if (M < 3) return undefined;
      const prevBtn = prevBtnRef.current;
      const nextBtn = nextBtnRef.current;

      const DIRECTION = direction === 'ltr' ? 'ltr' : 'rtl';
      const COUNT_ATTR = count || 'auto';
      const MIN_SCALE = Math.min(0.8, Math.max(0.05, parseFloat(minScale)));
      const AUTOPLAY = parseFloat(autoplay);
      const DRAG = parseFloat(drag);
      const SCROLL = parseFloat(scroll);
      const FOCUS_Y = parseFloat(focusY);
      const RADIUS = parseFloat(radius);
      const PARALLAX = Math.max(0, parseFloat(parallax));

      const DRAG_SIGN = DIRECTION === 'ltr' ? -1 : 1;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let viewW = 1;
      let viewH = 1;
      let base = 100;
      let visCount = 5;
      let rampR = 1.35;
      let rampK = 1;
      let rampXv = 0;
      let travel = 0;
      let dragX = 0;
      let scrollY = window.scrollY || 0;
      let scrollBoost = 0;
      let running = true;
      let dragInstance = null;
      let navTween = null;
      let resizeTimer = null;

      function phaseNow() {
        return travel - Math.floor(travel);
      }

      function computeCount() {
        if (COUNT_ATTR !== 'auto') {
          return Math.max(3, Math.min(M - 1, parseInt(COUNT_ATTR, 10) || 5));
        }
        const aspect = viewW / viewH;
        return aspect >= 2.2 ? 6 : aspect >= 1.5 ? 5 : aspect >= 1.0 ? 4 : 3;
      }

      function computeRamp() {
        rampR = Math.pow(1 / MIN_SCALE, 1 / (visCount - 1));
        rampK = viewW / (1 - MIN_SCALE);
        rampXv = -MIN_SCALE * rampK;
      }

      function boundary(k) {
        return rampXv + rampK * Math.pow(rampR, phaseNow() - k);
      }

      function landedForImage(j) {
        const n = ((j % M) + M) % M;
        return n + M * Math.round((travel - n) / M);
      }

      function positionCards() {
        const shift = Math.floor(travel);
        for (let i = 0; i < M; i++) {
          const card = cards[i];
          const el = card.el;
          const k = (((i - shift) % M) + M) % M;
          const outer = boundary(k);
          const inner = boundary(k + 1);
          const size = Math.max(outer - inner, 1);
          const w = size + OVERLAP;
          const left = DIRECTION === 'ltr' ? viewW - outer : inner - OVERLAP;
          const fscale = w / base;
          el.style.zIndex = String(visCount - k);
          el.style.transform =
            'translate3d(' + left.toFixed(1) + 'px,0,0) scale(' + fscale.toFixed(5) + ')';

          if (PARALLAX > 0 && k < visCount) {
            const cx = left + w / 2;
            let tailDist = DIRECTION === 'ltr' ? (viewW - cx) / viewW : cx / viewW;
            tailDist = tailDist < 0 ? 0 : tailDist > 1 ? 1 : tailDist;
            const zoom = 1 + PARALLAX * tailDist;
            card.img.style.transform = 'scale(' + zoom.toFixed(4) + ')';
          }
        }
      }

      function animateTo(target) {
        if (navTween) navTween.kill();
        const proxy = { t: travel };
        const dur = Math.min(1.1, 0.45 + 0.12 * Math.abs(target - travel));
        navTween = gsap.to(proxy, {
          t: target,
          duration: dur,
          ease: typeof CustomEase !== 'undefined' ? EASE_KEY : 'power3.inOut',
          onUpdate: function () {
            travel = proxy.t;
            positionCards();
          },
          onComplete: function () {
            navTween = null;
          },
        });
      }

      function goForward() {
        animateTo(Math.round(travel) - 1);
      }
      function goBackward() {
        animateTo(Math.round(travel) + 1);
      }
      function goToImage(j) {
        animateTo(landedForImage(j));
      }

      function frame() {
        if (!running) return;
        const sy = window.scrollY || 0;
        const scrollDelta = sy - scrollY;
        scrollY = sy;
        if (navTween) {
          dragX = 0;
          return;
        }
        scrollBoost = scrollBoost * SCROLL_DAMP + Math.abs(scrollDelta) * SCROLL;
        const drift = reducedMotion || pausedRef.current ? 0 : AUTOPLAY;
        travel += dragX * DRAG * DRAG_SIGN - drift - scrollBoost;
        dragX = 0;
        positionCards();
      }

      function resize() {
        const w = scene.clientWidth;
        const h = scene.clientHeight;
        if (!w || !h) return;
        viewW = w;
        viewH = h;
        visCount = computeCount();
        computeRamp();
        const maxHero = rampK * (rampR - 1);
        base = (maxHero + OVERLAP) * (1 + PARALLAX);
        const px = base.toFixed(1) + 'px';
        for (let i = 0; i < M; i++) {
          cards[i].el.style.width = px;
          cards[i].el.style.height = px;
        }
        positionCards();
      }

      function initDrag() {
        if (typeof Draggable === 'undefined') return;
        const proxy = document.createElement('div');
        dragInstance = Draggable.create(proxy, {
          type: 'x',
          trigger: scene,
          inertia: typeof InertiaPlugin !== 'undefined',
          allowContextMenu: true,
          dragClickables: true,
          onDragStart: function () {
            if (navTween) {
              navTween.kill();
              navTween = null;
            }
          },
          onDrag: function () {
            dragX += this.deltaX;
          },
          onThrowUpdate: function () {
            dragX += this.deltaX;
          },
        })[0];
      }

      function onKeydown(e) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          (DIRECTION === 'ltr' ? goBackward : goForward)();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          (DIRECTION === 'ltr' ? goForward : goBackward)();
        }
      }
      wrap.addEventListener('keydown', onKeydown);

      function onPrev() {
        goBackward();
      }
      function onNext() {
        goForward();
      }
      if (prevBtn) prevBtn.addEventListener('click', onPrev);
      if (nextBtn) nextBtn.addEventListener('click', onNext);

      const ro = new ResizeObserver(function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 150);
      });
      ro.observe(scene);

      function onVis() {
        running = !document.hidden;
      }
      document.addEventListener('visibilitychange', onVis);

      const objPos = '50% ' + (FOCUS_Y * 100).toFixed(1) + '%';
      for (let i = 0; i < M; i++) {
        cards[i].img.style.objectPosition = objPos;
        if (RADIUS > 0) cards[i].el.style.borderRadius = RADIUS + 'px';
      }
      resize();
      for (let i = 0; i < M; i++) cards[i].el.style.display = 'block';
      initDrag();

      gsap.ticker.add(frame);
      gsap.ticker.lagSmoothing(0);

      apiRef.current = {
        next: goForward,
        prev: goBackward,
        goTo: goToImage,
      };

      return function cleanup() {
        running = false;
        gsap.ticker.remove(frame);
        clearTimeout(resizeTimer);
        if (navTween) navTween.kill();
        if (dragInstance) dragInstance.kill();
        ro.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        wrap.removeEventListener('keydown', onKeydown);
        if (prevBtn) prevBtn.removeEventListener('click', onPrev);
        if (nextBtn) nextBtn.removeEventListener('click', onNext);
      };
    },
    {
      scope: wrapRef,
      dependencies: [
        normalizedImages.length,
        direction,
        count,
        minScale,
        autoplay,
        drag,
        scroll,
        focusY,
        radius,
        parallax,
      ],
    }
  );

  return (
    <section
      id={id}
      ref={wrapRef}
      className={'scs_wrap' + (className ? ' ' + className : '')}
      data-anm-scale-slider
      role="region"
      aria-label="Hero showcase"
      aria-roledescription="carousel"
      tabIndex={0}
    >
      {children ? <div className="scs_hero_overlay">{children}</div> : null}

      <div className="scs_scene" ref={sceneRef} data-anm-scale-slider-scene>
        {normalizedImages.map(function (item, i) {
          return (
            <div className="scs_card" key={i} ref={setCardRef} data-anm-scale-slider-card>
              <img
                className="scs_img"
                src={item.src}
                alt={item.alt || ''}
                draggable="false"
                fetchPriority={i === 0 ? 'high' : i > 4 ? 'low' : undefined}
              />
            </div>
          );
        })}
      </div>

      <div className="scs_pill" role="group" aria-label="Slide controls">
        <button
          className="scs_arrow"
          ref={prevBtnRef}
          data-anm-scale-slider-prev
          type="button"
          aria-label="Previous slide"
        >
          <svg className="scs_arrow_icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M10 3L5 8L10 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {autoplay > 0 ? (
          <button
            className="scs_arrow"
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? 'Play slider' : 'Pause slider'}
          >
            {isPaused ? (
              <svg className="scs_arrow_icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M5 3.5L12.5 8L5 12.5V3.5Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg className="scs_arrow_icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M5.5 3.5V12.5M10.5 3.5V12.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        ) : null}

        <button
          className="scs_arrow"
          ref={nextBtnRef}
          data-anm-scale-slider-next
          type="button"
          aria-label="Next slide"
        >
          <svg className="scs_arrow_icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
});

export default ScaleSlider;

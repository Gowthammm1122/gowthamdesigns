'use client';

import { useEffect, useRef, useState } from 'react';

const DINO_IDLE = [
  '..........########..',
  '.........###########',
  '.........###.#######',
  '.........###########',
  '.........###########',
  '.........######.....',
  '.........#########..',
  '#.......#######.....',
  '#......#########....',
  '##....##########..#.',
  '###..###########....',
  '################....',
  '.###############....',
  '..#############.....',
  '...###########......',
  '....#########.......',
  '.....###..###.......',
  '.....##....##.......',
  '.....##....##.......',
  '.....###...###......',
];

const DINO_RUN_A = [
  ...DINO_IDLE.slice(0, 16),
  '.....###..###.......',
  '.....##....###......',
  '.....###............',
  '....................',
];

const DINO_RUN_B = [
  ...DINO_IDLE.slice(0, 16),
  '.....###..###.......',
  '......###..##.......',
  '...........###......',
  '....................',
];

const DINO_DUCK = [
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '....................',
  '#......#############',
  '##....##############',
  '###..###########.###',
  '####################',
  '.###################',
  '..##############....',
  '...############.....',
  '.....###...###......',
  '.....##.....##......',
  '.....###....###.....',
];

const CACTUS_SPRITE = [
  '.....##.....',
  '....####....',
  '....####....',
  '.##.####....',
  '####.####.##',
  '####.#######',
  '####.#######',
  '.###########',
  '..#########.',
  '....####....',
  '....####....',
  '....####....',
  '....####....',
  '....####....',
  '....####....',
  '....####....',
  '....####....',
  '....####....',
];

const BIRD_A = [
  '......##..........',
  '.....####.........',
  '....######........',
  '...########.......',
  '..##########.###..',
  '.################.',
  '##################',
  '.....#######......',
  '......####........',
  '..................',
];

const BIRD_B = [
  '..................',
  '..................',
  '..................',
  '............###...',
  '..###############.',
  '##################',
  '...#########......',
  '....#######.......',
  '.....#####........',
  '......###.........',
];

function drawSprite(
  ctx: CanvasRenderingContext2D,
  sprite: string[],
  x: number,
  y: number,
  pxSize: number,
  color: string,
) {
  ctx.fillStyle = color;
  for (let r = 0; r < sprite.length; r++) {
    const row = sprite[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '#') {
        ctx.fillRect(
          Math.round(x + c * pxSize),
          Math.round(y + r * pxSize),
          pxSize,
          pxSize,
        );
      }
    }
  }
}

export default function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'playing' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const stateRef = useRef({
    running: false,
    over: false,
    ducking: false,
    vy: 0,
    y: 0,
    grounded: true,
    speed: 360,
    distance: 0,
    spawnTimer: 1.0,
    obstacles: [] as Array<{
      x: number;
      type: 'cactus' | 'double' | 'bird';
      altitude: number;
    }>,
    clouds: [
      { x: 160, y: 34 },
      { x: 480, y: 24 },
      { x: 820, y: 40 },
    ],
    pebbles: Array.from({ length: 18 }, (_, i) => ({
      x: i * 75,
      w: i % 3 === 0 ? 6 : 3,
    })),
  });

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem('gowtham_dino_hi') || '0');
      if (saved > 0) setHighScore(saved);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  function jumpOrStart() {
    const s = stateRef.current;

    if (!s.running) {
      s.running = true;
      s.over = false;
      s.ducking = false;
      s.y = 0;
      s.vy = 525;
      s.grounded = false;
      s.speed = 360;
      s.distance = 0;
      s.spawnTimer = 0.95;
      s.obstacles = [];
      setScore(0);
      setStatus('playing');
      return;
    }

    if (s.grounded) {
      s.vy = 525;
      s.grounded = false;
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(180, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (stateRef.current.running || document.activeElement === canvas) {
          e.preventDefault();
          jumpOrStart();
        }
      } else if (e.code === 'ArrowDown' && stateRef.current.running) {
        e.preventDefault();
        stateRef.current.ducking = true;
        if (!stateRef.current.grounded) {
          stateRef.current.vy = Math.min(stateRef.current.vy, -420);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown') {
        stateRef.current.ducking = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const GRAVITY = 1650;
    const PX = 2;
    const DINO_X = 52;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      const groundY = h - 22;
      const s = stateRef.current;

      ctx.clearRect(0, 0, w, h);

      // 1. Drifting Pixel Clouds
      ctx.fillStyle = 'rgba(20, 19, 20, 0.08)';
      for (const cloud of s.clouds) {
        if (s.running) {
          cloud.x -= s.speed * 0.14 * dt;
          if (cloud.x < -50) cloud.x = w + 40;
        }
        ctx.fillRect(cloud.x, cloud.y, 28, 6);
        ctx.fillRect(cloud.x + 6, cloud.y - 4, 16, 4);
      }

      // 2. Ground Line & Scrolling Pebbles
      ctx.fillStyle = 'rgba(20, 19, 20, 0.22)';
      ctx.fillRect(0, groundY, w, 1.5);

      for (const p of s.pebbles) {
        if (s.running) {
          p.x -= s.speed * dt;
          if (p.x < -10) p.x = w + Math.random() * 60;
        }
        ctx.fillRect(p.x, groundY + 5 + (p.w % 2) * 3, p.w, 2);
      }

      // 3. Physics & Obstacles
      if (s.running) {
        s.speed = Math.min(720, s.speed + 12 * dt);
        s.distance += s.speed * dt * 0.045;
        setScore(Math.floor(s.distance));

        if (!s.grounded) {
          s.y += s.vy * dt;
          s.vy -= GRAVITY * dt;
          if (s.y <= 0) {
            s.y = 0;
            s.vy = 0;
            s.grounded = true;
          }
        }

        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const roll = Math.random();
          let type: 'cactus' | 'double' | 'bird' = 'cactus';
          let altitude = 0;

          if (s.distance > 60 && roll > 0.72) {
            type = 'bird';
            altitude = Math.random() > 0.5 ? 26 : 6;
          } else if (roll > 0.42) {
            type = 'double';
          }

          s.obstacles.push({ x: w + 24, type, altitude });
          const minGap = Math.max(0.65, 1.32 - s.speed / 950);
          s.spawnTimer = minGap + Math.random() * 0.6;
        }

        for (let i = s.obstacles.length - 1; i >= 0; i--) {
          const ob = s.obstacles[i];
          ob.x -= s.speed * dt;
          if (ob.x < -60) {
            s.obstacles.splice(i, 1);
            continue;
          }

          const dinoTop = groundY - (s.ducking ? 24 : 38) - s.y + 4;
          const dinoH = (s.ducking ? 22 : 36) - 6;
          const dinoLeft = DINO_X + 6;
          const dinoW = 28;

          let obLeft = ob.x + 3;
          let obW = 18;
          let obTop = groundY - 34;
          let obH = 32;

          if (ob.type === 'double') {
            obW = 38;
          } else if (ob.type === 'bird') {
            obLeft = ob.x + 2;
            obW = 30;
            obTop = groundY - 22 - ob.altitude;
            obH = 16;
          }

          if (
            dinoLeft < obLeft + obW &&
            dinoLeft + dinoW > obLeft &&
            dinoTop < obTop + obH &&
            dinoTop + dinoH > obTop
          ) {
            s.running = false;
            s.over = true;
            const finalScore = Math.floor(s.distance);
            setStatus('over');
            setHighScore((prev) => {
              const next = Math.max(prev, finalScore);
              try {
                localStorage.setItem('gowtham_dino_hi', String(next));
              } catch {
                // Ignore storage restrictions
              }
              return next;
            });
          }
        }
      }

      // 4. Draw Obstacles (Forest Olive)
      const flapFrame = Math.floor(now / 140) % 2 === 0;
      for (const ob of s.obstacles) {
        if (ob.type === 'cactus') {
          drawSprite(ctx, CACTUS_SPRITE, ob.x, groundY - 35, PX, '#33452d');
        } else if (ob.type === 'double') {
          drawSprite(ctx, CACTUS_SPRITE, ob.x, groundY - 35, PX, '#33452d');
          drawSprite(
            ctx,
            CACTUS_SPRITE,
            ob.x + 22,
            groundY - 31,
            1.75,
            '#33452d',
          );
        } else {
          drawSprite(
            ctx,
            flapFrame ? BIRD_A : BIRD_B,
            ob.x,
            groundY - 22 - ob.altitude,
            PX,
            '#33452d',
          );
        }
      }

      // 5. Draw Pixel T-Rex
      let dinoSprite = DINO_IDLE;
      if (s.running) {
        if (s.ducking && s.grounded) {
          dinoSprite = DINO_DUCK;
        } else if (s.grounded) {
          dinoSprite = Math.floor(now / 95) % 2 === 0 ? DINO_RUN_A : DINO_RUN_B;
        }
      }

      drawSprite(
        ctx,
        dinoSprite,
        DINO_X,
        groundY - 39 - s.y,
        PX,
        s.over ? '#8a8a86' : '#141314',
      );

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  return (
    <div className="w-full">
      <div className="mb-1 flex items-center justify-between text-[12px]">
        <span className="text-[var(--site-grey)]">
          Press <kbd className="font-mono text-[var(--site-ink)]">Space</kbd> or tap to jump
        </span>

        <div className="flex items-center gap-4 font-mono text-[12px] tabular-nums">
          {highScore > 0 ? (
            <span className="text-[var(--site-grey)]">
              HI {String(highScore).padStart(5, '0')}
            </span>
          ) : null}
          <span className="font-semibold text-[var(--site-ink)]">
            {String(score).padStart(5, '0')}
          </span>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="button"
          aria-label="Play T-Rex runner game. Press Space or click to jump."
          onClick={jumpOrStart}
          className="block h-[188px] w-full cursor-pointer bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)]"
        />

        {status !== 'playing' ? (
          <button
            type="button"
            onClick={jumpOrStart}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-transparent"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--site-ink)] px-4 py-1.5 text-[12px] font-medium text-[var(--site-fg)] shadow-sm transition-transform hover:scale-[1.03]">
              <span>{status === 'over' ? 'Game over — Play again' : 'Play'}</span>
              <span aria-hidden="true">&#8635;</span>
            </span>
          </button>
        ) : null}
      </div>
    </div>
  );
}

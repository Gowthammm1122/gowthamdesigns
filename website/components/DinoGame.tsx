'use client';

import { useEffect, useRef, useState } from 'react';

type GameState = 'IDLE' | 'RUNNING' | 'GAMEOVER';

interface Obstacle {
  x: number;
  w: number;
  h: number;
  variant: 'smallSingle' | 'smallDouble' | 'tallSingle' | 'cluster';
}

interface Cloud {
  x: number;
  y: number;
}

interface DinoGameProps {
  contactHref?: string;
}

const DINO_STAND = [
  '00000000000111111110',
  '00000000001111111111',
  '00000000001101111111',
  '00000000001111111111',
  '00000000001111111111',
  '00000000001111110000',
  '00000000001111111110',
  '10000000011111100000',
  '10000000111111100000',
  '11000001111111111000',
  '11100011111111101000',
  '11111111111111100000',
  '11111111111111100000',
  '01111111111111000000',
  '00111111111110000000',
  '00011111111100000000',
  '00001110011000000000',
  '00001100001000000000',
  '00001000001000000000',
  '00001100001100000000',
];

const DINO_RUN_1 = [
  ...DINO_STAND.slice(0, 16),
  '00001110011000000000',
  '00001100001100000000',
  '00001000000000000000',
  '00001100000000000000',
];

const DINO_RUN_2 = [
  ...DINO_STAND.slice(0, 16),
  '00001110011000000000',
  '00001100001000000000',
  '00000000001000000000',
  '00000000001100000000',
];

const DINO_DEAD = [
  '00000000000111111110',
  '00000000001111111111',
  '00000000001100111111',
  '00000000001100111111',
  '00000000001111111111',
  '00000000001111110000',
  '00000000001111111110',
  ...DINO_STAND.slice(7),
];

const DINO_DUCK_1 = [
  '00000000000000000000000000',
  '00000000000000000000000000',
  '00000000000000000000000000',
  '00000000000000000000000000',
  '00000000000000000000000000',
  '00000000000000000000000000',
  '00000000000000000000000000',
  '00000000000000000000000000',
  '11000011111111111111111100',
  '11111111111111111011111110',
  '01111111111111111111111110',
  '00111111111111111111111110',
  '00011111111111111111110000',
  '00001111111111111111111100',
  '00000111111111110000000000',
  '00000011100110000000000000',
  '00000011000011000000000000',
  '00000010000000000000000000',
  '00000011000000000000000000',
  '00000000000000000000000000',
];

const DINO_DUCK_2 = [
  ...DINO_DUCK_1.slice(0, 15),
  '00000011100110000000000000',
  '00000011000010000000000000',
  '00000000000010000000000000',
  '00000000000011000000000000',
  '00000000000000000000000000',
];

function drawMatrix(
  ctx: CanvasRenderingContext2D,
  matrix: string[],
  x: number,
  y: number,
  scale: number,
  color: string
) {
  ctx.fillStyle = color;
  for (let row = 0; row < matrix.length; row++) {
    const line = matrix[row];
    for (let col = 0; col < line.length; col++) {
      if (line[col] === '1') {
        ctx.fillRect(
          Math.round(x + col * scale),
          Math.round(y + row * scale),
          scale,
          scale
        );
      }
    }
  }
}

function drawCactus(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  const stemW = Math.max(4, Math.round(w * 0.34));
  const stemX = Math.round(x + (w - stemW) / 2);

  ctx.fillRect(stemX, groundY - h, stemW, h);

  const leftArmW = Math.max(3, Math.round(w * 0.24));
  const leftArmH = Math.round(h * 0.34);
  const leftArmY = groundY - Math.round(h * 0.68);
  ctx.fillRect(Math.round(x), leftArmY, leftArmW, leftArmH);
  ctx.fillRect(
    Math.round(x),
    leftArmY + leftArmH - Math.max(3, Math.round(stemW * 0.7)),
    stemX - Math.round(x),
    Math.max(3, Math.round(stemW * 0.7))
  );

  const rightArmW = Math.max(3, Math.round(w * 0.24));
  const rightArmH = Math.round(h * 0.38);
  const rightArmY = groundY - Math.round(h * 0.78);
  const rightArmX = Math.round(x + w - rightArmW);
  ctx.fillRect(rightArmX, rightArmY, rightArmW, rightArmH);
  ctx.fillRect(
    stemX + stemW,
    rightArmY + rightArmH - Math.max(3, Math.round(stemW * 0.7)),
    rightArmX - (stemX + stemW),
    Math.max(3, Math.round(stemW * 0.7))
  );
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, strokeColor: string) {
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y + 14);
  ctx.lineTo(x + 56, y + 14);
  ctx.lineTo(x + 56, y + 9);
  ctx.lineTo(x + 48, y + 9);
  ctx.lineTo(x + 48, y + 4);
  ctx.lineTo(x + 36, y + 4);
  ctx.lineTo(x + 36, y);
  ctx.lineTo(x + 22, y);
  ctx.lineTo(x + 22, y + 6);
  ctx.lineTo(x + 10, y + 6);
  ctx.lineTo(x + 10, y + 10);
  ctx.lineTo(x, y + 10);
  ctx.closePath();
  ctx.stroke();
}

export default function DinoGame({ contactHref = 'mailto:siddarthgowtham7@gmail.com' }: DinoGameProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [unlockedMilestone, setUnlockedMilestone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(wrap);
    const COLOR_INK = styles.getPropertyValue('--site-ink').trim() || '#141314';
    const COLOR_MUTED = styles.getPropertyValue('--site-grey').trim() || '#6e6e6a';
    const COLOR_BG = styles.getPropertyValue('--site-bg').trim() || '#f2f2ef';
    const COLOR_CLOUD = 'rgba(20, 19, 20, 0.16)';

    const GROUND_OFFSET = 28;
    const DINO_X = 48;
    const PIXEL = 2.2;
    const DINO_H = Math.round(20 * PIXEL);
    const GRAVITY = 2150;
    const JUMP_VELOCITY = -690;

    let width = 960;
    let height = 200;
    let dpr = 1;

    let state: GameState = 'IDLE';
    let score = 0;
    let highScore = 0;
    let milestoneTriggered = false;

    try {
      highScore = Number(localStorage.getItem('gowtham_dino_hi') || '0') || 0;
      if (highScore >= 100) {
        milestoneTriggered = true;
        setUnlockedMilestone(true);
      }
    } catch {
      highScore = 0;
    }

    let speed = 340;
    let dinoY = 0;
    let dinoVy = 0;
    let isDucking = false;
    let runTimer = 0;
    let runFrame = 0;
    let groundScroll = 0;
    let nextObstacleIn = 0.8;
    let obstacles: Obstacle[] = [];
    let clouds: Cloud[] = [
      { x: 380, y: 46 },
      { x: 740, y: 76 },
    ];
    let lastTime = performance.now();
    let rafId = 0;
    let isHoveredOrFocused = false;

    function resize() {
      if (!wrap || !canvas || !ctx) return;
      const rect = wrap.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = 200;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    }

    function resetGame() {
      state = 'RUNNING';
      score = 0;
      speed = 350;
      dinoY = 0;
      dinoVy = 0;
      isDucking = false;
      obstacles = [];
      nextObstacleIn = 0.65;
    }

    function jump() {
      if (state === 'IDLE' || state === 'GAMEOVER') {
        resetGame();
        dinoVy = JUMP_VELOCITY;
        return;
      }
      if (state === 'RUNNING' && dinoY >= 0) {
        dinoVy = JUMP_VELOCITY;
        isDucking = false;
      }
    }

    function spawnObstacle() {
      const roll = Math.random();
      if (roll < 0.35) {
        obstacles.push({ x: width + 20, w: 18, h: 36, variant: 'smallSingle' });
      } else if (roll < 0.65) {
        obstacles.push({ x: width + 20, w: 24, h: 48, variant: 'tallSingle' });
      } else if (roll < 0.88) {
        obstacles.push({ x: width + 20, w: 34, h: 36, variant: 'smallDouble' });
      } else {
        obstacles.push({ x: width + 20, w: 46, h: 46, variant: 'cluster' });
      }
    }

    function checkCollision(obs: Obstacle): boolean {
      const dinoW = isDucking && dinoY === 0 ? 50 : 34;
      const dinoH = isDucking && dinoY === 0 ? 24 : DINO_H - 6;
      const pad = 6;

      const dLeft = DINO_X + pad;
      const dRight = DINO_X + dinoW - pad;
      const dBottom = height - GROUND_OFFSET + dinoY - 2;
      const dTop = dBottom - dinoH;

      const oLeft = obs.x + 3;
      const oRight = obs.x + obs.w - 3;
      const oBottom = height - GROUND_OFFSET;
      const oTop = oBottom - obs.h + 4;

      return dRight > oLeft && dLeft < oRight && dBottom > oTop && dTop < oBottom;
    }

    function drawRestartIcon(cx: number, cy: number) {
      if (!ctx) return;
      const size = 36;
      const x = Math.round(cx - size / 2);
      const y = Math.round(cy - size / 2);

      ctx.fillStyle = COLOR_INK;
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 8);
      ctx.fill();

      ctx.strokeStyle = COLOR_BG;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'square';
      ctx.beginPath();
      ctx.arc(cx, cy + 1, 8, -Math.PI * 0.25, Math.PI * 1.35);
      ctx.stroke();

      ctx.fillStyle = COLOR_BG;
      ctx.beginPath();
      ctx.moveTo(cx + 7.5, cy - 5.5);
      ctx.lineTo(cx + 2.5, cy - 9.5);
      ctx.lineTo(cx + 2.5, cy - 2);
      ctx.closePath();
      ctx.fill();
    }

    function update(dt: number) {
      if (state !== 'RUNNING') return;

      score += dt * 11;
      speed = Math.min(720, 350 + score * 0.28);

      if (!milestoneTriggered && score >= 100) {
        milestoneTriggered = true;
        setUnlockedMilestone(true);
      }

      if (dinoY < 0 || dinoVy < 0) {
        dinoVy += (isDucking ? GRAVITY * 1.8 : GRAVITY) * dt;
        dinoY += dinoVy * dt;
        if (dinoY >= 0) {
          dinoY = 0;
          dinoVy = 0;
        }
      }

      runTimer += dt;
      if (runTimer >= 0.085) {
        runTimer = 0;
        runFrame = runFrame === 0 ? 1 : 0;
      }

      groundScroll = (groundScroll + speed * dt) % 48;
      for (const cloud of clouds) {
        cloud.x -= speed * 0.16 * dt;
        if (cloud.x < -70) {
          cloud.x = width + 40 + Math.random() * 140;
          cloud.y = 34 + Math.random() * 48;
        }
      }

      nextObstacleIn -= dt;
      if (nextObstacleIn <= 0) {
        spawnObstacle();
        const minGap = Math.max(0.75, 1.45 - speed / 700);
        nextObstacleIn = minGap + Math.random() * 0.85;
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.x -= speed * dt;
        if (checkCollision(obs)) {
          state = 'GAMEOVER';
          const finalScore = Math.floor(score);
          if (finalScore > highScore) {
            highScore = finalScore;
            try {
              localStorage.setItem('gowtham_dino_hi', String(highScore));
            } catch {
              // ignore storage errors
            }
          }
        }
        if (obs.x + obs.w < -40) {
          obstacles.splice(i, 1);
        }
      }
    }

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const groundY = height - GROUND_OFFSET;

      for (const cloud of clouds) {
        drawCloud(ctx, Math.round(cloud.x), Math.round(cloud.y), COLOR_CLOUD);
      }

      ctx.fillStyle = COLOR_INK;
      ctx.fillRect(0, groundY, width, 1.5);

      for (let gx = -groundScroll; gx < width; gx += 48) {
        ctx.fillRect(Math.round(gx + 10), groundY + 5, 4, 1.5);
        ctx.fillRect(Math.round(gx + 26), groundY + 8, 2, 1.5);
        ctx.fillRect(Math.round(gx + 38), groundY + 4, 6, 1.5);
      }

      for (const obs of obstacles) {
        if (obs.variant === 'smallDouble') {
          drawCactus(ctx, obs.x, groundY, 16, obs.h, COLOR_INK);
          drawCactus(ctx, obs.x + 17, groundY, 16, obs.h - 4, COLOR_INK);
        } else if (obs.variant === 'cluster') {
          drawCactus(ctx, obs.x, groundY, 15, obs.h - 6, COLOR_INK);
          drawCactus(ctx, obs.x + 15, groundY, 18, obs.h, COLOR_INK);
          drawCactus(ctx, obs.x + 33, groundY, 13, obs.h - 10, COLOR_INK);
        } else {
          drawCactus(ctx, obs.x, groundY, obs.w, obs.h, COLOR_INK);
        }
      }

      const spriteTop = groundY - DINO_H + dinoY + 2;
      let sprite = DINO_STAND;
      if (state === 'GAMEOVER') {
        sprite = DINO_DEAD;
      } else if (state === 'RUNNING') {
        if (dinoY < 0) {
          sprite = DINO_STAND;
        } else if (isDucking) {
          sprite = runFrame === 0 ? DINO_DUCK_1 : DINO_DUCK_2;
        } else {
          sprite = runFrame === 0 ? DINO_RUN_1 : DINO_RUN_2;
        }
      }
      drawMatrix(ctx, sprite, DINO_X, spriteTop, PIXEL, COLOR_INK);

      const hiStr = String(highScore).padStart(5, '0');
      const curStr = String(Math.floor(score)).padStart(5, '0');
      ctx.font = '700 16px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = COLOR_INK;
      ctx.fillText(curStr, width - 4, 28);
      ctx.fillStyle = COLOR_MUTED;
      ctx.fillText(`HI ${hiStr}`, width - 74, 28);

      ctx.textAlign = 'center';
      if (state === 'IDLE') {
        ctx.fillStyle = COLOR_MUTED;
        ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.fillText('PRESS SPACE OR TAP TO TAKE A BREAK', width / 2, 84);
      } else if (state === 'GAMEOVER') {
        ctx.fillStyle = COLOR_INK;
        ctx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.fillText('G A M E   O V E R', width / 2, 78);
        drawRestartIcon(width / 2, 114);
      }
    }

    function loop(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      update(dt);
      render();
      rafId = requestAnimationFrame(loop);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (state === 'RUNNING' || isHoveredOrFocused || document.activeElement === wrap) {
          e.preventDefault();
          jump();
        }
      } else if (e.code === 'ArrowDown' && state === 'RUNNING') {
        e.preventDefault();
        isDucking = true;
      }
    }

    function handleKeyUp(e: KeyboardEvent) {
      if (e.code === 'ArrowDown') {
        isDucking = false;
      }
    }

    function handleMouseEnter() {
      isHoveredOrFocused = true;
    }

    function handleMouseLeave() {
      isHoveredOrFocused = false;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    wrap.addEventListener('mouseenter', handleMouseEnter);
    wrap.addEventListener('mouseleave', handleMouseLeave);

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      wrap.removeEventListener('mouseenter', handleMouseEnter);
      wrap.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="mt-10 w-full">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Chrome Dino Runner mini-game. Press Space, Up Arrow, or click to jump."
        onPointerDown={(e) => {
          e.currentTarget.focus({ preventScroll: true });
          window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' }));
        }}
        className="w-full cursor-pointer select-none bg-transparent outline-none"
      >
        <canvas ref={canvasRef} className="block w-full" />
      </div>

      {/* Score 100 Easter-Egg CTA */}
      <div
        className={`mt-2 flex flex-wrap items-center justify-between gap-3 transition-all duration-500 ${
          unlockedMilestone
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-1 opacity-0'
        }`}
        aria-live="polite"
      >
        <p className="text-[13px] text-[var(--site-grey)]">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--site-accent,#33452d)] align-middle" />
          You made it this far. Maybe we should build something together?
        </p>

        <a
          href={contactHref}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--site-ink)] underline decoration-[var(--site-line)] underline-offset-4 transition-colors hover:text-[var(--site-accent,#33452d)] hover:decoration-[var(--site-accent,#33452d)]"
        >
          Start a conversation ↗
        </a>
      </div>
    </div>
  );
}
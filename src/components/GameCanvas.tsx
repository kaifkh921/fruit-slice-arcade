import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { drawFruitHalf, drawWholeFruit } from '../game/fruitArt';
import { soundEngine } from '../game/sound';
import {
  BladePoint,
  FloatingScore,
  FRUIT_CATALOG,
  FruitEntity,
  FruitKind,
  GameState,
  GameSummary,
  JuiceParticle,
  SlicedHalf,
  SplashDecal,
} from '../game/types';

export interface HudSnapshot {
  score: number;
  timeLeft: number;
  comboStreak: number;
  fruitsSliced: number;
}

interface GameCanvasProps {
  gameState: GameState;
  sessionKey: number;
  bestScore: number;
  onHudUpdate: (hud: HudSnapshot) => void;
  onGameOver: (summary: GameSummary) => void;
}

const ROUND_DURATION = 60;
const BLADE_LIFETIME_MS = 165;
const COMBO_WINDOW_MS = 230;

const STANDARD_FRUITS: FruitKind[] = [
  'watermelon',
  'orange',
  'apple',
  'strawberry',
  'kiwi',
  'pineapple',
  'dragonfruit',
  'coconut',
];

function segmentCircleIntersect(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cx: number,
  cy: number,
  r: number
): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    return Math.hypot(cx - x1, cy - y1) <= r;
  }
  let t = ((cx - x1) * dx + (cy - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const closestX = x1 + t * dx;
  const closestY = y1 + t * dy;
  const distSq = (cx - closestX) ** 2 + (cy - closestY) ** 2;
  return distSq <= r * r;
}

function buildDojoBackground(width: number, height: number, dpr: number): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = Math.max(1, Math.floor(width * dpr));
  off.height = Math.max(1, Math.floor(height * dpr));
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  ctx.scale(dpr, dpr);

  // Rich warm cedar wood base
  const baseGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.42,
    Math.min(width, height) * 0.08,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.78
  );
  baseGrad.addColorStop(0, '#54331d');
  baseGrad.addColorStop(0.55, '#3b2212');
  baseGrad.addColorStop(1, '#1d1007');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Horizontal wooden planks
  const plankCount = width < 640 ? 7 : 9;
  const plankH = height / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const y = i * plankH;
    // Slight tone variation per plank
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 200, 140, 0.025)' : 'rgba(0, 0, 0, 0.06)';
    ctx.fillRect(0, y, width, plankH);

    // Subtle wood grain waves
    ctx.strokeStyle = 'rgba(24, 12, 5, 0.22)';
    ctx.lineWidth = 1;
    for (let g = 1; g <= 3; g++) {
      const gy = y + (plankH * g) / 4;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(
        width * 0.33,
        gy + (i % 2 === 0 ? 4 : -4),
        width * 0.66,
        gy + (i % 2 === 0 ? -4 : 4),
        width,
        gy
      );
      ctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = 'rgba(10, 4, 1, 0.45)';
    ctx.fillRect(0, y, width, 1.5);
    ctx.fillStyle = 'rgba(255, 210, 160, 0.05)';
    ctx.fillRect(0, y + 1.5, width, 1);
  }

  // Subtle dojo spotlight vignette
  const vignette = ctx.createRadialGradient(
    width * 0.5,
    height * 0.48,
    Math.min(width, height) * 0.25,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72
  );
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.52)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  return off;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  gameState,
  sessionKey,
  bestScore,
  onHudUpdate,
  onGameOver,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keep latest props accessible inside RAF loop without tearing down loop
  const gameStateRef = useRef<GameState>(gameState);
  const bestScoreRef = useRef<number>(bestScore);
  const onHudUpdateRef = useRef(onHudUpdate);
  const onGameOverRef = useRef(onGameOver);

  gameStateRef.current = gameState;
  bestScoreRef.current = bestScore;
  onHudUpdateRef.current = onHudUpdate;
  onGameOverRef.current = onGameOver;

  const simRef = useRef({
    width: 390,
    height: 700,
    dpr: 1,
    bgCanvas: null as HTMLCanvasElement | null,
    nextId: 1,
    score: 0,
    timeLeft: ROUND_DURATION,
    lastSecondTick: ROUND_DURATION,
    fruitsSliced: 0,
    totalSpawned: 0,
    maxCombo: 0,
    bombsHit: 0,
    starfruitsSliced: 0,
    spawnCooldown: 0.45,
    elapsedPlaying: 0,
    shakeIntensity: 0,
    flashAlpha: 0,
    flashColor: '#ef4444',
    fruits: [] as FruitEntity[],
    halves: [] as SlicedHalf[],
    particles: [] as JuiceParticle[],
    splashes: [] as SplashDecal[],
    floatingScores: [] as FloatingScore[],
    blades: new Map<number, BladePoint[]>(),
    comboTracker: new Map<
      number,
      { count: number; lastTime: number; lastX: number; lastY: number }
    >(),
    lastHudSync: 0,
    gameOverDispatched: false,
    ambientFruits: [
      { kind: 'watermelon' as FruitKind, xRatio: 0.16, yRatio: 0.25, rot: -0.3, speed: 0.5 },
      { kind: 'orange' as FruitKind, xRatio: 0.84, yRatio: 0.28, rot: 0.4, speed: -0.6 },
      { kind: 'dragonfruit' as FruitKind, xRatio: 0.18, yRatio: 0.78, rot: 0.2, speed: 0.45 },
      { kind: 'pineapple' as FruitKind, xRatio: 0.82, yRatio: 0.76, rot: -0.25, speed: -0.4 },
    ],
  });

  // Reset simulation state synchronously before next frame whenever a new session starts
  useLayoutEffect(() => {
    const s = simRef.current;
    s.score = 0;
    s.timeLeft = ROUND_DURATION;
    s.lastSecondTick = ROUND_DURATION;
    s.fruitsSliced = 0;
    s.totalSpawned = 0;
    s.maxCombo = 0;
    s.bombsHit = 0;
    s.starfruitsSliced = 0;
    s.spawnCooldown = 0.35;
    s.elapsedPlaying = 0;
    s.shakeIntensity = 0;
    s.flashAlpha = 0;
    s.fruits = [];
    s.halves = [];
    s.particles = [];
    s.splashes = [];
    s.floatingScores = [];
    s.blades.clear();
    s.comboTracker.clear();
    s.gameOverDispatched = false;

    onHudUpdateRef.current({
      score: 0,
      timeLeft: ROUND_DURATION,
      comboStreak: 0,
      fruitsSliced: 0,
    });
  }, [sessionKey]);

  // Setup ResizeObserver & main animation loop
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(280, Math.floor(rect.width));
      const height = Math.max(320, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const s = simRef.current;
      s.width = width;
      s.height = height;
      s.dpr = dpr;
      s.bgCanvas = buildDojoBackground(width, height, dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const spawnWave = () => {
      const s = simRef.current;
      const progress = Math.min(1, s.elapsedPlaying / ROUND_DURATION);
      const isFrenzy = s.timeLeft <= 10;

      // Wave size ramps cleanly with round progression
      const minCount = isFrenzy ? 3 : progress > 0.45 ? 2 : 1;
      const maxCount = isFrenzy ? 5 : progress > 0.6 ? 4 : 3;
      const waveCount = minCount + Math.floor(Math.random() * (maxCount - minCount + 1));

      const baseRadius = Math.max(29, Math.min(44, Math.min(s.width, s.height) * 0.072));
      const gravity = Math.max(820, s.height * 1.42);

      for (let i = 0; i < waveCount; i++) {
        // Choose fruit kind (occasional bomb after 5s, rare golden starfruit)
        let kind: FruitKind;
        const roll = Math.random();
        if (s.elapsedPlaying > 5 && roll < (isFrenzy ? 0.12 : 0.16)) {
          kind = 'bomb';
        } else if (roll > 0.93) {
          kind = 'starfruit';
        } else {
          kind = STANDARD_FRUITS[Math.floor(Math.random() * STANDARD_FRUITS.length)];
        }

        const meta = FRUIT_CATALOG[kind];
        const radius = baseRadius * meta.radiusScale;
        const margin = Math.max(radius + 14, s.width * 0.11);
        const usableW = Math.max(60, s.width - margin * 2);
        const x = margin + Math.random() * usableW;
        const y = s.height + radius + Math.random() * 35;

        // Target peak height between 16% and 38% from top so always comfortably reachable
        const peakY = s.height * (0.16 + Math.random() * 0.22);
        const riseDist = Math.max(180, y - peakY);
        const vy = -Math.sqrt(2 * gravity * riseDist);

        // Aim gently toward horizontal center
        const centerOffset = s.width * 0.5 - x;
        const vx = centerOffset * (0.35 + Math.random() * 0.4) + (Math.random() - 0.5) * 90;

        if (kind !== 'bomb') {
          s.totalSpawned += 1;
        }

        s.fruits.push({
          id: s.nextId++,
          kind,
          x,
          y,
          vx,
          vy,
          radius,
          rotation: Math.random() * Math.PI * 2,
          angularVelocity: (Math.random() - 0.5) * 4.2,
          sliced: false,
          spawnTime: performance.now(),
        });
      }

      // Next wave delay
      if (isFrenzy) {
        s.spawnCooldown = 0.72 + Math.random() * 0.45;
      } else {
        const baseDelay = 1.45 - progress * 0.5;
        s.spawnCooldown = baseDelay + Math.random() * 0.55;
      }
    };

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05); // clamp dt on tab switch
      const s = simRef.current;
      const state = gameStateRef.current;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      const gravity = Math.max(820, s.height * 1.42);

      // Update simulation only while PLAYING
      if (state === 'PLAYING') {
        s.elapsedPlaying += dt;
        s.timeLeft = Math.max(0, s.timeLeft - dt);

        // Warning tick for final 10 seconds
        const ceilSec = Math.ceil(s.timeLeft);
        if (ceilSec < s.lastSecondTick && ceilSec <= 10 && ceilSec >= 1) {
          soundEngine.playWarningTick();
        }
        s.lastSecondTick = ceilSec;

        // Spawn waves if time remains (> 0.6s so last fruits appear cleanly)
        if (s.timeLeft > 0.6) {
          s.spawnCooldown -= dt;
          if (s.spawnCooldown <= 0) {
            spawnWave();
          }
        }

        // Move whole fruits
        for (let i = s.fruits.length - 1; i >= 0; i--) {
          const f = s.fruits[i];
          f.vy += gravity * dt;
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          f.rotation += f.angularVelocity * dt;

          // Bounce softly off side walls so fruits stay playable on narrow Android portrait screens
          if (f.x - f.radius < 4 && f.vx < 0) {
            f.x = f.radius + 4;
            f.vx = Math.abs(f.vx) * 0.75;
          } else if (f.x + f.radius > s.width - 4 && f.vx > 0) {
            f.x = s.width - f.radius - 4;
            f.vx = -Math.abs(f.vx) * 0.75;
          }

          if (f.y - f.radius > s.height + 90 && f.vy > 0) {
            s.fruits.splice(i, 1);
          }
        }

        // Move sliced halves
        for (let i = s.halves.length - 1; i >= 0; i--) {
          const h = s.halves[i];
          h.vy += gravity * dt;
          h.x += h.vx * dt;
          h.y += h.vy * dt;
          h.rotation += h.angularVelocity * dt;
          if (h.y - h.radius > s.height + 80) {
            s.halves.splice(i, 1);
          }
        }

        // Move juice droplets
        for (let i = s.particles.length - 1; i >= 0; i--) {
          const p = s.particles[i];
          p.vy += gravity * p.gravityScale * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.alpha -= p.decay * dt;
          if (p.alpha <= 0) {
            s.particles.splice(i, 1);
          }
        }

        // Fade background juice splashes slowly
        for (let i = s.splashes.length - 1; i >= 0; i--) {
          s.splashes[i].alpha -= 0.085 * dt;
          if (s.splashes[i].alpha <= 0) {
            s.splashes.splice(i, 1);
          }
        }

        // Float score popups
        for (let i = s.floatingScores.length - 1; i >= 0; i--) {
          const fs = s.floatingScores[i];
          fs.y += fs.vy * dt;
          fs.alpha -= 1.05 * dt;
          if (fs.alpha <= 0) {
            s.floatingScores.splice(i, 1);
          }
        }

        // Decay screen shake & flash
        if (s.shakeIntensity > 0) {
          s.shakeIntensity = Math.max(0, s.shakeIntensity - 28 * dt);
        }
        if (s.flashAlpha > 0) {
          s.flashAlpha = Math.max(0, s.flashAlpha - 2.4 * dt);
        }

        // Prune expired blade points
        s.blades.forEach((pts, ptrId) => {
          const fresh = pts.filter((pt) => now - pt.time <= BLADE_LIFETIME_MS);
          if (fresh.length === 0) {
            s.blades.delete(ptrId);
          } else {
            s.blades.set(ptrId, fresh);
          }
        });

        // Sync React HUD periodically (~12Hz)
        if (now - s.lastHudSync > 80) {
          s.lastHudSync = now;
          let activeStreak = 0;
          s.comboTracker.forEach((entry) => {
            if (now - entry.lastTime <= COMBO_WINDOW_MS) {
              activeStreak = Math.max(activeStreak, entry.count);
            }
          });
          onHudUpdateRef.current({
            score: s.score,
            timeLeft: s.timeLeft,
            comboStreak: activeStreak,
            fruitsSliced: s.fruitsSliced,
          });
        }

        // End round at 0 seconds
        if (s.timeLeft <= 0 && !s.gameOverDispatched) {
          s.gameOverDispatched = true;
          soundEngine.playGameOver();
          const finalScore = s.score;
          const prevBest = bestScoreRef.current;
          const isNewBest = finalScore > prevBest && finalScore > 0;
          const best = Math.max(prevBest, finalScore);
          const accuracyPercent =
            s.totalSpawned > 0
              ? Math.min(100, Math.round((s.fruitsSliced / s.totalSpawned) * 100))
              : 0;

          onHudUpdateRef.current({
            score: finalScore,
            timeLeft: 0,
            comboStreak: 0,
            fruitsSliced: s.fruitsSliced,
          });

          onGameOverRef.current({
            score: finalScore,
            bestScore: best,
            isNewBest,
            fruitsSliced: s.fruitsSliced,
            totalSpawned: s.totalSpawned,
            maxCombo: s.maxCombo,
            bombsHit: s.bombsHit,
            starfruitsSliced: s.starfruitsSliced,
            accuracyPercent,
          });
        }
      }

      // === RENDER ===
      ctx.save();
      ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);

      // Apply micro screen shake on bomb impact
      if (s.shakeIntensity > 0.2) {
        const sx = (Math.random() - 0.5) * s.shakeIntensity;
        const sy = (Math.random() - 0.5) * s.shakeIntensity;
        ctx.translate(sx, sy);
      }

      // Draw cached wooden dojo background
      if (s.bgCanvas) {
        ctx.drawImage(s.bgCanvas, 0, 0, s.width, s.height);
      } else {
        ctx.fillStyle = '#3b2212';
        ctx.fillRect(0, 0, s.width, s.height);
      }

      // Draw subtle decorative floating fruits in TITLE_MENU
      if (state === 'TITLE_MENU') {
        const t = now / 1000;
        const ambientR = Math.max(28, Math.min(44, Math.min(s.width, s.height) * 0.07));
        s.ambientFruits.forEach((af, idx) => {
          const ax = af.xRatio * s.width;
          const ay = af.yRatio * s.height + Math.sin(t * 1.4 + idx * 1.6) * 12;
          ctx.save();
          ctx.globalAlpha = 0.55;
          drawWholeFruit(ctx, af.kind, ax, ay, ambientR, af.rot + t * af.speed, t);
          ctx.restore();
        });
      }

      // 1. Juice splatters on wood board
      for (const sp of s.splashes) {
        ctx.save();
        ctx.globalAlpha = sp.alpha * 0.48;
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.rotation);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(0, 0, sp.radius * 0.58, 0, Math.PI * 2);
        ctx.fill();
        for (const b of sp.blobs) {
          ctx.beginPath();
          ctx.arc(b.dx, b.dy, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Sliced halves
      for (const h of s.halves) {
        drawFruitHalf(ctx, h.kind, h.x, h.y, h.radius, h.rotation, h.sliceAngle, h.side, h.alpha);
      }

      // 3. Whole fruits & bombs
      const timeSec = now / 1000;
      for (const f of s.fruits) {
        drawWholeFruit(ctx, f.kind, f.x, f.y, f.radius, f.rotation, timeSec);
      }

      // 4. Juice droplet particles
      for (const p of s.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Blade swipe ribbon trails
      s.blades.forEach((pts) => {
        if (pts.length < 2) return;
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const age = Math.min(1, (now - p1.time) / BLADE_LIFETIME_MS);
          const ratio = (i / pts.length) * (1 - age);
          if (ratio <= 0.02) continue;

          // Outer glow stroke
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(253, 224, 71, ${ratio * 0.45})`;
          ctx.lineWidth = 14 * ratio;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Sharp white-hot katana core
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, ratio * 1.15)})`;
          ctx.lineWidth = 6 * ratio;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      });

      // 6. Floating score & combo popups
      for (const fs of s.floatingScores) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, fs.alpha));
        ctx.translate(fs.x, fs.y);
        ctx.scale(fs.scale, fs.scale);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.font = '800 24px "Outfit", sans-serif';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(15, 8, 2, 0.85)';
        ctx.strokeText(fs.text, 0, 0);
        ctx.fillStyle = fs.color;
        ctx.fillText(fs.text, 0, 0);

        if (fs.subText) {
          ctx.font = '700 14px "Outfit", sans-serif';
          ctx.lineWidth = 3;
          ctx.strokeText(fs.subText, 0, 22);
          ctx.fillStyle = '#fef08a';
          ctx.fillText(fs.subText, 0, 22);
        }
        ctx.restore();
      }

      // 7. Bomb flash overlay
      if (s.flashAlpha > 0.01) {
        ctx.fillStyle = s.flashColor;
        ctx.globalAlpha = s.flashAlpha * 0.38;
        ctx.fillRect(0, 0, s.width, s.height);
      }

      ctx.restore();
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const sliceAtSegment = (
    pointerId: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    now: number
  ) => {
    const s = simRef.current;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 3) return;

    const swipeAngle = Math.atan2(y2 - y1, x2 - x1);
    if (dist > 14) {
      soundEngine.playSwipe(dist / 30);
    }

    for (let i = s.fruits.length - 1; i >= 0; i--) {
      const fruit = s.fruits[i];
      if (fruit.sliced) continue;

      // Slightly generous hitbox for great mobile feel
      const hitRadius = fruit.kind === 'bomb' ? fruit.radius * 0.9 : fruit.radius * 1.12;
      if (!segmentCircleIntersect(x1, y1, x2, y2, fruit.x, fruit.y, hitRadius)) {
        continue;
      }

      fruit.sliced = true;
      s.fruits.splice(i, 1);

      const meta = FRUIT_CATALOG[fruit.kind];

      if (fruit.kind === 'bomb') {
        s.bombsHit += 1;
        s.score = Math.max(0, s.score - 10);
        s.comboTracker.delete(pointerId);
        s.shakeIntensity = 18;
        s.flashAlpha = 1;
        s.flashColor = '#ef4444';
        soundEngine.playBombHit();

        // Explosion sparks
        for (let p = 0; p < 26; p++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 140 + Math.random() * 340;
          s.particles.push({
            x: fruit.x,
            y: fruit.y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 60,
            radius: 3 + Math.random() * 5,
            color: p % 2 === 0 ? '#ef4444' : '#fde047',
            alpha: 1,
            decay: 1.5 + Math.random() * 0.8,
            gravityScale: 0.45,
          });
        }

        s.floatingScores.push({
          id: s.nextId++,
          x: fruit.x,
          y: fruit.y - 10,
          vy: -70,
          text: '-10',
          subText: 'BOMB!',
          color: '#fca5a5',
          alpha: 1.3,
          scale: 1.15,
        });
        continue;
      }

      // Fruit sliced!
      s.fruitsSliced += 1;
      if (fruit.kind === 'starfruit') {
        s.starfruitsSliced += 1;
      }

      // Combo tracking per swipe pointer
      let tracker = s.comboTracker.get(pointerId);
      if (!tracker || now - tracker.lastTime > COMBO_WINDOW_MS) {
        tracker = { count: 1, lastTime: now, lastX: fruit.x, lastY: fruit.y };
      } else {
        tracker.count += 1;
        tracker.lastTime = now;
        tracker.lastX = fruit.x;
        tracker.lastY = fruit.y;
      }
      s.comboTracker.set(pointerId, tracker);

      if (tracker.count > s.maxCombo) {
        s.maxCombo = tracker.count;
      }

      let pointsEarned = meta.points;
      let comboBonus = 0;
      if (tracker.count >= 3) {
        comboBonus = tracker.count === 3 ? 3 : 1; // +3 when hitting 3rd fruit, +1 per extra chain
        pointsEarned += comboBonus;
        soundEngine.playComboBonus(tracker.count);
      }

      s.score += pointsEarned;
      soundEngine.playSlice(tracker.count, fruit.kind === 'starfruit');

      // Spawn two spinning fruit halves pushed perpendicular to the blade
      const normalX = -Math.sin(swipeAngle);
      const normalY = Math.cos(swipeAngle);
      const splitSpeed = 125;

      s.halves.push(
        {
          id: s.nextId++,
          kind: fruit.kind,
          x: fruit.x + normalX * 6,
          y: fruit.y + normalY * 6,
          vx: fruit.vx - normalX * splitSpeed,
          vy: Math.min(fruit.vy, -80) - Math.abs(normalY) * 60,
          radius: fruit.radius,
          rotation: fruit.rotation,
          angularVelocity: -3.6 - Math.random() * 2,
          sliceAngle: swipeAngle - fruit.rotation,
          side: 'top',
          alpha: 1,
        },
        {
          id: s.nextId++,
          kind: fruit.kind,
          x: fruit.x - normalX * 6,
          y: fruit.y - normalY * 6,
          vx: fruit.vx + normalX * splitSpeed,
          vy: Math.min(fruit.vy, -80) + Math.abs(normalY) * 40,
          radius: fruit.radius,
          rotation: fruit.rotation,
          angularVelocity: 3.6 + Math.random() * 2,
          sliceAngle: swipeAngle - fruit.rotation,
          side: 'bottom',
          alpha: 1,
        }
      );

      // Background splash decal
      const blobs = Array.from({ length: 7 }, () => {
        const a = Math.random() * Math.PI * 2;
        const d = fruit.radius * (0.45 + Math.random() * 0.75);
        return {
          dx: Math.cos(a) * d,
          dy: Math.sin(a) * d,
          r: 4 + Math.random() * 9,
        };
      });
      s.splashes.push({
        x: fruit.x,
        y: fruit.y,
        radius: fruit.radius * 1.15,
        color: meta.juiceColor,
        alpha: 1,
        rotation: Math.random() * Math.PI * 2,
        blobs,
      });
      if (s.splashes.length > 26) {
        s.splashes.shift();
      }

      // Juicy splatter droplets
      const dropletCount = fruit.kind === 'starfruit' ? 22 : 16;
      for (let p = 0; p < dropletCount; p++) {
        const a = swipeAngle + (Math.random() - 0.5) * 2.5;
        const sp = 110 + Math.random() * 280;
        s.particles.push({
          x: fruit.x,
          y: fruit.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 70,
          radius: 2.8 + Math.random() * 4.5,
          color: p % 4 === 0 ? meta.secondaryColor : meta.juiceColor,
          alpha: 1,
          decay: 1.35 + Math.random() * 0.7,
          gravityScale: 0.65,
        });
      }

      // Floating score text
      s.floatingScores.push({
        id: s.nextId++,
        x: Math.max(46, Math.min(s.width - 46, fruit.x)),
        y: Math.max(46, fruit.y - 12),
        vy: -78,
        text: `+${pointsEarned}`,
        subText:
          tracker.count >= 3
            ? `${tracker.count}× COMBO!`
            : fruit.kind === 'starfruit'
              ? 'STARFRUIT!'
              : undefined,
        color: fruit.kind === 'starfruit' ? '#fde047' : '#ffffff',
        alpha: 1.25,
        scale: tracker.count >= 3 || fruit.kind === 'starfruit' ? 1.15 : 1,
      });
    }
  };

  const getLocalCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    if (gameStateRef.current !== 'PLAYING') return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors in synthetic/restricted WebViews
    }
    const pt = getLocalCoords(e);
    simRef.current.blades.set(e.pointerId, [{ x: pt.x, y: pt.y, time: performance.now() }]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (gameStateRef.current !== 'PLAYING') return;
    // On mouse, require button pressed; on touch/pen, active pointer down in map
    if (e.pointerType === 'mouse' && e.buttons === 0) return;

    const s = simRef.current;
    const now = performance.now();
    const pt = getLocalCoords(e);
    const pts = s.blades.get(e.pointerId) || [];

    if (pts.length > 0) {
      const prev = pts[pts.length - 1];
      sliceAtSegment(e.pointerId, prev.x, prev.y, pt.x, pt.y, now);
    }
    pts.push({ x: pt.x, y: pt.y, time: now });
    if (pts.length > 18) pts.shift();
    s.blades.set(e.pointerId, pts);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    simRef.current.blades.delete(e.pointerId);
    simRef.current.comboTracker.delete(e.pointerId);
  };

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="block w-full h-full touch-none cursor-crosshair"
        aria-label="Fruit Slice Arcade playfield"
      />
    </div>
  );
};

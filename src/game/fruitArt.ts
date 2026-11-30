import { FruitKind } from './types';

function drawGlossHighlight(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(-r * 0.32, -r * 0.34, r * 0.28, r * 0.15, -Math.PI / 5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(-r * 0.44, -r * 0.14, r * 0.08, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
  ctx.fill();
  ctx.restore();
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  angle: number,
  color1: string,
  color2: string
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(0, 0, len, 0);
  grad.addColorStop(0, color1);
  grad.addColorStop(1, color2);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.42, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.42, 0, 0);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

function drawWatermelon(ctx: CanvasRenderingContext2D, r: number): void {
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#4cd964');
  grad.addColorStop(0.55, '#1e8e3e');
  grad.addColorStop(1, '#0d4f22');

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Dark jagged stripes clipped inside circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = '#093818';
  ctx.lineWidth = r * 0.14;
  ctx.lineCap = 'round';
  [-0.58, -0.2, 0.2, 0.58].forEach((offset) => {
    ctx.beginPath();
    ctx.moveTo(offset * r, -r * 1.05);
    ctx.quadraticCurveTo(offset * r * 1.45, 0, offset * r, r * 1.05);
    ctx.stroke();
  });
  ctx.restore();

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#0a3d1a';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawGlossHighlight(ctx, r);
}

function drawWatermelonInner(ctx: CanvasRenderingContext2D, r: number): void {
  // Dark outer rind
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#187a34';
  ctx.fill();

  // Pale pith ring
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = '#d9f99d';
  ctx.fill();

  // Vibrant crimson flesh
  const fleshGrad = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 0.83);
  fleshGrad.addColorStop(0, '#ff4d6d');
  fleshGrad.addColorStop(0.75, '#ef233c');
  fleshGrad.addColorStop(1, '#d90429');
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.83, 0, Math.PI * 2);
  ctx.fillStyle = fleshGrad;
  ctx.fill();

  // Black seeds
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.2;
    const dist = i % 2 === 0 ? r * 0.45 : r * 0.62;
    const sx = Math.cos(a) * dist;
    const sy = Math.sin(a) * dist;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(a + Math.PI / 2);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.045, r * 0.08, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#1e1b18';
    ctx.fill();
    ctx.restore();
  }
}

function drawOrange(ctx: CanvasRenderingContext2D, r: number): void {
  const grad = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#ffb703');
  grad.addColorStop(0.6, '#fb8500');
  grad.addColorStop(1, '#c84b00');

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle citrus dimples
  ctx.fillStyle = 'rgba(180, 60, 0, 0.25)';
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4;
    const d = (0.25 + (i % 4) * 0.18) * r;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stem & leaf
  drawLeaf(ctx, 0, -r * 0.92, r * 0.42, -0.5, '#52b788', '#2d6a4f');

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#9a3412';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawGlossHighlight(ctx, r);
}

function drawOrangeInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#fb8500';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = '#fffbeb';
  ctx.fill();

  const segments = 8;
  for (let i = 0; i < segments; i++) {
    const a1 = (i / segments) * Math.PI * 2 + 0.07;
    const a2 = ((i + 1) / segments) * Math.PI * 2 - 0.07;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r * 0.82, a1, a2);
    ctx.closePath();
    ctx.fillStyle = '#ff9f1c';
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
  ctx.fillStyle = '#fffbeb';
  ctx.fill();
}

function drawApple(ctx: CanvasRenderingContext2D, r: number): void {
  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#d9f99d');
  grad.addColorStop(0.55, '#65a30d');
  grad.addColorStop(1, '#365314');

  // Slight apple silhouette
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.82);
  ctx.bezierCurveTo(r * 0.65, -r * 1.05, r * 1.05, -r * 0.2, r * 0.88, r * 0.45);
  ctx.bezierCurveTo(r * 0.72, r * 0.98, r * 0.22, r * 0.98, 0, r * 0.85);
  ctx.bezierCurveTo(-r * 0.22, r * 0.98, -r * 0.72, r * 0.98, -r * 0.88, r * 0.45);
  ctx.bezierCurveTo(-r * 1.05, -r * 0.2, -r * 0.65, -r * 1.05, 0, -r * 0.82);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#365314';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Stem
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.78);
  ctx.quadraticCurveTo(r * 0.08, -r * 1.15, r * 0.22, -r * 1.18);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = Math.max(2.5, r * 0.09);
  ctx.lineCap = 'round';
  ctx.stroke();

  drawLeaf(ctx, r * 0.05, -r * 0.95, r * 0.42, -0.35, '#84cc16', '#3f6212');
  drawGlossHighlight(ctx, r * 0.9);
}

function drawAppleInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
  ctx.fillStyle = '#65a30d';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.87, 0, Math.PI * 2);
  ctx.fillStyle = '#fef9c3';
  ctx.fill();

  // Core seeds
  [-0.12, 0.12].forEach((offset) => {
    ctx.beginPath();
    ctx.ellipse(offset * r, 0, r * 0.055, r * 0.11, offset * 2, 0, Math.PI * 2);
    ctx.fillStyle = '#451a03';
    ctx.fill();
  });
}

function drawStrawberry(ctx: CanvasRenderingContext2D, r: number): void {
  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#ff6b81');
  grad.addColorStop(0.55, '#e11d48');
  grad.addColorStop(1, '#881337');

  ctx.beginPath();
  ctx.moveTo(0, -r * 0.85);
  ctx.bezierCurveTo(r * 1.02, -r * 0.85, r * 1.0, r * 0.15, 0, r * 1.02);
  ctx.bezierCurveTo(-r * 1.0, r * 0.15, -r * 1.02, -r * 0.85, 0, -r * 0.85);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#881337';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Golden achenes (seeds)
  ctx.fillStyle = '#fde047';
  const rows = [-0.4, -0.05, 0.3, 0.62];
  rows.forEach((ry, idx) => {
    const count = 4 - Math.floor(idx / 1.5);
    for (let j = 0; j < count; j++) {
      const rx = (j - (count - 1) / 2) * r * 0.35;
      ctx.beginPath();
      ctx.ellipse(rx, ry * r, r * 0.032, r * 0.052, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Leafy calyx crown
  [-0.7, -0.25, 0.25, 0.7].forEach((a) => {
    drawLeaf(ctx, 0, -r * 0.82, r * 0.44, a - Math.PI / 2, '#4ade80', '#15803d');
  });
  drawGlossHighlight(ctx, r * 0.82);
}

function drawStrawberryInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
  ctx.fillStyle = '#e11d48';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
  ctx.fillStyle = '#fda4af';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
  ctx.fillStyle = '#fff1f2';
  ctx.fill();
}

function drawKiwi(ctx: CanvasRenderingContext2D, r: number): void {
  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#b08968');
  grad.addColorStop(0.65, '#7f5539');
  grad.addColorStop(1, '#4a2e1b');

  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.92, r * 1.04, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#3b2313';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Fuzzy texture flecks
  ctx.strokeStyle = 'rgba(40, 22, 10, 0.35)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 12; i++) {
    const a = i * 1.9;
    const d = (0.2 + (i % 3) * 0.22) * r;
    const fx = Math.cos(a) * d;
    const fy = Math.sin(a) * d;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + Math.cos(a) * r * 0.08, fy + Math.sin(a) * r * 0.08);
    ctx.stroke();
  }
  drawGlossHighlight(ctx, r * 0.85);
}

function drawKiwiInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#7f5539';
  ctx.fill();

  const flesh = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 0.9);
  flesh.addColorStop(0, '#bef264');
  flesh.addColorStop(0.7, '#84cc16');
  flesh.addColorStop(1, '#4d7c0f');
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = flesh;
  ctx.fill();

  // White core
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.26, r * 0.32, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#ecfccb';
  ctx.fill();

  // Seed ring
  ctx.fillStyle = '#18181b';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.035, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPineapple(ctx: CanvasRenderingContext2D, r: number): void {
  // Crown leaves behind body
  [-0.55, -0.25, 0, 0.25, 0.55].forEach((a, idx) => {
    drawLeaf(
      ctx,
      0,
      -r * 0.72,
      r * (idx === 2 ? 0.78 : 0.62),
      a - Math.PI / 2,
      '#4ade80',
      '#15803d'
    );
  });

  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.2, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#fde047');
  grad.addColorStop(0.6, '#eab308');
  grad.addColorStop(1, '#a16207');

  ctx.beginPath();
  ctx.ellipse(0, r * 0.08, r * 0.78, r * 0.94, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Cross-hatch diamond pattern clipped inside
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, r * 0.08, r * 0.78, r * 0.94, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(133, 77, 14, 0.55)';
  ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * r * 0.38 - r, -r);
    ctx.lineTo(i * r * 0.38 + r, r * 1.2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i * r * 0.38 + r, -r);
    ctx.lineTo(i * r * 0.38 - r, r * 1.2);
    ctx.stroke();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(0, r * 0.08, r * 0.78, r * 0.94, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#854d0e';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawGlossHighlight(ctx, r * 0.82);
}

function drawPineappleInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
  ctx.fillStyle = '#ca8a04';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
  ctx.fillStyle = '#fef08a';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#fde047';
  ctx.fill();
}

function drawDragonfruit(ctx: CanvasRenderingContext2D, r: number): void {
  // Green-tipped scales
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    drawLeaf(ctx, Math.cos(a) * r * 0.65, Math.sin(a) * r * 0.65, r * 0.45, a, '#ec4899', '#84cc16');
  }

  const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#f472b6');
  grad.addColorStop(0.58, '#db2777');
  grad.addColorStop(1, '#831843');

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#831843';
  ctx.lineWidth = 2;
  ctx.stroke();
  drawGlossHighlight(ctx, r * 0.85);
}

function drawDragonfruitInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
  ctx.fillStyle = '#db2777';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.83, 0, Math.PI * 2);
  ctx.fillStyle = '#fafafa';
  ctx.fill();

  ctx.fillStyle = '#18181b';
  for (let i = 0; i < 20; i++) {
    const a = i * 2.399;
    const d = Math.sqrt((i + 1) / 21) * r * 0.68;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.028, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCoconut(ctx: CanvasRenderingContext2D, r: number): void {
  const grad = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#9c6644');
  grad.addColorStop(0.6, '#6f4518');
  grad.addColorStop(1, '#3d220a');

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#2d1806';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Three coconut eyes
  ctx.fillStyle = '#2d1806';
  [
    [-0.2, -0.35],
    [0.18, -0.32],
    [0, -0.1],
  ].forEach(([ex, ey]) => {
    ctx.beginPath();
    ctx.arc(ex * r, ey * r, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
  });
  drawGlossHighlight(ctx, r * 0.8);
}

function drawCoconutInner(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#583101';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
  ctx.fillStyle = '#e2e8f0';
  ctx.fill();
}

function drawStarfruit(ctx: CanvasRenderingContext2D, r: number): void {
  // Subtle golden aura
  const glow = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.28);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
  glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.28, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  // 5-pointed rounded star
  const spikes = 5;
  const outerR = r * 1.05;
  const innerR = r * 0.52;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const rad = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  const grad = ctx.createRadialGradient(-r * 0.2, -r * 0.2, r * 0.1, 0, 0, outerR);
  grad.addColorStop(0, '#fef9c3');
  grad.addColorStop(0.5, '#facc15');
  grad.addColorStop(1, '#ca8a04');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#a16207';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  drawGlossHighlight(ctx, r * 0.72);
}

function drawBomb(ctx: CanvasRenderingContext2D, r: number, timeSec: number): void {
  // Braided fuse
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(r * 0.35, -r * 0.85);
  ctx.quadraticCurveTo(r * 0.65, -r * 1.25, r * 0.88, -r * 1.05);
  ctx.strokeStyle = '#d6b48c';
  ctx.lineWidth = Math.max(3.5, r * 0.1);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Flickering spark at fuse tip
  const sx = r * 0.88;
  const sy = -r * 1.05;
  const pulse = 0.85 + Math.sin(timeSec * 28) * 0.25;
  const sparkGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, r * 0.36 * pulse);
  sparkGrad.addColorStop(0, '#ffffff');
  sparkGrad.addColorStop(0.4, '#fde047');
  sparkGrad.addColorStop(0.75, '#f97316');
  sparkGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.beginPath();
  ctx.arc(sx, sy, r * 0.36 * pulse, 0, Math.PI * 2);
  ctx.fillStyle = sparkGrad;
  ctx.fill();
  ctx.restore();

  // Fuse cap collar
  ctx.save();
  ctx.translate(r * 0.35, -r * 0.85);
  ctx.rotate(0.4);
  ctx.fillStyle = '#475569';
  ctx.fillRect(-r * 0.16, -r * 0.1, r * 0.32, r * 0.2);
  ctx.restore();

  // Iron sphere
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.08, 0, 0, r);
  grad.addColorStop(0, '#64748b');
  grad.addColorStop(0.45, '#1e293b');
  grad.addColorStop(1, '#090d16');

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Warning X emblem
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = Math.max(3, r * 0.12);
  ctx.lineCap = 'round';
  const d = r * 0.3;
  ctx.beginPath();
  ctx.moveTo(-d, -d);
  ctx.lineTo(d, d);
  ctx.moveTo(d, -d);
  ctx.lineTo(-d, d);
  ctx.stroke();

  drawGlossHighlight(ctx, r * 0.9);
}

export function drawWholeFruit(
  ctx: CanvasRenderingContext2D,
  kind: FruitKind,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  timeSec: number = 0
): void {
  ctx.save();
  ctx.translate(x, y);

  // Soft drop shadow
  ctx.save();
  ctx.translate(4, 9);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.95, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.fill();
  ctx.restore();

  ctx.rotate(rotation);

  switch (kind) {
    case 'watermelon':
      drawWatermelon(ctx, radius);
      break;
    case 'orange':
      drawOrange(ctx, radius);
      break;
    case 'apple':
      drawApple(ctx, radius);
      break;
    case 'strawberry':
      drawStrawberry(ctx, radius);
      break;
    case 'kiwi':
      drawKiwi(ctx, radius);
      break;
    case 'pineapple':
      drawPineapple(ctx, radius);
      break;
    case 'dragonfruit':
      drawDragonfruit(ctx, radius);
      break;
    case 'coconut':
      drawCoconut(ctx, radius);
      break;
    case 'starfruit':
      drawStarfruit(ctx, radius);
      break;
    case 'bomb':
      drawBomb(ctx, radius, timeSec);
      break;
  }

  ctx.restore();
}

export function drawFruitHalf(
  ctx: CanvasRenderingContext2D,
  kind: FruitKind,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  sliceAngle: number,
  side: 'top' | 'bottom',
  alpha: number
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);

  // Soft shadow
  ctx.save();
  ctx.translate(3, 7);
  ctx.rotate(rotation);
  ctx.beginPath();
  if (side === 'top') {
    ctx.arc(0, 0, radius * 0.92, Math.PI, 0);
  } else {
    ctx.arc(0, 0, radius * 0.92, 0, Math.PI);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.fill();
  ctx.restore();

  ctx.rotate(rotation);

  // Clip to upper or lower half along local slice axis
  ctx.save();
  ctx.rotate(sliceAngle);
  ctx.beginPath();
  if (side === 'top') {
    ctx.rect(-radius * 1.4, -radius * 1.4, radius * 2.8, radius * 1.4);
  } else {
    ctx.rect(-radius * 1.4, 0, radius * 2.8, radius * 1.4);
  }
  ctx.clip();

  // Draw interior flesh so the sliced half reveals colorful insides
  ctx.rotate(-sliceAngle);
  switch (kind) {
    case 'watermelon':
      drawWatermelonInner(ctx, radius);
      break;
    case 'orange':
      drawOrangeInner(ctx, radius);
      break;
    case 'apple':
      drawAppleInner(ctx, radius);
      break;
    case 'strawberry':
      drawStrawberryInner(ctx, radius);
      break;
    case 'kiwi':
      drawKiwiInner(ctx, radius);
      break;
    case 'pineapple':
      drawPineappleInner(ctx, radius);
      break;
    case 'dragonfruit':
      drawDragonfruitInner(ctx, radius);
      break;
    case 'coconut':
      drawCoconutInner(ctx, radius);
      break;
    case 'starfruit':
      drawStarfruit(ctx, radius);
      break;
    case 'bomb':
      drawBomb(ctx, radius, 0);
      break;
  }

  // Highlight cut rim
  ctx.rotate(sliceAngle);
  ctx.beginPath();
  ctx.moveTo(-radius, 0);
  ctx.lineTo(radius, 0);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.restore();
  ctx.restore();
}

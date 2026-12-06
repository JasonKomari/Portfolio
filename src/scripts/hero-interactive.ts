interface TrailPoint {
  x: number;
  y: number;
  t: number;
}

export function initHeroInteractive() {
  const hero = document.getElementById('hero-section');
  const spotlight = document.getElementById('hero-spotlight');
  const dotReveal = document.getElementById('hero-amber-dots');
  const canvas = document.getElementById(
    'hero-trail-canvas'
  ) as HTMLCanvasElement | null;

  if (!hero || !spotlight || !dotReveal || !canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const TRAIL_LIFETIME_MS = 2000;
  const MIN_DIST = 24;
  const GRID_SIZE = 24;
  const DOT_OFFSET = 12;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });

  let targetX = width * 0.65;
  let targetY = height * 0.35;
  let currentX = targetX;
  let currentY = targetY;
  let active = false;
  let rafId: number | null = null;
  const points: TrailPoint[] = [];

  const drawTrail = (now: number) => {
    ctx.clearRect(0, 0, width, height);

    while (points.length > 0 && now - points[0].t > TRAIL_LIFETIME_MS) {
      points.shift();
    }

    if (points.length === 0) return;

    // 1. Soft, sheer radial amber aura orbs matching the cursor spotlight
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const age = (now - p.t) / TRAIL_LIFETIME_MS;
      const life = Math.max(0, 1 - age);
      const ease = life * life;
      const radius = 125 * (0.65 + 0.35 * life);

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
      grad.addColorStop(0, `rgba(245, 158, 11, ${(ease * 0.055).toFixed(4)})`);
      grad.addColorStop(0.5, `rgba(251, 191, 36, ${(ease * 0.025).toFixed(4)})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Softly illuminated amber dot-grid trail aligned to the 24px canvas grid
    const dotRadius = 110;
    let minX = width;
    let maxX = 0;
    let minY = height;
    let maxY = 0;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.x - dotRadius < minX) minX = p.x - dotRadius;
      if (p.x + dotRadius > maxX) maxX = p.x + dotRadius;
      if (p.y - dotRadius < minY) minY = p.y - dotRadius;
      if (p.y + dotRadius > maxY) maxY = p.y + dotRadius;
    }

    const startCol = Math.max(0, Math.floor((minX - DOT_OFFSET) / GRID_SIZE));
    const endCol = Math.min(
      Math.ceil(width / GRID_SIZE),
      Math.ceil((maxX - DOT_OFFSET) / GRID_SIZE)
    );
    const startRow = Math.max(0, Math.floor((minY - DOT_OFFSET) / GRID_SIZE));
    const endRow = Math.min(
      Math.ceil(height / GRID_SIZE),
      Math.ceil((maxY - DOT_OFFSET) / GRID_SIZE)
    );

    for (let row = startRow; row <= endRow; row++) {
      const gy = row * GRID_SIZE + DOT_OFFSET;
      for (let col = startCol; col <= endCol; col++) {
        const gx = col * GRID_SIZE + DOT_OFFSET;
        let maxIntensity = 0;

        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          const dx = gx - p.x;
          const dy = gy - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= dotRadius * dotRadius) continue;

          const age = (now - p.t) / TRAIL_LIFETIME_MS;
          const life = Math.max(0, 1 - age);
          const falloff = 1 - Math.sqrt(distSq) / dotRadius;
          const intensity = life * life * falloff;
          if (intensity > maxIntensity) maxIntensity = intensity;
        }

        if (maxIntensity > 0.02) {
          ctx.fillStyle = `rgba(217, 119, 6, ${(maxIntensity * 0.42).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  };

  const render = (now: number) => {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;

    hero.style.setProperty('--mx', `${currentX}px`);
    hero.style.setProperty('--my', `${currentY}px`);

    drawTrail(now);

    const dx = Math.abs(targetX - currentX);
    const dy = Math.abs(targetY - currentY);

    if (active || points.length > 0 || dx > 0.4 || dy > 0.4) {
      rafId = window.requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  const ensureLoop = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(render);
    }
  };

  const pushPoint = (x: number, y: number) => {
    const now = performance.now();
    const last = points[points.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) >= MIN_DIST) {
      points.push({ x, y, t: now });
      if (points.length > 65) {
        points.shift();
      }
    }
  };

  hero.addEventListener('pointerenter', (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
    currentX = targetX;
    currentY = targetY;
    active = true;
    spotlight.style.opacity = '1';
    dotReveal.style.opacity = '1';
    pushPoint(targetX, targetY);
    ensureLoop();
  });

  hero.addEventListener('pointermove', (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
    if (!active) {
      active = true;
      spotlight.style.opacity = '1';
      dotReveal.style.opacity = '1';
    }
    pushPoint(targetX, targetY);
    ensureLoop();
  });

  hero.addEventListener('pointerleave', () => {
    active = false;
    spotlight.style.opacity = '0';
    dotReveal.style.opacity = '0';
  });
}

initHeroInteractive();

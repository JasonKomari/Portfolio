interface SkillBody {
  el: HTMLElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vrot: number;
}

interface ObstacleBox {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export function initFloatingSkills() {
  const arena = document.getElementById('skills-arena');
  if (!arena) return;

  const pills = Array.from(
    arena.querySelectorAll<HTMLElement>('[data-skill-pill]')
  );
  if (pills.length === 0) return;

  const section = arena.closest('section');
  const guideAside = section?.querySelector<HTMLElement>('aside') ?? null;

  let width = arena.clientWidth;
  let height = arena.clientHeight;
  let obstacle: ObstacleBox | null = null;

  const computeObstacle = () => {
    if (!guideAside) {
      obstacle = null;
      return;
    }
    const gRect = guideAside.getBoundingClientRect();
    if (gRect.width === 0 || gRect.height === 0) {
      obstacle = null;
      return;
    }
    const aRect = arena.getBoundingClientRect();
    const pad = 18;
    const x0 = gRect.left - aRect.left - pad;
    const y0 = gRect.top - aRect.top - pad;
    const x1 = gRect.right - aRect.left + pad;
    const y1 = gRect.bottom - aRect.top + pad;

    if (x1 > 0 && x0 < width && y1 > 0 && y0 < height) {
      obstacle = { x0, y0, x1, y1 };
    } else {
      obstacle = null;
    }
  };

  computeObstacle();

  const resolveObstacle = (b: SkillBody, bounce = true) => {
    if (!obstacle) return;
    if (
      b.x < obstacle.x1 &&
      b.x + b.w > obstacle.x0 &&
      b.y < obstacle.y1 &&
      b.y + b.h > obstacle.y0
    ) {
      const pushRight = obstacle.x1 - b.x;
      const pushDown = obstacle.y1 - b.y;
      if (pushRight <= pushDown || obstacle.y1 + b.h > height - 20) {
        b.x = obstacle.x1;
        if (bounce) b.vx = Math.abs(b.vx) * 0.85 + 0.25;
      } else {
        b.y = obstacle.y1;
        if (bounce) b.vy = Math.abs(b.vy) * 0.85 + 0.25;
      }
    }
  };

  const bodies: SkillBody[] = [];

  const cols = Math.max(3, Math.floor(width / 200));
  const rows = Math.max(2, Math.ceil(pills.length / cols));

  pills.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    const w = rect.width || 130;
    const h = rect.height || 38;

    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cellW = width / cols;
    const cellH = height / rows;

    const jitterX = (Math.random() - 0.5) * cellW * 0.45;
    const jitterY = (Math.random() - 0.5) * cellH * 0.4;

    const x = Math.min(
      Math.max(16, col * cellW + (cellW - w) * 0.5 + jitterX),
      Math.max(16, width - w - 16)
    );
    const y = Math.min(
      Math.max(24, row * cellH + (cellH - h) * 0.5 + jitterY),
      Math.max(24, height - h - 24)
    );

    const speed = 0.28 + Math.random() * 0.35;
    const angle = Math.random() * Math.PI * 2;
    const rot = (Math.random() - 0.5) * 8;

    const body: SkillBody = {
      el,
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      w,
      h,
      rot,
      vrot: (Math.random() - 0.5) * 0.04,
    };

    resolveObstacle(body, false);
    bodies.push(body);

    el.style.transform = `translate3d(${body.x.toFixed(1)}px, ${body.y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
    el.style.opacity = '1';
  });

  // Pointer interaction state (repel + drag-and-toss)
  let pointerActive = false;
  let px = -9999;
  let py = -9999;
  let dragged: SkillBody | null = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let lastDragX = 0;
  let lastDragY = 0;

  arena.addEventListener(
    'pointermove',
    (e) => {
      const rect = arena.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      pointerActive = true;

      if (dragged) {
        const nx = px - dragOffsetX;
        const ny = py - dragOffsetY;
        dragged.vx = (nx - lastDragX) * 0.65;
        dragged.vy = (ny - lastDragY) * 0.65;
        dragged.x = Math.min(
          Math.max(12, nx),
          Math.max(12, width - dragged.w - 12)
        );
        dragged.y = Math.min(
          Math.max(20, ny),
          Math.max(20, height - dragged.h - 20)
        );
        resolveObstacle(dragged, false);
        lastDragX = dragged.x;
        lastDragY = dragged.y;
      }
    },
    { passive: true }
  );

  arena.addEventListener('pointerleave', () => {
    pointerActive = false;
    if (dragged) {
      dragged.el.classList.remove('cursor-grabbing', 'z-30');
      dragged = null;
    }
  });

  bodies.forEach((b) => {
    b.el.addEventListener('pointerdown', (e) => {
      const rect = arena.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      dragged = b;
      dragOffsetX = mx - b.x;
      dragOffsetY = my - b.y;
      lastDragX = b.x;
      lastDragY = b.y;
      b.el.classList.add('cursor-grabbing', 'z-30');
      b.el.setPointerCapture(e.pointerId);
    });

    const release = () => {
      if (dragged === b) {
        b.el.classList.remove('cursor-grabbing', 'z-30');
        dragged = null;
      }
    };
    b.el.addEventListener('pointerup', release);
    b.el.addEventListener('pointercancel', release);
  });

  const onResize = () => {
    width = arena.clientWidth;
    height = arena.clientHeight;
    computeObstacle();
    for (const b of bodies) {
      const r = b.el.getBoundingClientRect();
      b.w = r.width || b.w;
      b.h = r.height || b.h;
      b.x = Math.min(Math.max(16, b.x), Math.max(16, width - b.w - 16));
      b.y = Math.min(Math.max(24, b.y), Math.max(24, height - b.h - 24));
      resolveObstacle(b, false);
    }
  };
  window.addEventListener('resize', onResize, { passive: true });

  let isVisible = true;
  let rafId: number | null = null;

  const step = () => {
    if (!isVisible) {
      rafId = null;
      return;
    }

    const padX = 16;
    const padY = 24;

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (b === dragged) continue;

      const cx = b.x + b.w * 0.5;
      const cy = b.y + b.h * 0.5;

      // 1. Soft mouse repel force
      if (pointerActive && !dragged) {
        const dx = cx - px;
        const dy = cy - py;
        const dist = Math.hypot(dx, dy);
        const radius = 145;
        if (dist > 1 && dist < radius) {
          const force = ((radius - dist) / radius) * 0.65;
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force;
          b.vrot += (dx > 0 ? 1 : -1) * force * 0.12;
        }
      }

      // 2. Gentle pairwise separation
      for (let j = i + 1; j < bodies.length; j++) {
        const o = bodies[j];
        const ox = o.x + o.w * 0.5;
        const oy = o.y + o.h * 0.5;
        const dx = cx - ox;
        const dy = cy - oy;
        const minDistX = (b.w + o.w) * 0.5 + 10;
        const minDistY = (b.h + o.h) * 0.5 + 10;

        if (Math.abs(dx) < minDistX && Math.abs(dy) < minDistY) {
          const overlapX = minDistX - Math.abs(dx);
          const overlapY = minDistY - Math.abs(dy);
          if (overlapX < overlapY) {
            const push = (dx >= 0 ? 1 : -1) * Math.min(overlapX, 6) * 0.03;
            b.vx += push;
            if (o !== dragged) o.vx -= push;
          } else {
            const push = (dy >= 0 ? 1 : -1) * Math.min(overlapY, 6) * 0.03;
            b.vy += push;
            if (o !== dragged) o.vy -= push;
          }
        }
      }

      // 3. Soft damping while keeping ambient drift alive
      b.vx *= 0.985;
      b.vy *= 0.985;
      b.vrot *= 0.96;

      const speed = Math.hypot(b.vx, b.vy);
      if (speed < 0.22) {
        const nudgeAngle =
          Math.atan2(b.vy, b.vx) || Math.random() * Math.PI * 2;
        b.vx += Math.cos(nudgeAngle) * 0.04;
        b.vy += Math.sin(nudgeAngle) * 0.04;
      } else if (speed > 7) {
        b.vx = (b.vx / speed) * 7;
        b.vy = (b.vy / speed) * 7;
      }

      b.x += b.vx;
      b.y += b.vy;
      b.rot = Math.max(-10, Math.min(10, b.rot + b.vrot));

      // 4. Keep out of Jason's character & speech bubble zone
      resolveObstacle(b, true);

      // 5. Bounce cleanly off full-width arena walls
      if (b.x < padX) {
        b.x = padX;
        b.vx = Math.abs(b.vx) * 0.85;
      } else if (b.x + b.w > width - padX) {
        b.x = width - b.w - padX;
        b.vx = -Math.abs(b.vx) * 0.85;
      }

      if (b.y < padY) {
        b.y = padY;
        b.vy = Math.abs(b.vy) * 0.85;
      } else if (b.y + b.h > height - padY) {
        b.y = height - b.h - padY;
        b.vy = -Math.abs(b.vy) * 0.85;
      }
    }

    for (const b of bodies) {
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
    }

    rafId = window.requestAnimationFrame(step);
  };

  const start = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(step);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) {
        computeObstacle();
        start();
      }
    },
    { rootMargin: '120px' }
  );
  io.observe(arena);
  start();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFloatingSkills, {
    once: true,
  });
} else {
  initFloatingSkills();
}

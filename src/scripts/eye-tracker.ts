interface EyeState {
  socket: HTMLElement;
  pupil: HTMLElement;
  cx: number;
  cy: number;
  tx: number;
  ty: number;
}

interface ParallaxItem {
  el: HTMLElement;
  depth: number;
  cx: number;
  cy: number;
  tx: number;
  ty: number;
}

export function initEyeTracker() {
  const sockets = document.querySelectorAll<HTMLElement>('[data-eye-socket]');
  const parallaxNodes =
    document.querySelectorAll<HTMLElement>('[data-parallax]');

  if (sockets.length === 0 && parallaxNodes.length === 0) return;

  const eyes: EyeState[] = [];
  sockets.forEach((socket) => {
    const pupil = socket.querySelector<HTMLElement>('[data-eye-pupil]');
    if (pupil) {
      eyes.push({ socket, pupil, cx: 0, cy: 0, tx: 0, ty: 0 });
    }
  });

  const parallaxItems: ParallaxItem[] = [];
  parallaxNodes.forEach((el) => {
    const depth = Number(el.dataset.parallax ?? '10');
    parallaxItems.push({ el, depth, cx: 0, cy: 0, tx: 0, ty: 0 });
  });

  if (eyes.length === 0 && parallaxItems.length === 0) return;

  let pointerX = window.innerWidth * 0.5;
  let pointerY = window.innerHeight * 0.4;
  let rafId: number | null = null;

  const updateTargets = () => {
    const nx = (pointerX / Math.max(1, window.innerWidth) - 0.5) * 2;
    const ny = (pointerY / Math.max(1, window.innerHeight) - 0.5) * 2;

    for (const item of parallaxItems) {
      item.tx = nx * item.depth;
      item.ty = ny * item.depth;
    }

    for (const eye of eyes) {
      const rect = eye.socket.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) {
        eye.tx = 0;
        eye.ty = 0;
        continue;
      }

      const centerX = rect.left + rect.width * 0.5;
      const centerY = rect.top + rect.height * 0.5;
      const dx = pointerX - centerX;
      const dy = pointerY - centerY;
      const angle = Math.atan2(dy, dx);
      const dist = Math.hypot(dx, dy);

      const maxX = rect.width * 0.34;
      const maxY = rect.height * 0.3;
      const factor = Math.min(1, dist / 90);

      eye.tx = Math.cos(angle) * maxX * factor;
      eye.ty = Math.sin(angle) * maxY * factor;
    }
  };

  const render = () => {
    let moving = false;

    for (const eye of eyes) {
      eye.cx += (eye.tx - eye.cx) * 0.25;
      eye.cy += (eye.ty - eye.cy) * 0.25;
      eye.pupil.style.transform = `translate3d(${eye.cx.toFixed(2)}px, ${eye.cy.toFixed(2)}px, 0)`;

      if (
        Math.abs(eye.tx - eye.cx) > 0.05 ||
        Math.abs(eye.ty - eye.cy) > 0.05
      ) {
        moving = true;
      }
    }

    for (const item of parallaxItems) {
      item.cx += (item.tx - item.cx) * 0.1;
      item.cy += (item.ty - item.cy) * 0.1;
      item.el.style.transform = `translate3d(${item.cx.toFixed(2)}px, ${item.cy.toFixed(2)}px, 0)`;

      if (
        Math.abs(item.tx - item.cx) > 0.05 ||
        Math.abs(item.ty - item.cy) > 0.05
      ) {
        moving = true;
      }
    }

    if (moving) {
      rafId = window.requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  const schedule = () => {
    updateTargets();
    if (rafId === null) {
      rafId = window.requestAnimationFrame(render);
    }
  };

  const onMove = (e: MouseEvent | PointerEvent) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    schedule();
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('scroll', schedule, { passive: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEyeTracker, { once: true });
} else {
  initEyeTracker();
}

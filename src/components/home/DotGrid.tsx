import { useEffect, useRef } from 'react';

const GAP = 28; // distance between dots (px)
const BASE_R = 1.1;
const REACH = 120; // radius of the cursor's influence (px)

/**
 * Decorative dotted background. Dots near the pointer swell and turn brand red.
 * With no pointer (touch devices, idle), a soft "spotlight" drifts slowly on its own.
 * Honours prefers-reduced-motion (static dots only).
 */
export default function DotGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, raf = 0, visible = true;
    const target = { x: -9999, y: -9999 };
    const pos = { x: -9999, y: -9999 };
    let lastMove = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      // idle: drift a spotlight along a slow Lissajous path
      if (!reduce && t - lastMove > 2500) {
        target.x = w * (0.5 + 0.32 * Math.sin(t / 2600));
        target.y = h * (0.55 + 0.25 * Math.sin(t / 3700 + 1));
      }
      if (pos.x < -5000 && target.x > -5000) { pos.x = target.x; pos.y = target.y; }
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;

      const cols = Math.ceil(w / GAP) + 1, rows = Math.ceil(h / GAP) + 1;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = i * GAP + GAP / 2, y = j * GAP + GAP / 2;
          const dx = x - pos.x, dy = y - pos.y;
          const d = Math.hypot(dx, dy);
          const f = reduce ? 0 : Math.pow(Math.max(0, 1 - d / REACH), 1.6);
          if (f > 0) { x += (dx / (d || 1)) * f * 5; y += (dy / (d || 1)) * f * 5; }
          const r = BASE_R + f * 2.8;
          const g = Math.round(107 + (220 - 107) * f), b = Math.round(114 - (114 - 38) * f), gr = Math.round(114 - (114 - 38) * f);
          ctx.fillStyle = `rgba(${g}, ${gr}, ${b}, ${0.22 + f * 0.75})`;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target.x = e.clientX - r.left; target.y = e.clientY - r.top;
      lastMove = performance.now();
    };

    resize();
    draw(performance.now());
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vr: number;
  tilt: number;
  vt: number;
  alpha: number;
}

const COLORS = ['#5A4BDA', '#D2CCFF', '#FBDE47', '#FFFFFF', '#7B6EF6'];

/**
 * Fires celebratory PW-themed confetti cannons from both top-left and top-right
 * corners on mount, adapting to any mobile or desktop viewport size.
 */
export function ConfettiCannons() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const countPerSide = width < 640 ? 45 : 70;
    const speedScale = width < 640 ? 0.72 : 1;
    const particles: Particle[] = [];

    const spawnBurst = (fromLeft: boolean) => {
      for (let i = 0; i < countPerSide; i++) {
        // Angle inward & slightly downward from top corners
        const angle = fromLeft
          ? (Math.random() * 0.58 + 0.12) * Math.PI // ~22° to ~126°? Wait: 0 is right, PI/2 is down
          : Math.PI - (Math.random() * 0.58 + 0.12) * Math.PI;
        // Constrain to inward-downward cone (10°..70° from horizontal)
        const cone = (12 + Math.random() * 58) * (Math.PI / 180);
        const dirAngle = fromLeft ? cone : Math.PI - cone;
        const speed = (9 + Math.random() * 11) * speedScale;
        void angle;

        particles.push({
          x: fromLeft ? -6 : width + 6,
          y: Math.random() * 24,
          vx: Math.cos(dirAngle) * speed,
          vy: Math.sin(dirAngle) * speed * 0.85,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.18,
          tilt: Math.random() * Math.PI,
          vt: 0.08 + Math.random() * 0.1,
          alpha: 1,
        });
      }
    };

    spawnBurst(true);
    spawnBurst(false);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      let alive = 0;
      for (const p of particles) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.28; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.tilt += p.vt;

        if (elapsed > 2200) {
          p.alpha = Math.max(0, p.alpha - 0.02);
        }

        if (p.alpha > 0.01 && p.y < height + 30) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.cos(p.tilt));
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (alive > 0 && elapsed < 4200) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AutoSlidingRowProps {
  children: ReactNode;
  speed?: number;
  scrollStep?: number;
  className?: string;
  trackClassName?: string;
  ariaLabel?: string;
}

export function AutoSlidingRow({
  children,
  speed = 36,
  scrollStep = 280,
  className = '',
  trackClassName = 'gap-2.5',
  ariaLabel = 'Scrollable row',
}: AutoSlidingRowProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [docVisible, setDocVisible] = useState(
    typeof document === 'undefined' ? true : !document.hidden
  );
  const maxScrollRef = useRef(0);
  const dirRef = useRef<1 | -1>(1);
  const accumRef = useRef(0);

  // Cache maxScroll via ResizeObserver to avoid layout thrashing inside rAF
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const updateBounds = () => {
      maxScrollRef.current = Math.max(0, el.scrollWidth - el.clientWidth);
    };
    updateBounds();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateBounds);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);

  // Only run rAF when visible in viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '80px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Pause when tab is hidden
  useEffect(() => {
    const onVis = () => setDocVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (paused || !inView || !docVisible) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const el = trackRef.current;
      const maxScroll = maxScrollRef.current;
      if (el && maxScroll > 2) {
        accumRef.current += speed * dt * dirRef.current;
        const step = Math.trunc(accumRef.current);
        if (step !== 0) {
          accumRef.current -= step;
          el.scrollLeft += step;
        }
        if (el.scrollLeft >= maxScroll - 1) {
          dirRef.current = -1;
        } else if (el.scrollLeft <= 1) {
          dirRef.current = 1;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, inView, docVisible, speed]);

  const handleManualScroll = (delta: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center gap-0 sm:gap-2 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={() => handleManualScroll(-scrollStep)}
        aria-label={`Scroll ${ariaLabel} left`}
        className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-[#111318] text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-white sm:flex"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div
        ref={trackRef}
        className={`flex min-w-0 flex-1 touch-pan-x items-center overflow-x-auto no-scrollbar ${trackClassName}`}
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => handleManualScroll(scrollStep)}
        aria-label={`Scroll ${ariaLabel} right`}
        className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-[#111318] text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-white sm:flex"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

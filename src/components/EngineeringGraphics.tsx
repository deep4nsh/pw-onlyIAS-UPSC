import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, BookOpenCheck, Landmark, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const AMBIENT_SPARKS = [
  { left: '16%', size: 'h-1.5 w-1.5', color: 'bg-[#5A4BDA]', duration: 4.6, delay: 0 },
  { left: '28%', size: 'h-1 w-1', color: 'bg-[#D2CCFF]', duration: 5.4, delay: 0.9 },
  { left: '72%', size: 'h-1.5 w-1.5', color: 'bg-[#FBDE47]', duration: 5.0, delay: 0.4 },
  { left: '84%', size: 'h-1 w-1', color: 'bg-[#5A4BDA]', duration: 4.8, delay: 1.5 },
  { left: '22%', size: 'h-1 w-1', color: 'bg-[#FBDE47]', duration: 5.8, delay: 2.1 },
  { left: '78%', size: 'h-1.5 w-1.5', color: 'bg-[#D2CCFF]', duration: 5.2, delay: 1.1 },
];

export function EngineeringHeroGraphic() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-[460px] select-none items-center justify-center overflow-hidden sm:h-[380px] lg:h-[420px]">
      {/* Breathing PW Indigo radial aura */}
      <motion.div
        animate={prefersReduced ? undefined : { scale: [0.96, 1.06, 0.96], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 will-change-transform bg-[radial-gradient(circle_at_50%_50%,rgba(90,75,218,0.34),rgba(90,75,218,0.08)_45%,transparent_70%)]"
      />

      {/* Outer counter-rotating orbital ring */}
      <motion.div
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#5A4BDA]/35 will-change-transform sm:h-[330px] sm:w-[330px]"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#5A4BDA] shadow-[0_0_12px_#5A4BDA]" />
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#FBDE47] shadow-[0_0_10px_#FBDE47]" />
      </motion.div>

      {/* Inner reverse-rotating orbital ring */}
      <motion.div
        animate={prefersReduced ? undefined : { rotate: -360 }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D2CCFF]/15 will-change-transform sm:h-[255px] sm:w-[255px]"
      >
        <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#D2CCFF] shadow-[0_0_10px_#D2CCFF]" />
      </motion.div>

      {/* Rising ambient sparks */}
      {!prefersReduced &&
        AMBIENT_SPARKS.map((spark, idx) => (
          <motion.span
            key={idx}
            style={{ left: spark.left, bottom: '12%' }}
            animate={{
              y: [0, -180],
              opacity: [0, 0.85, 0],
              scale: [0.8, 1.2, 0.6],
            }}
            transition={{
              duration: spark.duration,
              repeat: Infinity,
              ease: 'easeOut',
              delay: spark.delay,
            }}
            className={`pointer-events-none absolute z-0 rounded-full will-change-transform ${spark.size} ${spark.color}`}
          />
        ))}

      {/* Central PW OnlyIAS UPSC Crest Card */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-[230px] rounded-3xl border border-[#5A4BDA]/45 bg-[#111318]/90 p-5 text-center shadow-[0_20px_60px_rgba(90,75,218,0.28)] backdrop-blur-md sm:w-[270px] sm:p-6"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#5A4BDA]/50 bg-[#5A4BDA]/20 text-[#D2CCFF]">
          <Landmark className="h-7 w-7" />
        </div>
        <div className="mt-3.5 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#FBDE47] uppercase">
          PW OnlyIAS
        </div>
        <div className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
          Mission LBSNAA
        </div>
        <p className="mt-1.5 text-xs text-zinc-400">
          Prelims · Mains · Interview Guidance
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-zinc-800/90 pt-3 text-[10px] font-mono-tech text-zinc-300">
          <div className="flex flex-col items-center gap-1">
            <BookOpenCheck className="h-3.5 w-3.5 text-[#D2CCFF]" />
            <span>GS 1–4</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-zinc-800/80">
            <Award className="h-3.5 w-3.5 text-[#FBDE47]" />
            <span>CSAT</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#5A4BDA]" />
            <span>IGP</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({ target, suffix = '', prefix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-5 border-b border-zinc-800/90 pb-3.5 sm:mb-6 sm:pb-4">
      <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

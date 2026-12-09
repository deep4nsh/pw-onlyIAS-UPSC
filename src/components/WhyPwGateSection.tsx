import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpenCheck, CheckCircle2, Layers, Play, Target, Users } from 'lucide-react';
import { SectionHeader } from './EngineeringGraphics';

interface WhyItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  description: string;
  icon: typeof Layers;
  nodes: string[];
}

const WHY_ITEMS: WhyItem[] = [
  {
    id: 'batches',
    num: '01',
    tag: 'FLAGSHIP BATCHES',
    title: 'Sankalp, Prahar & Titan',
    description:
      'Dedicated UPSC CSE batches tailored to your attempt—Sankalp (2-year foundation), Prahar (1-year intensive), and Titan (English medium).',
    icon: Layers,
    nodes: ['Sankalp 2-Year Track', 'Prahar 1-Year Track', 'Titan English Medium', 'Live + Recorded Access'],
  },
  {
    id: 'tests-answer-writing',
    num: '02',
    tag: 'PRELIMS & MAINS',
    title: 'DPPs, Answer Writing & Tests',
    description:
      'Daily Prelims MCQs, Mains answer-writing practice with detailed evaluation, and All-India Prelims + Mains Test Series.',
    icon: Target,
    nodes: ['Daily Prelims MCQs', 'Mains Answer Evaluation', 'Prelims & Mains Tests', 'PYQ Integrated Drills'],
  },
  {
    id: 'books-udaan',
    num: '03',
    tag: 'STUDY MATERIAL',
    title: 'Udaan, Prahar & Current Wallah',
    description:
      'Crisp Prelims revision booklets (Udaan), Mains compendiums (Prahar), monthly Current Wallah magazines, and full GS book sets.',
    icon: BookOpenCheck,
    nodes: ['Udaan Prelims Booklets', 'Prahar Mains Modules', 'Current Wallah Monthly', 'UPSC Wallah GS Books'],
  },
  {
    id: 'mentorship-igp',
    num: '04',
    tag: 'INTERVIEW & MENTORSHIP',
    title: '1-on-1 Mentorship & IGP',
    description:
      'Dedicated academic mentorship across Prelims & Mains, Doubt Engine support, and Interview Guidance Programme (IGP) for DAF & mock panels.',
    icon: Users,
    nodes: ['1-on-1 UPSC Mentors', 'Dedicated Doubt Engine', 'Interview Guidance (IGP)', 'Online + Offline Centers'],
  },
];

export function WhyPwGateSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '80px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % WHY_ITEMS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused, inView]);

  const active = WHY_ITEMS[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      ref={sectionRef}
      className="border-t border-zinc-800 bg-zinc-950/30"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeader title="Why PW OnlyIAS?" />

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111318] lg:col-span-5">
            {WHY_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full flex-1 items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3.5 text-left transition-all last:border-b-0 sm:gap-4 sm:px-6 sm:py-5 ${
                    isActive
                      ? 'border-l-2 border-l-[#5A4BDA] bg-gradient-to-r from-[#5A4BDA]/20 via-[#5A4BDA]/10 to-transparent text-white'
                      : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono-tech text-xs font-semibold ${
                        isActive ? 'text-[#D2CCFF]' : 'text-zinc-600'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-display text-sm font-semibold sm:text-base">
                      {item.title}
                    </span>
                  </div>
                  {isActive && (
                    <Play className="h-3.5 w-3.5 shrink-0 fill-[#D2CCFF] text-[#D2CCFF]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111318] bg-engineering-grid p-4 sm:p-8 lg:col-span-7">
            <div className="pointer-events-none absolute -right-12 -bottom-12 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(90,75,218,0.22),transparent_70%)] blur-2xl" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="relative z-10 grid h-full items-center gap-6 sm:grid-cols-12"
              >
                <div className="sm:col-span-6">
                  <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-[#D2CCFF]">
                    {active.num} · {active.tag}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {active.description}
                  </p>
                </div>

                <div className="sm:col-span-6">
                  <div className="rounded-2xl border border-zinc-800/90 bg-black/70 p-4 backdrop-blur-sm">
                    <div className="mb-3 flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold text-[#D2CCFF]">
                        <ActiveIcon className="h-3.5 w-3.5 text-[#5A4BDA]" />
                        {active.tag}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#5A4BDA]" />
                    </div>

                    <div className="space-y-2.5">
                      {active.nodes.map((node, nIdx) => (
                        <div
                          key={node}
                          className="flex items-center justify-between rounded-xl border border-zinc-800/80 bg-[#111318]/90 px-3.5 py-2.5"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5A4BDA]/20 font-mono-tech text-[10px] font-bold text-[#D2CCFF]">
                              {nIdx + 1}
                            </span>
                            <span className="text-xs font-medium text-zinc-200">{node}</span>
                          </div>
                          <CheckCircle2 className="h-4 w-4 text-[#5A4BDA]" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

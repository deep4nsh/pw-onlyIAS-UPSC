import { useState } from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { CounselingFormCard } from '../components/CounselingFormCard';

export function StartCounselingPage() {
  const [targetYear, setTargetYear] = useState<'2028' | '2029'>('2028');

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black bg-engineering-grid text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get Your Personalized UPSC {targetYear} Roadmap.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Get a 1-on-1 medium-specific strategy plan and batch guidance for our main
            Sankalp, Prahar &amp; Titan batches on the PW App.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              'Right PW App batch fit (Sankalp, Prahar, Titan & Optional)',
              'GS Prelims + Mains subject order & CSAT balance',
              'Udaan, Current Wallah & Mains Answer Evaluation schedule',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5A4BDA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <div className="flex items-center gap-2 font-mono-tech text-xs text-zinc-400 uppercase">
              <Clock className="h-3.5 w-3.5 text-white" />
              What Happens Next
            </div>
            <div className="mt-3 space-y-2.5 text-xs text-zinc-400">
              <p>
                <span className="font-mono-tech text-white">1. INSTANT</span> — Get batch
                recommendations for Sankalp, Prahar, or Titan on the PW App.
              </p>
              <p>
                <span className="font-mono-tech text-white">2. WITHIN 24 HRS</span> — A PW
                OnlyIAS academic mentor calls you to map your GS, CSAT &amp; Optional plan.
              </p>
              <p>
                <span className="font-mono-tech text-white">3. FULL CLARITY</span> — Understand
                Udaan, Mains evaluation, Test Series &amp; IGP with zero pressure.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
          <CounselingFormCard
            leadSource="Free Counseling"
            onTargetYearChange={setTargetYear}
          />
        </div>
      </div>
    </div>
  );
}

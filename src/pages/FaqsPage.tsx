import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { FAQ_CATEGORIES, UPSC_FAQS, type FaqCategory } from '../data/upscFaqsData';

export function FaqsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(UPSC_FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return UPSC_FAQS;
    return UPSC_FAQS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white">
      <section className="border-b border-zinc-800 bg-engineering-grid">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
              Clear answers to common questions about UPSC CSE eligibility, Sankalp, Prahar
              &amp; Titan batches, Udaan booklets, and counseling.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                  selectedCategory === category
                    ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.35)]'
                    : 'border-zinc-800 bg-[#111318] text-zinc-400 hover:border-[#5A4BDA]/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#5A4BDA]/60 bg-[#111318]'
                    : 'border-zinc-800/90 bg-[#111318] hover:border-zinc-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/15 px-2.5 py-0.5 font-medium text-[#D2CCFF]">
                        {faq.category}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-semibold text-white sm:text-lg">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#D2CCFF]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-zinc-800/80 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-zinc-300">
                    <p>{faq.answer}</p>

                    {faq.links && faq.links.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {faq.links.map((link) =>
                          link.external ? (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-[#5A4BDA]/45 bg-[#5A4BDA]/15 px-3.5 py-1.5 text-xs font-medium text-[#D2CCFF] transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA] hover:text-white"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <Link
                              key={link.href}
                              to={link.href}
                              className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-black/60 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA]"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-[#5A4BDA]/35 bg-[#111318] p-6 text-center sm:p-8">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
            Still have questions about your UPSC batch or attempt?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400">
            Book a free 1-on-1 counseling call with a PW OnlyIAS mentor or explore our free
            lectures.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/start"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#5A4BDA] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(90,75,218,0.35)] hover:bg-[#4938C8]"
            >
              Free UPSC Counseling
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/#playlists"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-zinc-700 bg-black px-6 py-2.5 text-sm font-semibold text-white hover:border-[#5A4BDA]"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              Browse Free Lectures
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

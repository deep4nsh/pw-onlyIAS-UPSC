import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SectionHeader } from './EngineeringGraphics';

const PW_UPSC_CHANNELS = [
  {
    name: 'PW OnlyIAS',
    handle: '@OnlyIasnothingelse',
    subs: '1.78M',
    url: 'https://www.youtube.com/@OnlyIasnothingelse',
    avatar:
      'https://yt3.googleusercontent.com/RCpsnZOvMMqXtYou3Igyshdrm6_VqtQJQy_5SHgIQL3F_6_PA9kKCFRQayXcNMgvY4MVEtg0Rw=s176-c-k-c0x00ffffff-no-rj',
  },
  {
    name: 'PW OnlyIAS English',
    handle: '@PWOnlyIASUPSCEnglish',
    subs: '1.16M',
    url: 'https://www.youtube.com/@PWOnlyIASUPSCEnglish',
    avatar:
      'https://yt3.googleusercontent.com/p378uEn4YdifxrJ75jtmoxithdXtmGXLIpVR1IO7eT5Mzo1FXsI0J00e8ue-dH8eN4bBAwz4AVQ=s176-c-k-c0x00ffffff-no-rj',
  },
  {
    name: 'OnlyIAS हिंदी माध्यम',
    handle: '@PWOnlyIASHindiMedium',
    subs: '836K',
    url: 'https://www.youtube.com/@PWOnlyIASHindiMedium',
    avatar:
      'https://yt3.googleusercontent.com/Mnv7qz1Snlcb1qUPgWwP9bpZA-dUaktXnkwbdYpL84dO-MTZUgaiD7Vmu8Kkzb8Lx8NKETwA=s176-c-k-c0x00ffffff-no-rj',
  },
  {
    name: 'OnlyIAS Extended',
    handle: '@OnlyIASExtended',
    subs: '142K',
    url: 'https://www.youtube.com/@OnlyIASExtended',
    avatar:
      'https://yt3.googleusercontent.com/yWgRU8f8uYPmagUkA7DhpQrfXmvsRG_TbZst8s4CqoTE4eHHjMoSY-rekvecMpG68JZkCfva=s176-c-k-c0x00ffffff-no-rj',
  },
];

const IG_HIGHLIGHTS = [
  { label: 'Prelims', short: 'P' },
  { label: 'Mains', short: 'M' },
  { label: 'Current', short: 'C' },
  { label: 'LBSNAA', short: 'L' },
];

function YouTubeLogo() {
  return (
    <svg viewBox="0 0 28 20" className="h-5 w-7 shrink-0" aria-hidden="true">
      <path
        fill="#FF0000"
        d="M27.4 3.1a3.5 3.5 0 0 0-2.5-2.5C22.7 0 14 0 14 0S5.3 0 3.1.6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9a3.5 3.5 0 0 0 2.5 2.5C5.3 20 14 20 14 20s8.7 0 10.9-.6a3.5 3.5 0 0 0 2.5-2.5c.6-2.2.6-6.9.6-6.9s0-4.7-.6-6.9Z"
      />
      <path fill="#FFFFFF" d="M11.2 14.3 18.5 10l-7.3-4.3v8.6Z" />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="pw-upsc-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="70%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#pw-upsc-ig-grad)" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

export function CommunitySection() {
  return (
    <section className="border-t border-zinc-800 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeader title="PW OnlyIAS Community" />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Left Card: All 4 PW OnlyIAS YouTube Channels */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#111318] p-4 sm:p-7">
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,0,0,0.14),transparent_70%)] blur-2xl" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-black/70 px-3.5 py-1.5">
                  <YouTubeLogo />
                  <span className="font-mono-tech text-[11px] font-semibold text-zinc-200">
                    YouTube Network
                  </span>
                </div>
                <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-mono-tech text-[11px] font-bold text-red-400">
                  3.91M+ Subscribers
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                4 Official UPSC Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Daily Editorial Discussions, The Hindu Analysis, NCERT series, and Udaan
                marathons across English, Hinglish, and Hindi mediums.
              </p>

              <div className="mt-5 space-y-2.5">
                {PW_UPSC_CHANNELS.map((ch) => (
                  <a
                    key={ch.handle}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-black/60 px-3.5 py-2.5 transition-all hover:border-[#5A4BDA]/60 hover:bg-[#1B2124]/70"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={ch.avatar}
                        alt={ch.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-9 shrink-0 rounded-full border border-zinc-700 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-zinc-100 group-hover:text-white sm:text-sm">
                          {ch.name}
                        </div>
                        <div className="truncate font-mono-tech text-[10px] text-zinc-500">
                          {ch.handle}
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-zinc-200">
                        {ch.subs}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://www.youtube.com/@OnlyIasnothingelse"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#5A4BDA] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(90,75,218,0.3)] transition-colors hover:bg-[#4938C8] sm:w-auto"
              >
                Explore @OnlyIasnothingelse
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Card: Official @pwonlyias Instagram */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800/90 bg-[#111318] p-4 sm:p-7">
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(221,42,123,0.16),transparent_70%)] blur-2xl" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-black/70 px-3.5 py-1.5">
                  <InstagramLogo />
                  <span className="font-mono-tech text-[11px] font-semibold text-zinc-200">
                    @pwonlyias
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 font-mono-tech text-[11px] font-bold text-pink-300">
                  <Sparkles className="h-3 w-3" />
                  Official Handle
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Daily Infographics &amp; Current Alerts
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Daily mind-maps, UPSC Prelims facts, Mains infographics, and topper strategy
                snippets straight from the official PW OnlyIAS Instagram handle.
              </p>

              <div className="mt-5 rounded-2xl border border-zinc-800/90 bg-black/60 p-4 sm:p-5">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2.5px]">
                    <img
                      src={PW_UPSC_CHANNELS[0].avatar}
                      alt="PW OnlyIAS Instagram"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 rounded-full border-2 border-black object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-base font-bold text-white">
                      PW OnlyIAS
                    </div>
                    <div className="font-mono-tech text-xs text-zinc-400">
                      @pwonlyias · UPSC CSE
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-y border-zinc-800/80 py-3 text-center">
                  <div>
                    <div className="font-display text-lg font-bold text-white sm:text-xl">
                      4
                    </div>
                    <div className="font-mono-tech text-[10px] text-zinc-500 uppercase">
                      GS Papers
                    </div>
                  </div>
                  <div className="border-x border-zinc-800/80">
                    <div className="font-display text-lg font-bold text-white sm:text-xl">
                      3
                    </div>
                    <div className="font-mono-tech text-[10px] text-zinc-500 uppercase">
                      Mediums
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-white sm:text-xl">
                      Daily
                    </div>
                    <div className="font-mono-tech text-[10px] text-zinc-500 uppercase">
                      Updates
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-2.5 font-mono-tech text-[10px] tracking-wider text-zinc-500 uppercase">
                    Highlights
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {IG_HIGHLIGHTS.map((item) => (
                      <a
                        key={item.label}
                        href="https://www.instagram.com/pwonlyias/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center gap-1.5 text-center"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 font-display text-sm font-bold text-white transition-colors group-hover:border-pink-400">
                          {item.short}
                        </div>
                        <span className="max-w-full truncate font-mono-tech text-[9px] text-zinc-400 group-hover:text-zinc-200 sm:text-[10px]">
                          {item.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://www.instagram.com/pwonlyias/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#5A4BDA]/50 bg-[#5A4BDA]/15 px-6 py-2.5 text-xs font-semibold text-[#D2CCFF] transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA] hover:text-white sm:w-auto"
              >
                Follow @pwonlyias
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

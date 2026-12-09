import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Cpu,
  Globe2,
  GraduationCap,
  Landmark,
  Layers,
  Leaf,
  Newspaper,
  PenTool,
  Play,
  Scale,
  Search,
  Trophy,
  X,
} from 'lucide-react';
import { UPSC_FACULTY, UPSC_PLAYLISTS, UPSC_RANKERS_SORTED } from '../data/upscData';
import type { UpscCategory } from '../types/upsc';
import { parseChaptersFromDescription, parseTopicFromTitle } from '../utils/youtubeParser';
import { EngineeringHeroGraphic, SectionHeader } from '../components/EngineeringGraphics';
import { SkeletonImage } from '../components/Skeleton';
import { CounselingFormCard } from '../components/CounselingFormCard';
import { WhyPwGateSection } from '../components/WhyPwGateSection';
import { CommunitySection } from '../components/CommunitySection';
import { AutoSlidingRow } from '../components/AutoSlidingRow';

const CATEGORIES: { id: UpscCategory; label: string }[] = [
  { id: 'ALL', label: 'All Subjects' },
  { id: 'POLITY', label: 'Polity' },
  { id: 'ECONOMY', label: 'Economy' },
  { id: 'HISTORY', label: 'History' },
  { id: 'GEOGRAPHY', label: 'Geography' },
  { id: 'ENVIRONMENT', label: 'Environment' },
  { id: 'SCITECH', label: 'Science & Tech' },
  { id: 'CSAT', label: 'CSAT' },
  { id: 'CURRENT', label: 'Current Affairs' },
  { id: 'ETHICS', label: 'Ethics (GS-4)' },
  { id: 'ESSAY', label: 'Essay & Writing' },
  { id: 'OPTIONAL', label: 'Optional' },
];

const SUBJECT_HIGHLIGHTS: {
  category: Exclude<UpscCategory, 'ALL'>;
  name: string;
  code: string;
  icon: typeof Landmark;
}[] = [
  { category: 'POLITY', name: 'Indian Polity', code: 'GS-2', icon: Landmark },
  { category: 'ECONOMY', name: 'Indian Economy', code: 'GS-3', icon: TrendingIcon() },
  { category: 'HISTORY', name: 'History & Culture', code: 'GS-1', icon: BookOpen },
  { category: 'GEOGRAPHY', name: 'Geography', code: 'GS-1', icon: Globe2 },
  { category: 'ENVIRONMENT', name: 'Environment', code: 'GS-3', icon: Leaf },
  { category: 'SCITECH', name: 'Science & Tech', code: 'GS-3', icon: Cpu },
  { category: 'CSAT', name: 'CSAT Paper-II', code: 'PRELIMS', icon: Calculator },
  { category: 'CURRENT', name: 'Current Affairs', code: 'DAILY', icon: Newspaper },
  { category: 'ETHICS', name: 'Ethics & Integrity', code: 'GS-4', icon: Scale },
  { category: 'ESSAY', name: 'Essay & Answer Writing', code: 'MAINS', icon: PenTool },
  { category: 'OPTIONAL', name: 'Optional Subjects', code: '500 MARKS', icon: Layers },
];

function TrendingIcon() {
  return Compass;
}

function MockAvatar({ name }: { name: string }) {
  const initials = name
    .replace(/\(Mock\)/gi, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
  return <span>{initials}</span>;
}

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<UpscCategory>('ALL');
  const [query, setQuery] = useState('');
  const [expandedPlaylists, setExpandedPlaylists] = useState<Record<string, boolean>>({});
  const [activeFacultyId, setActiveFacultyId] = useState<string>(UPSC_FACULTY[0].id);

  const activeFaculty = useMemo(
    () => UPSC_FACULTY.find((f) => f.id === activeFacultyId) ?? UPSC_FACULTY[0],
    [activeFacultyId]
  );

  const toggleExpand = (id: string) => {
    setExpandedPlaylists((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectCategory = (cat: UpscCategory) => {
    setSelectedCategory(cat);
    document.getElementById('playlists')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredPlaylists = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UPSC_PLAYLISTS.filter((pl) => {
      if (selectedCategory !== 'ALL' && pl.category !== selectedCategory) return false;
      if (!q) return true;
      const inPlaylist =
        pl.title.toLowerCase().includes(q) ||
        pl.subject.toLowerCase().includes(q) ||
        pl.instructor.toLowerCase().includes(q);
      const inVideos = pl.videos.some(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q)
      );
      return inPlaylist || inVideos;
    });
  }, [selectedCategory, query]);

  const topRankersPreview = useMemo(() => UPSC_RANKERS_SORTED.slice(0, 6), []);

  return (
    <div className="w-full overflow-x-hidden bg-black text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-zinc-800 bg-engineering-grid">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-10 md:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-7"
          >
            <h1 className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineered for{' '}
              <Link
                to="/results"
                className="bg-gradient-to-r from-[#D2CCFF] via-white to-[#FBDE47] bg-clip-text text-transparent underline decoration-[#5A4BDA] decoration-2 underline-offset-4 transition-opacity hover:opacity-85 sm:underline-offset-8"
              >
                LBSNAA &amp; Top AIRs
              </Link>
              .
              <br />
              Sankalp. Prahar. Titan.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
              Master Prelims, Mains &amp; Interview with PW OnlyIAS structured batches and daily
              editorial analysis.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#playlists"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#5A4BDA] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(90,75,218,0.38)] transition-all hover:bg-[#4938C8] sm:w-auto"
              >
                <Play className="h-4 w-4 fill-white" />
                Explore Lectures
              </a>
              <Link
                to="/start"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#5A4BDA]/40 bg-[#1B2124]/80 px-7 py-3.5 text-sm font-semibold text-[#D2CCFF] transition-all hover:border-[#5A4BDA] hover:bg-[#5A4BDA]/15 hover:text-white sm:w-auto"
              >
                Free UPSC Roadmap
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="min-w-0 lg:col-span-5"
          >
            <EngineeringHeroGraphic />
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE SUBJECT QUICK-SELECT */}
      <section className="border-b border-zinc-800/80 bg-zinc-950/40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <AutoSlidingRow speed={38} scrollStep={280} trackClassName="gap-2.5 sm:gap-3" ariaLabel="UPSC subjects">
            {SUBJECT_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              const isActive = selectedCategory === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleSelectCategory(item.category)}
                  className={`group flex shrink-0 items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all sm:px-4 sm:py-3 ${
                    isActive
                      ? 'border-[#5A4BDA] bg-[#5A4BDA]/15 text-white shadow-[0_4px_18px_rgba(90,75,218,0.2)]'
                      : 'border-zinc-800/80 bg-[#1B2124]/60 text-zinc-300 hover:border-[#5A4BDA]/50 hover:bg-[#1B2124] hover:text-white'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? 'border-[#5A4BDA]/60 bg-[#5A4BDA]/25 text-[#D2CCFF]'
                        : 'border-zinc-800 bg-black/60 text-[#D2CCFF] group-hover:border-[#5A4BDA]/50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] font-bold tracking-wider text-zinc-500">
                      {item.code}
                    </div>
                    <div className="whitespace-nowrap text-xs font-semibold text-white sm:text-sm">
                      {item.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </AutoSlidingRow>
        </div>
      </section>

      {/* PLAYLISTS DIRECTORY */}
      <section id="playlists" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeader title="Free PW OnlyIAS Playlists" />

        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <AutoSlidingRow
            speed={30}
            scrollStep={240}
            className="min-w-0 flex-1"
            trackClassName="gap-2"
            ariaLabel="UPSC subject filters"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 font-mono-tech text-xs font-medium transition-all ${
                    active
                      ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.35)]'
                      : 'border-zinc-800 bg-[#1B2124]/60 text-zinc-400 hover:border-[#5A4BDA]/50 hover:text-[#D2CCFF]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </AutoSlidingRow>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic (e.g. Polity, Editorial)..."
              className="min-h-[44px] w-full rounded-full border border-zinc-800 bg-[#1B2124]/60 py-2.5 pr-10 pl-10 text-base text-white placeholder-zinc-500 focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPlaylists.map((playlist, idx) => {
            const firstVideo = playlist.videos[0];
            const isExpanded =
              Boolean(expandedPlaylists[playlist.id]) || query.trim().length > 0;
            const allChapters = playlist.videos.flatMap((v) =>
              parseChaptersFromDescription(v.description)
            );

            return (
              <motion.article
                key={playlist.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111318] transition-colors hover:border-[#5A4BDA]/60"
              >
                <div>
                  {firstVideo && (
                    <Link
                      to={`/playlists/${playlist.id}?video=${firstVideo.id}`}
                      className="relative block aspect-video w-full overflow-hidden border-b border-zinc-800 bg-black"
                    >
                      <SkeletonImage
                        src={`https://i.ytimg.com/vi/${firstVideo.youtubeVideoId}/hqdefault.jpg`}
                        alt={playlist.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/20" />

                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span className="rounded-full bg-[#5A4BDA] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-white shadow">
                          {playlist.category}
                        </span>
                        <span className="rounded-full border border-[#D2CCFF]/25 bg-black/75 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#D2CCFF] backdrop-blur-sm">
                          {playlist.level}
                        </span>
                      </div>

                      <div className="absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#5A4BDA] text-white shadow-[0_6px_20px_rgba(90,75,218,0.45)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-white" />
                      </div>

                      <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded bg-black/75 px-2 py-0.5 font-mono-tech text-[10px] text-zinc-200 backdrop-blur-sm">
                        <Clock className="h-3 w-3" />
                        {playlist.totalHours} · {playlist.videos.length} Lectures
                      </div>
                    </Link>
                  )}

                  <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                    <h3 className="line-clamp-2 font-display text-base font-bold leading-snug text-white sm:text-[17px]">
                      {playlist.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono-tech text-[11px] text-zinc-400">
                      <span className="text-zinc-200">{playlist.instructor}</span>
                      <span className="text-zinc-600">•</span>
                      <span>{allChapters.length} Chapters</span>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 max-h-64 space-y-3 overflow-y-auto rounded-xl border border-zinc-800/80 bg-black/60 p-3.5">
                        {playlist.videos.map((video) => {
                          const meta = parseTopicFromTitle(video.title);
                          const chapters = parseChaptersFromDescription(video.description);

                          return (
                            <div
                              key={video.id}
                              className="border-b border-zinc-900 pb-3 last:border-b-0 last:pb-0"
                            >
                              <Link
                                to={`/playlists/${playlist.id}?video=${video.id}`}
                                className="flex items-center justify-between gap-2 text-xs font-semibold text-zinc-100 hover:text-white"
                              >
                                <span className="truncate">
                                  {meta.lectureCode ? `${meta.lectureCode} · ` : ''}
                                  {meta.topic}
                                </span>
                                <span className="shrink-0 font-mono-tech text-[11px] text-zinc-500">
                                  {video.duration}
                                </span>
                              </Link>
                              {chapters.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  {chapters.map((ch) => (
                                    <Link
                                      key={`${video.id}-${ch.timeLabel}`}
                                      to={`/playlists/${playlist.id}?video=${video.id}&t=${ch.seconds}`}
                                      className="rounded-full border border-zinc-800 bg-[#1B2124]/60 px-3 py-1 font-mono-tech text-[11px] text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA]/15 hover:text-[#D2CCFF]"
                                    >
                                      <span className="text-[#D2CCFF]/70">{ch.timeLabel}</span>{' '}
                                      {ch.title}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mx-4 mt-4 mb-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/70 pt-3.5 sm:mx-5 sm:mb-5">
                  <Link
                    to={`/playlists/${playlist.id}?video=${firstVideo?.id ?? ''}`}
                    className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full bg-[#5A4BDA] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_4px_16px_rgba(90,75,218,0.3)] transition-colors hover:bg-[#4938C8]"
                  >
                    <Play className="h-3 w-3 shrink-0 fill-white" />
                    Watch
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleExpand(playlist.id)}
                    className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1 rounded-full border border-[#5A4BDA]/35 bg-[#5A4BDA]/10 px-3 py-1.5 font-mono-tech text-[11px] text-[#D2CCFF] transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA]/20 hover:text-white"
                  >
                    {isExpanded ? (
                      <>
                        Hide Chapters <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Chapters ({allChapters.length}) <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {filteredPlaylists.length === 0 && (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-12 text-center">
            <Compass className="mx-auto h-8 w-8 text-zinc-600" />
            <p className="mt-3 font-display text-lg text-white">
              No matching playlists or chapters found.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('ALL');
              }}
              className="mt-4 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-semibold text-white hover:border-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* WHY PW ONLYIAS? */}
      <WhyPwGateSection />

      {/* FACULTY MENTORS */}
      <section className="border-t border-zinc-800 bg-zinc-950/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <SectionHeader title="Learn From Proven Mentors" />

          <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {UPSC_FACULTY.map((member) => {
              const isActive = member.id === activeFaculty.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setActiveFacultyId(member.id)}
                  className={`min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 font-mono-tech text-xs font-medium transition-all ${
                    isActive
                      ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.3)]'
                      : 'border-zinc-800 bg-[#111318] text-zinc-400 hover:border-[#5A4BDA]/50 hover:text-white'
                  }`}
                >
                  {member.name}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#5A4BDA]/40 bg-[#111318]/95 p-5 shadow-[0_16px_48px_rgba(90,75,218,0.15)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A4BDA] px-3 py-0.5 font-mono-tech text-[10px] font-bold text-white">
                  <GraduationCap className="h-3 w-3" />
                  {activeFaculty.badge}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  {activeFaculty.name}
                </h3>
              </div>
              <span className="font-mono-tech text-[10px] text-zinc-500 uppercase">
                PW OnlyIAS Faculty
              </span>
            </div>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {activeFaculty.credentials.map((cred) => (
                <li
                  key={cred}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FBDE47]" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MOCK RESULTS & TOPPERS SHOWCASE */}
      <section className="border-t border-zinc-800 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Link
                to="/results"
                className="group relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-[#5A4BDA]/25 via-[#111318] to-black p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-full bg-[#FBDE47] px-3 py-1 text-[11px] font-bold text-[#1B2124]">
                    Mock Celebration Card · Add Real Photo
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5A4BDA] text-white shadow-lg transition-transform group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                    PW OnlyIAS UPSC Rankers Felicitation
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-300 sm:text-sm">
                    Replace this mock visual with your official UPSC CSE celebration photos in{' '}
                    <code className="font-mono-tech text-[#D2CCFF]">public/assets/celeb/</code>.
                  </p>
                </div>
              </Link>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Proven All India Rankers
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Sample UPSC CSE topper cards ready for your official topper photos, celebration
                galleries, and PW OnlyIAS interviews.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {topRankersPreview.map((ranker) => (
                  <Link
                    key={ranker.id}
                    to="/results"
                    className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111318] p-2 text-center transition-colors hover:border-[#5A4BDA]/60"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#5A4BDA]/40 bg-zinc-950 font-display text-xs font-bold text-white">
                      <MockAvatar name={ranker.name} />
                    </div>
                    <div className="mt-2 inline-flex items-center gap-0.5 font-mono-tech text-[10px] font-bold text-[#FBDE47]">
                      <Trophy className="h-2.5 w-2.5" />
                      AIR {ranker.rank}
                    </div>
                    <div className="truncate font-mono-tech text-[9px] text-zinc-500">
                      {ranker.medium}
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  to="/results"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#5A4BDA] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(90,75,218,0.35)] transition-colors hover:bg-[#4938C8] sm:w-auto"
                >
                  Explore Results &amp; Toppers
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PW ONLYIAS YOUTUBE & INSTAGRAM */}
      <CommunitySection />

      {/* FOOTER COUNSELING CTA & FORM */}
      <section className="border-t border-zinc-800 bg-engineering-grid">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Need a Personalized UPSC Roadmap?
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
              Get a free 1-on-1 attempt strategy and batch guidance for our main Sankalp,
              Prahar &amp; Titan batches on the PW App.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5A4BDA]" />
                Match your attempt timeline to Sankalp, Prahar, or Titan on the PW App
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5A4BDA]" />
                1-on-1 mentor call within 24 hours to plan GS, CSAT &amp; Optional
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5A4BDA]" />
                Full clarity on Udaan, Mains evaluation &amp; IGP — zero spam
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <CounselingFormCard leadSource="Home Footer Counseling" />
          </div>
        </div>
      </section>
    </div>
  );
}
